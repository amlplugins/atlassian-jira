/**
 * @amlplugins/atlassian-jira
 *
 * Thin namespaced re-export of the native jira.js SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Jira Cloud REST API v3 — issues, projects, boards, sprints, workflows, fields, users.
 */

import * as _sdk from "jira.js";
export * from "jira.js";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "atlassian-jwt";
export * as secondary from "atlassian-jwt";
export { _secondary };
