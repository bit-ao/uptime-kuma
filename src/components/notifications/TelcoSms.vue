<template>
    <div class="mb-3">
        <label for="TelcoSms-url" class="form-label">{{ $t("Base URL") }}</label>
        <input
            id="TelcoSms-url"
            v-model="$parent.notification.url"
            type="url"
            placeholder="https://www.TelcoSms.co.ao/send_message"
            pattern="https?://.+"
            class="form-control"
            required
        />
        <div class="form-text">TelcoSms API URL</div>
    </div>

    <div class="col-md-6 mb-3">
        <label for="TelcoSms-key" class="form-label">{{ $t("Key") }}</label>
        <input
            id="TelcoSms-key"
            v-model="$parent.notification.key"
            type="text"
            autocomplete="off"
            class="form-control"
        />
    </div>

    <div class="mb-3">
        <label for="TelcoSms-phones" class="form-label">{{ $t("phones") }}</label>
        <textarea
            id="TelcoSms-phones"
            v-model="$parent.notification.phones"
            class="form-control"
            placeholder="9xxxxxxxx"
            required
        ></textarea>
        <div class="form-text">Contactos separados por ,</div>
    </div>
</template>

<script>
sexport default {
    components: {
    },
};
</script>

<style lang="scss" scoped>
textarea {
    min-height: 100px;
    font-family: monospace;
}
</style>
