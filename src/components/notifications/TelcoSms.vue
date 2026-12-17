<template>
    <div class="mb-3">
        <label for="telcosms-url" class="form-label">URL da API</label>
        <input
            id="telcosms-url"
            v-model="$parent.notification.telcosmsUrl"
            type="url"
            placeholder="https://www.telcosms.co.ao/send_message"
            pattern="https?://.+"
            class="form-control"
            required
        />
    </div>

    <div class="mb-3">
        <label for="telcosms-key" class="form-label">Chave</label>
        <HiddenInput
            id="telcosms-key"
            v-model="$parent.notification.telcosmsKey"
            :required="true"
            autocomplete="new-password"
        />
    </div>

    <div class="mb-3">
        <label for="telcosms-phones" class="form-label">Telefones</label>
        <textarea
            id="telcosms-phones"
            v-model="$parent.notification.telcosmsPhones"
            class="form-control"
            placeholder="9xxxxxxxx, 9xxxxxxxx"
            required
        ></textarea>
        <div class="form-text">Um por linha ou separados por vírgula.</div>
    </div>
</template>

<script>
import HiddenInput from "../HiddenInput.vue";

export default {
    components: {
        HiddenInput,
    },
};
</script>

<style lang="scss" scoped>
textarea {
    min-height: 100px;
    font-family: monospace;
}
</style>
