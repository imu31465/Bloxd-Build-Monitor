export const id = 66;
export const ids = [66];
export const modules = {
  41882: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SkyblockEntityFacing: () => gI,
      needsSkyblockEntityFacing: () => eI
    });
    var WI = sI(735),
      QI = sI(3432),
      TI = sI(41887);

    function eI(II, RI) {
      if (II.metaInfo === WI.d || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let sI = null === RI || void 0 === RI ? void 0 : RI.get(II.meshOpts);
      if (void 0 === sI) {
        var TI, eI;
        const WI = (0, QI.j)(II);
        sI = !1, "pig_napoleon" === (null === WI || void 0 === WI || null === (TI = WI.opts.textures) || void 0 === TI ? void 0 : TI.head) ? sI = !0 : "npc_pig_head" === (null === WI || void 0 === WI || null === (eI = WI.opts.textures) || void 0 === eI ? void 0 : eI.head) && (sI = "sitting" === WI.opts.pose || "sitting"), RI && (RI.size >= 256 && RI.clear(), RI.set(II.meshOpts, sI))
      }
      return "sitting" === sI ? "sitting" === II.pose : sI
    }(0, TI.g)("skyblock", ((II, RI) => {
      RI.setFacingTolerance(eI(II) ? 0 : null)
    }));
    class gI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = RI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var RI;
          const sI = this.api.getEntityInfo(II);
          sI && (eI(sI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (RI = this.alsoVisit) || void 0 === RI || RI.call(this, II, sI))
        }
      }
      nA() {
        const {
          api: II
        } = this, RI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const sI of this.facing) RI.has(sI) || II.setFacingTolerance(sI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = RI
      }
      dispose() {
        for (const II of this.facing) this.api.setFacingTolerance(II, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);