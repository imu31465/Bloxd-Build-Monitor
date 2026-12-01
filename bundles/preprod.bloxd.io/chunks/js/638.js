export const id = 638;
export const ids = [638];
export const modules = {
  55028: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      installImageBitmapTextureLoader: () => zF
    });
    var HF = pF(42691),
      oF = pF(55030),
      vF = pF(4744);

    function WF(FF, jF) {
      if ("string" === typeof FF) {
        const pF = (0, vF.j)(FF);
        return pF ? new Blob([(0, vF.c)(pF.base64)], {
          type: pF.mimeType || jF
        }) : null
      }
      return FF instanceof Blob ? FF : new Blob([FF], {
        type: jF
      })
    }
    const tF = function(FF, jF, pF, HF) {
      let vF, tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        KF = arguments.length > 5 ? arguments[5] : void 0,
        zF = arguments.length > 6 ? arguments[6] : void 0;
      try {
        vF = WF(FF, tF)
      } catch {
        vF = null
      }
      return vF ? (createImageBitmap(vF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...KF
      }).then((FF => {
        jF(FF)
      }), (() => {
        (0, oF.e)(FF, jF, pF, HF, tF, KF, zF)
      })), null) : (0, oF.e)(FF, jF, pF, HF, tF, KF, zF)
    };
    let KF = "idle";

    function zF() {
      "idle" === KF && "function" === typeof createImageBitmap && (KF = "pending", async function() {
        const FF = document.createElement("canvas");
        FF.width = 1, FF.height = 2;
        const jF = FF.getContext("2d");
        if (!jF) throw new Error("2d context unavailable");
        jF.fillStyle = "#f00", jF.fillRect(0, 0, 1, 1), jF.fillStyle = "#0f0", jF.fillRect(0, 1, 1, 1);
        const pF = WF(FF.toDataURL(), "");
        if (!pF) throw new Error("toDataURL did not produce a base64 data URL");
        const HF = await createImageBitmap(pF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        jF.drawImage(HF, 0, 0);
        const oF = jF.getImageData(0, 0, 1, 1).data;
        return oF[1] > oF[0]
      }().catch((() => (KF = "idle", !1))).then((FF => {
        "pending" === KF && (KF = "concluded"), FF && (HF.d.loadImage = tF)
      })))
    }
  },
  55030: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.j,
      e: () => HF.u
    });
    var HF = pF(42853);
    (0, HF.B)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);