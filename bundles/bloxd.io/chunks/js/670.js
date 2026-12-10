export const id = 670;
export const ids = [670];
export const modules = {
  57870: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      installImageBitmapTextureLoader: () => FN
    });
    var tN = eN(44656),
      ON = eN(57879),
      VN = eN(5676);

    function uN(NN, nN) {
      if ("string" === typeof NN) {
        const eN = (0, VN.j)(NN);
        return eN ? new Blob([(0, VN.b)(eN.base64)], {
          type: eN.mimeType || nN
        }) : null
      }
      return NN instanceof Blob ? NN : new Blob([NN], {
        type: nN
      })
    }
    const KN = function(NN, nN, eN, tN) {
      let VN, KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        HN = arguments.length > 5 ? arguments[5] : void 0,
        FN = arguments.length > 6 ? arguments[6] : void 0;
      try {
        VN = uN(NN, KN)
      } catch {
        VN = null
      }
      return VN ? (createImageBitmap(VN, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...HN
      }).then((NN => {
        nN(NN)
      }), (() => {
        (0, ON.g)(NN, nN, eN, tN, KN, HN, FN)
      })), null) : (0, ON.g)(NN, nN, eN, tN, KN, HN, FN)
    };
    let HN = "idle";

    function FN() {
      "idle" === HN && "function" === typeof createImageBitmap && (HN = "pending", async function() {
        const NN = document.createElement("canvas");
        NN.width = 1, NN.height = 2;
        const nN = NN.getContext("2d");
        if (!nN) throw new Error("2d context unavailable");
        nN.fillStyle = "#f00", nN.fillRect(0, 0, 1, 1), nN.fillStyle = "#0f0", nN.fillRect(0, 1, 1, 1);
        const eN = uN(NN.toDataURL(), "");
        if (!eN) throw new Error("toDataURL did not produce a base64 data URL");
        const tN = await createImageBitmap(eN, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        nN.drawImage(tN, 0, 0);
        const ON = nN.getImageData(0, 0, 1, 1).data;
        return ON[1] > ON[0]
      }().catch((() => (HN = "idle", !1))).then((NN => {
        "pending" === HN && (HN = "concluded"), NN && (tN.c.loadImage = KN)
      })))
    }
  },
  57879: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN.i,
      g: () => tN.t
    });
    var tN = eN(44810);
    (0, tN.w)()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);