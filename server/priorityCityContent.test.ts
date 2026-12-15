import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import * as cheerio from 'cheerio';
import pageKeywords from '../shared/page-meta-keywords.json';
import eligibility from '../shared/index-eligibility.json';
import { getPageMetaKeywords } from '../shared/pageMetaKeywords';
import { PRIORITY_CITY_PATHS,getPriorityCityContent,renderPriorityCityBody,buildPriorityCitySchemas,priorityCityFaqItems } from '../shared/priorityCityContent';
import faqPolicy from '../shared/faq-policy.json';
import { applyPriorityCityGuide } from './priorityCityDelivery';
import { injectPageMetaKeywords } from './seo-meta';

const template='<!doctype html><html><head><title>Old</title><meta name="description" content="Old"><link rel="canonical" href="https://example.com"><meta name="robots" content="index, follow"></head><body><div id="root"><main class="seo-prerender"><h1>Old</h1><p>Old body</p></main></div></body></html>';
const keywordPaths=Object.keys(pageKeywords);
describe('Priority city keywords and answer delivery',()=>{
  it('covers every indexable city, state and article with a keyword entry and no others, leaving Austin content alone',()=>{
    // 2026-11-26: this previously pinned a hard count of 22, which broke the moment
    // the set legitimately grew. Replaced with exact set equality against
    // index-eligibility.json, which is strictly stronger: a hard count passes when
    // the wrong page is added and the right one removed, whereas set equality
    // cannot. The count is now derived, so promoting a city or state requires its
    // keyword entry to exist before this passes.
    //
    // 2026-12-02: the assertion that the registry contains ONLY city and state
    // paths (cityPaths.length + statePaths.length === keywordPaths.length) was
    // correct when written but is no longer the product intent. The blog had zero
    // keyword coverage while carrying 15 pages with measured GSC demand, so blog
    // entries were added. The rule is now kept just as strict per surface: every
    // city and state path must still match eligibility exactly, and every blog
    // path must correspond to an indexable article.
    const cityPaths=keywordPaths.filter(path=>path.startsWith('/cancel-solar-contract/'));
    const statePaths=keywordPaths.filter(path=>path.startsWith('/solar-contract-laws/'));
    const blogPaths=keywordPaths.filter(path=>path.startsWith('/blog/'));
    // The /blog hub is a distinct page from its articles and carries its own entry.
    const blogHubPaths=keywordPaths.filter(path=>path==='/blog');
    expect(new Set(cityPaths)).toEqual(new Set(eligibility.citySlugs.map(slug=>`/cancel-solar-contract/${slug}`)));
    expect(new Set(statePaths)).toEqual(new Set(eligibility.stateSlugs.map(slug=>`/solar-contract-laws/${slug}`)));
    expect(new Set(blogPaths)).toEqual(new Set(blogPaths.filter(path=>eligibility.blogSlugs.includes(path.replace('/blog/','')))));
    expect(blogHubPaths).toHaveLength(1);
    expect(cityPaths.length+statePaths.length+blogPaths.length+blogHubPaths.length).toBe(keywordPaths.length);
    expect(PRIORITY_CITY_PATHS).toHaveLength(21);
    expect(getPriorityCityContent('/cancel-solar-contract/austin-tx')).toBeUndefined();
    expect(getPageMetaKeywords('/cancel-solar-contract/austin-tx')?.split(',')).toHaveLength(5);
  });
  it.each(keywordPaths)('emits between three and eight unique keywords once for %s',(path)=>{
    // The owner's stated constraint, repeated four times, is "no fewer than 3 and
    // never more than 8". This previously asserted exactly 5, which was a tighter
    // rule than the requirement and would reject a legitimate 4- or 6-keyword page.
    const result=injectPageMetaKeywords(injectPageMetaKeywords(template,path),`${path}/?preview=1`);
    const $=cheerio.load(result);expect($('meta[name="keywords"]')).toHaveLength(1);
    const keywords=$('meta[name="keywords"]').attr('content')!.split(',').map(v=>v.trim());
    expect(keywords.length).toBeGreaterThanOrEqual(3);expect(keywords.length).toBeLessThanOrEqual(8);
    expect(new Set(keywords.map(v=>v.toLowerCase())).size).toBe(keywords.length);
    expect(getPageMetaKeywords(`${path}#section`)).toBe(keywords.join(', '));
  });
  it.each(PRIORITY_CITY_PATHS)('keeps content, metadata limits and FAQ schema aligned for %s',(path)=>{
    const data=getPriorityCityContent(path)!;
    expect(data.title.length).toBeLessThanOrEqual(60);expect(data.description.length).toBeLessThanOrEqual(160);
    expect(data.faq).toHaveLength(3);
    for(const faq of data.faq){expect(faq.q.length).toBeLessThanOrEqual(100);expect(faq.a.split(/\s+/).length).toBeLessThanOrEqual(90);}
    const withStaleHeading=template.replace('<body>','<body><h1 style="position:absolute;clip:rect(0,0,0,0)">Hidden homepage heading</h1>');
    const result=applyPriorityCityGuide(applyPriorityCityGuide(withStaleHeading,path),path);const $=cheerio.load(result);
    expect($('h1')).toHaveLength(1);expect($('[data-priority-city-guide]')).toHaveLength(1);
    expect($('link[rel="canonical"]').attr('href')).toBe(`https://breakyoursolarcontract.com${path}`);
    expect($('title').text()).toBe(data.title);expect($('meta[name="robots"]').attr('content')).toBe('index, follow');
    // 2026-12-15 (sprint §F): the FAQPage now also carries the city's optional
    // localQuestions, which render inside #city-faq. The general FAQ stays at 3.
    const local=data.localQuestions??[];
    expect(local.length).toBeLessThanOrEqual(3);
    for(const item of local){
      expect(item.q.length).toBeLessThanOrEqual(100);expect(item.a.split(/\s+/).length).toBeLessThanOrEqual(90);
      expect(item.sources.length).toBeGreaterThan(0);
      for(const source of item.sources) expect(source.url).toMatch(/^https:\/\//);
      expect(item.a).not.toMatch(/stop pay|guarantee/i);
    }
    const allFaq=priorityCityFaqItems(data);
    expect(allFaq.length).toBeLessThanOrEqual(faqPolicy.maxRenderedItems);
    const schema=buildPriorityCitySchemas(data,path).find((schema:any)=>schema['@type']==='FAQPage') as any;
    expect(schema.mainEntity).toHaveLength(3+local.length);
    allFaq.forEach((faq,index)=>{expect($('main').text()).toContain(faq.q);expect($('main').text()).toContain(faq.a);expect(schema.mainEntity[index].acceptedAnswer.text).toBe(faq.a);});
    expect($('main').text()).not.toMatch(/\$40-55|\$45-55|3x damages|up to 3 years|you typically have 2-4/);
    expect(data.sources.some(source=>source.url.includes('ftc.gov'))).toBe(true);
    const shared=cheerio.load(renderPriorityCityBody(data));expect(shared('#city-faq details')).toHaveLength(3+local.length);
  });
  it('does not change unselected pages, noindex cities, or a published owner recovery',()=>{
    expect(applyPriorityCityGuide(template,'/blog/example')).toBe(template);
    expect(applyPriorityCityGuide(template,'/cancel-solar-contract/austin-tx')).toBe(template);
    expect(applyPriorityCityGuide(template,'/cancel-solar-contract/boston-ma')).toBe(template);
    const recovery=template.replace('class="seo-prerender"','class="seo-prerender" data-recovery-published="true"');
    expect(applyPriorityCityGuide(recovery,'/cancel-solar-contract/phoenix-az')).toBe(recovery);
    expect(getPageMetaKeywords('/constructor')).toBeUndefined();
  });
  it('keeps the approved city hero image when the guide body is rebuilt',()=>{
    // The shell emits the hero as a <figure>. This transform empties and rebuilds
    // the guide body, which previously discarded that figure and reverted the
    // crawler-visible page to text only.
    const hero='<figure><img src="https://breakyoursolarcontract.com/manus-storage/city-hero-phoenix-az-v2_b3f1cf97.png" alt="Solar contract help for homeowners in Phoenix, AZ" loading="eager" decoding="async"></figure>';
    const withHero=template.replace('<h1>Old</h1>',`<h1>Old</h1>${hero}`);
    const result=applyPriorityCityGuide(withHero,'/cancel-solar-contract/phoenix-az');
    const $=cheerio.load(result);
    expect($('main img')).toHaveLength(1);
    expect($('main img').attr('src')).toContain('city-hero-phoenix-az');
    expect($('main img').attr('alt')).toBeTruthy();
    // The rebuild must still leave exactly one h1 and one guide container.
    expect($('h1')).toHaveLength(1);
    expect($('[data-priority-city-guide]')).toHaveLength(1);
  });
  it('bakes keywords, answers and matching FAQ data into the static city build',async()=>{
    // @ts-expect-error Static build intentionally uses plain ESM.
    const renderer=await import('../scripts/prerender.mjs');
    const {cityEntries}=await renderer.loadData();const map=renderer.buildMetaMap(cityEntries,[],[],{});
    for(const path of PRIORITY_CITY_PATHS){
      const data=getPriorityCityContent(path)!;const $=cheerio.load(renderer.buildShellHtml(map[path],'app.js','app.css',path));
      expect($('meta[name="keywords"]').attr('content')).toBe(getPageMetaKeywords(path));
      expect($('title').text()).toBe(data.title);expect($('main').text()).toContain(data.localNote);
      const schema=JSON.parse($('script[type="application/ld+json"]').text()).find((item:any)=>item['@type']==='FAQPage');
      expect(schema.mainEntity.map((q:any)=>q.name)).toEqual(priorityCityFaqItems(data).map(item=>item.q));
    }
    const source=fs.readFileSync('client/src/pages/CityPage.tsx','utf8');expect(source).toContain('getPriorityCityContent');
  });
});
