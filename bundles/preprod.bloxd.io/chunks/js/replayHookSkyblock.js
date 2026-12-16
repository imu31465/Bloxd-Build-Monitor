export const id = 72;
export const ids = [72];
export const modules = {
  66787: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SkyblockEntityFacing: () => gI,
      needsSkyblockEntityFacing: () => EI
    });
    var pI = iI(780),
      rI = iI(4034),
      mI = iI(56031);

    function EI(II, JI) {
      if (II.metaInfo === pI.d || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let iI = null === JI || void 0 === JI ? void 0 : JI.get(II.meshOpts);
      if (void 0 === iI) {
        var mI, EI;
        const pI = (0, rI.j)(II);
        iI = !1, "pig_napoleon" === (null === pI || void 0 === pI || null === (mI = pI.opts.textures) || void 0 === mI ? void 0 : mI.head) ? iI = !0 : "npc_pig_head" === (null === pI || void 0 === pI || null === (EI = pI.opts.textures) || void 0 === EI ? void 0 : EI.head) && (iI = "sitting" === pI.opts.pose || "sitting"), JI && (JI.size >= 256 && JI.clear(), JI.set(II.meshOpts, iI))
      }
      return "sitting" === iI ? "sitting" === II.pose : iI
    }(0, mI.f)("skyblock", ((II, JI) => {
      JI.setFacingTolerance(EI(II) ? 0 : null)
    }));
    class gI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = JI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var JI;
          const iI = this.api.getEntityInfo(II);
          iI && (EI(iI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (JI = this.alsoVisit) || void 0 === JI || JI.call(this, II, iI))
        }
      }
      Tx() {
        const {
          api: II
        } = this, JI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const iI of this.facing) JI.has(iI) || II.setFacingTolerance(iI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JI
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