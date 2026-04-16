import { supabase } from './supabase';

let sessionId: string | null = null;

const getSessionId = (): string => {
  if (sessionId) return sessionId;

  sessionId = localStorage.getItem('ff_session_id');

  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    localStorage.setItem('ff_session_id', sessionId);
  }

  return sessionId;
};

const updateSession = async () => {
  const sid = getSessionId();

  const { data: existing } = await supabase
    .from('sessions')
    .select('id')
    .eq('session_id', sid)
    .maybeSingle();

  if (!existing) {
    await supabase
      .from('sessions')
      .insert({
        session_id: sid,
        first_seen: new Date().toISOString(),
        last_seen: new Date().toISOString(),
        total_page_views: 0,
        total_resource_interactions: 0,
      });
  } else {
    await supabase
      .from('sessions')
      .update({ last_seen: new Date().toISOString() })
      .eq('session_id', sid);
  }
};

export const trackPageView = async (pagePath: string, product?: string) => {
  const sid = getSessionId();

  await Promise.all([
    supabase.from('page_views').insert({
      session_id: sid,
      page_path: pagePath,
      product: product || null,
      referrer: document.referrer || null,
      viewed_at: new Date().toISOString(),
    }),
    updateSession(),
    supabase
      .from('sessions')
      .update({
        total_page_views: supabase.rpc('increment', { x: 1 }) as any
      })
      .eq('session_id', sid),
  ]);
};

export const trackResourceInteraction = async (
  resourceName: string,
  resourceType: string,
  product: string,
  section: string,
  action: string = 'view'
) => {
  const sid = getSessionId();

  await Promise.all([
    supabase.from('resource_interactions').insert({
      session_id: sid,
      resource_name: resourceName,
      resource_type: resourceType,
      product,
      section,
      action,
      interacted_at: new Date().toISOString(),
    }),
    supabase
      .from('sessions')
      .update({
        total_resource_interactions: supabase.rpc('increment', { x: 1 }) as any
      })
      .eq('session_id', sid),
  ]);
};

export const trackProductInquiry = async (productId: string) => {
  const sid = getSessionId();

  await supabase.from('resource_interactions').insert({
    session_id: sid,
    resource_name: `${productId} Inquiry`,
    resource_type: 'Inquiry',
    product: productId,
    section: 'Products',
    action: 'inquire',
    interacted_at: new Date().toISOString(),
  });
};

export const trackEvent = async (eventName: string, eventData?: Record<string, any>) => {
  const sid = getSessionId();

  await supabase.from('resource_interactions').insert({
    session_id: sid,
    resource_name: eventName,
    resource_type: 'Event',
    product: eventData?.product || null,
    section: eventData?.section || 'Setup',
    action: eventName,
    interacted_at: new Date().toISOString(),
  });
};
