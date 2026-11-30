export const id = 269;
export const ids = [269, 275, 279];
export const modules = {
  42624: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => ls
    });
    var Ts = fs(40759),
      ws = fs(42422),
      Ds = fs(42593),
      Ks = {};
    class ls {
      constructor(ss) {
        this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
      }
      add(ss) {
        const Qs = ss.getSimpleName();
        this.attached[Qs] ? Ts.e.Warn("camera input of type " + Qs + " already exists on camera") : (this.attached[Qs] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(this.noPreventDefault))
      }
      remove(ss) {
        for (const Qs in this.attached) {
          const fs = this.attached[Qs];
          if (fs === ss) return fs.detachControl(), fs.camera = null, delete this.attached[Qs], void this.rebuildInputCheck()
        }
      }
      removeByType(ss) {
        for (const Qs in this.attached) {
          const fs = this.attached[Qs];
          fs.getClassName() === ss && (fs.detachControl(), fs.camera = null, delete this.attached[Qs], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(ss) {
        const Qs = this.checkInputs;
        return () => {
          Qs(), ss()
        }
      }
      attachInput(ss) {
        this.attachedToElement && ss.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          ss = !Ds.b.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
          for (const Qs in this.attached) this.attached[Qs].attachControl(ss)
        }
      }
      detachElement() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qs in this.attached) this.attached[Qs].detachControl(), ss && (this.attached[Qs].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const ss in this.attached) {
          const Qs = this.attached[ss];
          Qs.checkInputs && (this.checkInputs = this._addCheckInputs(Qs.checkInputs.bind(Qs)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(ss) {
        const Qs = {};
        for (const fs in this.attached) {
          const ss = this.attached[fs],
            Ts = ws.e.Serialize(ss);
          Qs[ss.getClassName()] = Ts
        }
        ss.inputsmgr = Qs
      }
      parse(ss) {
        const Qs = ss.inputsmgr;
        if (Qs) {
          this.clear();
          for (const ss in Qs) {
            const fs = Ks[ss];
            if (fs) {
              const Ts = Qs[ss],
                Ds = ws.e.Parse((() => new fs), Ts, null);
              this.add(Ds)
            }
          }
        } else
          for (const fs in this.attached) {
            const Qs = Ks[this.attached[fs].getClassName()];
            if (Qs) {
              const Ts = ws.e.Parse((() => new Qs), ss, null);
              this.remove(this.attached[fs]), this.add(Ts)
            }
          }
      }
    }
  },
  42632: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.c
    });
    var Ts = fs(42641);
    (0, Ts.e)()
  },
  42641: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => as
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(39168),
      ls = fs(42644),
      Fs = fs(42601),
      vs = fs(39095);
    let Us = (() => {
        var ss;
        let Qs, fs, Fs = ls.c,
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        return ss = class extends Fs {
          constructor(ss, Qs, fs, ws) {
            super(ss, fs, ws), this.groundColor = (0, Ts.l)(this, vs, new Ks.d(0, 0, 0)), this.direction = ((0, Ts.l)(this, Us), (0, Ts.l)(this, Hs, void 0)), (0, Ts.l)(this, as), this.direction = Qs || Ds.m.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ds.m.Normalize(ss.subtract(Ds.m.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", fs.x, fs.y, fs.z, 0, Qs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qs), this
          }
          transferToNodeMaterialEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return ss.setFloat3(Qs, fs.x, fs.y, fs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ds.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ls.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Qs) {
            ss["HEMILIGHT" + Qs] = !0
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.p)()], fs = [(0, ws.F)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Qs) => {
                ss.groundColor = Qs
              }
            },
            metadata: Ds
          }, vs, Us), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Qs) => {
                ss.direction = Qs
              }
            },
            metadata: Ds
          }, Hs, as), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Hs = !1;

    function as() {
      Hs || (Hs = !0, Fs.b.AddNodeConstructor("Light_Type_3", ((ss, Qs) => () => new Us(ss, Ds.m.Zero(), Qs))), (0, vs.h)("BABYLON.HemisphericLight", Us))
    }
  },
  39164: (ss, Qs, fs) => {
    fs.d(Qs, {
      Color3: () => Ts.d,
      e: () => Ts.e
    });
    var Ts = fs(39168);
    (0, Ts.h)()
  },
  39764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39771);
    class ws {
      static GetPlanes(ss) {
        const Qs = [];
        for (let fs = 0; fs < 6; fs++) Qs.push(new Ts.c(0, 0, 0, 0));
        return ws.GetPlanesToRef(ss, Qs), Qs
      }
      static GetNearPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[2], Qs.normal.y = fs[7] + fs[6], Qs.normal.z = fs[11] + fs[10], Qs.d = fs[15] + fs[14], Qs.normalize()
      }
      static GetFarPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[2], Qs.normal.y = fs[7] - fs[6], Qs.normal.z = fs[11] - fs[10], Qs.d = fs[15] - fs[14], Qs.normalize()
      }
      static GetLeftPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[0], Qs.normal.y = fs[7] + fs[4], Qs.normal.z = fs[11] + fs[8], Qs.d = fs[15] + fs[12], Qs.normalize()
      }
      static GetRightPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[0], Qs.normal.y = fs[7] - fs[4], Qs.normal.z = fs[11] - fs[8], Qs.d = fs[15] - fs[12], Qs.normalize()
      }
      static GetTopPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[1], Qs.normal.y = fs[7] - fs[5], Qs.normal.z = fs[11] - fs[9], Qs.d = fs[15] - fs[13], Qs.normalize()
      }
      static GetBottomPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[1], Qs.normal.y = fs[7] + fs[5], Qs.normal.z = fs[11] + fs[9], Qs.d = fs[15] + fs[13], Qs.normalize()
      }
      static GetPlanesToRef(ss, Qs) {
        ws.GetNearPlaneToRef(ss, Qs[0]), ws.GetFarPlaneToRef(ss, Qs[1]), ws.GetLeftPlaneToRef(ss, Qs[2]), ws.GetRightPlaneToRef(ss, Qs[3]), ws.GetTopPlaneToRef(ss, Qs[4]), ws.GetBottomPlaneToRef(ss, Qs[5])
      }
      static IsPointInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; fs++)
          if (Qs[fs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  39771: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs, ws) {
        this.normal = new Ts.m(ss, Qs, fs), this.d = ws
      }
      aDs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ws(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Qs = 0;
        return 0 !== ss && (Qs = 1 / ss), this.normal.x *= Qs, this.normal.y *= Qs, this.normal.z *= Qs, this.d *= Qs, this
      }
      transform(ss) {
        const Qs = ws._TmpMatrix;
        ss.invertToRef(Qs);
        const fs = Qs.m,
          Ts = this.normal.x,
          Ds = this.normal.y,
          Ks = this.normal.z,
          ls = this.d,
          Fs = Ts * fs[0] + Ds * fs[1] + Ks * fs[2] + ls * fs[3],
          vs = Ts * fs[4] + Ds * fs[5] + Ks * fs[6] + ls * fs[7],
          Us = Ts * fs[8] + Ds * fs[9] + Ks * fs[10] + ls * fs[11],
          Hs = Ts * fs[12] + Ds * fs[13] + Ks * fs[14] + ls * fs[15];
        return new ws(Fs, vs, Us, Hs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Qs, fs) {
        const Ts = Qs.x - ss.x,
          ws = Qs.y - ss.y,
          Ds = Qs.z - ss.z,
          Ks = fs.x - ss.x,
          ls = fs.y - ss.y,
          Fs = fs.z - ss.z,
          vs = ws * Fs - Ds * ls,
          Us = Ds * Ks - Ts * Fs,
          Hs = Ts * ls - ws * Ks,
          as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
        let Bs;
        return Bs = 0 !== as ? 1 / as : 0, this.normal.x = vs * Bs, this.normal.y = Us * Bs, this.normal.z = Hs * Bs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Qs) {
        return Ts.m.Dot(this.normal, ss) <= Qs
      }
      signedDistanceTo(ss) {
        return Ts.m.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ws(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Qs, fs) {
        const Ts = new ws(0, 0, 0, 0);
        return Ts.copyFromPoints(ss, Qs, fs), Ts
      }
      static FromPositionAndNormal(ss, Qs) {
        const fs = new ws(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Qs, fs)
      }
      static FromPositionAndNormalToRef(ss, Qs, fs) {
        return fs.normal.RJ(Qs), fs.normal.normalize(), fs.d = -ss.dot(fs.normal), fs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Qs, fs) {
        const ws = -(Qs.x * ss.x + Qs.y * ss.y + Qs.z * ss.z);
        return Ts.m.Dot(fs, Qs) + ws
      }
    }
    ws._TmpMatrix = Ts.c.Identity()
  },
  39044: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Matrix: () => Ts.c,
      Quaternion: () => Ts.d,
      RegisterMathVector: () => Ts.g,
      TmpVectors: () => Ts.i,
      Vector2: () => Ts.k,
      rO: () => Ts.m,
      Vector4: () => Ts.n
    });
    var Ts = fs(39049);
    (0, Ts.g)()
  },
  40111: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs, Ts) {
        this.x = ss, this.y = Qs, this.width = fs, this.height = Ts
      }
      toGlobal(ss, Qs) {
        return new Ts(this.x * ss, this.y * Qs, this.width * ss, this.height * Qs)
      }
      toGlobalToRef(ss, Qs, fs) {
        return fs.x = this.x * ss, fs.y = this.y * Qs, fs.width = this.width * ss, fs.height = this.height * Qs, this
      }
      clone() {
        return new Ts(this.x, this.y, this.width, this.height)
      }
    }
  },
  42783: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(39049),
      ws = fs(39168),
      Ds = fs(42789),
      Ks = fs(42802),
      ls = fs(42819);

    function Fs(ss) {
      let Qs = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const fs = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Ds = [],
        Fs = ss.width || ss.size || 1,
        vs = ss.height || ss.size || 1,
        Us = ss.depth || ss.size || 1,
        Hs = ss.wrap || !1;
      let as = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
        Bs = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
      as = (as + 4) % 4, Bs = (Bs + 4) % 4;
      let Os = [2, 0, 3, 1][as],
        As = [2, 0, 1, 3][Bs],
        Ms = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Hs) {
        Qs = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ms = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let ss = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          fs = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Ts = [17, 18, 19, 16],
          ws = [22, 23, 20, 21];
        for (; Os > 0;) ss.unshift(ss.pop()), Ts.unshift(Ts.pop()), Os--;
        for (; As > 0;) fs.unshift(fs.pop()), ws.unshift(ws.pop()), As--;
        ss = ss.flat(), fs = fs.flat(), Ms = Ms.concat(ss).concat(fs), Qs.push(Ts[0], Ts[2], Ts[3], Ts[0], Ts[1], Ts[2]), Qs.push(ws[0], ws[2], ws[3], ws[0], ws[1], ws[2])
      }
      const ys = [Fs / 2, vs / 2, Us / 2],
        es = Ms.reduce(((ss, Qs, fs) => ss.concat(Qs * ys[fs % 3])), []),
        ns = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Ks.d.DEFAULTSIDE,
        Ns = ss.faceUV || new Array(6),
        cs = ss.faceColors,
        Gs = [];
      for (let Ks = 0; Ks < 6; Ks++) void 0 === Ns[Ks] && (Ns[Ks] = new Ts.n(0, 0, 1, 1)), cs && void 0 === cs[Ks] && (cs[Ks] = new ws.e(1, 1, 1, 1));
      for (let Ts = 0; Ts < 6; Ts++)
        if (Ds.push(Ns[Ts].z, ls.b ? 1 - Ns[Ts].w : Ns[Ts].w), Ds.push(Ns[Ts].x, ls.b ? 1 - Ns[Ts].w : Ns[Ts].w), Ds.push(Ns[Ts].x, ls.b ? 1 - Ns[Ts].y : Ns[Ts].y), Ds.push(Ns[Ts].z, ls.b ? 1 - Ns[Ts].y : Ns[Ts].y), cs)
          for (let ss = 0; ss < 4; ss++) Gs.push(cs[Ts].r, cs[Ts].g, cs[Ts].b, cs[Ts].a);
      Ks.d._ComputeSides(ns, es, Qs, fs, Ds, ss.frontUVs, ss.backUVs);
      const Cs = new Ks.d;
      if (Cs.indices = Qs, Cs.positions = es, Cs.normals = fs, Cs.uvs = Ds, cs) {
        const ss = ns === Ks.d.DOUBLESIDE ? Gs.concat(Gs) : Gs;
        Cs.colors = ss
      }
      return Cs
    }

    function vs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ts = new Ds.d(ss, fs);
      Qs.sideOrientation = Ds.d._GetDefaultSideOrientation(Qs.sideOrientation), Ts._originalBuilderSideOrientation = Qs.sideOrientation;
      return Fs(Qs).applyToMesh(Ts, Qs.updatable), Ts
    }
    let Us = !1;
    Us || (Us = !0, Ks.d.CreateBox = Fs, Ds.d.CreateBox = function(ss, Qs) {
      return vs(ss, {
        size: Qs,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  42845: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs
    });
    var Ts = fs(39049),
      ws = fs(42789),
      Ds = fs(42802),
      Ks = fs(42847),
      ls = fs(42534),
      Fs = fs(40759);

    function vs(ss) {
      const Qs = [],
        fs = [],
        Ts = ss.lines,
        ws = ss.colors,
        Ks = [];
      let ls = 0;
      for (let Ds = 0; Ds < Ts.length; Ds++) {
        const ss = Ts[Ds];
        for (let Ts = 0; Ts < ss.length; Ts++) {
          const {
            x: Fs,
            y: vs,
            z: Us
          } = ss[Ts];
          if (fs.push(Fs, vs, Us), ws) {
            const ss = ws[Ds],
              {
                r: Qs,
                g: fs,
                b: ls,
                a: Fs
              } = ss[Ts];
            Ks.push(Qs, fs, ls, Fs)
          }
          Ts > 0 && (Qs.push(ls - 1), Qs.push(ls)), ls++
        }
      }
      const Fs = new Ds.d;
      return Fs.indices = Qs, Fs.positions = fs, ws && (Fs.colors = Ks), Fs
    }

    function Us(ss) {
      const Qs = ss.dashSize || 3,
        fs = ss.gapSize || 1,
        ws = ss.dashNb || 200,
        Ks = ss.points,
        ls = [],
        Fs = [],
        vs = Ts.m.Zero();
      let Us, Hs, as, Bs = 0,
        Os = 0;
      for (as = 0; as < Ks.length - 1; as++) Ks[as + 1].subtractToRef(Ks[as], vs), Bs += vs.length();
      const As = Bs / ws,
        Ms = Qs * As / (Qs + fs);
      for (as = 0; as < Ks.length - 1; as++) {
        Ks[as + 1].subtractToRef(Ks[as], vs), Us = Math.floor(vs.length() / As), vs.normalize();
        for (let ss = 0; ss < Us; ss++) Hs = As * ss, ls.push(Ks[as].x + Hs * vs.x, Ks[as].y + Hs * vs.y, Ks[as].z + Hs * vs.z), ls.push(Ks[as].x + (Hs + Ms) * vs.x, Ks[as].y + (Hs + Ms) * vs.y, Ks[as].z + (Hs + Ms) * vs.z), Fs.push(Os, Os + 1), Os += 2
      }
      const ys = new Ds.d;
      return ys.positions = ls, ys.indices = Fs, ys
    }

    function Hs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ts = Qs.instance,
        ws = Qs.lines,
        Ds = Qs.colors;
      if (Ts) {
        const ss = Ts.getVerticesData(ls.n.PositionKind);
        let Qs, fs;
        Ds && (Qs = Ts.getVerticesData(ls.n.ColorKind));
        let Ks = 0,
          Fs = 0;
        for (let Ts = 0; Ts < ws.length; Ts++) {
          const ls = ws[Ts];
          for (let ws = 0; ws < ls.length; ws++) ss[Ks] = ls[ws].x, ss[Ks + 1] = ls[ws].y, ss[Ks + 2] = ls[ws].z, Ds && Qs && (fs = Ds[Ts], Qs[Fs] = fs[ws].r, Qs[Fs + 1] = fs[ws].g, Qs[Fs + 2] = fs[ws].b, Qs[Fs + 3] = fs[ws].a, Fs += 4), Ks += 3
        }
        return Ts.updateVerticesData(ls.n.PositionKind, ss, !1, !1), Ds && Qs && Ts.updateVerticesData(ls.n.ColorKind, Qs, !1, !1), Ts.refreshBoundingInfo(), Ts
      }
      const Fs = !!Ds,
        Us = new Ks.d(ss, fs, null, void 0, void 0, Fs, Qs.useVertexAlpha, Qs.material);
      return vs(Qs).applyToMesh(Us, Qs.updatable), Us
    }

    function as(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ts = Qs.colors ? [Qs.colors] : null;
      return Hs(ss, {
        lines: [Qs.points],
        updatable: Qs.updatable,
        instance: Qs.instance,
        colors: Ts,
        useVertexAlpha: Qs.useVertexAlpha,
        material: Qs.material
      }, fs)
    }

    function Bs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ds = Qs.points,
        ls = Qs.instance,
        vs = Qs.gapSize || 1,
        Hs = Qs.dashSize || 3;
      if (ls) {
        const ss = ss => {
          const Qs = Ts.m.Zero(),
            fs = ss.length / 6;
          let ws, Ks, Fs, vs, Us = 0,
            Hs = 0;
          for (Fs = 0; Fs < Ds.length - 1; Fs++) Ds[Fs + 1].subtractToRef(Ds[Fs], Qs), Us += Qs.length();
          const as = Us / fs,
            Bs = ls._creationDataStorage.dashSize,
            Os = Bs * as / (Bs + ls._creationDataStorage.gapSize);
          for (Fs = 0; Fs < Ds.length - 1; Fs++)
            for (Ds[Fs + 1].subtractToRef(Ds[Fs], Qs), ws = Math.floor(Qs.length() / as), Qs.normalize(), vs = 0; vs < ws && Hs < ss.length;) Ks = as * vs, ss[Hs] = Ds[Fs].x + Ks * Qs.x, ss[Hs + 1] = Ds[Fs].y + Ks * Qs.y, ss[Hs + 2] = Ds[Fs].z + Ks * Qs.z, ss[Hs + 3] = Ds[Fs].x + (Ks + Os) * Qs.x, ss[Hs + 4] = Ds[Fs].y + (Ks + Os) * Qs.y, ss[Hs + 5] = Ds[Fs].z + (Ks + Os) * Qs.z, Hs += 6, vs++;
          for (; Hs < ss.length;) ss[Hs] = Ds[Fs].x, ss[Hs + 1] = Ds[Fs].y, ss[Hs + 2] = Ds[Fs].z, Hs += 3
        };
        return (Qs.dashNb || Qs.dashSize || Qs.gapSize || Qs.useVertexAlpha || Qs.material) && Fs.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), ls.updateMeshPositions(ss, !1), ls
      }
      const as = new Ks.d(ss, fs, null, void 0, void 0, void 0, Qs.useVertexAlpha, Qs.material);
      return Us(Qs).applyToMesh(as, Qs.updatable), as._creationDataStorage = new ws.g, as._creationDataStorage.dashSize = Hs, as._creationDataStorage.gapSize = vs, as
    }
    let Os = !1;
    Os || (Os = !0, Ds.d.CreateLineSystem = vs, Ds.d.CreateDashedLines = Us, ws.d.CreateLines = function(ss, Qs) {
      return as(ss, {
        points: Qs,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, ws.d.CreateDashedLines = function(ss, Qs, fs, Ts, ws) {
      return Bs(ss, {
        points: Qs,
        dashSize: fs,
        gapSize: Ts,
        dashNb: ws,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  42847: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => As
    });
    var Ts, ws, Ds = fs(39168),
      Ks = fs(42534),
      ls = fs(42789),
      Fs = fs(42851),
      vs = fs(42676),
      Us = fs(42853),
      Hs = fs(42282);
    class as extends ls.d {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let Qs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ts = arguments.length > 5 ? arguments[5] : void 0,
          ws = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Qs, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Ts, this.useVertexAlpha = ws, this.color = new Ds.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Qs && (this.color = Qs.color.clone(), this.alpha = Qs.alpha, this.useVertexColor = Qs.useVertexColor, this.useVertexAlpha = Qs.useVertexAlpha), this.intersectionThreshold = .1;
        const Fs = {
          attributes: [Ks.n.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Fs.defines.push("#define VERTEXALPHA") : Fs.needAlphaBlending = !1, this.useVertexColor ? (Fs.defines.push("#define VERTEXCOLOR"), Fs.attributes.push(Ks.n.ColorKind)) : (Fs.uniforms.push("color"), this._color4 = new Ds.e), ls) this.material = ls;
        else {
          this.Rm().tO().isWebGPU && !as.ForceGLSL && (this._shaderLanguage = 1), Fs.shaderLanguage = this._shaderLanguage, Fs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([fs.e(668).then((() => fs(55386))), fs.e(674).then((() => fs(55389)))]) : await Promise.all([fs.e(650).then((() => fs(55396))), fs.e(656).then((() => fs(55402)))])
          };
          const ss = new Us.t("colorShader", this.Rm(), "color", Fs, !1);
          ss.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ss)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ss) {
        const Qs = this.material;
        if (Qs === ss) return;
        const fs = Qs && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), fs && Qs?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = vs.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, Qs) {
        if (!this._geometry) return this;
        const fs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Qs, fs) : this._geometry._bind(Qs, fs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: Qs,
            b: fs
          } = this.color;
          this._color4.set(ss, Qs, fs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, Qs, fs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Ts = this.Rm().tO();
        return this._unIndexed ? Ts.drawArraysType(vs.c.LineListDrawMode, ss.verticesStart, ss.verticesCount, fs) : Ts.drawElementsType(vs.c.LineListDrawMode, ss.indexStart, ss.indexCount, fs), this
      }
      dispose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Qs) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (Qs && void 0 === Qs._addToSceneRootNodes) {
          const fs = Qs;
          return fs.source = this, new as(ss, this.Rm(), fs.parent, fs.source, fs.doNotCloneChildren)
        }
        return new as(ss, this.Rm(), Qs, this, fs)
      }
      createInstance(ss) {
        const Qs = new Bs(ss, this);
        if (this.YV) {
          Qs.YV = {};
          for (const ss in this.YV) Qs.YV[ss] = this.YV[ss]
        }
        return Qs
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.aDs(), ss.alpha = this.alpha
      }
      static Parse(ss, Qs) {
        const fs = new as(ss.name, Qs);
        return fs.color = Ds.d.FromArray(ss.color), fs.alpha = ss.alpha, fs
      }
    }
    as.ForceGLSL = !1;
    class Bs extends Fs.b {
      constructor(ss, Qs) {
        super(ss, Qs), this.intersectionThreshold = Qs.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Os = !1;

    function As() {
      Os || (Os = !0, ls.d._LinesMeshParser = (ss, Qs) => as.Parse(ss, Qs))
    }(Ts = as.prototype).enableEdgesRendering ?? (Ts.enableEdgesRendering = (0, Hs.h)("LinesMesh", "enableEdgesRendering")), (ws = Bs.prototype).enableEdgesRendering ?? (ws.enableEdgesRendering = (0, Hs.h)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  },
  42484: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.d
    });
    var Ts = fs(42486);
    (0, Ts.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);