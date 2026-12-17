const NotificationProvider = require("./notification-provider");
const axios = require("axios");
const { renderMessage } = require("./message-template");

class OMensageiro extends NotificationProvider {
    name = "omensageiro";

    /**
     * Split the recipient list typed by the user.
     * @param {string} raw Numbers separated by commas, semicolons or new lines
     * @returns {string[]} Trimmed, non-empty numbers
     */
    static recipients(raw) {
        return String(raw || "")
            .split(/[\n,;]+/)
            .map((n) => n.trim())
            .filter((n) => n.length > 0);
    }

    /**
     * @inheritdoc
     */
    async send(notification, msg, monitorJSON = null, heartbeatJSON = null) {
        const okMsg = "Sent Successfully.";

        const rootUrl = String(notification.omensageiroUrl || "").trim().replace(/\/+$/, "");
        const baseUrl = !rootUrl || /\/api\/v\d+$/.test(rootUrl) ? rootUrl : `${rootUrl}/api/v1`;
        const apiKey = String(notification.omensageiroApiKey || "").trim();
        const sender = String(notification.omensageiroSender || "").trim();
        const recipients = OMensageiro.recipients(notification.omensageiroRecipients);

        if (!baseUrl) {
            throw new Error("O Mensageiro: falta o endereço da API.");
        }
        if (!apiKey) {
            throw new Error("O Mensageiro: falta a chave de API.");
        }
        if (recipients.length === 0) {
            throw new Error("O Mensageiro: indique pelo menos um número.");
        }

        const body = renderMessage(notification, msg, monitorJSON, heartbeatJSON).slice(0, 1530);
        const eventKey = heartbeatJSON
            ? `kuma-${monitorJSON?.id ?? "x"}-${heartbeatJSON.status}-${heartbeatJSON.time}`
            : null;

        let config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
            timeout: 15000,
        };
        config = this.getAxiosConfigWithProxy(config);

        const failures = [];

        for (const to of recipients) {
            const payload = { to, body };
            if (sender) {
                payload.from = sender;
            }
            if (eventKey) {
                payload.transaction_id = `${eventKey}-${to}`.replace(/[^A-Za-z0-9_.:-]/g, "").slice(0, 64);
            }

            try {
                await axios.post(`${baseUrl}/messages`, payload, config);
            } catch (error) {
                const detail = error.response?.data?.message || error.response?.data?.code || error.message;
                failures.push(`${to}: ${detail}`);
            }
        }

        if (failures.length === recipients.length) {
            this.throwGeneralAxiosError(new Error(`O Mensageiro: nenhum envio aceite. ${failures.join("; ")}`));
        }

        return failures.length ? `${okMsg} Falharam: ${failures.join("; ")}` : okMsg;
    }
}

module.exports = OMensageiro;
