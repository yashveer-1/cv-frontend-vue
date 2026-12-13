import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { createPinia, setActivePinia } from "pinia";
import vuetify from "#/plugins/vuetify";
import i18n from "#/locales/i18n";
import HexBinDec from "./HexBinDec.vue";
import { useState } from "#/store/SimulatorStore/state";

describe("HexBinDec dialog", () => {
  let pinia: ReturnType<typeof createPinia>;

  beforeEach(() => {
    pinia = createPinia();
    setActivePinia(pinia);
    document.body.innerHTML = "";
  });

  it("renders only a single v-dialog and unique input IDs when opened", async () => {
    const simulatorState = useState();

    const wrapper = mount(HexBinDec, {
      attachTo: document.body,
      global: { plugins: [pinia, vuetify, i18n] },
    });
    simulatorState.dialogBox.hex_bin_dec_converter_dialog = true;
    await nextTick();

    expect(document.body.querySelectorAll(".v-dialog")).toHaveLength(1);
    expect(document.body.querySelectorAll("#decimalInput")).toHaveLength(1);
    expect(document.body.querySelectorAll("#binaryInput")).toHaveLength(1);
    expect(document.body.querySelectorAll("#octalInput")).toHaveLength(1);
    expect(document.body.querySelectorAll("#hexInput")).toHaveLength(1);
    expect(document.body.querySelectorAll("#bcdInput")).toHaveLength(1);

    wrapper.unmount();
  });
});
