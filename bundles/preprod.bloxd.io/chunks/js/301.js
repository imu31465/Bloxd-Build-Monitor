export const id = 301;
export const ids = [301];
export const modules = {
  40378: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      packDisplayName: () => Jk,
      packModelMessage: () => Pk,
      packModelSummary: () => ck,
      refusedPackModels: () => xk
    });
    var Xk = Ck(6821),
      Sk = Ck(6823);
    const Tk = "DRACO",
      wk = 0,
      ik = 1,
      Gk = 0,
      Vk = 1,
      Yk = 32768;

    function dk(kk) {
      const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      let Ck = 0;
      const Xk = () => {
          if (Ck >= kk.byteLength) throw new RangeError("past the stream");
          return kk[Ck++]
        },
        Sk = () => {
          if (Ck + 4 > kk.byteLength) throw new RangeError("past the stream");
          const Xk = ek.getUint32(Ck, !0);
          return Ck += 4, Xk
        },
        dk = () => {
          let kk = 0;
          for (let ek = 0; ek < 35; ek += 7) {
            const Ck = Xk();
            if (kk += (127 & Ck) * 2 ** ek, 0 === (128 & Ck)) return kk
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let kk = 0; kk < Tk.length; kk++)
          if (Xk() !== Tk.charCodeAt(kk)) return null;
        const ek = Xk(),
          uk = Xk(),
          Kk = Xk(),
          Qk = Xk(),
          Jk = Xk() | Xk() << 8;
        if (2 !== ek) return null;
        0 !== (Jk & Yk) && function(kk, ek, Ck) {
          const Xk = () => {
              ek(Ck())
            },
            Sk = () => {
              let Ck = 1,
                Sk = !0;
              for (; Ck > 0;) {
                Ck--, Sk || Xk(), Sk = !1;
                const Tk = kk();
                for (let Ck = 0; Ck < Tk; Ck++) Xk(), ek(kk());
                Ck += kk()
              }
            },
            Tk = kk();
          for (let wk = 0; wk < Tk; wk++) kk(), Sk();
          Sk()
        }(dk, (ek => {
          if (Ck + ek > kk.byteLength) throw new RangeError("past the stream");
          Ck += ek
        }), Xk);
        const Pk = uk < 2 ? Sk : dk;
        if (Kk === wk) return {
          faces: 0,
          vertices: Sk(),
          minor: uk
        };
        if (Kk !== ik) return null;
        if (Qk === Gk) {
          return {
            faces: Pk(),
            vertices: Pk(),
            minor: uk
          }
        }
        if (Qk !== Vk) return null;
        Xk(), uk < 2 && dk();
        const xk = dk();
        return {
          faces: dk(),
          vertices: xk,
          minor: uk
        }
      } catch {
        return null
      }
    }

    function uk(kk, ek, Ck) {
      var Xk, Sk;
      if (null === (Xk = null === (Sk = kk.extensionsUsed) || void 0 === Sk ? void 0 : Sk.includes("KHR_draco_mesh_compression")) || void 0 === Xk || !Xk) return null;
      for (const Jk of null !== (Tk = kk.meshes) && void 0 !== Tk ? Tk : []) {
        var Tk;
        for (const Xk of Jk.primitives) {
          var wk, ik, Gk, Vk, Yk, uk;
          const Sk = null === (wk = Xk.extensions) || void 0 === wk ? void 0 : wk.KHR_draco_mesh_compression;
          if ("object" !== typeof Sk || null === Sk) continue;
          const Tk = null === (ik = kk.bufferViews) || void 0 === ik ? void 0 : ik[Sk.bufferView];
          if (null === ek || void 0 === Tk) return Kk;
          const Jk = null !== (Gk = Tk.byteOffset) && void 0 !== Gk ? Gk : 0,
            Pk = dk(ek.subarray(Jk, Jk + Tk.byteLength));
          if (null === Pk && !Ck) continue;
          const xk = null !== (Vk = kk.accessors) && void 0 !== Vk ? Vk : [],
            ck = null === (Yk = xk[Xk.attributes.POSITION]) || void 0 === Yk ? void 0 : Yk.count,
            Ak = void 0 === Xk.indices ? 0 : null === (uk = xk[Xk.indices]) || void 0 === uk ? void 0 : uk.count;
          if (null === Pk || void 0 === ck || void 0 === Ak || 3 * Pk.faces !== Ak || Pk.vertices > ck) return Kk;
          if (Ck && Pk.minor < 2) return Qk
        }
      }
      return null
    }
    const Kk = "has a Draco stream whose counts don't match its accessors",
      Qk = "has a Draco stream too old to decode: export it again";

    function Jk(kk) {
      var ek;
      return null !== (ek = kk.name) && void 0 !== ek ? ek : kk.fromFolderName || kk.id
    }

    function Pk(kk, ek, Ck) {
      return `Texture pack "${kk}": model "${ek}" was not loaded because it ${Ck}. The default model is used instead.`
    }

    function xk(kk, ek, Ck) {
      let {
        strictDraco: Tk = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const wk = {};
      for (const [ik, Gk] of Object.entries(ek)) {
        let ek;
        if (Gk.startsWith("data:")) try {
          const kk = new Uint8Array((0, Sk.s)(Gk));
          if (ek = (0, Xk.c)(kk), null === ek) {
            const {
              json: Ck,
              bin: Xk
            } = (0, Sk.w)(kk);
            ek = uk(Ck, Xk, Tk)
          }
        } catch {
          ek = "is not a binary glTF 2.0 file"
        } else ek = "loads data from outside the file";
        ek && (wk[ik] = ek, Ck && console.warn(Pk(kk, ik, ek)))
      }
      return wk
    }

    function ck(kk, ek) {
      const Ck = Object.keys(ek);
      if (0 === Ck.length) return null;
      if (1 === Ck.length) return Pk(kk, Ck[0], ek[Ck[0]]);
      const Xk = Ck.map((kk => `"${kk}" ${ek[kk]}`)).join("; ");
      return `Texture pack "${kk}": ${Ck.length} models were not loaded (${Xk}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);