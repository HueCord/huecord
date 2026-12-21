export const Setting = {
    Admin: 'HueCordAdmin',
    AdminUsers: 'HueCordAdminUsers',
    AdminUser: 'HueCordAdminUser',
    AdminTeam: 'HueCordAdminTeam',
    AdminAudit: 'HueCordAdminAudit',
    AdminBadges: 'HueCordAdminBadges',
    AdminNotices: 'HueCordAdminNotices',
} as const

export const RouteNames = {
    [Setting.Admin]: 'Administração',
    [Setting.AdminUsers]: 'Usuários do HueCord',
    [Setting.AdminUser]: 'Usuário do HueCord',
    [Setting.AdminTeam]: 'Equipe do HueCord',
    [Setting.AdminAudit]: 'Registro de ações',
    [Setting.AdminBadges]: 'Badges do HueCord',
    [Setting.AdminNotices]: 'Avisos do HueCord',
} as const
