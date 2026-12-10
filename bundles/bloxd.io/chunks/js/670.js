export const id = 670;
export const ids = [670];
export const modules = {
  57515: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      installImageBitmapTextureLoader: () => os
    });
    var us = Gs(44389),
      ns = Gs(57523),
      cs = Gs(5548);

    function Es(ss, ws) {
      if ("string" === typeof ss) {
        const Gs = (0, cs.l)(ss);
        return Gs ? new Blob([(0, cs.c)(Gs.base64)], {
          type: Gs.mimeType || ws
        }) : null
      }
      return ss instanceof Blob ? ss : new Blob([ss], {
        type: ws
      })
    }
    const Ks = function(ss, ws, Gs, us) {
      let cs, Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        bs = arguments.length > 5 ? arguments[5] : void 0,
        os = arguments.length > 6 ? arguments[6] : void 0;
      try {
        cs = Es(ss, Ks)
      } catch {
        cs = null
      }
      return cs ? (createImageBitmap(cs, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...bs
      }).then((ss => {
        ws(ss)
      }), (() => {
        (0, ns.d)(ss, ws, Gs, us, Ks, bs, os)
      })), null) : (0, ns.d)(ss, ws, Gs, us, Ks, bs, os)
    };
    let bs = "idle";

    function os() {
      "idle" === bs && "function" === typeof createImageBitmap && (bs = "pending", async function() {
        const ss = document.createElement("canvas");
        ss.width = 1, ss.height = 2;
        const ws = ss.getContext("2d");
        if (!ws) throw new Error("2d context unavailable");
        ws.fillStyle = "#f00", ws.fillRect(0, 0, 1, 1), ws.fillStyle = "#0f0", ws.fillRect(0, 1, 1, 1);
        const Gs = Es(ss.toDataURL(), "");
        if (!Gs) throw new Error("toDataURL did not produce a base64 data URL");
        const us = await createImageBitmap(Gs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        ws.drawImage(us, 0, 0);
        const ns = ws.getImageData(0, 0, 1, 1).data;
        return ns[1] > ns[0]
      }().catch((() => (bs = "idle", !1))).then((ss => {
        "pending" === bs && (bs = "concluded"), ss && (us.c.loadImage = Ks)
      })))
    }
  },
  57523: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us.h,
      d: () => us.q
    });
    var us = Gs(44550);
    (0, us.u)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);