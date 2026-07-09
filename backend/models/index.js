import User from "./User.js";
import Category from "./Category.js";
import Issue from "./Issue.js";
import Notification from "./Notification.js";

/*
========================================
User -> Issue
========================================
*/

User.hasMany(Issue, {
    foreignKey: "reported_by",
    as: "reportedIssues"
});

Issue.belongsTo(User, {
    foreignKey: "reported_by",
    as: "reporter"
});

/*
========================================
Admin -> Assigned Issues
========================================
*/

User.hasMany(Issue, {
    foreignKey: "assigned_to",
    as: "assignedIssues"
});

Issue.belongsTo(User, {
    foreignKey: "assigned_to",
    as: "assignedAdmin"
});

/*
========================================
Category -> Issue
========================================
*/

Category.hasMany(Issue, {
    foreignKey: "category_id",
    as: "issues"
});

Issue.belongsTo(Category, {
    foreignKey: "category_id",
    as: "category"
});

/*
========================================
User -> Notification
========================================
*/

User.hasMany(Notification, {
    foreignKey: "user_id",
    as: "notifications"
});

Notification.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});

export {
    User,
    Category,
    Issue,
    Notification
};