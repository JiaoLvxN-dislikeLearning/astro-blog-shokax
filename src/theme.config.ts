import { defineConfig } from "./toolkit/themeConfig";

export default defineConfig({
    siteName: "JiaoLvxN's Blog",
    locale: "zh-CN",
    brand: {
        title: "JiaoLvxN",
        subtitle: "No game No life",
        logo: "✨",
    },
    sidebar: {
        author: "JiaoLvxN",
        description: "宅",
        social: {
            github: {
                url: "https://github.com/JiaoLvxN-dislikeLearning",
                icon: "i-ri-github-fill",
            },
            discord: {
                url: "https://discordapp.com/users/1381515895918039153",
                icon: "i-ri-discord-fill",
            },
            bluesky: {
                url: "https://bsky.app/profile/jiaolvxn.bsky.social",
                icon: "i-ri-bluesky-fill",
            },
        },
    },
    home: {
        pageSize: 8,
        selectedCategories: [],
    },
    footer: {
        since: 2026,
        count: true,
        powered: true,
        icp: {enable: false},
    },
    widgets: {
        randomPosts: true,
    },
    copyright: {
        license: "CC-BY-NC-SA-4.0",
        show: false,
    },
    layout: {
        mode: "three-column",
        rightSidebar: {
        randomPosts: false, 
        search:false,
        tagCloud:false,
        order: ["announcement","recentMoments","calendar"],
        },
    },
    friends: {
            url: "https://blog.jiaolvxn.dpdns.org/",
            title: "JiaoLvxN's Blog",
            desc: "JiaoLvxN的个人博客",
            author: "JiaoLvxN",
            links: [
            {
                url: "https://dash.cloudflare.com/",
                title: "Cloudflare",
                desc: "赛博义父",
                author: "Matthew Prince",
                avatar: "https://s41.ax1x.com/2026/12/27/puAg5cR.webp",
            },
            {
                url: "https://www.nodeloc.com/",
                title: "NodeLoc",
                desc: "IT&杂谈社区",
                author: "nodeloc",
                avatar: "https://s41.ax1x.com/2026/12/27/puAg439.webp",
            },
            {
                url: "https://www.yabaka.cyou/",
                title: "yabaka.cyou",
                desc: "運命に任せて",
                author: "やばか",
                avatar: "https://s41.ax1x.com/2026/12/27/puAgh9J.webp",
            },
            ],
    },
    nyxPlayer: {
        enable: true,
        urls: [
        {
            name: "ichika Nito前卫电吉他指弹",
            url: "https://music.163.com/#/playlist?id=12717030189",
        },
        ],
    },
    comments: {
        enable: true,
        waline: {
        serverURL: "https://waline-netlify-jiaolvxn.netlify.app/.netlify/functions/comment",
        dark: "auto",
        },
    },
    cover: {
        enable: true,
        preload: true,
        advancedCarousel: true, 
        coverUrls: [],
    },
});
