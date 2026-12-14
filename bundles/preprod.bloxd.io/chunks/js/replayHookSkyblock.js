export const id = 67;
export const ids = [67];
export const modules = {
  64120: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SkyblockEntityFacing: () => YT,
      needsSkyblockEntityFacing: () => xT
    });
    var dT = NT(718),
      yT = NT(3777),
      rT = NT(53e3);

    function xT(TT, wT) {
      if (TT.metaInfo === dT.b || "Iron Guardian" === TT.type || "Gold Guardian" === TT.type) return !0;
      if ("Pig" === TT.type) return "sitting" === TT.pose;
      if ("Person" !== TT.meshKind || void 0 === TT.meshOpts) return !1;
      let NT = null === wT || void 0 === wT ? void 0 : wT.get(TT.meshOpts);
      if (void 0 === NT) {
        var rT, xT;
        const dT = (0, yT.k)(TT);
        NT = !1, "pig_napoleon" === (null === dT || void 0 === dT || null === (rT = dT.opts.textures) || void 0 === rT ? void 0 : rT.head) ? NT = !0 : "npc_pig_head" === (null === dT || void 0 === dT || null === (xT = dT.opts.textures) || void 0 === xT ? void 0 : xT.head) && (NT = "sitting" === dT.opts.pose || "sitting"), wT && (wT.size >= 256 && wT.clear(), wT.set(TT.meshOpts, NT))
      }
      return "sitting" === NT ? "sitting" === TT.pose : NT
    }(0, rT.e)("skyblock", ((TT, wT) => {
      wT.setFacingTolerance(xT(TT) ? 0 : null)
    }));
    class YT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = TT, this.alsoVisit = wT, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = TT => {
          var wT;
          const NT = this.api.getEntityInfo(TT);
          NT && (xT(NT, this.meshFacingCache) && (this.api.setFacingTolerance(TT, 0), this.nextFacing.add(TT)), null === (wT = this.alsoVisit) || void 0 === wT || wT.call(this, TT, NT))
        }
      }
      wm() {
        const {
          api: TT
        } = this, wT = this.nextFacing;
        TT.forEachEntity(this.visit);
        for (const NT of this.facing) wT.has(NT) || TT.setFacingTolerance(NT, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = wT
      }
      dispose() {
        for (const TT of this.facing) this.api.setFacingTolerance(TT, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);