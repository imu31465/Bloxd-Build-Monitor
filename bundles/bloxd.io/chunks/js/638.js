export const id = 638;
export const ids = [638];
export const modules = {
  55307: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      installImageBitmapTextureLoader: () => ge
    });
    var Be = Pe(42889),
      fe = Pe(55312),
      Ee = Pe(4656);

    function Ne(ee, Me) {
      if ("string" === typeof ee) {
        const Pe = (0, Ee.h)(ee);
        return Pe ? new Blob([(0, Ee.c)(Pe.base64)], {
          type: Pe.mimeType || Me
        }) : null
      }
      return ee instanceof Blob ? ee : new Blob([ee], {
        type: Me
      })
    }
    const Qe = function(ee, Me, Pe, Be) {
      let Ee, Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Fe = arguments.length > 5 ? arguments[5] : void 0,
        ge = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Ee = Ne(ee, Qe)
      } catch {
        Ee = null
      }
      return Ee ? (createImageBitmap(Ee, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Fe
      }).then((ee => {
        Me(ee)
      }), (() => {
        (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
      })), null) : (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
    };
    let Fe = "idle";

    function ge() {
      "idle" === Fe && "function" === typeof createImageBitmap && (Fe = "pending", async function() {
        const ee = document.createElement("canvas");
        ee.width = 1, ee.height = 2;
        const Me = ee.getContext("2d");
        if (!Me) throw new Error("2d context unavailable");
        Me.fillStyle = "#f00", Me.fillRect(0, 0, 1, 1), Me.fillStyle = "#0f0", Me.fillRect(0, 1, 1, 1);
        const Pe = Ne(ee.toDataURL(), "");
        if (!Pe) throw new Error("toDataURL did not produce a base64 data URL");
        const Be = await createImageBitmap(Pe, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Me.drawImage(Be, 0, 0);
        const fe = Me.getImageData(0, 0, 1, 1).data;
        return fe[1] > fe[0]
      }().catch((() => (Fe = "idle", !1))).then((ee => {
        "pending" === Fe && (Fe = "concluded"), ee && (Be.e.loadImage = Qe)
      })))
    }
  },
  55312: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be.i,
      e: () => Be.n
    });
    var Be = Pe(43056);
    (0, Be.r)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);