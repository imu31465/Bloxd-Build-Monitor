export const id = 657;
export const ids = [657];
export const modules = {
  56716: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      installImageBitmapTextureLoader: () => dU
    });
    var tU = FU(43654),
      aU = FU(56723),
      gU = FU(5196);

    function pU(UU, uU) {
      if ("string" === typeof UU) {
        const FU = (0, gU.k)(UU);
        return FU ? new Blob([(0, gU.d)(FU.base64)], {
          type: FU.mimeType || uU
        }) : null
      }
      return UU instanceof Blob ? UU : new Blob([UU], {
        type: uU
      })
    }
    const nU = function(UU, uU, FU, tU) {
      let gU, nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        NU = arguments.length > 5 ? arguments[5] : void 0,
        dU = arguments.length > 6 ? arguments[6] : void 0;
      try {
        gU = pU(UU, nU)
      } catch {
        gU = null
      }
      return gU ? (createImageBitmap(gU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...NU
      }).then((UU => {
        uU(UU)
      }), (() => {
        (0, aU.d)(UU, uU, FU, tU, nU, NU, dU)
      })), null) : (0, aU.d)(UU, uU, FU, tU, nU, NU, dU)
    };
    let NU = "idle";

    function dU() {
      "idle" === NU && "function" === typeof createImageBitmap && (NU = "pending", async function() {
        const UU = document.createElement("canvas");
        UU.width = 1, UU.height = 2;
        const uU = UU.getContext("2d");
        if (!uU) throw new Error("2d context unavailable");
        uU.fillStyle = "#f00", uU.fillRect(0, 0, 1, 1), uU.fillStyle = "#0f0", uU.fillRect(0, 1, 1, 1);
        const FU = pU(UU.toDataURL(), "");
        if (!FU) throw new Error("toDataURL did not produce a base64 data URL");
        const tU = await createImageBitmap(FU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        uU.drawImage(tU, 0, 0);
        const aU = uU.getImageData(0, 0, 1, 1).data;
        return aU[1] > aU[0]
      }().catch((() => (NU = "idle", !1))).then((UU => {
        "pending" === NU && (NU = "concluded"), UU && (tU.c.loadImage = nU)
      })))
    }
  },
  56723: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.g,
      d: () => tU.o
    });
    var tU = FU(43811);
    (0, tU.t)()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);