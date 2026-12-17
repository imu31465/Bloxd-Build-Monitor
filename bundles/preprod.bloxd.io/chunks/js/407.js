export const id = 407;
export const ids = [407];
export const modules = {
  66421: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      installImageBitmapTextureLoader: () => aO
    });
    var TO = MO(43065),
      SO = MO(43263);
    (0, SO.u)();
    var HO = MO(6120);

    function IO(OO, DO) {
      if ("string" === typeof OO) {
        const MO = (0, HO.l)(OO);
        return MO ? new Blob([(0, HO.e)(MO.base64)], {
          type: MO.mimeType || DO
        }) : null
      }
      return OO instanceof Blob ? OO : new Blob([OO], {
        type: DO
      })
    }
    const uO = function(OO, DO, MO, TO) {
      let HO, uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        kO = arguments.length > 5 ? arguments[5] : void 0,
        aO = arguments.length > 6 ? arguments[6] : void 0;
      try {
        HO = IO(OO, uO)
      } catch {
        HO = null
      }
      return HO ? (createImageBitmap(HO, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...kO
      }).then((OO => {
        DO(OO)
      }), (() => {
        (0, SO.p)(OO, DO, MO, TO, uO, kO, aO)
      })), null) : (0, SO.p)(OO, DO, MO, TO, uO, kO, aO)
    };
    let kO = "idle";

    function aO() {
      "idle" === kO && "function" === typeof createImageBitmap && (kO = "pending", async function() {
        const OO = document.createElement("canvas");
        OO.width = 1, OO.height = 2;
        const DO = OO.getContext("2d");
        if (!DO) throw new Error("2d context unavailable");
        DO.fillStyle = "#f00", DO.fillRect(0, 0, 1, 1), DO.fillStyle = "#0f0", DO.fillRect(0, 1, 1, 1);
        const MO = IO(OO.toDataURL(), "");
        if (!MO) throw new Error("toDataURL did not produce a base64 data URL");
        const TO = await createImageBitmap(MO, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        DO.drawImage(TO, 0, 0);
        const SO = DO.getImageData(0, 0, 1, 1).data;
        return SO[1] > SO[0]
      }().catch((() => (kO = "idle", !1))).then((OO => {
        "pending" === kO && (kO = "concluded"), OO && (TO.e.loadImage = uO)
      })))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);