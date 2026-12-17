const NotificationProvider = require("./notification-provider");
const axios = require("axios");

class TelcoSms extends NotificationProvider {
    name = "telcosms";

    /**
     * Normalise a recipient entry into a WhatsApp JID.
     * Raw digits become `<digits>@s.whatsapp.net`; entries already
     * containing "@" are passed through unchanged (so group JIDs like
     * `<id>@g.us` work).
     * @param {string} raw Recipient as typed by user
     * @returns {string|null} JID, or null if entry is empty
     */
    static toJID(raw) {
        const trimmed = (raw || "").trim();
        if (!trimmed) {
            return null;
        }
        if (trimmed.includes("@")) {
            return trimmed;
        }
        const digits = trimmed.replace(/[^0-9]/g, "");
        if (!digits) {
            return null;
        }
        return digits + "@s.whatsapp.net";
    }

    /**
     * @inheritdoc
     */
    async send(notification, msg, monitorJSON = null, heartbeatJSON = null) {
        const okMsg = "Sent started.";

        const baseUrl = (notification.url || "")
        if (!baseUrl) {
            throw new Error("TelcoSms: base URL is required");
        }

        const apiKey = (notification.key || "")
        if (!apiKey) {
            throw new Error("TelcoSms: key is required");
        }


        const endpoint = baseUrl + `?key=${apiKey}`;

        let phones = (notification.phones || "")
        phones = phones.split(",")

        if (phones.length === 0) {
            throw new Error("TelcoSms: you need one phone number");
        }


        const headers = {
            Accept: "application/json",
            "Content-Type": "application/json",
        };


        let config = { headers };

        config = this.getAxiosConfigWithProxy(config);

        try {
            for (const phone of phones) {
                await axios.post(endpoint, {
                    phone,
                    message: msg,
                }, config);
            }
            return okMsg;
        } catch (error) {
            this.throwGeneralAxiosError(error);
        }
    }
}

module.exports = TelcoSms;
