export const id = 309;
export const ids = [309];
export const modules = {
  39233: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      packDisplayName: () => PO,
      packModelMessage: () => xO,
      packModelSummary: () => pO,
      refusedPackModels: () => XO
    });
    var TO = MO(6105),
      SO = MO(6113);
    const HO = "DRACO",
      IO = 0,
      uO = 1,
      kO = 0,
      aO = 1,
      QO = 32768;

    function LO(OO) {
      const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      let MO = 0;
      const TO = () => {
          if (MO >= OO.byteLength) throw new RangeError("past the stream");
          return OO[MO++]
        },
        SO = () => {
          if (MO + 4 > OO.byteLength) throw new RangeError("past the stream");
          const TO = DO.getUint32(MO, !0);
          return MO += 4, TO
        },
        LO = () => {
          let OO = 0;
          for (let DO = 0; DO < 35; DO += 7) {
            const MO = TO();
            if (OO += (127 & MO) * 2 ** DO, 0 === (128 & MO)) return OO
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let OO = 0; OO < HO.length; OO++)
          if (TO() !== HO.charCodeAt(OO)) return null;
        const DO = TO(),
          gO = TO(),
          zO = TO(),
          EO = TO(),
          PO = TO() | TO() << 8;
        if (2 !== DO) return null;
        0 !== (PO & QO) && function(OO, DO, MO) {
          const TO = () => {
              DO(MO())
            },
            SO = () => {
              let MO = 1,
                SO = !0;
              for (; MO > 0;) {
                MO--, SO || TO(), SO = !1;
                const HO = OO();
                for (let MO = 0; MO < HO; MO++) TO(), DO(OO());
                MO += OO()
              }
            },
            HO = OO();
          for (let IO = 0; IO < HO; IO++) OO(), SO();
          SO()
        }(LO, (DO => {
          if (MO + DO > OO.byteLength) throw new RangeError("past the stream");
          MO += DO
        }), TO);
        const xO = gO < 2 ? SO : LO;
        if (zO === IO) return {
          faces: 0,
          vertices: SO(),
          minor: gO
        };
        if (zO !== uO) return null;
        if (EO === kO) {
          return {
            faces: xO(),
            vertices: xO(),
            minor: gO
          }
        }
        if (EO !== aO) return null;
        TO(), gO < 2 && LO();
        const XO = LO();
        return {
          faces: LO(),
          vertices: XO,
          minor: gO
        }
      } catch {
        return null
      }
    }

    function gO(OO, DO, MO) {
      var TO, SO;
      if (null === (TO = null === (SO = OO.extensionsUsed) || void 0 === SO ? void 0 : SO.includes("KHR_draco_mesh_compression")) || void 0 === TO || !TO) return null;
      for (const PO of null !== (HO = OO.meshes) && void 0 !== HO ? HO : []) {
        var HO;
        for (const TO of PO.primitives) {
          var IO, uO, kO, aO, QO, gO;
          const SO = null === (IO = TO.extensions) || void 0 === IO ? void 0 : IO.KHR_draco_mesh_compression;
          if ("object" !== typeof SO || null === SO) continue;
          const HO = null === (uO = OO.bufferViews) || void 0 === uO ? void 0 : uO[SO.bufferView];
          if (null === DO || void 0 === HO) return zO;
          const PO = null !== (kO = HO.byteOffset) && void 0 !== kO ? kO : 0,
            xO = LO(DO.subarray(PO, PO + HO.byteLength));
          if (null === xO && !MO) continue;
          const XO = null !== (aO = OO.accessors) && void 0 !== aO ? aO : [],
            pO = null === (QO = XO[TO.attributes.POSITION]) || void 0 === QO ? void 0 : QO.count,
            wO = void 0 === TO.indices ? 0 : null === (gO = XO[TO.indices]) || void 0 === gO ? void 0 : gO.count;
          if (null === xO || void 0 === pO || void 0 === wO || 3 * xO.faces !== wO || xO.vertices > pO) return zO;
          if (MO && xO.minor < 2) return EO
        }
      }
      return null
    }
    const zO = "has a Draco stream whose counts don't match its accessors",
      EO = "has a Draco stream too old to decode: export it again";

    function PO(OO) {
      var DO;
      return null !== (DO = OO.name) && void 0 !== DO ? DO : OO.fromFolderName || OO.id
    }

    function xO(OO, DO, MO) {
      return `Texture pack "${OO}": model "${DO}" was not loaded because it ${MO}. The default model is used instead.`
    }

    function XO(OO, DO, MO) {
      let {
        strictDraco: HO = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const IO = {};
      for (const [uO, kO] of Object.entries(DO)) {
        let DO;
        if (kO.startsWith("data:")) try {
          const OO = new Uint8Array((0, SO.t)(kO));
          if (DO = (0, TO.c)(OO), null === DO) {
            const {
              json: MO,
              bin: TO
            } = (0, SO.A)(OO);
            DO = gO(MO, TO, HO)
          }
        } catch {
          DO = "is not a binary glTF 2.0 file"
        } else DO = "loads data from outside the file";
        DO && (IO[uO] = DO, MO && console.warn(xO(OO, uO, DO)))
      }
      return IO
    }

    function pO(OO, DO) {
      const MO = Object.keys(DO);
      if (0 === MO.length) return null;
      if (1 === MO.length) return xO(OO, MO[0], DO[MO[0]]);
      const TO = MO.map((OO => `"${OO}" ${DO[OO]}`)).join("; ");
      return `Texture pack "${OO}": ${MO.length} models were not loaded (${TO}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);