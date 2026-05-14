exports.getInitAppData = () => {
    const services = {
        service_info: [
            {
                title: 'User Management',
                icon: 'fas fa-users',
                router: '/users',
            },
            {
                title: 'Authentication',
                icon: 'fas fa-lock',
                router: '/auth',
            },
            {
                title: 'Dashboard',
                icon: 'fas fa-tachometer-alt',
                router: '/dashboard',
            },
            {
                title: 'Settings',
                icon: 'fas fa-cog',
                router: '/settings',
            }
        ],
        support_info: [
            {
                title: 'Help Center',
                icon: 'fas fa-question-circle',
                router: '/support/help'
            },
            {
                title: 'Contact Us',
                icon: 'fas fa-envelope',
                router: '/support/contact'
            },
            {
                title: 'FAQ',
                icon: 'fas fa-question',
                router: '/faq'
            },
            {
                title: 'Tutorials',
                icon: 'fas fa-book',
                router: '/tutorials'
            }
        ]
    };

    return services;
};