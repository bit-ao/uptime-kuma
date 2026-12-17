const { DOWN, UP } = require("../../src/util");

const DEFAULTS = {
    down: "[EM BAIXO] {{monitor}}: {{message}} ({{time}})",
    up: "[RECUPERADO] {{monitor}} voltou a responder ({{time}})",
};

const SAMPLE = {
    monitor: "Monitor de teste",
    message: "Mensagem de teste",
    status: "Em baixo",
    url: "https://exemplo.ao",
    ping: "120",
    type: "http",
};

/**
 * Render the text of a monitor event from the templates stored in the
 * notification (templateDown, templateUp), with {{variable}} markers.
 * Without a monitor (test message) the down template is rendered with
 * sample values.
 * @param {object} notification Notification settings
 * @param {string} msg Default Uptime Kuma message
 * @param {?object} monitorJSON Monitor details
 * @param {?object} heartbeatJSON Heartbeat details
 * @returns {string} Text to send
 */
function renderMessage(notification, msg, monitorJSON, heartbeatJSON) {
    if (!monitorJSON || !heartbeatJSON) {
        if (!notification.templateDown) {
            return String(msg);
        }
        return fill(notification.templateDown, { ...SAMPLE, time: new Date().toLocaleString("pt-PT") });
    }

    let template = null;
    if (heartbeatJSON.status === DOWN) {
        template = notification.templateDown || DEFAULTS.down;
    } else if (heartbeatJSON.status === UP) {
        template = notification.templateUp || DEFAULTS.up;
    }
    if (!template) {
        return String(msg);
    }

    return fill(template, {
        monitor: monitorJSON.name,
        message: heartbeatJSON.msg || "sem resposta",
        status: heartbeatJSON.status === DOWN ? "Em baixo" : "Operacional",
        time: heartbeatJSON.localDateTime || heartbeatJSON.time || "",
        url: monitorJSON.url || monitorJSON.hostname || "",
        ping: heartbeatJSON.ping ?? "",
        type: monitorJSON.type || "",
    });
}

/**
 * @param {string} template Text with {{variable}} markers
 * @param {object} values Values by variable
 * @returns {string} Rendered text
 */
function fill(template, values) {
    return String(template).replace(/\{\{\s*(\w+)\s*\}\}/g, (all, key) => (key in values ? String(values[key] ?? "") : all));
}

module.exports = { renderMessage, DEFAULTS };
