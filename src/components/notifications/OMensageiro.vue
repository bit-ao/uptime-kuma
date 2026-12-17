<template>
    <div class="mb-3">
        <label for="omensageiro-url" class="form-label">Endereço da API</label>
        <input
            id="omensageiro-url"
            v-model="$parent.notification.omensageiroUrl"
            type="url"
            placeholder="https://api.omensageiro.ao/api/v1"
            pattern="https?://.+"
            class="form-control"
            required
        />
        <div class="form-text">Endereço base da API de envio, terminado em <code>/api/v1</code>.</div>
    </div>

    <div class="mb-3">
        <label for="omensageiro-key" class="form-label">Chave de API</label>
        <HiddenInput
            id="omensageiro-key"
            v-model="$parent.notification.omensageiroApiKey"
            :required="true"
            autocomplete="new-password"
        />
        <div class="form-text">Chave <code>bmsg_…</code> criada no portal d'O Mensageiro.</div>
    </div>

    <div class="mb-3">
        <label for="omensageiro-sender" class="form-label">Originador</label>
        <input
            id="omensageiro-sender"
            v-model="$parent.notification.omensageiroSender"
            type="text"
            maxlength="20"
            autocomplete="off"
            class="form-control"
        />
        <div class="form-text">Opcional. Sem ele, sai pelo originador por omissão da conta.</div>
    </div>

    <div class="mb-3">
        <label for="omensageiro-recipients" class="form-label">Números</label>
        <textarea
            id="omensageiro-recipients"
            v-model="$parent.notification.omensageiroRecipients"
            class="form-control"
            rows="3"
            placeholder="923000000"
            required
        ></textarea>
        <div class="form-text">Um por linha, ou separados por vírgulas. Aceita 923000000 ou +244923000000.</div>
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
