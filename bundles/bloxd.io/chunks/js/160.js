export const id = 160;
export const ids = [160, 341];
export const modules = {
  45343: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      installListedShaderPack: () => mt
    });
    var Lt = ht(8950),
      Rt = ht(5210),
      At = ht(1429),
      bt = ht(8993),
      Ut = ht(5203),
      Gt = ht(5200),
      et = ht(9026),
      kt = ht(9016);
    async function mt(tt) {
      const pt = await (0, bt.loadPageShaderPackCompiler)();
      if (null === pt) return {
        kind: "failed",
        reason: "compiler"
      };
      const ht = await Tt(tt, pt);
      return "failed" === ht.kind ? ht : await (0, et.saveShaderPack)(ht.stored, pt) ? ((0, Gt.d)(), ht) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Tt(tt, pt) {
      const ht = await async function(tt) {
        let {
          packId: pt,
          sourceHash: ht
        } = tt;
        try {
          const tt = await fetch(`${At.clientSideServerUrls.s3Url}/${(0,Lt.P)(pt,ht)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!tt.ok) return console.error(`Failed to download shader pack ${pt} (${tt.status})`), null;
          const Rt = await tt.json();
          return "object" !== typeof Rt || null === Rt ? (console.error(`Shader pack ${pt}'s source isn't an object`), null) : Rt
        } catch (Rt) {
          return console.error(`Failed to download shader pack ${pt}`, Rt), null
        }
      }(tt);
      if (null === ht) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bt,
        keepCircleShadows: Gt
      } = ht;
      if (!(0, Ut.h)(bt)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const mt = (0, Rt.B)(ht.files);
      if ("string" === typeof mt) return console.error(`A listed shader pack breaks the pack rules: ${mt}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Tt = await (0, kt.h)(pt, mt, !1);
      if (!1 === (null === Tt || void 0 === Tt ? void 0 : Tt.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ot = {
        manifest: (0, Lt.o)(tt, {
          apiVersion: bt,
          keepCircleShadows: Gt
        }),
        files: mt
      };
      return {
        kind: "loaded",
        stored: (0, et.toStoredShaderPack)(Ot, Tt, {
          packId: tt.packId,
          sourceHash: tt.sourceHash
        })
      }
    }
  },
  57277: (tt, pt, ht) => {
    ht.d(pt, {
      followListingUpdates: () => rt
    });
    var Lt = ht(131),
      Rt = ht(22),
      At = ht(1823),
      bt = ht(1348),
      Ut = ht(8993),
      Gt = ht(5203),
      et = ht(5200),
      kt = ht(45343),
      mt = ht(9026),
      Tt = ht(5215);
    const Ot = ["apiVersion", "invalid", "errors"];
    async function rt(tt, pt) {
      const ht = await bt.userContextManager.getCurrentUserContext(),
        rt = await At.d.getShaderPackVersions(ht, [pt.packId]),
        ft = function(tt, pt, ht) {
          var Lt;
          if (void 0 === ht || "unlisted" === ht.status) return {
            kind: "none"
          };
          if ("banned" === ht.status) return {
            kind: "remove"
          };
          if (!(0, Gt.h)(ht.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Rt,
            name: At,
            ownerName: bt,
            description: Ut
          } = ht;
          return Rt !== pt.sourceHash && Rt !== pt.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Rt,
            name: At,
            ownerName: bt,
            description: Ut
          } : At !== tt.manifest.name || bt !== tt.manifest.author || (Ut || null) !== (null !== (Lt = tt.manifest.description) && void 0 !== Lt ? Lt : null) ? {
            kind: "rename",
            name: At,
            ownerName: bt,
            description: Ut
          } : {
            kind: "none"
          }
        }(tt, pt, (0, Lt.b)(rt, pt.packId));
      if ("update" === ft.kind && "landingPage" !== Rt.b.get("gameState")) return !1;
      const Kt = "update" === ft.kind || "rename" === ft.kind,
        it = Kt ? await (0, Ut.loadPageShaderPackCompiler)() : null;
      if (Kt && null === it) return console.warn(`Didn't follow shader pack ${pt.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const qt = await async function(tt, pt, ht, Lt) {
        switch (ht.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...tt, manifest: {
                ...tt.manifest,
                name: ht.name,
                author: ht.ownerName,
                description: ht.description || null
              }
            };
          case "update": {
            if (null === Lt) return;
            const {
              sourceHash: Rt,
              name: At,
              ownerName: bt,
              description: Ut
            } = ht, Gt = await (0, kt.c)({
              packId: pt.packId,
              sourceHash: Rt,
              name: At,
              ownerName: bt,
              description: Ut
            }, Lt);
            if ("loaded" === Gt.kind && null !== Gt.stored.validation) return Gt.stored;
            const et = "failed" === Gt.kind ? Gt.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${pt.packId}: ${et}`), "failed" === Gt.kind && Ot.includes(Gt.reason) ? {
              ...tt,
              listing: {
                ...pt,
                rejectedSourceHash: Rt
              }
            } : void 0
          }
        }
      }(tt, pt, ft, it);
      return void 0 === qt || (await (0, mt.replaceShaderPack)(tt, qt, it) ? (null !== qt && qt.files === tt.files || (0, et.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Tt.d)()) === JSON.stringify(tt)))
    }
  },
  8950: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => bt,
      F: () => Lt,
      I: () => Tt,
      L: () => kt,
      P: () => Qt,
      Q: () => mt,
      R: () => et,
      b: () => ft,
      c: () => it,
      g: () => Kt,
      h: () => Ot,
      k: () => It,
      o: () => rt,
      q: () => Bt,
      s: () => Gt,
      t: () => Rt,
      u: () => Yt,
      v: () => At,
      z: () => Ut
    });
    const Lt = ["forest", "desert", "water", "night", "cave"];
    const Rt = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      At = ["popular", "updated", "newest"],
      bt = 3,
      Ut = 32,
      Gt = 300;

    function et(tt, pt) {
      return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kt = 64,
      mt = 512,
      Tt = 18e5;

    function Ot(tt) {
      const pt = tt,
        ht = null === pt || void 0 === pt ? void 0 : pt.files;
      return "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.apiVersion) && "string" === typeof pt.name && (null === pt.author || "string" === typeof pt.author) && (void 0 === pt.keepCircleShadows || "boolean" === typeof pt.keepCircleShadows) && "object" === typeof ht && null !== ht && Object.values(ht).every((tt => "string" === typeof tt))
    }

    function rt(tt, pt) {
      return {
        apiVersion: pt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === pt.keepCircleShadows
      }
    }
    const ft = "Bloxdhub",
      Kt = "https://bloxdhub.com/shaders";

    function it(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const qt = "Screenshot generation failed.",
      ot = "Its screenshots couldn't be generated:";

    function It(tt) {
      var pt;
      return tt === qt || null !== (pt = null === tt || void 0 === tt ? void 0 : tt.startsWith(ot)) && void 0 !== pt && pt
    }

    function Qt(tt, pt) {
      return `shaderPacks/${tt}/${pt}.json`
    }

    function Yt(tt, pt, ht, Lt) {
      return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
    }

    function Bt(tt, pt, ht, Lt) {
      return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);