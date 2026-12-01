export const id = 247;
export const ids = [247];
export const modules = {
  36315: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      packDisplayName: () => me,
      packModelMessage: () => Oe,
      packModelSummary: () => ue,
      refusedPackModels: () => Re
    });
    var Be = Pe(36324),
      fe = Pe(36331);
    const Ee = "DRACO",
      Ne = 0,
      Qe = 1,
      Fe = 0,
      ge = 1,
      Ue = 32768;

    function Ke(ee) {
      const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let Pe = 0;
      const Be = () => {
          if (Pe >= ee.byteLength) throw new RangeError("past the stream");
          return ee[Pe++]
        },
        fe = () => {
          if (Pe + 4 > ee.byteLength) throw new RangeError("past the stream");
          const Be = Me.getUint32(Pe, !0);
          return Pe += 4, Be
        },
        Ke = () => {
          let ee = 0;
          for (let Me = 0; Me < 35; Me += 7) {
            const Pe = Be();
            if (ee += (127 & Pe) * 2 ** Me, 0 === (128 & Pe)) return ee
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ee = 0; ee < Ee.length; ee++)
          if (Be() !== Ee.charCodeAt(ee)) return null;
        const Me = Be(),
          ke = Be(),
          ie = Be(),
          de = Be(),
          me = Be() | Be() << 8;
        if (2 !== Me) return null;
        0 !== (me & Ue) && function(ee, Me, Pe) {
          const Be = () => {
              Me(Pe())
            },
            fe = () => {
              let Pe = 1,
                fe = !0;
              for (; Pe > 0;) {
                Pe--, fe || Be(), fe = !1;
                const Ee = ee();
                for (let Pe = 0; Pe < Ee; Pe++) Be(), Me(ee());
                Pe += ee()
              }
            },
            Ee = ee();
          for (let Ne = 0; Ne < Ee; Ne++) ee(), fe();
          fe()
        }(Ke, (Me => {
          if (Pe + Me > ee.byteLength) throw new RangeError("past the stream");
          Pe += Me
        }), Be);
        const Oe = ke < 2 ? fe : Ke;
        if (ie === Ne) return {
          faces: 0,
          vertices: fe(),
          minor: ke
        };
        if (ie !== Qe) return null;
        if (de === Fe) {
          return {
            faces: Oe(),
            vertices: Oe(),
            minor: ke
          }
        }
        if (de !== ge) return null;
        Be(), ke < 2 && Ke();
        const Re = Ke();
        return {
          faces: Ke(),
          vertices: Re,
          minor: ke
        }
      } catch {
        return null
      }
    }

    function ke(ee, Me, Pe) {
      var Be, fe;
      if (null === (Be = null === (fe = ee.extensionsUsed) || void 0 === fe ? void 0 : fe.includes("KHR_draco_mesh_compression")) || void 0 === Be || !Be) return null;
      for (const me of null !== (Ee = ee.meshes) && void 0 !== Ee ? Ee : []) {
        var Ee;
        for (const Be of me.primitives) {
          var Ne, Qe, Fe, ge, Ue, ke;
          const fe = null === (Ne = Be.extensions) || void 0 === Ne ? void 0 : Ne.KHR_draco_mesh_compression;
          if ("object" !== typeof fe || null === fe) continue;
          const Ee = null === (Qe = ee.bufferViews) || void 0 === Qe ? void 0 : Qe[fe.bufferView];
          if (null === Me || void 0 === Ee) return ie;
          const me = null !== (Fe = Ee.byteOffset) && void 0 !== Fe ? Fe : 0,
            Oe = Ke(Me.subarray(me, me + Ee.byteLength));
          if (null === Oe && !Pe) continue;
          const Re = null !== (ge = ee.accessors) && void 0 !== ge ? ge : [],
            ue = null === (Ue = Re[Be.attributes.POSITION]) || void 0 === Ue ? void 0 : Ue.count,
            Ze = void 0 === Be.indices ? 0 : null === (ke = Re[Be.indices]) || void 0 === ke ? void 0 : ke.count;
          if (null === Oe || void 0 === ue || void 0 === Ze || 3 * Oe.faces !== Ze || Oe.vertices > ue) return ie;
          if (Pe && Oe.minor < 2) return de
        }
      }
      return null
    }
    const ie = "has a Draco stream whose counts don't match its accessors",
      de = "has a Draco stream too old to decode: export it again";

    function me(ee) {
      var Me;
      return null !== (Me = ee.name) && void 0 !== Me ? Me : ee.fromFolderName || ee.id
    }

    function Oe(ee, Me, Pe) {
      return `Texture pack "${ee}": model "${Me}" was not loaded because it ${Pe}. The default model is used instead.`
    }

    function Re(ee, Me, Pe) {
      let {
        strictDraco: Ee = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ne = {};
      for (const [Qe, Fe] of Object.entries(Me)) {
        let Me;
        if (Fe.startsWith("data:")) try {
          const ee = new Uint8Array((0, fe.q)(Fe));
          if (Me = (0, Be.d)(ee), null === Me) {
            const {
              json: Pe,
              bin: Be
            } = (0, fe.z)(ee);
            Me = ke(Pe, Be, Ee)
          }
        } catch {
          Me = "is not a binary glTF 2.0 file"
        } else Me = "loads data from outside the file";
        Me && (Ne[Qe] = Me, Pe && console.warn(Oe(ee, Qe, Me)))
      }
      return Ne
    }

    function ue(ee, Me) {
      const Pe = Object.keys(Me);
      if (0 === Pe.length) return null;
      if (1 === Pe.length) return Oe(ee, Pe[0], Me[Pe[0]]);
      const Be = Pe.map((ee => `"${ee}" ${Me[ee]}`)).join("; ");
      return `Texture pack "${ee}": ${Pe.length} models were not loaded (${Be}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);