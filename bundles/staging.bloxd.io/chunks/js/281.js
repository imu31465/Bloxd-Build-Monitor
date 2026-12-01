export const id = 281;
export const ids = [281];
export const modules = {
  39360: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      g: () => Cr,
      j: () => sr
    });
    const pr = 1024,
      sr = 16,
      Kr = 36e4;
    class Cr {
      constructor(rr) {
        this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Array(rr)
      }
      clampToLimits() {
        for (let rr = 0; rr < this.boneCount; rr++)
          if (0 !== this.touched[rr])
            for (let Lr = 3 * rr; Lr < 3 * rr + 3; Lr++) {
              const rr = this.rotation[Lr],
                tr = this.position[Lr],
                Cr = this.scale[Lr];
              rr >= -36e4 && rr <= Kr || (this.rotation[Lr] = kr(rr, Kr)), tr >= -1024 && tr <= pr || (this.position[Lr] = kr(tr, pr)), Cr >= -sr && Cr <= sr || (this.scale[Lr] = kr(Cr, sr, 1))
            }
      }
      reset() {
        for (let rr = 0; rr < this.boneCount; rr++)
          if (0 !== this.touched[rr]) {
            this.touched[rr] = 0;
            for (let Lr = 3 * rr; Lr < 3 * rr + 3; Lr++) this.rotation[Lr] = 0, this.position[Lr] = 0, this.scale[Lr] = 1
          }
      }
    }
    class br {
      constructor(rr) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scaleDelta = new Float64Array(3 * rr), this.boneWeight = new Float64Array(rr), this.touched = new Uint8Array(rr), this.overrides = new Uint8Array(rr), this.touchedBones = new Int32Array(rr)
      }
      touch(rr, Lr, tr) {
        0 === this.touched[rr] && (this.touched[rr] = 1, this.touchedBones[this.touchedCount++] = rr), this.boneWeight[rr] += Lr, tr && (this.overrides[rr] = 1)
      }
      applyTo(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let sr = 0; sr < this.touchedCount; sr++) {
          const Kr = this.touchedBones[sr],
            Cr = this.boneWeight[Kr];
          if (tr || 1 === this.overrides[Kr]) {
            const tr = Lr * Math.min(1, Cr);
            for (let Lr = 3 * Kr; Lr < 3 * Kr + 3; Lr++) rr.rotation[Lr] += (this.rotation[Lr] / Cr - rr.rotation[Lr]) * tr, rr.position[Lr] += (this.position[Lr] / Cr - rr.position[Lr]) * tr, rr.scale[Lr] += (1 + this.scaleDelta[Lr] / Cr - rr.scale[Lr]) * tr
          } else {
            const tr = pr && Cr > 1 ? Lr / Cr : Lr;
            for (let Lr = 3 * Kr; Lr < 3 * Kr + 3; Lr++) rr.rotation[Lr] += this.rotation[Lr] * tr, rr.position[Lr] += this.position[Lr] * tr, rr.scale[Lr] *= 1 + this.scaleDelta[Lr] * tr
          }
          rr.touched[Kr] = 1
        }
      }
      clear() {
        for (let rr = 0; rr < this.touchedCount; rr++) {
          const Lr = this.touchedBones[rr];
          this.touched[Lr] = 0, this.overrides[Lr] = 0, this.boneWeight[Lr] = 0;
          for (let rr = 3 * Lr; rr < 3 * Lr + 3; rr++) this.rotation[rr] = 0, this.position[rr] = 0, this.scaleDelta[rr] = 0
        }
        this.touchedCount = 0
      }
    }

    function kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(rr) ? tr : Math.min(Lr, Math.max(-Lr, rr))
    }
  },
  39351: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      f: () => br
    });
    var pr = tr(39341),
      sr = tr(388),
      Kr = tr(2203),
      Cr = tr(39360);

    function br(rr) {
      if ("KC" in rr) return fr.createAnimationScript(rr);
      return new Rr(rr).createAnimationScript()
    }

    function kr(rr, Lr, tr, sr) {
      const Kr = rr.KC <= 0 ? 1 : Lr + tr * Math.max(0, sr) / rr.KC;
      return rr.CC === pr.i.LoopOnLastFrame ? Kr % 1 : rr.CC === pr.i.NoLoop && Kr >= 1 ? null : Math.min(1, Kr)
    }
    class Sr {
      createAnimationScript(rr) {
        const {
          KC: Lr,
          loop: tr,
          bC: pr
        } = rr;
        return {
          KC: Math.round(Lr),
          CC: this.createLoopMode(null !== tr && void 0 !== tr && tr),
          bC: this.createNodeSkeletonAnimationScript(null !== pr && void 0 !== pr ? pr : null)
        }
      }
      createLoopMode(rr) {
        switch (rr) {
          case !1:
            return pr.i.NoLoop;
          case !0:
            return pr.i.LoopOnLastFrame;
          case "hold-on-last-frame":
            return pr.i.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${rr}`)
      }
      createNodeSkeletonAnimationScript(rr) {
        if (null === rr) return null;
        const Lr = {};
        for (const tr in rr) {
          const pr = rr[tr];
          Lr[tr] = this.createNodeAnimationScript(pr)
        }
        return Lr
      }
      createNodeAnimationScript(rr) {
        const {
          timeline: Lr
        } = rr, tr = Lr.filter((rr => Number.isFinite(rr.timeFraction)));
        return tr.sort(((rr, Lr) => rr.timeFraction - Lr.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(tr, "rotation", qr),
          position: this.createTimelineFromKeyframes(tr, "position", ar),
          scale: this.createTimelineFromKeyframes(tr, "scale", ar, Zr)
        }
      }
      createTimelineFromKeyframes(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr => rr;
        const sr = [];
        for (const Sr of rr) {
          const rr = Sr[Lr];
          if (rr) {
            const Lr = this.createAnimationFrameWithoutPrecomputes(Sr.timeFraction, rr, pr);
            Nr(Lr) && sr.push(Lr)
          }
        }
        const Kr = [];
        for (let Sr = 0; Sr < sr.length; Sr++) {
          var Cr, br, kr;
          const rr = sr[Sr],
            Lr = null !== (Cr = sr[Sr - 1]) && void 0 !== Cr ? Cr : rr,
            pr = null !== (br = sr[Sr + 1]) && void 0 !== br ? br : rr,
            Rr = null !== (kr = sr[Sr + 2]) && void 0 !== kr ? kr : pr;
          Kr.push({
            ...rr,
            ...tr(Lr.post, Lr.timeFraction, rr.post, rr.timeFraction, pr.pre, pr.timeFraction, Rr.pre, Rr.timeFraction)
          })
        }
        return Kr
      }
      createAnimationFrameWithoutPrecomputes(rr, Lr, tr) {
        let pr, sr, Kr = null;
        var Cr;
        if ("object" === typeof Lr && "point" in Lr) Kr = null !== (Cr = Lr.RC) && void 0 !== Cr ? Cr : null, pr = Lr.point, sr = Lr.point;
        else if ("object" === typeof Lr && "pre" in Lr) {
          var br;
          Kr = null !== (br = Lr.RC) && void 0 !== br ? br : null, pr = Lr.pre, sr = Lr.post
        } else pr = Lr, sr = Lr;
        return {
          timeFraction: rr,
          RC: this.createLerpMode(Kr),
          pre: tr(pr),
          post: tr(sr)
        }
      }
      createLerpMode(rr) {
        return null === rr ? pr.g.Linear : Sr.LERP_MODE_SCHEMA_MAPPING[rr]
      }
    }
    Sr.LERP_MODE_SCHEMA_MAPPING = {
      linear: pr.g.Linear,
      "catmull-rom-spline": pr.g.CatmullRomSpline
    };
    class Rr {
      constructor(rr) {
        this.animationSchema = rr
      }
      createAnimationScript() {
        const {
          animation_length: rr,
          loop: Lr,
          bones: tr
        } = this.animationSchema;
        return {
          KC: Math.round(1e3 * rr),
          CC: this.createLoopMode(null !== Lr && void 0 !== Lr && Lr),
          bC: this.createNodeSkeletonAnimationScript(null !== tr && void 0 !== tr ? tr : null)
        }
      }
      createLoopMode(rr) {
        switch (rr) {
          case !1:
            return pr.i.NoLoop;
          case !0:
            return pr.i.LoopOnLastFrame;
          case "hold_on_last_frame":
            return pr.i.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${rr}`)
      }
      createNodeSkeletonAnimationScript(rr) {
        if (null === rr) return null;
        const Lr = {};
        for (const tr in rr) {
          const pr = rr[tr];
          Lr[tr] = this.createNodeAnimationScript(pr)
        }
        return Lr
      }
      createNodeAnimationScript(rr) {
        const {
          rotation: Lr,
          position: tr,
          scale: pr
        } = rr;
        return {
          rotation: this.createAnimationTimeline(null !== Lr && void 0 !== Lr ? Lr : null, wr, qr, !0),
          position: this.createAnimationTimeline(null !== tr && void 0 !== tr ? tr : null, jr, ar, !1),
          scale: this.createAnimationTimeline(null !== pr && void 0 !== pr ? pr : null, er, ar, !1)
        }
      }
      createAnimationTimeline(rr, Lr, tr, pr) {
        if (null === rr) return [];
        (Array.isArray(rr) || "number" === typeof rr) && (rr = {
          "0.0": rr
        });
        const sr = Object.entries(rr).map((rr => {
          let [tr, pr] = rr;
          const sr = Number(tr) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(sr, pr, Lr)
        })).filter(Nr);
        sr.sort(((rr, Lr) => rr.timeFraction - Lr.timeFraction)), pr && function(rr) {
          for (let Lr = 1; Lr < rr.length; Lr++) {
            const tr = rr[Lr - 1].post,
              pr = rr[Lr],
              sr = gr(pr.pre),
              Kr = gr(pr.post),
              Cr = lr(tr, pr.pre);
            lr(tr, sr) < Cr && (rr[Lr] = {
              ...pr,
              pre: sr,
              post: Kr
            })
          }
        }(sr);
        const Kr = [];
        for (let Sr = 0; Sr < sr.length; Sr++) {
          var Cr, br, kr;
          const rr = sr[Sr],
            Lr = null !== (Cr = sr[Sr - 1]) && void 0 !== Cr ? Cr : rr,
            pr = null !== (br = sr[Sr + 1]) && void 0 !== br ? br : rr,
            Rr = null !== (kr = sr[Sr + 2]) && void 0 !== kr ? kr : pr;
          Kr.push({
            ...rr,
            ...tr(Lr.post, Lr.timeFraction, rr.post, rr.timeFraction, pr.pre, pr.timeFraction, Rr.pre, Rr.timeFraction)
          })
        }
        return Kr
      }
      createAnimationFrameWithoutPrecomputes(rr, Lr, tr) {
        let pr, sr, Kr = null;
        if ("object" === typeof Lr && "post" in Lr) {
          var Cr;
          Kr = null !== (Cr = Lr.lerp_mode) && void 0 !== Cr ? Cr : null, sr = tr(Lr.post), pr = void 0 !== Lr.pre ? tr(Lr.pre) : sr
        } else {
          const rr = tr(Lr);
          sr = rr, pr = rr
        }
        return {
          timeFraction: rr,
          RC: this.createLerpMode(Kr),
          pre: pr,
          post: sr
        }
      }
      createLerpMode(rr) {
        return null === rr ? pr.g.Linear : Rr.LERP_MODE_SCHEMA_MAPPING[rr]
      }
    }

    function Nr(rr) {
      return Number.isFinite(rr.timeFraction) && yr(rr.pre) && yr(rr.post)
    }

    function yr(rr) {
      return Number.isFinite(rr[0]) && Number.isFinite(rr[1]) && Number.isFinite(rr[2])
    }

    function qr(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      const kr = Kr - Lr,
        Sr = Kr - pr,
        Rr = br - pr,
        Nr = [null, null, null];
      for (let yr = 0; yr < Nr.length; yr++) Nr[yr] = Br(rr[yr], tr[yr], sr[yr], Cr[yr], kr, Rr);
      return {
        NC: Sr,
        yC: Nr
      }
    }

    function Br(rr, Lr, tr, pr, Kr, Cr) {
      return {
        BC: sr.d.computeShortestRotation(rr, tr) / Kr,
        aC: sr.d.computeShortestRotation(Lr, pr) / Cr,
        delta: sr.d.computeShortestRotation(Lr, tr)
      }
    }

    function ar(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      const kr = Kr - Lr,
        Sr = Kr - pr,
        Rr = br - pr,
        Nr = [null, null, null];
      for (let yr = 0; yr < Nr.length; yr++) Nr[yr] = {
        BC: (sr[yr] - rr[yr]) / kr,
        aC: (Cr[yr] - tr[yr]) / Rr,
        delta: sr[yr] - tr[yr]
      };
      return {
        NC: Sr,
        yC: Nr
      }
    }

    function er(rr) {
      return Zr("number" === typeof rr ? [rr, rr, rr] : rr)
    }

    function Zr(rr) {
      return [vr(rr[0]), vr(rr[1]), vr(rr[2])]
    }

    function vr(rr) {
      return Number.isFinite(rr) ? Math.min(Cr.j, Math.max(-Cr.j, rr)) : rr
    }

    function wr(rr) {
      const [Lr, tr, pr] = rr, Cr = -(0, Kr.n)(Lr), br = -(0, Kr.n)(tr), kr = (0, Kr.n)(pr), Sr = sr.d.quaternionFromEulerZYX(Cr, br, kr);
      return sr.d.eulerYXZFromQuaternion(Sr)
    }
    Rr.LERP_MODE_SCHEMA_MAPPING = {
      linear: pr.g.Linear,
      catmullrom: pr.g.CatmullRomSpline
    };
    const xr = 1 / 16;

    function jr(rr) {
      return [-rr[0] * xr, rr[1] * xr, rr[2] * xr]
    }

    function gr(rr) {
      const [Lr, tr, pr] = rr;
      return [Lr >= 0 ? Math.PI - Lr : -Math.PI - Lr, cr(tr + Math.PI), cr(pr + Math.PI)]
    }

    function cr(rr) {
      return sr.d.mod(rr + Math.PI, 2 * Math.PI) - Math.PI
    }

    function lr(rr, Lr) {
      return Math.abs(sr.d.computeShortestRotation(rr[0], Lr[0])) + Math.abs(sr.d.computeShortestRotation(rr[1], Lr[1])) + Math.abs(sr.d.computeShortestRotation(rr[2], Lr[2]))
    }
    const fr = new Sr
  },
  39341: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      f: () => Kr,
      g: () => pr,
      i: () => sr
    });
    let pr = function(rr) {
        return rr[rr.Linear = 0] = "Linear", rr[rr.CatmullRomSpline = 1] = "CatmullRomSpline", rr
      }({}),
      sr = function(rr) {
        return rr[rr.NoLoop = 0] = "NoLoop", rr[rr.LoopOnLastFrame = 1] = "LoopOnLastFrame", rr[rr.HoldOnLastFrame = 2] = "HoldOnLastFrame", rr
      }({}),
      Kr = function(rr) {
        return rr[rr.Movement = 0] = "Movement", rr[rr.Action = 1] = "Action", rr[rr.Emote = 2] = "Emote", rr[rr.Custom = 3] = "Custom", rr
      }({}),
      Cr = function(rr) {
        return rr[rr.Start = 0] = "Start", rr[rr.Stop = 1] = "Stop", rr
      }({})
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);