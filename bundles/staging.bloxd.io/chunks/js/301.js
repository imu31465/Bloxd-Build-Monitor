export const id = 301;
export const ids = [301];
export const modules = {
  41043: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      f: () => SP,
      h: () => fP
    });
    const AP = 1024,
      fP = 16,
      sP = 36e4;
    class SP {
      constructor(PP) {
        this.boneCount = PP, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Array(3 * PP), this.scale = new Float64Array(3 * PP).fill(1), this.touched = new Uint8Array(PP)
      }
      clampToLimits() {
        for (let PP = 0; PP < this.boneCount; PP++)
          if (0 !== this.touched[PP])
            for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) {
              const PP = this.rotation[JP],
                RP = this.position[JP],
                SP = this.scale[JP];
              PP >= -36e4 && PP <= sP || (this.rotation[JP] = lP(PP, sP)), RP >= -1024 && RP <= AP || (this.position[JP] = lP(RP, AP)), SP >= -fP && SP <= fP || (this.scale[JP] = lP(SP, fP, 1))
            }
      }
      reset() {
        for (let PP = 0; PP < this.boneCount; PP++)
          if (0 !== this.touched[PP]) {
            this.touched[PP] = 0;
            for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) this.rotation[JP] = 0, this.position[JP] = 0, this.scale[JP] = 1
          }
      }
    }
    class GP {
      constructor(PP) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Array(3 * PP), this.scaleDelta = new Float64Array(3 * PP), this.boneWeight = new Float64Array(PP), this.touched = new Uint8Array(PP), this.overrides = new Uint8Array(PP), this.touchedBones = new Int32Array(PP)
      }
      touch(PP, JP, RP) {
        0 === this.touched[PP] && (this.touched[PP] = 1, this.touchedBones[this.touchedCount++] = PP), this.boneWeight[PP] += JP, RP && (this.overrides[PP] = 1)
      }
      applyTo(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let fP = 0; fP < this.touchedCount; fP++) {
          const sP = this.touchedBones[fP],
            SP = this.boneWeight[sP];
          if (RP || 1 === this.overrides[sP]) {
            const RP = JP * Math.min(1, SP);
            for (let JP = 3 * sP; JP < 3 * sP + 3; JP++) PP.rotation[JP] += (this.rotation[JP] / SP - PP.rotation[JP]) * RP, PP.position[JP] += (this.position[JP] / SP - PP.position[JP]) * RP, PP.scale[JP] += (1 + this.scaleDelta[JP] / SP - PP.scale[JP]) * RP
          } else {
            const RP = AP && SP > 1 ? JP / SP : JP;
            for (let JP = 3 * sP; JP < 3 * sP + 3; JP++) PP.rotation[JP] += this.rotation[JP] * RP, PP.position[JP] += this.position[JP] * RP, PP.scale[JP] *= 1 + this.scaleDelta[JP] * RP
          }
          PP.touched[sP] = 1
        }
      }
      clear() {
        for (let PP = 0; PP < this.touchedCount; PP++) {
          const JP = this.touchedBones[PP];
          this.touched[JP] = 0, this.overrides[JP] = 0, this.boneWeight[JP] = 0;
          for (let PP = 3 * JP; PP < 3 * JP + 3; PP++) this.rotation[PP] = 0, this.position[PP] = 0, this.scaleDelta[PP] = 0
        }
        this.touchedCount = 0
      }
    }

    function lP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(PP) ? RP : Math.min(JP, Math.max(-JP, PP))
    }
  },
  41034: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      g: () => GP
    });
    var AP = RP(41029),
      fP = RP(457),
      sP = RP(2356),
      SP = RP(41043);

    function GP(PP) {
      if ("ZP" in PP) return aP.createAnimationScript(PP);
      return new IP(PP).createAnimationScript()
    }

    function lP(PP, JP, RP, fP) {
      const sP = PP.ZP <= 0 ? 1 : JP + RP * Math.max(0, fP) / PP.ZP;
      return PP.nP === AP.n.LoopOnLastFrame ? sP % 1 : PP.nP === AP.n.NoLoop && sP >= 1 ? null : Math.min(1, sP)
    }
    class wP {
      createAnimationScript(PP) {
        const {
          ZP: JP,
          loop: RP,
          DP: AP
        } = PP;
        return {
          ZP: Math.round(JP),
          nP: this.createLoopMode(null !== RP && void 0 !== RP && RP),
          DP: this.createNodeSkeletonAnimationScript(null !== AP && void 0 !== AP ? AP : null)
        }
      }
      createLoopMode(PP) {
        switch (PP) {
          case !1:
            return AP.n.NoLoop;
          case !0:
            return AP.n.LoopOnLastFrame;
          case "hold-on-last-frame":
            return AP.n.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${PP}`)
      }
      createNodeSkeletonAnimationScript(PP) {
        if (null === PP) return null;
        const JP = {};
        for (const RP in PP) {
          const AP = PP[RP];
          JP[RP] = this.createNodeAnimationScript(AP)
        }
        return JP
      }
      createNodeAnimationScript(PP) {
        const {
          timeline: JP
        } = PP, RP = JP.filter((PP => Number.isFinite(PP.timeFraction)));
        return RP.sort(((PP, JP) => PP.timeFraction - JP.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(RP, "rotation", vP),
          position: this.createTimelineFromKeyframes(RP, "position", zP),
          scale: this.createTimelineFromKeyframes(RP, "scale", zP, xP)
        }
      }
      createTimelineFromKeyframes(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP => PP;
        const fP = [];
        for (const wP of PP) {
          const PP = wP[JP];
          if (PP) {
            const JP = this.createAnimationFrameWithoutPrecomputes(wP.timeFraction, PP, AP);
            gP(JP) && fP.push(JP)
          }
        }
        const sP = [];
        for (let wP = 0; wP < fP.length; wP++) {
          var SP, GP, lP;
          const PP = fP[wP],
            JP = null !== (SP = fP[wP - 1]) && void 0 !== SP ? SP : PP,
            AP = null !== (GP = fP[wP + 1]) && void 0 !== GP ? GP : PP,
            IP = null !== (lP = fP[wP + 2]) && void 0 !== lP ? lP : AP;
          sP.push({
            ...PP,
            ...RP(JP.post, JP.timeFraction, PP.post, PP.timeFraction, AP.pre, AP.timeFraction, IP.pre, IP.timeFraction)
          })
        }
        return sP
      }
      createAnimationFrameWithoutPrecomputes(PP, JP, RP) {
        let AP, fP, sP = null;
        var SP;
        if ("object" === typeof JP && "point" in JP) sP = null !== (SP = JP.aP) && void 0 !== SP ? SP : null, AP = JP.point, fP = JP.point;
        else if ("object" === typeof JP && "pre" in JP) {
          var GP;
          sP = null !== (GP = JP.aP) && void 0 !== GP ? GP : null, AP = JP.pre, fP = JP.post
        } else AP = JP, fP = JP;
        return {
          timeFraction: PP,
          aP: this.createLerpMode(sP),
          pre: RP(AP),
          post: RP(fP)
        }
      }
      createLerpMode(PP) {
        return null === PP ? AP.k.Linear : wP.LERP_MODE_SCHEMA_MAPPING[PP]
      }
    }
    wP.LERP_MODE_SCHEMA_MAPPING = {
      linear: AP.k.Linear,
      "catmull-rom-spline": AP.k.CatmullRomSpline
    };
    class IP {
      constructor(PP) {
        this.animationSchema = PP
      }
      createAnimationScript() {
        const {
          animation_length: PP,
          loop: JP,
          bones: RP
        } = this.animationSchema;
        return {
          ZP: Math.round(1e3 * PP),
          nP: this.createLoopMode(null !== JP && void 0 !== JP && JP),
          DP: this.createNodeSkeletonAnimationScript(null !== RP && void 0 !== RP ? RP : null)
        }
      }
      createLoopMode(PP) {
        switch (PP) {
          case !1:
            return AP.n.NoLoop;
          case !0:
            return AP.n.LoopOnLastFrame;
          case "hold_on_last_frame":
            return AP.n.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${PP}`)
      }
      createNodeSkeletonAnimationScript(PP) {
        if (null === PP) return null;
        const JP = {};
        for (const RP in PP) {
          const AP = PP[RP];
          JP[RP] = this.createNodeAnimationScript(AP)
        }
        return JP
      }
      createNodeAnimationScript(PP) {
        const {
          rotation: JP,
          position: RP,
          scale: AP
        } = PP;
        return {
          rotation: this.createAnimationTimeline(null !== JP && void 0 !== JP ? JP : null, HP, vP, !0),
          position: this.createAnimationTimeline(null !== RP && void 0 !== RP ? RP : null, nP, zP, !1),
          scale: this.createAnimationTimeline(null !== AP && void 0 !== AP ? AP : null, pP, zP, !1)
        }
      }
      createAnimationTimeline(PP, JP, RP, AP) {
        if (null === PP) return [];
        (Array.isArray(PP) || "number" === typeof PP) && (PP = {
          "0.0": PP
        });
        const fP = Object.entries(PP).map((PP => {
          let [RP, AP] = PP;
          const fP = Number(RP) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(fP, AP, JP)
        })).filter(gP);
        fP.sort(((PP, JP) => PP.timeFraction - JP.timeFraction)), AP && function(PP) {
          for (let JP = 1; JP < PP.length; JP++) {
            const RP = PP[JP - 1].post,
              AP = PP[JP],
              fP = DP(AP.pre),
              sP = DP(AP.post),
              SP = hP(RP, AP.pre);
            hP(RP, fP) < SP && (PP[JP] = {
              ...AP,
              pre: fP,
              post: sP
            })
          }
        }(fP);
        const sP = [];
        for (let wP = 0; wP < fP.length; wP++) {
          var SP, GP, lP;
          const PP = fP[wP],
            JP = null !== (SP = fP[wP - 1]) && void 0 !== SP ? SP : PP,
            AP = null !== (GP = fP[wP + 1]) && void 0 !== GP ? GP : PP,
            IP = null !== (lP = fP[wP + 2]) && void 0 !== lP ? lP : AP;
          sP.push({
            ...PP,
            ...RP(JP.post, JP.timeFraction, PP.post, PP.timeFraction, AP.pre, AP.timeFraction, IP.pre, IP.timeFraction)
          })
        }
        return sP
      }
      createAnimationFrameWithoutPrecomputes(PP, JP, RP) {
        let AP, fP, sP = null;
        if ("object" === typeof JP && "post" in JP) {
          var SP;
          sP = null !== (SP = JP.lerp_mode) && void 0 !== SP ? SP : null, fP = RP(JP.post), AP = void 0 !== JP.pre ? RP(JP.pre) : fP
        } else {
          const PP = RP(JP);
          fP = PP, AP = PP
        }
        return {
          timeFraction: PP,
          aP: this.createLerpMode(sP),
          pre: AP,
          post: fP
        }
      }
      createLerpMode(PP) {
        return null === PP ? AP.k.Linear : IP.LERP_MODE_SCHEMA_MAPPING[PP]
      }
    }

    function gP(PP) {
      return Number.isFinite(PP.timeFraction) && jP(PP.pre) && jP(PP.post)
    }

    function jP(PP) {
      return Number.isFinite(PP[0]) && Number.isFinite(PP[1]) && Number.isFinite(PP[2])
    }

    function vP(PP, JP, RP, AP, fP, sP, SP, GP) {
      const lP = sP - JP,
        wP = sP - AP,
        IP = GP - AP,
        gP = [null, null, null];
      for (let jP = 0; jP < gP.length; jP++) gP[jP] = yP(PP[jP], RP[jP], fP[jP], SP[jP], lP, IP);
      return {
        YP: wP,
        iP: gP
      }
    }

    function yP(PP, JP, RP, AP, sP, SP) {
      return {
        mP: fP.b.computeShortestRotation(PP, RP) / sP,
        OP: fP.b.computeShortestRotation(JP, AP) / SP,
        delta: fP.b.computeShortestRotation(JP, RP)
      }
    }

    function zP(PP, JP, RP, AP, fP, sP, SP, GP) {
      const lP = sP - JP,
        wP = sP - AP,
        IP = GP - AP,
        gP = [null, null, null];
      for (let jP = 0; jP < gP.length; jP++) gP[jP] = {
        mP: (fP[jP] - PP[jP]) / lP,
        OP: (SP[jP] - RP[jP]) / IP,
        delta: fP[jP] - RP[jP]
      };
      return {
        YP: wP,
        iP: gP
      }
    }

    function pP(PP) {
      return xP("number" === typeof PP ? [PP, PP, PP] : PP)
    }

    function xP(PP) {
      return [LP(PP[0]), LP(PP[1]), LP(PP[2])]
    }

    function LP(PP) {
      return Number.isFinite(PP) ? Math.min(SP.h, Math.max(-SP.h, PP)) : PP
    }

    function HP(PP) {
      const [JP, RP, AP] = PP, SP = -(0, sP.l)(JP), GP = -(0, sP.l)(RP), lP = (0, sP.l)(AP), wP = fP.b.quaternionFromEulerZYX(SP, GP, lP);
      return fP.b.eulerYXZFromQuaternion(wP)
    }
    IP.LERP_MODE_SCHEMA_MAPPING = {
      linear: AP.k.Linear,
      catmullrom: AP.k.CatmullRomSpline
    };
    const ZP = 1 / 16;

    function nP(PP) {
      return [-PP[0] * ZP, PP[1] * ZP, PP[2] * ZP]
    }

    function DP(PP) {
      const [JP, RP, AP] = PP;
      return [JP >= 0 ? Math.PI - JP : -Math.PI - JP, TP(RP + Math.PI), TP(AP + Math.PI)]
    }

    function TP(PP) {
      return fP.b.mod(PP + Math.PI, 2 * Math.PI) - Math.PI
    }

    function hP(PP, JP) {
      return Math.abs(fP.b.computeShortestRotation(PP[0], JP[0])) + Math.abs(fP.b.computeShortestRotation(PP[1], JP[1])) + Math.abs(fP.b.computeShortestRotation(PP[2], JP[2]))
    }
    const aP = new wP
  },
  41029: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      i: () => sP,
      k: () => AP,
      n: () => fP
    });
    let AP = function(PP) {
        return PP[PP.Linear = 0] = "Linear", PP[PP.CatmullRomSpline = 1] = "CatmullRomSpline", PP
      }({}),
      fP = function(PP) {
        return PP[PP.NoLoop = 0] = "NoLoop", PP[PP.LoopOnLastFrame = 1] = "LoopOnLastFrame", PP[PP.HoldOnLastFrame = 2] = "HoldOnLastFrame", PP
      }({}),
      sP = function(PP) {
        return PP[PP.Movement = 0] = "Movement", PP[PP.Action = 1] = "Action", PP[PP.Emote = 2] = "Emote", PP[PP.Custom = 3] = "Custom", PP
      }({}),
      SP = function(PP) {
        return PP[PP.Start = 0] = "Start", PP[PP.Stop = 1] = "Stop", PP
      }({})
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);