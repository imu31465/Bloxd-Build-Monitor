export const id = 640;
export const ids = [640];
export const modules = {
  55417: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      installImageBitmapTextureLoader: () => jV
    });
    var tV = PV(43212),
      pV = PV(55422),
      fV = PV(5034);

    function IV(VV, XV) {
      if ("string" === typeof VV) {
        const PV = (0, fV.n)(VV);
        return PV ? new Blob([(0, fV.e)(PV.base64)], {
          type: PV.mimeType || XV
        }) : null
      }
      return VV instanceof Blob ? VV : new Blob([VV], {
        type: XV
      })
    }
    const SV = function(VV, XV, PV, tV) {
      let fV, SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        gV = arguments.length > 5 ? arguments[5] : void 0,
        jV = arguments.length > 6 ? arguments[6] : void 0;
      try {
        fV = IV(VV, SV)
      } catch {
        fV = null
      }
      return fV ? (createImageBitmap(fV, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...gV
      }).then((VV => {
        XV(VV)
      }), (() => {
        (0, pV.f)(VV, XV, PV, tV, SV, gV, jV)
      })), null) : (0, pV.f)(VV, XV, PV, tV, SV, gV, jV)
    };
    let gV = "idle";

    function jV() {
      "idle" === gV && "function" === typeof createImageBitmap && (gV = "pending", async function() {
        const VV = document.createElement("canvas");
        VV.width = 1, VV.height = 2;
        const XV = VV.getContext("2d");
        if (!XV) throw new Error("2d context unavailable");
        XV.fillStyle = "#f00", XV.fillRect(0, 0, 1, 1), XV.fillStyle = "#0f0", XV.fillRect(0, 1, 1, 1);
        const PV = IV(VV.toDataURL(), "");
        if (!PV) throw new Error("toDataURL did not produce a base64 data URL");
        const tV = await createImageBitmap(PV, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        XV.drawImage(tV, 0, 0);
        const pV = XV.getImageData(0, 0, 1, 1).data;
        return pV[1] > pV[0]
      }().catch((() => (gV = "idle", !1))).then((VV => {
        "pending" === gV && (gV = "concluded"), VV && (tV.d.loadImage = SV)
      })))
    }
  },
  55422: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.h,
      f: () => tV.o
    });
    var tV = PV(43377);
    (0, tV.s)()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);