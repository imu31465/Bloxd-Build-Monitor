export const id = 70;
export const ids = [70];
export const modules = {
  66188: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      SkyblockEntityFacing: () => ik,
      needsSkyblockEntityFacing: () => wk
    });
    var Xk = Ck(428),
      Sk = Ck(4162),
      Tk = Ck(54928);

    function wk(kk, ek) {
      if (kk.metaInfo === Xk.d || "Iron Guardian" === kk.type || "Gold Guardian" === kk.type) return !0;
      if ("Pig" === kk.type) return "sitting" === kk.pose;
      if ("Person" !== kk.meshKind || void 0 === kk.meshOpts) return !1;
      let Ck = null === ek || void 0 === ek ? void 0 : ek.get(kk.meshOpts);
      if (void 0 === Ck) {
        var Tk, wk;
        const Xk = (0, Sk.f)(kk);
        Ck = !1, "pig_napoleon" === (null === Xk || void 0 === Xk || null === (Tk = Xk.opts.textures) || void 0 === Tk ? void 0 : Tk.head) ? Ck = !0 : "npc_pig_head" === (null === Xk || void 0 === Xk || null === (wk = Xk.opts.textures) || void 0 === wk ? void 0 : wk.head) && (Ck = "sitting" === Xk.opts.pose || "sitting"), ek && (ek.size >= 256 && ek.clear(), ek.set(kk.meshOpts, Ck))
      }
      return "sitting" === Ck ? "sitting" === kk.pose : Ck
    }(0, Tk.f)("skyblock", ((kk, ek) => {
      ek.setFacingTolerance(wk(kk) ? 0 : null)
    }));
    class ik {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = kk, this.alsoVisit = ek, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = kk => {
          var ek;
          const Ck = this.api.getEntityInfo(kk);
          Ck && (wk(Ck, this.meshFacingCache) && (this.api.setFacingTolerance(kk, 0), this.nextFacing.add(kk)), null === (ek = this.alsoVisit) || void 0 === ek || ek.call(this, kk, Ck))
        }
      }
      pd() {
        const {
          api: kk
        } = this, ek = this.nextFacing;
        kk.forEachEntity(this.visit);
        for (const Ck of this.facing) ek.has(Ck) || kk.setFacingTolerance(Ck, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ek
      }
      dispose() {
        for (const kk of this.facing) this.api.setFacingTolerance(kk, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);