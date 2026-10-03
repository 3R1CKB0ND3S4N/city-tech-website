import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSEO } from '../src/config/seo';
import { navigationEvent, safePage, serviceEvent } from '../src/lib/analytics';
import { site } from '../src/config/site';
test('indexing requires an explicit final origin and opt-in; previews stay private to crawlers', () => {
  for (const env of [{}, {SITE_URL:'https://demo.vercel.app',ALLOW_INDEXING:'true'}, {SITE_URL:'https://example.org',ALLOW_INDEXING:'true',VERCEL_ENV:'preview'}, {SITE_URL:'https://example.org'}, {SITE_URL:'https://user:pass@example.org',ALLOW_INDEXING:'true'}]) assert.equal(resolveSEO(env).index,false);
  assert.equal(resolveSEO({SITE_URL:'https://example.org',ALLOW_INDEXING:'true',VERCEL_ENV:'production'}).index,true);
  assert.equal(resolveSEO({SITE_URL:'https://example.org/?private=1'}).url?.href,'https://example.org/');
});
test('conversion events preserve destinations and never return personal URL data', () => {
  assert.equal(site.contact.email,'ericksilvabondesan@gmail.com');
  assert.equal(new URL(site.contact.whatsapp).pathname,'/5512988618420');
  assert.equal(navigationEvent(site.contact.whatsapp,'https://example.org'),'whatsapp_click');
  assert.equal(navigationEvent('mailto:'+site.contact.email,'https://example.org'),'email_click');
  assert.equal(navigationEvent('/digital?name=private','https://example.org'),'explore_digital');
  assert.equal(navigationEvent('https://external.org/digital','https://example.org'),undefined);
  assert.equal(safePage('/not-public?name=private'),'/');
  assert.deepEqual(serviceEvent('sites'),{service_name:'sites'});
  assert.equal(serviceEvent('visitor@example.org'),undefined);
});
