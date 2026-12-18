export const id = 309;
export const ids = [309];
export const modules = {
  39166: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      packDisplayName: () => he,
      packModelMessage: () => ue,
      packModelSummary: () => Xe,
      refusedPackModels: () => He
    });
    var Me = Ne(6244),
      qe = Ne(6251);
    const ye = "DRACO",
      Ye = 0,
      te = 1,
      le = 0,
      se = 1,
      Qe = 32768;

    function xe(ee) {
      const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let Ne = 0;
      const Me = () => {
          if (Ne >= ee.byteLength) throw new RangeError("past the stream");
          return ee[Ne++]
        },
        qe = () => {
          if (Ne + 4 > ee.byteLength) throw new RangeError("past the stream");
          const Me = Pe.getUint32(Ne, !0);
          return Ne += 4, Me
        },
        xe = () => {
          let ee = 0;
          for (let Pe = 0; Pe < 35; Pe += 7) {
            const Ne = Me();
            if (ee += (127 & Ne) * 2 ** Pe, 0 === (128 & Ne)) return ee
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ee = 0; ee < ye.length; ee++)
          if (Me() !== ye.charCodeAt(ee)) return null;
        const Pe = Me(),
          Re = Me(),
          Le = Me(),
          me = Me(),
          he = Me() | Me() << 8;
        if (2 !== Pe) return null;
        0 !== (he & Qe) && function(ee, Pe, Ne) {
          const Me = () => {
              Pe(Ne())
            },
            qe = () => {
              let Ne = 1,
                qe = !0;
              for (; Ne > 0;) {
                Ne--, qe || Me(), qe = !1;
                const ye = ee();
                for (let Ne = 0; Ne < ye; Ne++) Me(), Pe(ee());
                Ne += ee()
              }
            },
            ye = ee();
          for (let Ye = 0; Ye < ye; Ye++) ee(), qe();
          qe()
        }(xe, (Pe => {
          if (Ne + Pe > ee.byteLength) throw new RangeError("past the stream");
          Ne += Pe
        }), Me);
        const ue = Re < 2 ? qe : xe;
        if (Le === Ye) return {
          faces: 0,
          vertices: qe(),
          minor: Re
        };
        if (Le !== te) return null;
        if (me === le) {
          return {
            faces: ue(),
            vertices: ue(),
            minor: Re
          }
        }
        if (me !== se) return null;
        Me(), Re < 2 && xe();
        const He = xe();
        return {
          faces: xe(),
          vertices: He,
          minor: Re
        }
      } catch {
        return null
      }
    }

    function Re(ee, Pe, Ne) {
      var Me, qe;
      if (null === (Me = null === (qe = ee.extensionsUsed) || void 0 === qe ? void 0 : qe.includes("KHR_draco_mesh_compression")) || void 0 === Me || !Me) return null;
      for (const he of null !== (ye = ee.meshes) && void 0 !== ye ? ye : []) {
        var ye;
        for (const Me of he.primitives) {
          var Ye, te, le, se, Qe, Re;
          const qe = null === (Ye = Me.extensions) || void 0 === Ye ? void 0 : Ye.KHR_draco_mesh_compression;
          if ("object" !== typeof qe || null === qe) continue;
          const ye = null === (te = ee.bufferViews) || void 0 === te ? void 0 : te[qe.bufferView];
          if (null === Pe || void 0 === ye) return Le;
          const he = null !== (le = ye.byteOffset) && void 0 !== le ? le : 0,
            ue = xe(Pe.subarray(he, he + ye.byteLength));
          if (null === ue && !Ne) continue;
          const He = null !== (se = ee.accessors) && void 0 !== se ? se : [],
            Xe = null === (Qe = He[Me.attributes.POSITION]) || void 0 === Qe ? void 0 : Qe.count,
            de = void 0 === Me.indices ? 0 : null === (Re = He[Me.indices]) || void 0 === Re ? void 0 : Re.count;
          if (null === ue || void 0 === Xe || void 0 === de || 3 * ue.faces !== de || ue.vertices > Xe) return Le;
          if (Ne && ue.minor < 2) return me
        }
      }
      return null
    }
    const Le = "has a Draco stream whose counts don't match its accessors",
      me = "has a Draco stream too old to decode: export it again";

    function he(ee) {
      var Pe;
      return null !== (Pe = ee.name) && void 0 !== Pe ? Pe : ee.fromFolderName || ee.id
    }

    function ue(ee, Pe, Ne) {
      return `Texture pack "${ee}": model "${Pe}" was not loaded because it ${Ne}. The default model is used instead.`
    }

    function He(ee, Pe, Ne) {
      let {
        strictDraco: ye = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ye = {};
      for (const [te, le] of Object.entries(Pe)) {
        let Pe;
        if (le.startsWith("data:")) try {
          const ee = new Uint8Array((0, qe.w)(le));
          if (Pe = (0, Me.d)(ee), null === Pe) {
            const {
              json: Ne,
              bin: Me
            } = (0, qe.B)(ee);
            Pe = Re(Ne, Me, ye)
          }
        } catch {
          Pe = "is not a binary glTF 2.0 file"
        } else Pe = "loads data from outside the file";
        Pe && (Ye[te] = Pe, Ne && console.warn(ue(ee, te, Pe)))
      }
      return Ye
    }

    function Xe(ee, Pe) {
      const Ne = Object.keys(Pe);
      if (0 === Ne.length) return null;
      if (1 === Ne.length) return ue(ee, Ne[0], Pe[Ne[0]]);
      const Me = Ne.map((ee => `"${ee}" ${Pe[ee]}`)).join("; ");
      return `Texture pack "${ee}": ${Ne.length} models were not loaded (${Me}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);