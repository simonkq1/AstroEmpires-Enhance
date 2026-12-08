import { createApp, h } from 'vue';
import Button from 'primevue/button';
import PrimeVue from 'primevue/config';
import { language, t } from '../i18n.ts';
import styles from './fleet-toolbar.css?inline';
import { setPrimeVueStyleRoot } from './primevue-style.ts';
import type { Server } from '../server.ts';

const panelId = 'astro-empires-ranking-actions';

export function mountRankingActions(server: Server): void {
    if (document.getElementById(panelId)) return;
    const player = location.pathname === '/profile.aspx';
    const id = new URLSearchParams(location.search).get(player ? 'player' : 'guild') ?? '';
    if (!/^[1-9]\d*$/.test(id)) return;
    const actions = document.querySelector('.profile-anchor')?.nextElementSibling;
    if (actions?.tagName !== 'CENTER' || !actions.querySelector('a.btn-action')) return;

    const host = document.createElement('div');
    host.id = panelId;
    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = styles;
    const container = document.createElement('div');
    container.className = 'toolbar';
    shadow.append(style, container);
    actions.after(host);
    setPrimeVueStyleRoot(shadow);

    createApp({
        render: () => h('div', { class: 'actions' }, [h(Button, {
            label: t('rankings'), type: 'button', class: 'action',
            onClick: () => {
                const locale = language.value === 'en' ? 'en' : 'zh';
                const kind = player ? 'players' : 'guilds';
                window.open(`https://aebits.win/${locale}/rankings/${server}/${kind}/${id}`, '_blank', 'noopener,noreferrer');
            },
        })]),
    }).use(PrimeVue, { unstyled: true, ripple: false }).mount(container);
}
