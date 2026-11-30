export const id = 274;
export const ids = [274];
export const modules = {
  39213: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      g: () => AC,
      k: () => aC
    });
    const oC = 1024,
      aC = 16,
      PC = 36e4;
    class AC {
      constructor(CC) {
        this.boneCount = CC, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Array(3 * CC), this.scale = new Float64Array(3 * CC).fill(1), this.touched = new Uint8Array(CC)
      }
      clampToLimits() {
        for (let CC = 0; CC < this.boneCount; CC++)
          if (0 !== this.touched[CC])
            for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) {
              const CC = this.rotation[DC],
                lC = this.position[DC],
                AC = this.scale[DC];
              CC >= -36e4 && CC <= PC || (this.rotation[DC] = LC(CC, PC)), lC >= -1024 && lC <= oC || (this.position[DC] = LC(lC, oC)), AC >= -aC && AC <= aC || (this.scale[DC] = LC(AC, aC, 1))
            }
      }
      reset() {
        for (let CC = 0; CC < this.boneCount; CC++)
          if (0 !== this.touched[CC]) {
            this.touched[CC] = 0;
            for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) this.rotation[DC] = 0, this.position[DC] = 0, this.scale[DC] = 1
          }
      }
    }
    class KC {
      constructor(CC) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Array(3 * CC), this.scaleDelta = new Float64Array(3 * CC), this.boneWeight = new Float64Array(CC), this.touched = new Uint8Array(CC), this.overrides = new Uint8Array(CC), this.touchedBones = new Int32Array(CC)
      }
      touch(CC, DC, lC) {
        0 === this.touched[CC] && (this.touched[CC] = 1, this.touchedBones[this.touchedCount++] = CC), this.boneWeight[CC] += DC, lC && (this.overrides[CC] = 1)
      }
      applyTo(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let aC = 0; aC < this.touchedCount; aC++) {
          const PC = this.touchedBones[aC],
            AC = this.boneWeight[PC];
          if (lC || 1 === this.overrides[PC]) {
            const lC = DC * Math.min(1, AC);
            for (let DC = 3 * PC; DC < 3 * PC + 3; DC++) CC.rotation[DC] += (this.rotation[DC] / AC - CC.rotation[DC]) * lC, CC.position[DC] += (this.position[DC] / AC - CC.position[DC]) * lC, CC.scale[DC] += (1 + this.scaleDelta[DC] / AC - CC.scale[DC]) * lC
          } else {
            const lC = oC && AC > 1 ? DC / AC : DC;
            for (let DC = 3 * PC; DC < 3 * PC + 3; DC++) CC.rotation[DC] += this.rotation[DC] * lC, CC.position[DC] += this.position[DC] * lC, CC.scale[DC] *= 1 + this.scaleDelta[DC] * lC
          }
          CC.touched[PC] = 1
        }
      }
      clear() {
        for (let CC = 0; CC < this.touchedCount; CC++) {
          const DC = this.touchedBones[CC];
          this.touched[DC] = 0, this.overrides[DC] = 0, this.boneWeight[DC] = 0;
          for (let CC = 3 * DC; CC < 3 * DC + 3; CC++) this.rotation[CC] = 0, this.position[CC] = 0, this.scaleDelta[CC] = 0
        }
        this.touchedCount = 0
      }
    }

    function LC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(CC) ? lC : Math.min(DC, Math.max(-DC, CC))
    }
  },
  39204: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      g: () => KC
    });
    var oC = lC(39194),
      aC = lC(382),
      PC = lC(2178),
      AC = lC(39213);

    function KC(CC) {
      if ("RP" in CC) return jC.createAnimationScript(CC);
      return new bC(CC).createAnimationScript()
    }

    function LC(CC, DC, lC, aC) {
      const PC = CC.RP <= 0 ? 1 : DC + lC * Math.max(0, aC) / CC.RP;
      return CC.EP === oC.h.LoopOnLastFrame ? PC % 1 : CC.EP === oC.h.NoLoop && PC >= 1 ? null : Math.min(1, PC)
    }
    class vC {
      createAnimationScript(CC) {
        const {
          RP: DC,
          loop: lC,
          xP: oC
        } = CC;
        return {
          RP: Math.round(DC),
          EP: this.createLoopMode(null !== lC && void 0 !== lC && lC),
          xP: this.createNodeSkeletonAnimationScript(null !== oC && void 0 !== oC ? oC : null)
        }
      }
      createLoopMode(CC) {
        switch (CC) {
          case !1:
            return oC.h.NoLoop;
          case !0:
            return oC.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return oC.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${CC}`)
      }
      createNodeSkeletonAnimationScript(CC) {
        if (null === CC) return null;
        const DC = {};
        for (const lC in CC) {
          const oC = CC[lC];
          DC[lC] = this.createNodeAnimationScript(oC)
        }
        return DC
      }
      createNodeAnimationScript(CC) {
        const {
          timeline: DC
        } = CC, lC = DC.filter((CC => Number.isFinite(CC.timeFraction)));
        return lC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(lC, "rotation", kC),
          position: this.createTimelineFromKeyframes(lC, "position", rC),
          scale: this.createTimelineFromKeyframes(lC, "scale", rC, iC)
        }
      }
      createTimelineFromKeyframes(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC;
        const aC = [];
        for (const vC of CC) {
          const CC = vC[DC];
          if (CC) {
            const DC = this.createAnimationFrameWithoutPrecomputes(vC.timeFraction, CC, oC);
            cC(DC) && aC.push(DC)
          }
        }
        const PC = [];
        for (let vC = 0; vC < aC.length; vC++) {
          var AC, KC, LC;
          const CC = aC[vC],
            DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
            oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
            bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
          PC.push({
            ...CC,
            ...lC(DC.post, DC.timeFraction, CC.post, CC.timeFraction, oC.pre, oC.timeFraction, bC.pre, bC.timeFraction)
          })
        }
        return PC
      }
      createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
        let oC, aC, PC = null;
        var AC;
        if ("object" === typeof DC && "point" in DC) PC = null !== (AC = DC.uP) && void 0 !== AC ? AC : null, oC = DC.point, aC = DC.point;
        else if ("object" === typeof DC && "pre" in DC) {
          var KC;
          PC = null !== (KC = DC.uP) && void 0 !== KC ? KC : null, oC = DC.pre, aC = DC.post
        } else oC = DC, aC = DC;
        return {
          timeFraction: CC,
          uP: this.createLerpMode(PC),
          pre: lC(oC),
          post: lC(aC)
        }
      }
      createLerpMode(CC) {
        return null === CC ? oC.f.Linear : vC.LERP_MODE_SCHEMA_MAPPING[CC]
      }
    }
    vC.LERP_MODE_SCHEMA_MAPPING = {
      linear: oC.f.Linear,
      "catmull-rom-spline": oC.f.CatmullRomSpline
    };
    class bC {
      constructor(CC) {
        this.animationSchema = CC
      }
      createAnimationScript() {
        const {
          animation_length: CC,
          loop: DC,
          bones: lC
        } = this.animationSchema;
        return {
          RP: Math.round(1e3 * CC),
          EP: this.createLoopMode(null !== DC && void 0 !== DC && DC),
          xP: this.createNodeSkeletonAnimationScript(null !== lC && void 0 !== lC ? lC : null)
        }
      }
      createLoopMode(CC) {
        switch (CC) {
          case !1:
            return oC.h.NoLoop;
          case !0:
            return oC.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return oC.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${CC}`)
      }
      createNodeSkeletonAnimationScript(CC) {
        if (null === CC) return null;
        const DC = {};
        for (const lC in CC) {
          const oC = CC[lC];
          DC[lC] = this.createNodeAnimationScript(oC)
        }
        return DC
      }
      createNodeAnimationScript(CC) {
        const {
          rotation: DC,
          position: lC,
          scale: oC
        } = CC;
        return {
          rotation: this.createAnimationTimeline(null !== DC && void 0 !== DC ? DC : null, RC, kC, !0),
          position: this.createAnimationTimeline(null !== lC && void 0 !== lC ? lC : null, xC, rC, !1),
          scale: this.createAnimationTimeline(null !== oC && void 0 !== oC ? oC : null, yC, rC, !1)
        }
      }
      createAnimationTimeline(CC, DC, lC, oC) {
        if (null === CC) return [];
        (Array.isArray(CC) || "number" === typeof CC) && (CC = {
          "0.0": CC
        });
        const aC = Object.entries(CC).map((CC => {
          let [lC, oC] = CC;
          const aC = Number(lC) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(aC, oC, DC)
        })).filter(cC);
        aC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), oC && function(CC) {
          for (let DC = 1; DC < CC.length; DC++) {
            const lC = CC[DC - 1].post,
              oC = CC[DC],
              aC = nC(oC.pre),
              PC = nC(oC.post),
              AC = uC(lC, oC.pre);
            uC(lC, aC) < AC && (CC[DC] = {
              ...oC,
              pre: aC,
              post: PC
            })
          }
        }(aC);
        const PC = [];
        for (let vC = 0; vC < aC.length; vC++) {
          var AC, KC, LC;
          const CC = aC[vC],
            DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
            oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
            bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
          PC.push({
            ...CC,
            ...lC(DC.post, DC.timeFraction, CC.post, CC.timeFraction, oC.pre, oC.timeFraction, bC.pre, bC.timeFraction)
          })
        }
        return PC
      }
      createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
        let oC, aC, PC = null;
        if ("object" === typeof DC && "post" in DC) {
          var AC;
          PC = null !== (AC = DC.lerp_mode) && void 0 !== AC ? AC : null, aC = lC(DC.post), oC = void 0 !== DC.pre ? lC(DC.pre) : aC
        } else {
          const CC = lC(DC);
          aC = CC, oC = CC
        }
        return {
          timeFraction: CC,
          uP: this.createLerpMode(PC),
          pre: oC,
          post: aC
        }
      }
      createLerpMode(CC) {
        return null === CC ? oC.f.Linear : bC.LERP_MODE_SCHEMA_MAPPING[CC]
      }
    }

    function cC(CC) {
      return Number.isFinite(CC.timeFraction) && hC(CC.pre) && hC(CC.post)
    }

    function hC(CC) {
      return Number.isFinite(CC[0]) && Number.isFinite(CC[1]) && Number.isFinite(CC[2])
    }

    function kC(CC, DC, lC, oC, aC, PC, AC, KC) {
      const LC = PC - DC,
        vC = PC - oC,
        bC = KC - oC,
        cC = [null, null, null];
      for (let hC = 0; hC < cC.length; hC++) cC[hC] = QC(CC[hC], lC[hC], aC[hC], AC[hC], LC, bC);
      return {
        jP: vC,
        SP: cC
      }
    }

    function QC(CC, DC, lC, oC, PC, AC) {
      return {
        sP: aC.d.computeShortestRotation(CC, lC) / PC,
        ZP: aC.d.computeShortestRotation(DC, oC) / AC,
        delta: aC.d.computeShortestRotation(DC, lC)
      }
    }

    function rC(CC, DC, lC, oC, aC, PC, AC, KC) {
      const LC = PC - DC,
        vC = PC - oC,
        bC = KC - oC,
        cC = [null, null, null];
      for (let hC = 0; hC < cC.length; hC++) cC[hC] = {
        sP: (aC[hC] - CC[hC]) / LC,
        ZP: (AC[hC] - lC[hC]) / bC,
        delta: aC[hC] - lC[hC]
      };
      return {
        jP: vC,
        SP: cC
      }
    }

    function yC(CC) {
      return iC("number" === typeof CC ? [CC, CC, CC] : CC)
    }

    function iC(CC) {
      return [XC(CC[0]), XC(CC[1]), XC(CC[2])]
    }

    function XC(CC) {
      return Number.isFinite(CC) ? Math.min(AC.k, Math.max(-AC.k, CC)) : CC
    }

    function RC(CC) {
      const [DC, lC, oC] = CC, AC = -(0, PC.o)(DC), KC = -(0, PC.o)(lC), LC = (0, PC.o)(oC), vC = aC.d.quaternionFromEulerZYX(AC, KC, LC);
      return aC.d.eulerYXZFromQuaternion(vC)
    }
    bC.LERP_MODE_SCHEMA_MAPPING = {
      linear: oC.f.Linear,
      catmullrom: oC.f.CatmullRomSpline
    };
    const EC = 1 / 16;

    function xC(CC) {
      return [-CC[0] * EC, CC[1] * EC, CC[2] * EC]
    }

    function nC(CC) {
      const [DC, lC, oC] = CC;
      return [DC >= 0 ? Math.PI - DC : -Math.PI - DC, wC(lC + Math.PI), wC(oC + Math.PI)]
    }

    function wC(CC) {
      return aC.d.mod(CC + Math.PI, 2 * Math.PI) - Math.PI
    }

    function uC(CC, DC) {
      return Math.abs(aC.d.computeShortestRotation(CC[0], DC[0])) + Math.abs(aC.d.computeShortestRotation(CC[1], DC[1])) + Math.abs(aC.d.computeShortestRotation(CC[2], DC[2]))
    }
    const jC = new vC
  },
  39194: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => PC,
      f: () => oC,
      h: () => aC
    });
    let oC = function(CC) {
        return CC[CC.Linear = 0] = "Linear", CC[CC.CatmullRomSpline = 1] = "CatmullRomSpline", CC
      }({}),
      aC = function(CC) {
        return CC[CC.NoLoop = 0] = "NoLoop", CC[CC.LoopOnLastFrame = 1] = "LoopOnLastFrame", CC[CC.HoldOnLastFrame = 2] = "HoldOnLastFrame", CC
      }({}),
      PC = function(CC) {
        return CC[CC.Movement = 0] = "Movement", CC[CC.Action = 1] = "Action", CC[CC.Emote = 2] = "Emote", CC[CC.Custom = 3] = "Custom", CC
      }({}),
      AC = function(CC) {
        return CC[CC.Start = 0] = "Start", CC[CC.Stop = 1] = "Stop", CC
      }({})
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);