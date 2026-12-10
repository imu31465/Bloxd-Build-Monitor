export const id = 67;
export const ids = [67];
export const modules = {
  64142: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SkyblockEntityFacing: () => Ef,
      needsSkyblockEntityFacing: () => nf
    });
    var bf = If(728),
      ef = If(3658),
      Lf = If(52839);

    function nf(ff, tf) {
      if (ff.metaInfo === bf.d || "Iron Guardian" === ff.type || "Gold Guardian" === ff.type) return !0;
      if ("Pig" === ff.type) return "sitting" === ff.pose;
      if ("Person" !== ff.meshKind || void 0 === ff.meshOpts) return !1;
      let If = null === tf || void 0 === tf ? void 0 : tf.get(ff.meshOpts);
      if (void 0 === If) {
        var Lf, nf;
        const bf = (0, ef.i)(ff);
        If = !1, "pig_napoleon" === (null === bf || void 0 === bf || null === (Lf = bf.opts.textures) || void 0 === Lf ? void 0 : Lf.head) ? If = !0 : "npc_pig_head" === (null === bf || void 0 === bf || null === (nf = bf.opts.textures) || void 0 === nf ? void 0 : nf.head) && (If = "sitting" === bf.opts.pose || "sitting"), tf && (tf.size >= 256 && tf.clear(), tf.set(ff.meshOpts, If))
      }
      return "sitting" === If ? "sitting" === ff.pose : If
    }(0, Lf.f)("skyblock", ((ff, tf) => {
      tf.setFacingTolerance(nf(ff) ? 0 : null)
    }));
    class Ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ff, this.alsoVisit = tf, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ff => {
          var tf;
          const If = this.api.getEntityInfo(ff);
          If && (nf(If, this.meshFacingCache) && (this.api.setFacingTolerance(ff, 0), this.nextFacing.add(ff)), null === (tf = this.alsoVisit) || void 0 === tf || tf.call(this, ff, If))
        }
      }
      tD() {
        const {
          api: ff
        } = this, tf = this.nextFacing;
        ff.forEachEntity(this.visit);
        for (const If of this.facing) tf.has(If) || ff.setFacingTolerance(If, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = tf
      }
      dispose() {
        for (const ff of this.facing) this.api.setFacingTolerance(ff, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);