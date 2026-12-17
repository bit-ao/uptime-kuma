const NotificationProvider = require("./notification-provider");
const axios = require("axios");

class TelcoSms extends NotificationProvider {
    name = "telcosms";

    /**
     * @inheritdoc
     */
    async send(notification, msg, monitorJSON = null, heartbeatJSON = null) {
        const okMsg = "Sent Successfully.";

        const baseUrl = String(notification.telcosmsUrl || "").trim();
        if (!baseUrl) {
            throw new Error("TelcoSms: base URL is required");
        }

        const apiKey = String(notification.telcosmsKey || "").trim();
        if (!apiKey) {
            throw new Error("TelcoSms: key is required");
        }

        const phones = String(notification.telcosmsPhones || "")
            .split(/[,;\n]/)
            .map((phone) => phone.trim())
            .filter(Boolean);
        if (phones.length === 0) {
            throw new Error("TelcoSms: at least one phone number is required");
        }

        const endpoint = new URL(baseUrl);
        endpoint.searchParams.set("key", apiKey);

        const config = this.getAxiosConfigWithProxy({
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
        });

        try {
            for (const phone of phones) {
                await axios.post(endpoint.toString(), { phone, message: msg }, config);
            }
            return okMsg;
        } catch (error) {
            this.throwGeneralAxiosError(error);
        }
    }
}

module.exports = TelcoSms;
