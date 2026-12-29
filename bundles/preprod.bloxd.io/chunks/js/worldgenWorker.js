/*! For license information please see gzjsf9.worldgenWorker.431fed7a.chunk.js.LICENSE.txt */
(() => {
  var kk = {
      67020: (kk, ek, Ck) => {
        Ck.d(ek, {
          d: () => ie
        });
        var Xk = Ck(67110),
          Sk = Ck(67042),
          Tk = Ck(67148);

        function wk(kk) {
          let ek = 2166136261;
          for (let Ck = 0; Ck < kk.length; Ck++) ek = Math.imul(ek ^ kk.charCodeAt(Ck), 16777619);
          return ek
        }

        function ik(kk, ek, Ck) {
          let Xk = Math.imul(kk, 668265261) ^ Math.imul(ek, 374761393) ^ Ck;
          return Xk = Math.imul(Xk ^ Xk >>> 15, 2246822507), Xk = Math.imul(Xk ^ Xk >>> 13, 3266489909), Xk ^= Xk >>> 16, (Xk >>> 0) / 4294967296
        }

        function Gk(kk, ek, Ck, Xk) {
          return ik(kk, Ck, Xk ^ Math.imul(ek, 1540483477))
        }
        const Vk = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const Yk = .3,
          dk = 528734635,
          uk = {
            dustFlats: .75,
            scorchedMesa: Yk,
            shatteredHighlands: Yk,
            ruinFields: Yk,
            saltFlats: Yk,
            survivorGrove: 0
          };

        function Kk(kk, ek, Ck) {
          return ik(kk, ek, Ck ^ dk)
        }

        function Qk(kk, ek, Ck, Xk) {
          return 36 * (1 === Xk ? kk : ek) + 2 + Math.floor(32 * ik(kk, ek, Ck ^ dk ^ Xk))
        }
        var Jk = Ck(67023);
        const Pk = 160,
          xk = 10,
          ck = 3 * (Math.ceil(50 / 6) + 1) + 2 + xk,
          Ak = .9238795325112867,
          yk = .7071067811865476,
          Uk = .3826834323650898,
          Rk = [
            [1, 0],
            [Ak, Uk],
            [yk, yk],
            [Uk, Ak]
          ].flatMap((kk => {
            let [ek, Ck] = kk;
            return [
              [ek, Ck],
              [-Ck, ek],
              [-ek, -Ck],
              [Ck, -ek]
            ]
          }));

        function lk(kk, ek, Ck) {
          let {
            salt: Xk,
            globalHeight: Sk
          } = kk;
          const Tk = 625341585 ^ Xk,
            wk = Pk - 2 * ck,
            Gk = ek * Pk + ck + Math.floor(ik(ek, Ck, 1 ^ Tk) * wk),
            Vk = Ck * Pk + ck + Math.floor(ik(ek, Ck, 2 ^ Tk) * wk),
            Yk = Math.round(-8 + Sk.getOctaves(Gk, Vk)),
            dk = -46 + Math.floor(7 * ik(ek, Ck, 3 ^ Tk)),
            uk = Yk - dk;
          if (uk < 20 || uk > 50) return null;
          const Kk = Math.ceil(uk / 6);
          return {
            x: Gk,
            z: Vk,
            topY: Yk,
            floorY: dk,
            turns: Kk,
            pitch: uk / Kk,
            radius: 3 * (Kk + 1) + 2
          }
        }

        function pk(kk, ek, Ck, Xk) {
          const Sk = lk(kk, ek, Ck);
          if (!Sk || "saltFlats" !== Xk(Sk.x, Sk.z)) return null;
          const Tk = Sk.radius + xk + 2;
          for (const [wk, ik] of Rk)
            for (const kk of [Tk, Tk / 2])
              if ("saltFlats" !== Xk(Math.round(Sk.x + wk * kk), Math.round(Sk.z + ik * kk))) return null;
          return Sk
        }

        function nk(kk, ek, Ck, Xk) {
          const Sk = ek - kk.x,
            Tk = Ck - kk.z,
            wk = Math.sqrt(Sk * Sk + Tk * Tk);
          if (wk >= kk.radius + xk) return null;
          if (wk >= kk.radius) {
            const ek = wk - kk.radius,
              Ck = Math.floor(ek),
              Sk = Math.min(Math.max(Xk, kk.topY - Ck), kk.topY + Ck);
            return Sk + Math.round((Xk - Sk) * ek / xk)
          }
          const ik = function(kk, ek) {
              const Ck = Math.abs(kk),
                Xk = Math.abs(ek);
              if (0 === Ck && 0 === Xk) return 0;
              const Sk = Math.min(Ck, Xk) / Math.max(Ck, Xk);
              let Tk = Sk * (Math.PI / 4 + .273 * (1 - Sk)) / (2 * Math.PI);
              return Xk > Ck && (Tk = .25 - Tk), kk < 0 && (Tk = .5 - Tk), ek < 0 ? 1 - Tk : Tk
            }(Sk, Tk),
            Gk = (kk.radius - wk) / 3 - ik,
            Vk = Math.floor(Gk);
          if (Vk < 0) return kk.topY;
          if (Vk >= kk.turns) return kk.floorY;
          const Yk = 3 * (Gk - Vk) >= 2 ? 1 : 0;
          return Math.round(kk.topY - kk.pitch * (Vk + ik)) + Yk
        }

        function fk(kk, ek, Ck) {
          const Xk = kk.radius + xk,
            Sk = ek - kk.x,
            Tk = Ck - kk.z;
          return Sk * Sk + Tk * Tk < Xk * Xk
        }
        const Zk = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          ak = ["Chalk", "Sand", "Clay"],
          qk = -40,
          bk = -20,
          rk = .05;
        class Mk {
          constructor(kk, ek, Ck, Xk) {
            this.source = kk, this.fine = Ck, this.lookAt = Xk, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const Sk = kk => ek[kk].id;
            this.upperBandIds = ak.map(Sk), this.bandIds = Zk.map(Sk), this.copperId = Sk("Copper Ore"), this.clayId = Sk("Clay"), this.gravelId = Sk("Gravel")
          }
          carveGround(kk, ek, Ck) {
            const Xk = this.cellHole(kk, ek);
            return Xk ? nk(Xk, kk, ek, Ck) : null
          }
          taking(kk, ek) {
            const Ck = this.cellHole(kk, ek);
            return Ck && fk(Ck, kk, ek) ? Ck : null
          }
          clearsPrefab(kk, ek, Ck, Xk, Sk) {
            const Tk = Ck + ck;
            for (let wk = Math.floor((kk - Tk) / Pk); wk <= Math.floor((kk + Tk) / Pk); wk++)
              for (let ik = Math.floor((ek - Tk) / Pk); ik <= Math.floor((ek + Tk) / Pk); ik++) {
                const Tk = this.holeIn(wk, ik);
                if (Tk && Sk >= Tk.floorY - Jk.d && Xk <= Tk.topY + xk) {
                  const Xk = Tk.radius + xk + Ck;
                  if ((Tk.x - kk) ** 2 + (Tk.z - ek) ** 2 < Xk * Xk) return !1
                }
              }
            return !0
          }
          wallBlock(kk, ek, Ck, Xk) {
            const Sk = this.taking(kk, Ck);
            if (!Sk || Xk >= Sk.topY) return 0;
            if (ek === Xk && ek <= Sk.floorY) return this.fine(kk, Ck) > .2 ? this.clayId : this.gravelId;
            if (ek >= qk && ek <= bk && Gk(kk, ek, Ck, 1779033703 ^ this.source.salt) < rk) return this.copperId;
            const Tk = Math.floor((-10 - ek - Math.round(this.fine(kk, Ck))) / 3);
            return Tk < 0 ? this.upperBandIds[-Tk % this.upperBandIds.length] : this.bandIds[Math.min(Tk, this.bandIds.length - 1)]
          }
          cellHole(kk, ek) {
            return this.holeIn(Math.floor(kk / Pk), Math.floor(ek / Pk))
          }
          holeIn(kk, ek) {
            if (kk === this.lastCellX && ek === this.lastCellZ) return this.lastHole;
            const Ck = 65536 * kk + ek;
            let Xk = this.cells.get(Ck);
            return void 0 === Xk && (this.cells.size >= 4096 && this.cells.clear(), Xk = pk(this.source, kk, ek, this.lookAt), this.cells.set(Ck, Xk)), this.lastCellX = kk, this.lastCellZ = ek, this.lastHole = Xk, Xk
          }
        }
        var jk = Ck(67097),
          Lk = Ck(67026);
        const zk = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class hk {
          constructor(kk, ek, Ck, Xk, Sk, Tk) {
            this.Jd = ek, this.chances = Sk, this.mound = Tk, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Ck.salt ^ wk(Xk), this.sinkholes = Ck.sinkholes;
            const ik = ek => kk[ek].id;
            this.ids = {
              deadBush: ik("Dead Bush"),
              rock1: ik("Andesite"),
              rock2: ik("Stone"),
              rock3: ik("Messy Stone"),
              rubble1: ik("Mossy Messy Stone"),
              rubble2: ik("Cracked Stone Bricks"),
              rubble3: ik("Messy Stone"),
              dryCactus: ik("Dry Fat Cactus"),
              bone: ik("Bone Block"),
              grass: ik("Grass"),
              tallGrass: ik("Tall Grass"),
              tallGrassTop: ik("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(kk, ek, Ck, Xk, Sk, Tk, wk) {
            const Gk = this.mound(Xk, Tk);
            if (Gk) {
              const ik = wk + 1 - Sk;
              for (let Sk = 0; Sk < Gk.height && ik + Sk < this.Jd; Sk++) ik + Sk >= 0 && kk.set(Xk - ek, ik + Sk, Tk - Ck, Gk.block);
              return
            }
            const Vk = ik(Xk, Tk, this.salt);
            let Yk = 0;
            for (const uk of Lk.e) {
              var dk;
              if (Yk += null !== (dk = this.chances[uk]) && void 0 !== dk ? dk : 0, Vk < Yk) return void(zk.has(uk) && this.sinkholes.taking(Xk, Tk) || this.place(kk, Xk - ek, wk + 1 - Sk, Tk - Ck, uk, ik(Xk, Tk, 1540483477 ^ this.salt)))
            }
          }
          place(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = (Sk, Tk) => {
                Ck + Sk >= 0 && Ck + Sk < this.Jd && kk.set(ek, Ck + Sk, Xk, Tk)
              },
              ik = this.ids;
            if ("rock" === Sk) {
              const kk = Tk < .5 ? ik.rock1 : Tk < .8 ? ik.rock2 : ik.rock3;
              wk(0, kk), Tk < .3 && wk(1, kk)
            } else "rubble" === Sk ? wk(0, Tk < .55 ? ik.rubble1 : Tk < .75 ? ik.rubble2 : ik.rubble3) : "dryCactus" === Sk ? (wk(0, ik.dryCactus), Tk < .5 && wk(1, ik.dryCactus)) : "tallGrass" === Sk ? (wk(0, ik.tallGrass), wk(1, ik.tallGrassTop)) : wk(0, ik[Sk])
          }
        }
        class Dk extends jk.j {
          constructor(kk, ek, Ck, Xk, Sk, Tk) {
            super(kk, ek, Ck, Xk, Sk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Tk, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const wk = {};
            for (const ik of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) wk[ik] = ek[ik].id;
            this.ids = wk, this.lowsoilBlockType = wk.Dirt
          }
          init() {
            super.init();
            const kk = new hk(this.blockMetadata, this.Jd, this.noise, this.seed, this.floraChances, ((kk, ek) => this.mound(kk, ek)));
            this.floraGenerator = kk, this.floraSalt = kk.salt
          }
          wastelandTables() {
            return {
              shared: this.noise.shared,
              look: this.key,
              heights: this.heightNoises(),
              canyonCut: this.canyonStrength * this.canyonDepth,
              outcropChance: this.outcropChance,
              floraSalt: this.floraSalt,
              floraChances: this.floraChances
            }
          }
          getHeightmapVal(kk, ek) {
            const Ck = this.getGroundHeight(kk, ek);
            return this.canyonStrength > 0 ? Ck - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(kk, ek) : Ck
          }
          carveGround(kk, ek, Ck) {
            return this.noise.sinkholes.carveGround(kk, ek, Ck)
          }
          allowsPrefab(kk, ek, Ck, Xk, Sk) {
            return this.noise.sinkholes.clearsPrefab(kk, ek, Ck, Xk, Sk)
          }
          getTopsoilBlock(kk, ek, Ck) {
            const Xk = this.noise.sinkholes.wallBlock(kk, ek, Ck, ek);
            return Xk || (this.outcropDistance(kk, Ck) <= 2 ? function(kk, ek, Ck, Xk) {
              return Gk(kk, ek, Ck, Xk ^ dk) < .85
            }(kk, ek, Ck, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(kk, ek, Ck))
          }
          soilTop(kk, ek, Ck) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(kk, ek, Ck, Xk) {
            const Sk = this.noise.sinkholes.wallBlock(kk, ek, Ck, Xk);
            return Sk || (ek >= Xk - 2 && this.outcropDistance(kk, Ck) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(kk, ek, Ck, Xk))
          }
          soilBelow(kk, ek, Ck, Xk) {
            return this.copperSeam(kk, ek, Ck) || this.lowsoilBlockType
          }
          outcropDistance(kk, ek) {
            const Ck = function(kk, ek, Ck, Xk) {
              const Sk = Math.floor(kk / 36),
                Tk = Math.floor(ek / 36);
              return Kk(Sk, Tk, Ck) >= Xk ? 1 / 0 : Math.abs(kk - Qk(Sk, Tk, Ck, 1)) + Math.abs(ek - Qk(Sk, Tk, Ck, 2))
            }(kk, ek, this.noise.salt, this.outcropChance);
            return Ck <= 2 && this.noise.sinkholes.taking(kk, ek) ? 1 / 0 : Ck
          }
          mound(kk, ek) {
            const Ck = function(kk, ek, Ck, Xk) {
              return 0 === Xk || 1 === Xk && ik(kk, ek, Ck ^ dk ^ 3) < .5 ? 2 - Xk : 0
            }(kk, ek, this.noise.salt, this.outcropDistance(kk, ek));
            return Ck > 0 ? {
              block: this.ids["Copper Ore"],
              height: Ck
            } : null
          }
          copperSeam(kk, ek, Ck) {
            return function(kk, ek, Ck, Xk, Sk) {
              const Tk = 1013904242 ^ Xk;
              if ((7 & ek) !== (7 & Tk) || Gk(kk >> 3, ek, Ck >> 3, Tk) >= .5) return !1;
              const wk = Sk(kk, Ck);
              return wk > .05 && wk < .95 && Gk(kk, ek, Ck, Tk) < .75
            }(kk, ek, Ck, this.noise.salt, ((kk, ek) => this.noise.canyonDepth(kk, ek))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(kk, ek, Ck) {
            const Xk = this.noise.patch(kk + 900, Ck);
            return Xk > .45 ? this.ids.Sand : Xk < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var Ek = Ck(67131);

        function sk(kk) {
          return kk < 0 ? 0 : kk > 1 ? 1 : kk
        }
        class Ik {
          constructor(kk, ek, Ck) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(kk) {
              return wk(`${kk}Wasteland`)
            }(kk);
            const Xk = (0, Ek.h)(kk);
            this.sinkholes = new Mk({
              salt: this.salt,
              globalHeight: Xk
            }, ek, ((kk, ek) => this.fine(kk, ek)), ((kk, ek) => {
              return Xk = Ck(kk, ek), Object.hasOwn(Vk, Xk.key) ? Xk.key : null;
              var Xk
            })), this.canyon = new Sk.m([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${kk}WastelandCanyon`), this.canyonWarp = new Sk.m([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${kk}WastelandCanyonWarp`), this.canyonMask = new Sk.m([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${kk}WastelandCanyonMask`), this.patchNoise = new Sk.m([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${kk}WastelandPatch`), this.fineNoise = new Sk.m([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${kk}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: Xk,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(kk, ek) {
            if (kk === this.canyonAtX && ek === this.canyonAtZ) return this.canyonAt;
            let Ck = 0;
            const Xk = sk(2.5 * (this.canyonMask.getOctaves(kk, ek) + .15));
            if (Xk > 0) {
              const Sk = Math.abs(this.canyon.getOctaves(kk + this.canyonWarp.getOctaves(kk, ek), ek + this.canyonWarp.getOctaves(kk + 311, ek - 173))),
                Tk = .09 * Xk;
              if (Sk < Tk) {
                const kk = sk((Tk - Sk) / (.45 * Tk));
                Ck = kk * kk * (3 - 2 * kk)
              }
            }
            return this.canyonAtX = kk, this.canyonAtZ = ek, this.canyonAt = Ck, Ck
          }
          patch(kk, ek) {
            return this.patchNoise.getOctaves(kk, ek)
          }
          fine(kk, ek) {
            return this.fineNoise.getOctaves(kk, ek)
          }
        }
        var tk = Ck(4174),
          Wk = Ck(435),
          Hk = Ck(67117),
          vk = Ck(67112);
        const mk = "oldWorks";

        function Ok(kk) {
          return Uint8Array.from(atob(kk), (kk => kk.charCodeAt(0)))
        }
        let gk = null;

        function Nk() {
          return gk ??= function() {
            const kk = new Hk.b;
            return kk.set(0, 0, 0, Ok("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")), kk.set(0, 1, 0, Ok("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new vk.c(mk, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, kk)
          }(), gk
        }
        const Bk = 3,
          Fk = 6,
          ke = {
            name: mk,
            get schematic() {
              return Nk()
            },
            groundingPoints: [{
              localX: 5,
              localZ: 5
            }, {
              localX: 5,
              localZ: 23
            }, {
              localX: 23,
              localZ: 5
            }, {
              localX: 23,
              localZ: 23
            }],
            groundingRadius: 4,
            clearingRadiusSquared: 324,
            undergroundYInterval: null,
            yOffset: -16,
            transformationsEnabled: !0,
            chestLocations: [{
              localX: 7,
              localY: 2,
              localZ: 18,
              qualityDistribution: new tk.d([{
                value: Wk.g.UNCOMMON,
                weight: 1
              }, {
                value: Wk.g.RARE,
                weight: 2
              }, {
                value: Wk.g.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new tk.d([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function ee(kk, ek, Ck) {
          return (0, jk.fb)(kk, [{
            prefab: ke,
            frequency: Ck
          }, ...jk.g.map((kk => ({
            prefab: kk,
            frequency: ek
          })))])
        }
        class Ce extends Dk {
          constructor(kk, ek, Ck, Tk, wk, ik) {
            super(kk, ek, Ck, `${Tk}DustFlats`, wk, ik, ee(Xk.m.MEDIUM, 1.25, Bk)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = uk.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Sk.m([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Tk}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(kk, ek) {
            return -2 + this.height.getOctaves(kk, ek)
          }
          soilTop(kk, ek, Ck) {
            const Xk = this.noise.patch(kk, Ck);
            if (Xk > .45) return this.ids.Gravel;
            if (Xk < -.55) return this.ids.Sand;
            const Sk = this.noise.fine(kk, Ck);
            return Sk > .3 ? this.ids["Messy Dirt"] : Sk < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class Xe extends Dk {
          constructor(kk, ek, Ck, Xk, Tk, wk) {
            super(kk, ek, Ck, `${Xk}ScorchedMesa`, Tk, wk), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = uk.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new Sk.m([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${Xk}ScorchedMesaHeight`);
            const ik = this.ids;
            this.bandPalette = [ik["Orange Baked Clay"], ik["Baked Clay"], ik["Orange Baked Clay"], ik["Brown Baked Clay"], ik["Red Baked Clay"], ik["Orange Baked Clay"], ik["Yellow Baked Clay"], ik["Baked Clay"], ik["Light Gray Baked Clay"], ik["Red Baked Clay"], ik["White Baked Clay"], ik["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(kk, ek) {
            const Ck = this.height.getOctaves(kk, ek) + 8;
            if (Ck <= 6) return .6 * Ck;
            const Xk = (Ck - 6) / 9,
              Sk = Math.floor(Xk);
            return 3.6 + 9 * (Sk + sk((Xk - Sk - .7) / .3)) * 1.5
          }
          soilTop(kk, ek, Ck) {
            return ek >= 12 ? this.ids["Red Sand"] : this.noise.fine(kk, Ck) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(kk, ek, Ck, Xk) {
            return ek >= Xk - 1 ? this.ids["Red Sand"] : this.getStrataBlock(kk, ek, Ck, Xk) || this.lowsoilBlockType
          }
          getStrataBlock(kk, ek, Ck, Xk) {
            if (ek < -8) return 0;
            const Sk = this.noise.patch(.25 * kk, .25 * Ck),
              Tk = Math.floor((ek + 4 * Sk) / 3);
            return function(kk, ek, Ck, Xk, Sk, Tk, wk) {
              const Vk = 1541459225 ^ Xk;
              return Sk > .15 && ek >= wk - 16 && ik(Tk, 1, Vk) < .25 && Gk(kk, ek, Ck, Vk) < .06
            }(kk, ek, Ck, this.noise.salt, Sk, Tk, Xk) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(ik(Tk, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(kk, ek, Ck) {
            return this.ids["Red Sand"]
          }
        }
        class Se extends Dk {
          constructor(kk, ek, Ck, Xk, Tk, wk) {
            super(kk, ek, Ck, `${Xk}ShatteredHighlands`, Tk, wk), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = uk.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new Sk.m([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${Xk}HighlandsRidge1`), this.ridge2 = new Sk.m([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${Xk}HighlandsRidge2`), this.bumps = new Sk.m([{
              amplitude: 6,
              frequency: .02
            }], `${Xk}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(kk, ek) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(kk, ek)) - Math.abs(this.ridge2.getOctaves(kk, ek))) - 25 + this.bumps.getOctaves(kk, ek)
          }
          soilTop(kk, ek, Ck) {
            const Xk = this.noise.fine(kk, Ck);
            return ek > 58 ? Xk > .35 ? this.ids.Gravel : Xk < -.4 ? this.ids.Andesite : this.ids.Stone : ek > 36 ? Xk > .25 ? this.ids.Gravel : Xk < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : Xk > .3 ? this.ids["Messy Dirt"] : Xk < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(kk, ek, Ck, Xk) {
            const Sk = this.peakSeam(kk, ek, Ck);
            return 0 !== Sk ? Sk : ek > 50 ? this.ids.Stone : ek > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(kk, ek, Ck, Xk) {
            return this.peakSeam(kk, ek, Ck)
          }
          peakSeam(kk, ek, Ck) {
            const Xk = function(kk, ek, Ck, Xk) {
              if (ek <= 40 || ek % 3 !== 0) return null;
              const Sk = 2600822924 ^ Xk,
                Tk = ik(ek, 0, Sk),
                wk = Tk < .4 ? "Coal Ore" : Tk < .7 ? "Iron Ore" : null;
              return null === wk || Gk(kk >> 2, ek, Ck >> 2, Sk) >= .25 ? null : Gk(kk, ek, Ck, Sk) < .65 ? wk : null
            }(kk, ek, Ck, this.noise.salt);
            return Xk ? this.ids[Xk] : 0
          }
        }
        class oe extends Dk {
          constructor(kk, ek, Ck, Tk, wk, ik) {
            super(kk, ek, Ck, `${Tk}RuinFields`, wk, ik, ee(Xk.m.HIGH, 2.25, Fk)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = uk.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Sk.m([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${Tk}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(kk, ek) {
            return -3 + this.height.getOctaves(kk, ek)
          }
          soilTop(kk, ek, Ck) {
            const Xk = ik(kk, Ck, 461845907 ^ this.noise.salt);
            return Xk < .05 ? this.ids["Mossy Messy Stone"] : Xk < .08 ? this.ids["Messy Stone"] : Xk < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(kk, Ck) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class Te extends Dk {
          constructor(kk, ek, Ck, Xk, Tk, wk) {
            super(kk, ek, Ck, `${Xk}SaltFlats`, Tk, wk), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = uk.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Sk.m([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${Xk}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(kk, ek) {
            return -8 + this.height.getOctaves(kk, ek)
          }
          soilTop(kk, ek, Ck) {
            const Xk = this.noise.patch(kk, Ck);
            return Xk > .5 ? this.ids.Sand : Xk < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(kk, ek, Ck, Xk) {
            return ek >= Xk - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(kk, ek, Ck, Xk) {
            return this.noise.sinkholes.wallBlock(kk, ek, Ck, Xk)
          }
        }
        class we extends Dk {
          constructor(kk, ek, Ck, Xk, Tk, wk) {
            super(kk, ek, Ck, `${Xk}SurvivorGrove`, Tk, wk), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = uk.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Sk.m([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Xk}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(kk, ek) {
            return -3 + this.height.getOctaves(kk, ek)
          }
          soilTop(kk, ek, Ck) {
            return this.noise.fine(kk, Ck) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(kk, ek, Ck) {
            return this.ids.Dirt
          }
        }
        const ie = {
          buildBiomes: function(kk) {
            let {
              Jd: ek,
              blockMetadata: Ck,
              worldGenerator: Xk,
              seed: Sk,
              biomeOpts: wk,
              biomeAt: ik
            } = kk;
            const Gk = [ek, Ck, Xk, Sk, wk, new Ik(Sk, Ck, ik)],
              Yk = {
                dustFlats: new Ce(...Gk),
                scorchedMesa: new Xe(...Gk),
                shatteredHighlands: new Se(...Gk),
                ruinFields: new oe(...Gk),
                saltFlats: new Te(...Gk),
                survivorGrove: new we(...Gk)
              },
              dk = (0, Tk.j)(Ck);
            return Object.keys(Vk).map((kk => ({
              biome: Yk[kk],
              frequency: Vk[kk],
              altBiome: null,
              ...dk
            })))
          }
        }
      },
      405: (kk, ek, Ck) => {
        Ck.d(ek, {
          c: () => Xk
        });
        class Xk {
          constructor(kk, ek) {
            this.keyToValueTable = kk, this.valueToKeyTable = void 0;
            const Ck = {};
            for (const Xk in this.keyToValueTable) {
              const kk = this.keyToValueTable[Xk];
              if (void 0 !== Ck[kk]) throw new Error(`Duplicate value found in bi-directional table: ${String(kk)}`);
              Ck[kk] = "string" === ek ? Xk : Number(Xk)
            }
            this.valueToKeyTable = Ck
          }
          get(kk) {
            return this.keyToValueTable[kk]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((kk => {
              const ek = this.keyToValueTable[kk];
              return [this.valueToKeyTable[ek], ek]
            }))
          }
          reverseGet(kk) {
            return this.valueToKeyTable[kk]
          }
        }
      },
      67112: (kk, ek, Ck) => {
        Ck.d(ek, {
          c: () => Sk
        });
        var Xk = Ck(67117);
        class Sk {
          constructor(kk, ek, Ck, Sk) {
            let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Xk.b,
              wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              ik = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Gk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = kk, this.startOffset = ek, this.dimensions = Ck, this.rleChunkStorage = Sk, this.blockData = Tk, this.pasteOffset = wk, this.lobbyCode = ik, this.disjoint = Gk
          }
          getRLEChunk(kk, ek, Ck) {
            return this.rleChunkStorage.get(kk, ek, Ck)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const kk = [0, 0, 0];
            for (const {
                x: ek,
                y: Ck,
                z: Xk
              }
              of this.rleChunkStorage) kk[0] = ek, kk[1] = Ck, kk[2] = Xk, yield kk
          }
        }
      },
      67117: (kk, ek, Ck) => {
        Ck.d(ek, {
          b: () => Xk
        });
        class Xk {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(kk, ek, Ck, Xk) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Sk = 1023 & kk | (1023 & ek) << 10 | (1023 & Ck) << 20;
            let Tk = Xk;
            if (Gk(kk) && Gk(ek) && Gk(Ck) || (Tk = new Vk(kk, ek, Ck, Xk), this.hasBoxes = !0), Math.abs(kk) < 512 && Math.abs(ek) < 512 && Math.abs(Ck) < 512) {
              const kk = this.unbox(this.zeroStorage.get(Sk));
              return this.zeroStorage.has(Sk) || this.itemCount++, this.zeroStorage.set(Sk, Tk), kk
            }
            const wk = kk >> 10 & 1023 | (ek >> 10 & 1023) << 10 | (Ck >> 10 & 1023) << 20;
            let ik = this.storage.get(wk);
            ik || (ik = new Map, this.storage.set(wk, ik));
            const Yk = this.unbox(ik.get(Sk));
            return ik.has(Sk) || this.itemCount++, ik.set(Sk, Tk), Yk
          }
          get(kk, ek, Ck) {
            var Xk;
            const Sk = 1023 & kk | (1023 & ek) << 10 | (1023 & Ck) << 20;
            if (Math.abs(kk) < 512 && Math.abs(ek) < 512 && Math.abs(Ck) < 512) return this.unbox(this.zeroStorage.get(Sk));
            const Tk = kk >> 10 & 1023 | (ek >> 10 & 1023) << 10 | (Ck >> 10 & 1023) << 20;
            return this.unbox(null === (Xk = this.storage.get(Tk)) || void 0 === Xk ? void 0 : Xk.get(Sk))
          }
          remove(kk, ek, Ck) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Xk = 1023 & kk | (1023 & ek) << 10 | (1023 & Ck) << 20;
            if (Math.abs(kk) < 512 && Math.abs(ek) < 512 && Math.abs(Ck) < 512) return void(this.zeroStorage.delete(Xk) && this.itemCount--);
            const Sk = kk >> 10 & 1023 | (ek >> 10 & 1023) << 10 | (Ck >> 10 & 1023) << 20,
              Tk = this.storage.get(Sk);
            Tk && Tk.delete(Xk) && this.itemCount--
          }
          removeBy(kk) {
            for (const {
                x: ek,
                y: Ck,
                z: Xk,
                val: Sk
              }
              of this.iterate(!0)) {
              kk(ek, Ck, Xk, Sk) && this.remove(ek, Ck, Xk)
            }
          }
          unbox(kk) {
            return this.hasBoxes && dk(kk) ? kk.val : kk
          }* iterate(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk;
            const Ck = this.mutationCount;
            for (const Xk of ek(this.zeroStorage)) {
              if (!this.zeroStorage.has(Xk)) continue;
              const ek = this.zeroStorage.get(Xk);
              if (this.hasBoxes && dk(ek) ? yield {
                  x: ek.x,
                  y: ek.y,
                  z: ek.z,
                  val: ek.val
                } : yield {
                  x: Sk(Xk),
                  y: Tk(Xk),
                  z: wk(Xk),
                  val: ek
                }, !kk && Ck !== this.mutationCount) throw new Qk
            }
            for (const Xk of ek(this.storage)) {
              const Sk = this.storage.get(Xk);
              if (Sk)
                for (const Tk of ek(Sk)) {
                  if (!Sk.has(Tk)) continue;
                  const ek = Sk.get(Tk);
                  if (this.hasBoxes && dk(ek) ? yield {
                      x: ek.x,
                      y: ek.y,
                      z: ek.z,
                      val: ek.val
                    } : yield {
                      x: ik(Xk, Tk, 0),
                      y: ik(Xk, Tk, 10),
                      z: ik(Xk, Tk, 20),
                      val: ek
                    }, !kk && Ck !== this.mutationCount) throw new Qk
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, uk)
          }
          forEachUnordered(kk) {
            this.zeroStorage.forEach(((ek, Ck) => {
              this.hasBoxes && dk(ek) ? kk(ek.x, ek.y, ek.z, ek.val) : kk(Sk(Ck), Tk(Ck), wk(Ck), ek)
            })), this.storage.forEach(((ek, Ck) => {
              ek.forEach(((ek, Xk) => {
                this.hasBoxes && dk(ek) ? kk(ek.x, ek.y, ek.z, ek.val) : kk(ik(Ck, Xk, 0), ik(Ck, Xk, 10), ik(Ck, Xk, 20), ek)
              }))
            }))
          } [Symbol.iterator]() {
            return this.iterate(!1)
          }
          clear() {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask, this.storage.clear(), this.zeroStorage.clear(), this.itemCount = 0, this.hasBoxes = !1
          }
          getNumItems() {
            return this.itemCount
          }
          getMutationCount() {
            return this.mutationCount
          }
          getNumItemsVerySlowly() {
            let kk = 0;
            for (const ek of this.storage.values()) kk += ek.size;
            return kk += this.zeroStorage.size, kk
          }
        }

        function Sk(kk) {
          return kk << 22 >> 22
        }

        function Tk(kk) {
          return kk << 12 >> 22
        }

        function wk(kk) {
          return kk << 2 >> 22
        }

        function ik(kk, ek, Ck) {
          return ((kk >> Ck & 1023) << 10 | ek >> Ck & 1023) << 12 >> 12
        }

        function Gk(kk) {
          return kk << 12 >> 12 === kk && (0 !== kk || 1 / kk > 0)
        }
        class Vk {
          constructor(kk, ek, Ck, Xk) {
            this.x = kk, this.y = ek, this.z = Ck, this.val = Xk, Yk.add(this)
          }
        }
        const Yk = new WeakSet;

        function dk(kk) {
          return "object" === typeof kk && null !== kk && Yk.has(kk)
        }

        function uk(kk) {
          return kk.keys()
        }

        function Kk(kk) {
          return Array.from(kk.keys()).sort(((kk, ek) => kk - ek))
        }
        class Qk extends Error {
          constructor() {
            super(`${Xk.name} has been mutated during iteration`)
          }
        }
      },
      67094: (kk, ek, Ck) => {
        Ck.d(ek, {
          b: () => Xk,
          e: () => wk
        });
        class Xk {
          constructor(kk, ek, Ck) {
            var Xk;
            this.name = kk, this.max = ek, this.gI = Ck, this.head = new ik(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const Sk = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Ck);
            null === (Xk = Sk.unref) || void 0 === Xk || Xk.call(Sk)
          }
          setMax(kk) {
            for (this.max = kk; this.size > kk;) this.drop(this.head.prev)
          }
          partition() {
            return new Sk(this)
          }
          stats() {
            return {
              name: this.name,
              size: this.size,
              max: this.max,
              hits: this.hits,
              misses: this.misses
            }
          }
          recordLookup(kk) {
            if (void 0 !== kk) return this.hits++, kk.epoch = this.epoch, this.head.next !== kk && (Gk(kk), this.linkFirst(kk)), kk.value;
            this.misses++
          }
          add(kk) {
            this.dropIdleEntriesIfDue(Date.now()), kk.epoch = this.epoch, this.linkFirst(kk), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(kk, ek) {
            Gk(kk), this.size--, this.add(ek)
          }
          dropIdleEntriesIfDue(kk) {
            kk - this.epochStartMs >= this.gI && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = kk)
          }
          dropEntriesIdleSince(kk) {
            for (; this.size > 0 && this.head.prev.epoch < kk;) this.drop(this.head.prev)
          }
          drop(kk) {
            Gk(kk), kk.entries.delete(kk.key), this.size--
          }
          linkFirst(kk) {
            const ek = this.head.next;
            kk.prev = this.head, kk.next = ek, ek.prev = kk, this.head.next = kk
          }
        }
        class Sk {
          constructor(kk) {
            this.partitioner = kk, this.entries = new Map
          }
          get(kk, ek) {
            return this.partitioner.recordLookup(this.entries.get(wk(kk, ek)))
          }
          set(kk, ek, Ck) {
            const Xk = wk(kk, ek),
              Sk = new ik(Xk, Ck, this.entries),
              Tk = this.entries.get(Xk);
            this.entries.set(Xk, Sk), void 0 === Tk ? this.partitioner.add(Sk) : this.partitioner.replace(Tk, Sk)
          }
        }
        const Tk = 2 ** 25;

        function wk(kk, ek) {
          return kk > -Tk && kk < Tk && ek > -Tk && ek < Tk ? kk * (2 * Tk) + ek : `${kk}|${ek}`
        }
        class ik {
          constructor(kk, ek, Ck) {
            this.key = kk, this.value = ek, this.entries = Ck, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Gk(kk) {
          kk.prev.next = kk.next, kk.next.prev = kk.prev
        }
      },
      67123: (kk, ek, Ck) => {
        function Xk(kk) {
          const ek = atob(kk),
            Ck = new Uint8Array(ek.length);
          for (let Xk = 0; Xk < ek.length; Xk++) Ck[Xk] = ek.charCodeAt(Xk);
          return Ck
        }
        Ck.d(ek, {
          d: () => Xk
        })
      },
      67097: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => Ik,
          g: () => nk,
          j: () => ak,
          k: () => vk,
          o: () => mk,
          p: () => Fk,
          q: () => qk,
          u: () => Dk,
          w: () => Bk,
          y: () => Nk,
          C: () => tk,
          D: () => bk,
          H: () => zk,
          I: () => rk,
          K: () => sk,
          L: () => Wk,
          O: () => jk,
          P: () => Ek,
          Q: () => Mk,
          T: () => Ok,
          U: () => gk,
          X: () => Hk,
          $: () => hk,
          db: () => Lk,
          fb: () => Zk
        });
        var Xk = Ck(67042),
          Sk = Ck(435),
          Tk = Ck(67105),
          wk = Ck(67110),
          ik = Ck(67112),
          Gk = Ck(67117),
          Vk = Ck(67123);

        function Yk(kk, ek, Ck) {
          const Xk = new Gk.b;
          for (const Tk of Ck) {
            const kk = Xk.get(Tk.chunkX, Tk.chunkY, Tk.chunkZ);
            if (!(0, Sk.L)(kk)) throw new Error(`Duplicate chunk at ${Tk.chunkX}, ${Tk.chunkY}, ${Tk.chunkZ}`);
            Xk.set(Tk.chunkX, Tk.chunkY, Tk.chunkZ, Tk.rle)
          }
          return new ik.c(kk, {
            x: 0,
            y: 0,
            z: 0
          }, ek, Xk)
        }
        const dk = {
          treeJungleLarge1: Yk("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHgDx8AAeAPHwAB4A8EAAHgDxoAAeAPBAAB4A8aAAHgDwQAAeAPGQAB0wEB4A8G0wEYAAnTARgACNMBGAAI0wE6AAEOARilAgAB4A8fAAHgDx8AAeAPHwAB4A8YAAjTARcACtMBFgAC0wEBDgfTARcAA9MBBAAB0wHVAgAD0wEBAAXTARYACtMBFgAK0wEXAAnTATIAAQ4BGAcAAQ4FAAEOHAAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPGwAB4A8DAAHgDxsAAeAPAwAB4A8bAAHgDwMAAeAPGwAB4A8D0wEB4A8BAALTARcABdMBAeAPAQAC0wEXAALTAQEOAtMBAeAPBNMBFwAD0wEBAAHgDwIAA9MBGgAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAD0wEZAALTAQEABtMBEwAH0wEBDgXTARMADdMBFAAL0wEzAAIOBgABDgQAAg4SAAEOCwABGBQAARjlAgAD0wEDAAHTARcABdMBAgAD0wEWAAPTAQEOAdMBAQAB0wEBDgPTARYAA9MBBQAC0wGRAgAD0wEbAATTAQUABdMBEwACDgHTAQQAB9MBEgAI0wEBDgbTAREAD9MBEQAG0wEBAAXTAToAAQ4EAAEOHwABDhUAARgBDsIBAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8BAAPTAQMAAdMBEwAB4A8DAALTAQEOA9MBAQAE0wERAAHgDwQAAdMBBA4BAAXTARAAAeAPBgAC0wEFAALTARAAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAALTAR0AAg4B0wEFAAbTAREAAdMBAg4C0wECAAnTAREACNMBAQ4G0wERAA/TAREABtMBBAAD0wE4AAMOOgACDgYAAQ4BGNsCAAfTARcAAtMBBA4F0wEYAALTAQIOBdMBFwAD0wEEAALTAa8CAAMOAtMBAwAB0wEDAALTAREAAdMBAg4D0wEBAAPTAQEOBdMBEAAQ0wERAA/TAREABdMBBgAD0wE2AAMOHAACDgEAAQ4cAAEOBQABGAEOgQIAAeAPHwAB4A8fAAHgDxwAA9MBAeAPAdMBGAAB0wEDDgbTARgACdMBGAAC0wEFAAHTAZcCAAEOGAAC0wECDgMAAg4UAAfTAQEAAdMBAQAB0wEBDgEABdMBDgAH0wEBAArTAQ4AEtMBDgAI0wEFAAPTATYABA4bAAEOAQADDhsAAQ4BAAEOARgBAAIO3wIABdMBGAADDgfTARgACdMBGAAC0wEEAALTAZYCAAIOGAAD0wEBDgMAAtMBFAAH0wEDAALTAQEAAtMBAQ4C0wEOAAfTAQEAAdMBAQAJ0wENAAnTAQIAB9MBDwAH0wEGAALTATAAARgEAAYOAQABDhgABQ4cAAUOgwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8DAAHgDxsAAeAPAwAB4A8YAAHTAQEAAtMBAwAB4A8VAAEOAgAE0wEDAAHgDxUAAw4F0wECAAHgDxgAAw4F0wEYAATTAQIAAtMBjwIAAg4DAAEOAQABDhgAAQ4C0wECDgUAAQ4B0wETAAbTAQMAAtMBAQAB0wEBAAEOA9MBDAAJ0wECAATTAQEABNMBDAAJ0wEEAAfTAQ8ABdMBBwAD0wEwAAEOAgAIDhkABg4BGBoABA4cAAMOHQACDgEYHQACDgEYHQAB4A8CDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPHwAB4A8fAAHgDxgAAtMBAgAB0wECAAHgDxkAAdMBAgAB0wECAAHgDwEAAQ4EAALTARcAAeAPAQACDgIABtMBFAAB4A8GAAIOBNMBEwAB4A8GAAXTARQAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8cAAMOAeAPAQACDhgAA9MBAQ4B4A8GAAEOAtMBEQAD0wEBDgHTAQHgDwYABtMBDQAD0wEBDgLTAQHgDwUAB9MBDwAF0wEGAAbTARAABNMBCAAD0wEvAAEYAQ4BAAgOGQAGDhsAAQ4CAAEOHAADDh0AAw4dAAMOHQABGAIOHQADDh0AAw4dAAMOHQADDhkAAdMBAwADDhUABtMBAgADDhUAA9MBAQAB0wEEAAIOFgAC0wEGAAIOBAAC0wEBAAPTARQAAg4FAATTARUAAQ4GAATTARUAAQ4fAAEOHgACDh4AAg4eAAMOHQADDh0AAw4dAAMOHAAFDh0AAg4YAAHTAQIOCAAE0wEBAALTAQ4AAdMBAg4KAAXTAQ8AAQ4B0wEMAAPTAR4AAtMBLwABGAEOAQAFDgUAAQ4VAAQOHAAEDh0AARgCDh0AARgCDh0AAw4dAAMOHQADDhgAAeAPBAACDgEYGAAB4A8EAAIOARgYAAHgDwQAAw4YAAHgDwHTAQMAAw4VAAfTAQQOFAAI0wEBAAMOFQAF0wEDAAIOBwAD0wEUAAIOBwAD0wEUAAIOBwAE0wETAAIOHgACDh4AAg4eAAIOHgACDh4AAg4eAAIOHgACDh4ABQ4ZAAPTAQIOGAAF0wEJAAHTAQEAAtMBDgAE0wELAAPTAQ8AAtMBDQAC0wEeAALTATAAAQ4BAAIOAwACDgEAAQ4BGBYAAg4hAAIOPAABDlgAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8D0wECAAEOGAAG0wEEDhUAA9MBAQAD0wECAAIOFQAH0wECAAIOCAAB0wEBAAHTARMAAg4IAAPTARMAAg4BAAHgDwYAA9MBEwACDgEAAeAPHAACDgEAAeAPHAACDgEAAeAPHQABDgEAAeAPHQABDgEAAeAPGAAB4A8EAAEOAQAB4A8YAAHgDwQAAQ4BAAHgDxgAAeAPBAABDgEAAeAPGAAB4A8DAAYOFgAB4A8DAAHTAQQAAdMBFgAF0wEFAAHTAQMAA9MBDgAE0wEBAALTAQUAAdMBAgAD0wEOAATTAQEOA9MBCAAC0wETAALTAQkAAtMBLwACDgEAAg4FAAEOGQABDiIAAg4aAAEOHwACDrgBAALTAQEAAdMBGwAF0wECAAEOGAAF0wEDDhUABdMBAw4B0wEZAAfTAS0AAdMBHgAC0wGVAgACDgIAAg4eAALTARQABtMBAgAB0wEBAALTAQMAA9MBDgAJ0wECAAfTAQ0ACdMBBAAB0wECDgPTARAAAtMBAQAD0wEHAAPTAS4AAQ5IAAIOGAACDvgBAALTAQEAAtMBGQAE0wEBAALTAQMOFQAE0wECAAPTARcAA9MBAwAD0wHjAgABDgEAAQ4CAAIOFQAD0wECDgEAAQ4BAAHTARUABtMBAgAG0wEBAAPTAQ0AC9MBAw4F0wEMAA/TAQIOA9MBDQAJ0wEFAAXTAS4AAQ4JAAEYAQ4eAAEOFwABDhwAAeAPAwABDhsAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAB0wEBAAHgDwLTARkAA9MBAQAB4A8B0wEDDhYABNMBAQAB4A8D0wEXAAPTAQIAAeAPAtMBHQAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDwUAAdMBAgABDgMAAQ4SAAHgDwIAA9MBAQ4CAAIOA9MBAQ4RAAfTAQIAAtMBAQ4G0wENAAzTAQIOBtMBDAAU0wENAAvTAQMABdMBLQABGAsAARgBDjUAAQ6/AQAB4A8fAAHgDx8AAeAPGgAH0wEXAAXTAQQOFgAF0wECDgLTARcAAdMBBQAD0wHmAgAC0wEXAATTAQIABdMBAQ4RAAXTAQEOBdMBAQ4G0wENAAzTAQIOBtMBDAAU0wEOABLTAVAAAQ4fAAEYhwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8SAAjTAQUAAeAPEQAH0wEBDgHTAQUAAeAPEAAE0wEFDgYAAeAPEAAB0wEFAALTAQcAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8eAALTARcAC9MBFAAQ0wEOAAzTAQIOBdMBDgAS0wEQABDTATAAAQ6ZAgAB4A8fAAHgDx8AAeAPB9MBGAAB4A8I0wEXAALTAQEOA9MBAQ4C0wEXAAHTAQQABNMBQwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8aAArTAQEOFAAP0wERAArTAQEOBNMBEQAP0wERAA/TATAAAg7cAQAB4A8fAAHgDwQAAeAPGgAB4A8EAAHgDxoAAeAPBAAB4A8YAAjTARgACNMBFwAH0wEBDgHTARcACdMBnwMAC9MBFAAN0wESAAvTAQEOAtMBEgAB0wECAAHTAQEACNMBMQABGAEOvwIAAtMBGgAI0wEYAAjTARgABtMBAQ4B0wEYAAjTAaADAAnTARcACdMBFwAK0wEWAAHTAQEACNMB8wIAAtMBHgAC0wEaAAfTARkAB9MBGgAF0wHCAwAF0wEbAAXTARwAA9MBrRgA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          treeJungleLarge2: Yk("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoAA9MBAQAD0wEZAAPTAQEAA9MBCQAB4A8PAAPTAQIAAtMBCQAB4A8fAAHgDx8AAeAPGQAC0wEEAAHgDwIAAdMBFQAE0wEDAATTARUAC9MBFQAL0wGTAgAM0wEUAAzTARQADNMBFQAB0wEBAAnTAVwAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxoAAeAPBAAB4A8XAAHTAQIAAeAPBAAB4A8RAALTAQIAA9MBAgAB4A8EAAHgDw8ABNMBAgAD0wECAAHgDwQAAeAPDwAE0wECAAEOAtMBAgAB4A8EAAHgDw8AA9MBAwAC0wEDAAHgDwQAAeAPGgAB4A8EAAHgDxoAAeAPBAAB4A8ZAAPTAQMAAeAPAdMBGAAE0wECAAHgDwHTAQEAAtMBFAAG0wEBAAHgDwHTAQEAAtMBFAAD0wEEAAHgDwMAAdMBGwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxUAD9MBEAAR0wEPAAzTAQEOBNMBEAAB0wECAAHTAQEACdMBGwABDvYBAAHgDxkAAdMBBQAB4A8BAAHTARcABNMBAQAE0wEXAATTAQEABNMBFwAE0wEBAAIOAtMBFwAC0wEBAAHTAQEAAtMBZAAD0wEBAALTARoABtMBAwAB0wEVAAfTAQMAAdMBFAAD0wEIAAHTAZEBAAHgDx8AAeAPHwAB4A8fAAvTARQAENMBEAAL0wEBDgXTAQ8AEdMBEAAQ0wEMAAEYCwABDrcBAAHgDx8AAeAPGwAB4A8DAAHgDxsAAeAPAwAB4A8ZAAPTAQEABNMBGAAI0wEYAAHTAQIOAdMBAg4bAAHTAQEAA9MBZAAB0wEEAAHTARgAAdMBAQAH0wECAALTARMACdMBAgAD0wESAAPTAQcAA9MB2AEAAtMBFwAL0wETABHTAQ4ADNMBAg4F0wENABPTARAAENMBDAABDgYAARgDAAEYAwACGI4CAAHTAR4AAtMBAwAB0wEaAAPTAQEAA9MBGQAC0wEDDh0AAdMBawAF0wEXAATTAQEOB9MBFAAD0wEBDgjTARMABdMBAwAF0wHXAQAC0wEXAATTAQIABdMBEwAE0wEBDgXTAQEOBtMBDgAL0wECDgbTAQ0AE9MBDgAS0wENAAEOARgFAAEYAgABDgMAAQ4eAAIOHgABGNABAAHTAR4AAtMBHgAC0wEDAALTARoAAtMBAQACDgoAAeAPEwAB0wELAAHgDx8AAeAPHwAB4A8dAAXTAQEAAdMBFgAD0wEBDgPTAQEOA9MBFQAH0wECDgLTARUABdMBAQAF0wHTAQAB0wECAAEOGQAD0wEBDgIAAg4D0wETAAbTAQIAAtMBAQ4G0wEPAArTAQIOBtMBDgAS0wEOAArTAQMABdMBDgACDgQAAQ4BAAIOFwABDikAAg4eAAEO0gEAAdMBHgAD0wEBAAEOAdMBGwAC0wEBAAEOHwAB0wFoAAIOAtMBGgAC0wEFDgLTARcABtMBAQ4C0wEXAAnTAbcBAAEOHQABDgEAAQ4ZAAPTAQIOAQABDgLTARUABtMBAgAG0wEBAAPTAQ4ACtMBAw4F0wEOAA3TAQIOA9MBDgAI0wEFAAXTARUAAg4YAAIOBAABGBoAAQ4nAAEOARjVAQABDgEAAQ4bAALTAQIOAdMBGwAE0wFgAAHgDx8AAeAPBgADDgHTARUAAeAPBgAEDgHTARQAAeAPBgAE0wEBDhQAAeAPBwAE0wEUAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8DAAEOGwAB4A8CAAIOGwAB4A8cAAbTAQIAAtMBBQAD0wEOAArTAQEAAdMBAQAF0wENAAnTAQQAAdMBAg4D0wEPAAPTAQEAA9MBBwAD0wESAAQOGgABDgQAAQ4aAAEYAQ4lAAIOHgABDpkBAAEOHgADDhwAAw4B0wGFAQABDiAAAg4eAAQOGwAC0wEDDvgBAAIOOAAF0wEDAAHTAQUAA9MBDgAH0wEDAALTAQMAA9MBDgAE0wEBDgPTAQgAAtMBEAAC0wEBAALTAQkAAtMBEQAHDgMAAhgBDhEAARgGDhoAAw4CAAHgDx8AAeAPHwAB4A8CDh0AAeAPHwAB4A8fAAHgDx8AAeAPHAACDgEAAeAPGwADDgEAAeAPGgADDgIAAeAPHwAB4A8fAAHgDx8AAeAPAQABDh0AAeAPAQADDhsAAeAPAgADDhoAAeAPBAABDhoAAeAPHwAB4A8fAAHgDx8AAeAPAQABDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPAg4dAAHgDwIOGAAC0wEDAAHgDwEAAQ4VAAXTAQMAAeAPBgAB0wEBAALTAQ4AA9MBBAAB4A8HAAPTAQ4AA9MBAQ4F0wEHAALTAQ4AA9MBDQAC0wENAAEYAgAIDgIAAg4SAAIOAQAHDgEAAg4XAAQOHAABGAMOHQABDgEYAg4cAAEOARgBDh0AAg4eAAIOHgACDh4AAw4dAAMOGwABDgIAAg4eAAIOHgADDh4AAw4dAAQOHAAFDhsAAw4dAAMOHQADDh4AAg4eAAIOHgACDh4AAg4eAAIOHQAEDh0AAw4XAAHTAQYAAQ4B0wEUAALTAQIOCAAE0wEBAALTAQ4AAdMBAg4JAAbTAQ8AAQ4C0wEDAAHTAQUAAdMBAQAD0wEPAAPTAQwAAtMBCwABGAIOAwAHDhoABQ4CAAEOARgXAAUOGwAFDhsABA4BAAHgDxsAAg4BGAEAAeAPGwABGAEOARgBAAHgDxsAARgCDgEAAeAPGwADDgEAAeAPGwADDgEAAeAPHAACDgEAAeAPHAADDgHgDxwAAw4B4A8FAAHgDxYAAw4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAw4FAAHgDwwABNMBCAACDgUAAeAPDQAD0wEIAAIOBQAB4A8YAAIOBQAB4A8YAAIOBQAB4A8YAAEOBgAB4A8WAAMOAgABDgMAAeAPFwABDgMAAg4CAAHgDxIAAtMBAQ4HAAEOAtMBAeAPEQAC0wEBDgHTAQcABtMBDQAD0wEBDgLTAQUACNMBDAAB0wEBAAXTAQUACNMBEAAD0wEHAAbTAREABw4ZAAYOAQABDgEYGQAEDhwAAw4bAAIOAQABDqECAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPEwAB0wECAAHTAQYAAg4B4A8SAAfTAQMABA4SAAfTARoAAdMBAgAD0wGDAQACDh0AAw4EAAHTAQEAAQ4UAALTAQIOBQABDgHTAQIOEQAF0wEEAALTAQEAAdMBAQABDgPTAQwAB9MBAQAB0wECAATTAQEABNMBDAAJ0wECAAnTAQ4ABtMBBgAG0wERAAYOGwADDgEAAw4aAAEOAgABGAIOFwACDh8AAQ75AgAB4A8fAAHgDx8AAeAPBtMBGAAB0wEBAATTAQYOEwAE0wECDgHTAQEOGQAB0wEBAATTAaEBAALTAQEOHAAD0wEBDgMAAtMBAgAB0wERAAfTAQMAAtMBAQ4C0wEBDgPTAQ0AB9MBAQAB0wEBAAnTAQ0ACdMBAQAJ0wEOAAfTAQUABNMBFQABGAIOAgACDh4AAg41AAIO2wMABtMBGAAB0wECAATTAQQOFAAC0wECAALTAQIOA9MBFQAC0wECAAXTAX8AAtMBCAAB0wEVAALTAQgAAtMBEwAC0wECDgcAA9MBDwAH0wEBAAHTAQEAAdMBAQ4BAAbTAQ0AB9MBAQAL0wENABPTAQ0ACNMBBQAD0wENAAEOARgBDgQAAw4BGAMAAw4RAAEYAQ4LAAEOEwADDh8AARiLAQAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPEwAB4A8LAAHgDxMAAeAPBAAB0wEGAAHgDxEACNMBBgAB4A8RAATTAQIOAtMBBgAB4A8NAALTAQMAAtMBAQ4D0wEBDgYAAeAPDQAC0wEDAAfTAQYAAeAPHwAB4A8fAAHgDx8AAeAPFQAC0wEIAAHgDxUAAtMBCAAD0wERAAMOAtMBAwAB0wECAATTARAAAdMBAg4D0wEBAAPTAQEOBtMBDwAR0wEPABHTAQ8ABtMBBQAE0wEUAAEYAQABDgQAAg4CGNYDAAHgDx8AAeAPHwAB4A8aAAjTARgABNMBAQ4D0wEVAALTAQIAAtMBAg4C0wEBDhUAAtMBBQAE0wGbAQAC0wEJAAPTAREAAg4B0wEFAAfTARAAAdMBAg4C0wECAArTAQ8ACdMBAQ4H0wEPABHTARAABtMBAgAG0wESAAIOAwABDgYAAQ4BGDUAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPAQAB0wEYAAXTAQHgDwEAAdMBFgAH0wEB4A8BAAHTARUABtMBAg4B4A8BAAIOFQAB0wEGAAHgDwEAAtMBHAAB4A8fAAHgDx8AAeAPHwAB4A8dAAPTARoABdMBBQAH0wEPAALTAQIOAdMBBAAI0wEPAArTAQEOBtMBDwAB0wEBAA/TAREABtMBAQAH0wEXAAEYBwABDgEY7wIAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDwYAAdMBGAAF0wEBAALTARYAB9MBAQAC0wEWAATTAQEOAtMBAQAC0wEBDgHTARQAAtMBBgAE0wG6AQAB0wEFAAPTARQAA9MBAQAD0wEBAAbTAREACdMBAQ4F0wERAA/TARIADtMBsAQAAtMBHgAI0wEYAAnTAQIAAdMBEwAM0wEUAATTAQQAAdMBAQAB0wEBDrwBAAHTARoAAdMBAQAB0wEBAAPTAQEABdMBFQAL0wEUAAzTARUAC9MB8QQAAtMBAQAF0wEBAATTARIADtMBFQAC0wECAATTAQIOAtMBtwEAA9MBHAAK0wEWAAvTARcACdMBFwAJ0wH8AgAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxgABNMBAQAD0wEXAAnTAQEAAdMBFAAI0wECDgEAAdMBuwEAA9MBGAAJ0wEXAALTAQEACNMBFgAK0wEYAALTAQEAAdMBAQAC0wH+BAAB0wEXAAbTAQIAAdMBFwAF0wECAALTAboBAAHTAQEAAdMBHwAD0wEbAAbTARgAAdMBAQAG0wEaAAHTAZMwAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          treeMapleLarge1: Yk("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          treeMapleLarge2: Yk("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          treePalmLarge1: Yk("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: Yk("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: Yk("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: Yk("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: Yk("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          treeSpectralLarge2: Yk("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }])
        };

        function uk(kk, ek, Ck) {
          const Xk = new Gk.b;
          for (const Tk of Ck) {
            const kk = Xk.get(Tk.chunkX, Tk.chunkY, Tk.chunkZ);
            if (!(0, Sk.L)(kk)) throw new Error(`Duplicate chunk at ${Tk.chunkX}, ${Tk.chunkY}, ${Tk.chunkZ}`);
            Xk.set(Tk.chunkX, Tk.chunkY, Tk.chunkZ, Tk.rle)
          }
          return new ik.c(kk, {
            x: 0,
            y: 0,
            z: 0
          }, ek, Xk)
        }
        const Kk = {
          rockJungleLarge1: uk("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          rockJungleLarge2: uk("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          rockJungleLarge3: uk("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          rockJungleLarge4: uk("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          rockJungleLarge5: uk("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          rockJungleLarge6: uk("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          rockSnowLarge1: uk("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          rockSnowLarge2: uk("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          rockSnowLarge3: uk("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AQAB1QwBHQgcFgAB3QwB1QwDHQHVDAQcFwAB3QwCHQHVDAEdBBwYAATdDAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAR0CHAEdHAABHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHB4AAhweAAIcHgABHQEcHgABHQEcHgAB3QwB1QwfAAHVDB8AAd0MlwEAAh0JHBUAAd0MAx0B1QwGHBYAAd0MAR0B1QwCHQUcFwAD3QwBHQQcAR0aAAHdDAQcAdUMGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAR0BHAHdDB0AAR0BHB4AAd0MAR0fAAEdHwAB3Qy3AQABHQHVDAkcAd0MFAAB3QwB1QwJHBYAAd0MAdUMAx0FHBcABB0FHBcABN0MAR0EHBsAAR0DHAEdGwAB3QwDHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAR0BHAHdDB0AAdUMARweAAHdDAEdHwAB1QwfAAHdDNgDAAEdBxwBHQHdDAHVDAQAAx0B3QwNAAEdBRwEHQHdDAQAAd0MAdUMAd0MDgAB3QwFHAIdAd0MAR0GAAHdDBAAAR0EHALdDAEAAd0MFwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAdUMARweAAIdHgAB3QwB1QwfAAHdDJsEAAEdChwB3QwBAAHdDAHVDAQcAd0MDAABHQocAwAB3QwEHA0AAd0MCRwBHQQAAR0DHA4ACRwBHQQAAR0DHA4ACRwB3QwEAAHdDAMcDgAIHAEdBgABHQEcAR0OAAUcAR0BHAIdBgAB1QwCHQ4ABRwBHQHVDAEdAd0MBgAB3QwBHQHdDA4ABRwB3QwBHQHdDAgAAd0MDwAFHAEAAd0MGQAFHBsAAR0EHBsAAdUMBBwbAAHdDAMcAdUMHAADHAHVDBwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AAdUMHwABHR8AAd0MPQAB1QwLHALdDAYcAd0MCwAB1QwEHAEdBhwCAAYcDAAB3QwEHAEdBhwCAAHVDAUcDQAEHAHdDAUcAR0CAAHVDAUcDQAEHAEABRwB1QwCAAHdDAUcDQAEHAEABRwB3QwDAAQcAR0NAAocBAABHQMcAR0NAAocBAABHQMcAd0MDQAJHAEdBAAB3QwCHAEdDgAJHAHVDAUAAhwBHQ4ACRwB3QwFAAEdARwB3QwOAAQcAR0DHAHVDAYAAh0PAAQcAR0DHAEdBgAB3QwBHQ8ABBwB3QwBHQLVDAHdDAcAAd0MDwABHQMcAQAC1QwBHRgAAR0DHAEAA90MGAAB3QwDHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQABHQEcAd0MHQACHR4AAd0MAR0fAAHdDFwAAR0MHAEdBhwBHQsAAd0MDBwBHQYcAR0MAAscAR0B3QwGHAHdDAwACxwB1QwBAAEdBRwNAAscAd0MAQABHQUcDQALHAIAAd0MBRwNAAscAwAFHA0ACxwCAAHdDAQcAR0NAAocAR0DAAQcAR0NAAocAR0CAAEdAdUMAxwB3QwNAAocAd0MAgAB1QwBHQMcDgAKHAMAAt0MAR0BHAEdDgABHQgcAR0FAALVDAEdDgABHQgcAR0FAAHdDAHVDAHdDA4AAd0MCBwB3QwGAAHdDBAAAxwBHQMcAR0YAAMcAR0DHAHVDBgAAxwB3QwB1QwCHQHdDBgAAxwBAAEdAtUMGQADHAEAA90MGQADHB0AAxwdAAEdARwBHR0AAdUMARwBHR0AAd0MARwB3QweAAEdHwABHR8AAd0MnAEAAd0MFBwMAAwcAh0FHAEdDAAMHAIdBRwBHQwAAR0CHAHdDAgcAt0MBRwB3QwMAAEdAhwBAAgcAgAFHA0AAd0MAhwBAAccAR0CAAUcDgACHAEABxwBHQIABBwBHQ4AChwB3QwCAAQcAR0OAAocAwABHQMcAd0MDgAKHAMAAdUMAxwPAAocAwAB3QwB1QwBHAEdDwAJHAEdBAADHQ8AAdUMCBwBHQQAAd0MAR0B3QwPAAHVDAgcAd0MBQAB3QwQAAHdDAgcGAACHQUcAR0YAAEdAdUMBRwBHRgAAt0MBRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAR0BHAEdAd0MHAACHQHdDB0AAt0MuQIAAd0MExwNAAHVDAocAh0GHA0AAR0KHAIdBRwBHQ0AAd0MChwC3QwFHAEdDgAKHAIABBwBHQHdDA4AChwCAAQcAR0PAAocAgABHQIcAR0B3QwPAAkcAdUMAgAB1QwCHAEdEAAJHAHVDAIAAd0MAdUMARwB3QwQAAkcAd0MAwACHREACRwEAAHdDAEdEQAJHAUAAd0MEQAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkAAR0FHAHVDBkAAR0FHAEdGQAB3QwBHQQcAd0MGgAB1QwDHAEdGwAB3QwDHAHdDBwAAh0B3QwdAAIdHgAC3Qz5AQAB1QwTHAwAAd0MCxwCHQYcDQALHAIdBBwBHQHVDA0ACxwC3QwDHAMdDQALHAIAAxwBHQLdDA0AAR0KHAIAAx0B3QwPAAEdChwCAAMdEAAB3QwKHAIAA90MEQAJHAEdFgAJHAEdFgAJHAHdDBYACRwXAAkcFwABHQccAR0XAAHVDAccAR0XAAHdDAEdBhwB3QwYAAEdBhwZAAHdDAUcAdUMGgAFHAEdGgAFHAHdDBoAAdUMBBwbAAEdAxwBHRsAAd0MAR0BHAEdAd0MHAAB3QwB1QwBHR4AAR0B3QweAAHdDNkBAAEdDhwCHQMcBR0B3QwGAAEdCxwD1QwDHQIcAh0D3QwHAAHdDAscAx0C3QwCHQHVDALdDAsACxwD3QwCAAHdDAIdDQALHAYAAt0MDQALHBUACxwVAAEdCRwBHRUAAR0JHAEdFQAB3QwJHAHdDBYAAR0IHBcAAR0IHBcAAd0MCBwYAAHVDAYcAR0YAAEdBhwBHRgAAd0MBhwB3QwZAAYcGgAFHAEdGgABHQQcAR0aAAEdBBwB3QwaAAHdDAMcAR0cAAEdAhwBHRwAAd0MAdUMAR0B3QwdAAIdHgAC3Qz4AQAB3QwNHAEdAtUMCRwBHQHdDAUACxwDHQHVDAIdBxwCHQYACxwCHQPdDAIdBhwBHQHdDAYAAR0KHALdDAMAAd0MAh0B1QwEHAHdDAcAAR0KHAYAAd0MAh0EHAgAAd0MChwHAALdDAMcAR0JAAkcAR0JAAMcAR0JAAkcAR0JAAIcAR0B3QwJAAkcAd0MCQACHAHVDAoACRwKAAHVDAEcAd0MCgABHQgcCgABHQHVDAsAAR0HHAEdCgAB3QwBHQsAAd0MAh0FHAEdCwAB3QwMAAIdBRwB3QwYAALdDAUcGwAEHAEdGwABHQMcAR0bAAEdAhwB1QwB3QwbAAHdDAEcAh0dAAEcAR0B3QwdAAEdAd0MHgABHR8AAd0MugIADBwB1QwDHQscAR0EAAscAR0B1QwCHQHVDAEdCRwBHQHdDAQAAR0KHAHVDATdDAEdCRwBHQUAAR0KHAHdDAQAAd0MAdUMBxwBHQHdDAUAAd0MChwGAAEdBxwBHQcACRwBHQYAAd0MBxwB3QwHAAkcAR0HAAYcAR0IAAEdCBwB3QwHAAYcAR0IAAEdBxwBHQgAAR0FHAHdDAgAAd0MBxwBHQgAAR0FHAoAAh0FHAHdDAgAAd0MBRwKAAMdBBwKAAUcCgAC3QwBHQMcAR0KAAUcDAAB3QwDHAEdCgABHQMcAR0NAAMcAd0MCgABHQIcAh0NAAHVDAEdAdUMCwAB3QwDHQHdDA0AAx0MAAIdAd0MDgAD3QwMAALdDMoDAAHdDAscAR0B1QwCHQwcBQAKHAIdAt0MAR0LHAHVDAUAChwBHQHdDAIAAd0MAdUMChwBHQUAAR0JHAHdDAQAAR0JHAEdAd0MBQABHQgcAR0FAAHdDAkcAR0GAAHdDAccAh0GAAkcAd0MBwAHHAHVDAHdDAYAAdUMBxwBHQgAAR0GHAHdDAcAAR0HHAEdCAABHQUcAdUMCAAB3QwHHAHdDAgAAd0MAR0EHAEdCQAHHAoAAdUMAR0DHAHdDAkABxwKAAHdDAIdARwBHQoABhwBHQsAAd0MAR0BHAEdCgAGHAEdDAAB3QwBHQHdDAoAAR0FHAHdDA0AAR0LAAEdBRwOAAHdDAsAAd0MBRwbAAUcGwAEHAEdGwAB1QwDHAEdGwACHQIcAd0MGwAB3QwDHR0AAd0MAh0eAALdDKoCAAHdDAwcAtUMDBwGAAEdCBwDHQHdDAEdDBwGAAEdBxwBHQHVDAIdAQAB3QwMHAYAAd0MBhwCHQPdDAIADBwHAAUcAh0B3QwFAAEdChwBHQcAAR0EHAEdAd0MBgABHQocAR0HAAEdAxwB1QwB3QwHAAHdDAocAd0MBwAB3QwBHQEcAh0JAAocCQADHQHdDAkACRwBHQkAAd0MAR0B3QwKAAgcAdUMAR0KAAHdDAsAAR0HHAEdAd0MFgAB1QwHHAHdDBcAAd0MBxwZAAccGQAHHBkABxwZAAccGQABHQYcGQABHQUcAR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }])
        };

        function Qk(kk, ek, Ck) {
          const Xk = new Gk.b;
          for (const Tk of Ck) {
            const kk = Xk.get(Tk.chunkX, Tk.chunkY, Tk.chunkZ);
            if (!(0, Sk.L)(kk)) throw new Error(`Duplicate chunk at ${Tk.chunkX}, ${Tk.chunkY}, ${Tk.chunkZ}`);
            Xk.set(Tk.chunkX, Tk.chunkY, Tk.chunkZ, Tk.rle)
          }
          return new ik.c(kk, {
            x: 0,
            y: 0,
            z: 0
          }, ek, Xk)
        }
        const Jk = {
          ruinSnowLarge1: Qk("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIABSIaAAciGAAJIhcACSIXAAEiAfoJBQAB+gkBIjcAASIHAAEiFwACIgUAAiIWAAMiBQADIhUACyIVAAsiFQALIhUAAiIBAAIiAQACIgEAAiIVAAQiAd0MASIB3QwEIhQABSID3QwEIhEACCIBAAHdDAEACCIMAAkiAwAJIgsAFSILABUiCwACIgTdDAkiBN0MAiILAAIiAwAC3QwHIgPdDAEAAd0MAiILAAIiBAAB3QwHIgHdDAQAAiILAAIiBAAB3QwIIgQAAiILAAgiBQAIIgsAByIHAAciCwADIgLdDAsAAigDIgsAAyIOAAQiCwADIg4ABCILAAHdDAMiDAAEIgHdDAwAAd0MAiIFAAQiAgAFIg4AAd0MESIUAAUiBQAB3QwCHQLdDBAAByIFAAH6CQHdDBEACSIWAAsiFQAEIgPdDAQiFQAB+gkJAAH6CVYAASIHAAEiFgADIgUAAyIUAAQiBQAEIhMABCIFAAQiEwACIgEAByIBAAIiEwACIgIABSICAAIiDwAGIgEAByIBAAYiCgAHIgEAAiID3QwCIgEAByIJAAciAQACIgPdDAIiAQAHIgkABiICAAIiA90MAiICAAYiCQAHIgEAByIBAAciCQAIIgEABSIBAAgiCQADIgTdDAYiAQACIgTdDAMiCQADIgTdDAYiAQACIgTdDAMiCQADIgHdDAIAAd0MBiIBAAIiAd0MAgAB3QwDIgkAAyIB3QwCAAHdDAkiAd0MAgAB3QwDIgkACSIFAAkiCQAIIgcACCIJAAMiAt0MDQACKAMiCQADIhEAAyIJAAMiEQADIgkAAyIRAAMiCQADIhAABCIJAAPdDBAAAyIB3QwQAAkiBN0MAR0CHAHVDA8ACSIEAAHdDAMdDgALIgQAAh0B3QwOAAsiBAAC3QwPAAMiAd0MAh0BAAHdDAMiFQABIggAAd0MASI1AAEiCQABIhUAASIJAAEiFAADIgcAAyITAAQiBQAEIhMABCIFAAQiEgAOIhEABCIBAAciAQAEIgwABiICAAciAgAGIggAByICAAIiA90MAiICAAYiCAADIgYAAiID3QwCIgYAAyIHAAIiBwACIgLdDAMiBwACIgcACCIBAAciAQAIIgcAGSIHAAUiAt0MCyIC3QwFIgcABSIC3QwLIgLdDAUiBwAFIgIACyICAAUiBwAFIgIAAyICKAYiAgAFIgcAAd0MCSIFAAkiAd0MCAABIgEABiIHAAYiAQABIgkAAiIC3QwQAAEoAiIJAAIiEwACIgkAAiITAAIiCQACIhMAAiIJAAIiEwACIgkAAiISAAMiDwADIgUcAyIHHA4ACyIHHA0ADSIDHAIdAdUMDQAFIgIdAd0MBSICHAQdDQAEIgHdDAIdAQAB3QwEIgMdAfoJAt0MDQAB+gkEAAIdAwAD3QwBHQHVDAHdDB0AAt0MUQADIgcAAyITAAMiBwADIhMAAyIHAAMiEgACIgEAAiIFAAIiAQACIhEAAiICAAciAgACIgwABiIDAAciAwAFIgcAByIDAAIiAd0MBCIDAAYiBgAHIgMAAiIB3QwEIgMABiIGAAYiBAAHIgQABSIGAAHdDAUiBAAHIgQABSIHAAgiAQAHIgEACCIHAAkiAQAFIgEACSIHABIiAd0MBiIHAAUiAgALIgIABSIHAAUiAgADIgEoByICAAUiBwAB3QwIIgYAASgIIgHdDAgAAiIB3QwFIgcABSIBAAIiCAACIgHdDBQAASIIAAIiFQABIggAAiIVAAEiCAACIhUAASIIAAIiFQABIggAAyITAAIiDQAB3QwNIgYcDQANIgYcDQAFIgIdAdUMBSIFHAEdDQAEIgHdDAIdAt0MBCIEHAEdAdUMDQADIgHdDAEAAh0CAAHdDAMiAxwCHQHdDA0AASIEAAIdAwAB3QwBHQEiAhwCHQHdDBMAAh0EAAHdDAHVDAMdAd0MGwADHQH6CRwAA90MEgABIgkAASIUAAMiBwADIhMAAyIHAAMiEgACIgEAAiIFAAIiAQACIhEAAiIBAAkiAQACIgwAAiIDAAIiAgAHIgIAAiILAAQiAQADIgIAByICAAMiAgACIgYAAyIBAAMiAwABIgEAASIBAAEiAQABIgMAAyIBAAIiBgADIgEABCICAAEiAQADIgEAASICAAQiAQABIgHdDAYAAd0MASICAAQiAgAHIgIABCIBAAEiCAAB3QwBAAYiAQAHIgEAByIJABciCQAEIgHdDA0iAd0MBCIJAAQiAgALIgIABCIJAAQiAgACIgEoAQAEIgEoAiICAAQiCQACIgHdDAUiBwAFIgEAAiIIAAIiAd0MAgAEIgcABCIDAAIiBwACIhUAAiIHAAIiFQACIgcAASIXAAEiBwABIhcAASIHAAIiFQACIgcAAiIVAAIiCgAB+gkB3QwPIgUcDAAGIgIdARwGIgUcDAACIgEAAiICHQHVDAIcAiIBHAIiBRwMAAIiAQACIgHdDAEdAdUMAR0BHAIiARwCIgUcDAAEIgHdDAEAAx0CHAQiBRwMAAQiAgACHQHdDAIcBCIEHAEdDAAB3QwDIgIAAh0BAAIcAyICHAMdAdUMDQAB3QwEAAIdAQABHQQcA9UMAh0B3QwVAAIdAxwCHQPdDBYAAd0MAR0DHALdDBEAAyIGAAHdDAMiEwADIgcAAyITAAEiAQACIgUAAiIBAAEiEgAPIhEAAiIBAAkiAQACIhEAAiICAAciAgACIhEAAiICAAEiAQADIgEAASICAAIiEQADIgEAASIBAAMiAQABIgEAAyIQAAQiAQAHIgEABCIPAAQiAQAHIgEABCIOAAUiAQAHIgEABSIMAAMiAt0MECILAAMiAgALIgIAAyIKAAQiAgACIgEABCIBAAEoAiICAAQiCAADIgEABSIHAAUiAQADIgcAAiIEAAIiCQACIgQAAiIGAAMiFQACIgYAAiIXAAEiBgACIhcAASIGAAIiFwABIgYAAiIXAAEiBgACIhcAASIGAAH6CQXdDAQiBxwEIgUcDAAEIgccBCIFHAsAAiIBAAIiAdUMBhwCIgEcAiIEHAsAAiIBAAIiAh0FHAIiARwCIgQcCwACIgEAAiIB3QwBHQUcAiIBHAIiBBwLAAUiAQAB3QwDHQIcBSIEHAsABCIDAAIdAdUMAxwEIgQcCwAC3QwCIgMAAh0B3QwDHAIiAhwBHQHVDAIdDQAB3QwEAAHVDAEdAQABHQQcAR0B1QwDHQHVDBUAAh0DHAIdAt0MAfoJAd0MDgABIgYAAd0MAR0BHAEiARwC3QwRAAMiBgAB3QwDIhMAAyIHAAMiEwANIhMADSITAAIiAQABIgEAAyIBAAEiAQACIhMABCIBAAMiAQAEIhMABCIBAAMiAQAEIhEAESIOABMiDAADIgEAASICAAciAgABIgEAAyIKAAciAQAHIgEAASIB3QwFIgkAAyIDAAsiAgAEIggAAyIEAAYiAwACIgIABSIHAAIiAwAEIgcABCIDAAIiBgADIgUAASIJAAEiBQACIgYAAiIB+gkWAAEiBQADIhcAASIFAAIiHgACIh4AAiIeAAIiHwAC3QwDHQEcAyIJHAMiBRwIAAL6CQHdDAUiBxwFIgQcCwACIgEcAiIHHAIiARwCIgQcCwACIgEcAiIHHAIiARwCIgQcCgACIgIcAiIHHAIiAhwCIgMcCgADIgEcASIBHAEdBxwBIgEcAyIDHAoAAd0MBCIBHAMdBRwEIgQcCwAFIgHdDAIdBBwFIgIcAh0LAAHdDAIiAwAB3QwHHAIiAhwDHQwAAt0MBAACHQHdDAgcAR0B3QwB+gkVAAccAR0B3QwPAAMiBQACHAMiAR0B1QwBHRAAAyIFAAIcAyIBHQHVDAHdDBAABCIDAAIcBCIC3QwRAA0iFAADIgEAAyIBAAMiFQADIgEAAyIBAAMiEwABIgEAAyIBAAMiAQADIgEAASIPABMiDAAVIgoAFyIIAAQiAd0MCCIBAAsiBwADIgQABSIDAAMiAgAFIgYAAyIHAAHdDAEiCQAFIgYAAiIXAAEiBgACIhcAASIFAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAHdDAIdAdUMAR0DHAEiCxwBIgYcBgAC3QwB+gkB3QwBHAQiCRwEIgQcCgABHAQiCRwEIgQcCgACIgEcAiIJHAIiARwCIgMcCgACIgEcAiIJHAIiARwCIgMcCgACIgIcASIJHAEiAhwCIgMcCgADIgEcASIJHAEiARwDIgMcCgAFIgkcBSIDHAoABSIBHQgcBSIBHAIdCgAF3QwBHQ4cAh0PAAHdDA0cAR0C3QwOAAEiAQACHAH8AwEABBwBIgMcAh0PAAMiAhwBhAQBAAMcAyIB1QwCHQHdDA8ABCIDHAIdBCICHQHdDBAABCIDHAHVDAEdBCIC3QwNAAIiAwADIgMcAt0MAyIDAAIiCwACIgIABCICHAEiAgAEIgIAAiILAAEiAgAFIgEcAyIBAAUiAgABIgsAFSIKABciCAAZIgYACSIB3QwDIgIACyIGAAYiAgABIgEAASIFAAMiAgAFIgYAAiITAAEiAwABIgUAAyIXAAEiBQACIh4AAiIdAAMiHQACIh4AAiIeAAHdDAEiHwABIh0AAt0MBB0XHAUABN0MAdUMAhwBIg0cASIFHAkAAR0BHAMiCxwDIgQcCQAB3QwFIgkcBSIDHAoABSIJHAUiAxwKAAEiAhwCIgkcAiICHAEiAxwKAAEiAhwCIgkcAiICHAEiAxwKAAUiCRwFIgMcCgAFIgkcBSIDHAoABSIJHAUiAhwBHQoAAiID3QwMHAIiARwCHQoAASIB3QwDAAMcAQABgAQIHAEiARwBHQHdDAkAAiIEAAMcAQABiAQGHALVDAIiAd0MCgACIgQAASIHHAEiAhwCHQIiCwACIgMAAyIFHAMiARwC3QwCIgsAAiIDAAMiBRwDIgEcAgACIgsAAiICAAQiBRwEIgIAAiILAAEiAwAEIgEcASIBHAEiARwEIgMAASIJAAMiAwANIgMAAyIHAAMiAwANIgMAAyIHAAMiAwACIgHdDAIiAgAB3QwFIgMAAyIGAAUiAQADIgYABiICAAMiBQAHIgoAAiIDAAMiAd0MASIFAAIiHgACIh0AAyIdAAIiHgACIh4AAiIeAAIiHgACIh4AAiIcAALdDAQdGBwEAAPdDAEdGBwHAAHdDAMcAiINHAIiBBwIAAEdARwEIgscBCIDHAgAAdUMARwEIgscBCIDHAgAAd0MAiIBHAMiCRwDIgEcAiICHAkAAiIBHAMiCRwDIgEcAiICHAkAAiICHAEiCxwBIgIcAiICHAkABiIJHAYiAhwJAAYiCRwGIgIcCQAEIgEdBBwBIgccBCICHAkAAyIB3QwBHQMcASICAAccAyICHQkAAyIBAAHdDAQcAgAHHAMiAtUMCQACIgMADBwCHQIiAt0MCQACIgMADBwC1QwCIgoAAyIDAAwcAt0MAyIJAAMiAgABIgEcASIHHAEiARwBIgIAAyIHAAUiAgADIgIcASIBHAEiAhwDIgIABCIGAAUiAQAJIgEcBSIBAAQiBgAFIgEABSIBHQHVDAEiAd0MBiIBAAQiBgAFIgEABCID3QwCAAHdDAUiAQAEIgUACSIIAAEiA90MASIBAAQiBQAGIhAABCIB3QwEAAMiHQACIh4AAiIeAAIiHgACIh4AASIfAAEiHwABIh8AAiIbAAHdDAIdAdUMAh0ZHAIAAd0MAfoJA90MGRwHABkcBwADHAMiDRwDIgMcBwABHQIcAyINHAMiAxwHAAHVDAEcBCINHAQiAhwHAAHdDAEcAiIBHAIiCxwCIgEcAiICHAgAARwCIgEcAiILHAIiARwCIgIcCAABHAIiARwCIgscAiIBHAIiAhwIAAEcBSILHAUiAhwIAAUiBhwCIgUcBSIBHAkAAyIGHAIAASIGHAMiARwBHQgABCIGHAIABxwEIgEdCAADIgHdDBAcAyIB3QwIAAMiAQAQHAMiCQACIgIABxwBIggcAd0MAiIJAAIiAgAGHAEiCRwBAAIiBwAGIgYcASIIHAUiBQAbIgUADSIBHAEiAR0LIgUAByIBAAEiAd0MAdUMBB0B1QwBHQHdDAEiAd0MByIFAAYiBAAD3QwBHQHVDALdDAEAAd0MAQAB3QwGIgQABiIIAALdDAcABSIEAAIiHgACIh4AAiIdAAIiHgACIh4AAiIeAAIiHgACIh4AAiIcAAHVDAEdAdUMAR0bHAEABN0MAR0aHAUAAR0aHAUAAfoJGhwGAAQcAiIPHAIiAxwGAAMcBCINHAQiAhwGAAEdAhwEIg0cBCICHAYAAR0CHAQiDRwEIgIcBgAB3QwCHAEiARwDIgscAyIBHAEiAhwHAAEdARwBIgEcAiINHAIiARwBIgIcBwABHQIiARwCIgYcASIGHAIiARwCIgEcBwAB3QwEIgYcAgAHHAQiARwIAAQiBhwCAAccBCIBHQgAAyIHHAIACBwDIgEdCAADIgccAgABIgccAyIB3QwIAAIiAQAHHAIAASIIHAIiCQACIgEABxwCAAkcAiIHAAEiAwADIgQcASICAAIiBBwDIgIcBgACIgEAFyIGAAciAd0MBSIBHAEiARwKIgYAAiIB3QwDIgIAAd0MAdUMAiIDHQIcAiIBHQHdDAUiBQADIgEAAiIEAAHdDAHVDAIdAdUMAh0CHAEdAdUMAQAFIgUAAiIJAAPdDAYdAd0MAgAB3QwEIgQAAiIMAAPdDAIdAd0MCwACIgH6CQ8AAt0MDAACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhsAAd0MAtUMHRwBAAH6CQHdDAHVDBwcAwAB1QwcHAMAAd0MHBwEABwcBAAFHAMiDxwDIgIcBAAFHAMiDxwDIgIcBAAFHAMiDxwDIgIcBAABHQMcBSINHAUiARwEAAEdAxwFIg0cBSIBHAQAAd0MAR0CHAQiDxwEIgEcBQACHQEcBCIPHAQiARwFAAHdDAIdASIBHAIiBRwB+gkCAAccAiIBHAEiARwGAAH6CQEdAyIHHAIACBwDIgEcBwAB3QwDIgccAgABIgccAyIBHAgAAiIIHAIACRwCIgEcCAABIgkcAgAKHAEiARwHAAIiAhwCIgIcAfoJAiICAAMiAxwCIgIcAiIFAAoiAQACIgIADCIEAAMiAd0MAyIB3QwDIgEAAiICAAEcBiIBHAQiBAACIgH6CQ0AARwBHQIiBAAB3QwDIgQAAiIOAAIcAR0GAAMiBAACIgkABh0BHAHdDAYAASIB3QwBIgMAAiIKAAHVDAYdDQACIgoAB90MDQACIh4AAiIeAAIiHgACIh4AASIfAAIiHgACIhsAAR0fHAHdDAEdHhwBAAHVDAEdHRwBAAHdDAEdAdUMHBwCAAHdDAEdHBwDAAH6CQUcAiIRHAIiAhwEAAQcAyIRHAMiARwEAAQcBCIPHAQiARwEAAQcBCIPHAQiARwEAAQcBCIPHAQiARwEAAEdAxwEIg8cBCIBHAQAAR0DHAEiARwCIg8cAiIBHAEiARwEAAHdDAEdAhwEIgYcASIIHAQiARwFAAIdARwEIgYcAQAB+gkHHAQiARwFAAHdDAEdARwEIgYcAgAHHAQiARwGAAHdDAEcBCIEHAH6CQEAAYwIAQAHHAQiARwHAAEcBCIEHAEAASIBjAgBAAMiBBwEIgEcBwAJIgEAASIBjAgBAAwiBQALIgEAASIBjAgBAAEcCyIEAAYiAd0MAhwB1QwBHAEiAQABHAGMCAEAAhwCIgQcBCIEAAMiDQADHAHdDAMAAt0MAyIEAAIiDgACHAHVDAYAAd0MAiIDAAMiCQAB1QwGHQHdDAcAAt0MAwACIgoAAd0MBR0B3QwNAAIiCwAF3QwOAAEiHwABIh8AASIfAAEiHgACIh4AAiIeAAHdDAEiHAABHR8cAR0fHAHdDAEdHhwBAAEdAdUMHRwBAAHdDAEdHRwCAAHdDB0cAwABHQUcASITHAEiAhwDAAEdBBwDIhEcAyIBHAMAAd0MBBwDIhEcAyIBHAQABBwDIhEcAyIBHAQABBwDIhEcAyIBHAQABBwDIhEcAyIBHAQAAR0DHAMiERwDIgEcBAABHQIcBCIRHAQiBAAB3QwBHAUiERwEIgUAARwFIgMcCyIDHAQiBQAbIgUAGyIEAAUiAhwGIgIcASICHAYiAhwCIgQABSIB3QwBHALdDBAcAR0CIgMABSIGAAHdDAEdBxwJ3QwDAAQiCAAB3QwFHAIdDAACIgH6CQoAAh0B1QwCHQLdDAwAAiILAAHdDAEdBN0MDQABIh8AASIfAAEiHgACIh4AAiIeAAIiHgACIh4AAiIcACAcAR0fHAIdHhwB3QwB1QweHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDAUcAiITHAIiARwDAAEdBBwDIhEcAyIBHAMAAR0EHAMiERwDIgEcAwAB+gkEHAMiERwDIgEcBAAEHAMiERwDIgEcBAABHQMcAyIRHAMiARwEAAEdARwFIhEcBCIEAAHdDAUiBhwBIgIcASICHAEiBhwDIgUAAiICHAQiARwLIgEcBCICHAUAAiICHBUiAhwFAAIiAxwGIgccBiIDHAQABCIXHAEiAwAFIgIcAd0MAR0SHAIdAwAEIgYAAd0MAx0CHALdDAHVDAbdDAEdA90MAwAEIgcAAt0MAR0CHALdDAEdBt0MAR0GAAMiCgAB3QwBHQHVDALdDAEcBN0MAgABHAYAASINAATdDAEcA90MAwABHAYAASIQAAEdARwB3QwFAAEcAR0FAAEiEAACHQHVDAMdAdUMAx0EAAIiEQAD3QwKAAIiHgACIh4AAiIeAAIiHgACIhwAAR0fHAEdHxwB3QwfHAEAAR0eHAEAAR0eHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDAEdHBwDAAEdBRwBIhMcASICHAMAAd0MBRwBIhMcASICHAQAAR0DHAIiExwCIgEcBAABHQMcAiITHAIiARwEAAH6CQEcBCITHAMiBQAFIhMcAyIFAAIiARwXIgEcBQABIgMcFSICHAQAAiIEHAMiDRwDIgMcBAACIhocAwADIgEcAd0MARwBHQMcAR0B3QwQHAHVDAMAAyIJAAHdDAHVDAodAtUMAR0C3QwDAAMiCgAD3QwCHAcdAdUMARwFAAMiDAAB3QwLHAUAASIOAAHdDAscBQABIg8AAd0MChwFAAEiEAACHQIcAR0DHAIdBAACIhAAAR0I4AwBHQQAAiITAATdDAIAAd0MBAACIh4AAiIeAAIiHgACIhwAAdUMHxwB3QwfHAEAAdUMHhwBAAHVDB4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAfoJAR0cHAMAAR0cHAMAAd0MHBwEABwcBAABHRscBAABHRscBAAB+gkCHAIiFRwCIgUAARwFIhEcBCIFAAgiARwLIgEcBiIFAAIiBBwRIgQcBAACIhocBAACIhocBAACIgIcAd0MAhwB3QwCHALdDAEcAt0MDBwBHQMAAyIMAAEdAdUMCR0D1QwDAAMiDAAB1QwCAAEcAgABHAKjAQEcAf4HAdcDAR0B3QwDAAMiDAABHAIAARwCAAEcAgABHAIAARwEAAEiDgABHAIAARwCAAEcAgABHAIAARwEAAEiDgABHQEcAQABHQIAAR0CAAHVDAH+BwEdARwEAAEiDwABHQEcAR0CAAEdAgABHQEcBQACIhAAAR0B1QwCAAEdAgABHQHVDAEdBAACIhAAAR0I4AwBHQQAAiIRAALdDAIAAd0MAQAD3QwEAAIiHgACIh4AAiIcAAEdHxwB3QwBHR4cAQABHR4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAd0MAdUMHBwDAAEdHBwDAAHdDBwcBAAcHAQAHBwEAAEdGxwEAAEdGxwEAAHdDBscBQABHAQiExwDIgUACCICHAkiAhwGIgUAAiIFHA8iBRwFAAIiGRwEAAIiGhwEAAIiAh0CHAHdDAEcAR0B3QwBswcBHAHdDAEdDBwBHQHVDAQAAiIIAAH/BwoABNAFAQACHQMAAyIXAAH9BwHVDAHdDAMAAyIYAAEcBAACIhkAARwEAAEiDwAB4AwIAAH+BwIcBAABIhAAAeAMAR0CAAEdAgABHQEcBgABIhEAARwCAAEdAgAB1QwBHAUAAiIQAAIdAgABHQIAAx0EAAIiEAABHQjgDAHVDAQAAiIRAAPdDAIAAt0MBgACIh4AAiIcAAHdDAHVDB4cAQAB1QweHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDB0cAwABHRwcAwAB1QwcHAMAAd0MHBwEABwcBAABHRscBAABHRscBAAB3QwBHRocBQABHRocBQAB3QwBHAIiAhwBIg8cASICHAIiBgAaIgUABiIBHA8iARwEIgUAAiIZHAUAAiIHHAGzBxEcBAADIgEdAd0MAxwBHQGzBwHMAQGzBwHdDA0cAh0EAAMiAd4MBQAB/gcB0QwB/AcIAAHPBQEDAS8BzgEBAwHNBQIdAwADIhMABNEFAQABHQHdDAMAAyIYAAEcAd0MAwACIhgAAd4MARwEAAIiDgAB4AwIAAH+BwIcBAABIhAAAeAMCAABHAUAASIRAAEcAgABHQIAAx0FAAEiEQABHAIAAR0CAAEdAdUMAR0EAAIiEAACHQEcAdYDAR0CHAEdAdUMAR0EAAIiEAABHQjgDAEdBAACIg8AAx0BAAQdAQABHQHVDAEdAwAB3QwBIg8AAR0DAAEdAgABHQMAAR0CAAEdHhwBAAEdHhwBAAHdDAEdHRwCAAEdHRwCAAHdDB0cAwABHRwcAwABHRwcAwAB3QwBHRscBAAB1QwbHAQAAd0MGxwFABscBQAbHAUAAR0aHAUAAR0aHAUAAd0MBRwBIgMcAiICHAEiAhwCIgMcASIEHAYAARwZIgYABSICHA0iAhwEIgUAAyIXHAEiBQACIhgcASIEAAMiARwB3QwBHQHdDAMcAbMHARwCHQscAh0BIgQAAyIHAAH9BwoABM4FAQABHQEiBAADIhYAAf8HAR0B3QwDAAQiFwABHAHdDAMAAiIZAAEcBAACIg4AAeAMCAAB/gcCHAQAAiIPAAHgDAEdAgAB1QwCAAEdARwGAAIiEAABHAIAAR0CAAEdARwGAAEiEAABHQHVDAIAAdUMAgABHQLVDAUAASIQAAEdCOAMAR0EAAIiEQAB3QwDAALdDAcAAiIeAAHdDAEiHQABHR4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAd0MHRwDAAHVDBwcAwABHRwcAwAB3QwB1QwbHAQAAdUMGxwEAAHdDBscBQAbHAUAAR0aHAUAAR0aHAUAAd0MGhwGAAocASIBHAMiARwBIgkcBgAEHBMiAxwGAAYiDxwFIgYABCITHAMiBQADIhYcAiIFAAMiARwBHQEcAd0MAR0B3QwBHAHdDAwcAh0CIgQABCIBAAHeDAgAAR0B1QwIHQHVDAEdAdUMASIEAAQiCgABHQIAARwCAAEcAqMBARwB/gcB1wMCHQQABCIKAAEcAgABHAIAARwCAAEcAgABHAHdDAQAAiIMAAEcAgABHAIAARwCAAEcAgABHAQAAiIB+gkMAAHVDAEcAQAB1QwCAAEdAgABHQH+BwEdARwEAAIiDgAB1QwBHAEdAgABHQIAAR0BHAYAAiIPAAIdAgAB1QwCAAMdBQACIg8AAR0I4AwBHQUAAiIQAALdDAEAAt0MCQACIh4AAiIeAAIiHAAB3QweHAIAAR0dHAIAAdUMHRwCAAHdDAHVDBwcAwABHRwcAwAB3QwcHAQAHBwEAAEdGxwEAAEdGxwEAAH6CRscBQAB1QwaHAUAAR0aHAUAAd0MAdUMGRwGAAEdGRwGAAHdDBkcBwADHBMiAxwHAAEcFyIBHAcABCIRHAQiBgADIhQcAdUMAiIGAAMiARwBHQPdDAHVDAEcAd0MDBwB3QwCIgUABCIIAALdDAEdAdUMAh0B1QwEHQHVDAEdAd0MASIEAAUiCgACHAgdARwB3QwBIgQABCILAAscAd0MAR0EAAIiDQALHAEAAd0MBAACIg4AChwGAAIiDgAFHQMcAh0FAAIiDwABHQjgDAEdBQACIhAAA90MAgAC3QwHAAIiHgACIh4AAiIeAAIiHQABHR0cAgAB1QwBHRwcAgAB3QwBHRwcAwAB3QwcHAQAHBwEABwcBAABHRscBAABHRscBAAB3QwBHRocBQABHRocBQAB3QwaHAYAAR0ZHAYAAR0ZHAYAAd0MGRwHABkcBwAEHBEiBBwHAAIcFSICHAcABSIPHAUiBwADIhMcAyIGAAQiARwC3QwBHALdDAIcAd0MCRwB1QwDIgYAAyIC3QwFAAXdDAEdBt0MAR0C3QwBIgUABCILAAHdDAEdAwAD3QwB1QwC3QwBIgUAAyINAAEcBAAC3QwBHAHdDAEAASIEAAMiDgABHAUAAd0MARwCAAEiBAACIgH6CQ0AAdUMARwGAAEcAdUMBgACIg4ABx0B1QwCHQYAAiIeAAIiHgACIh4AAiIeAAIiHgACIhwAAd0MAR0cHAMAAR0cHAMAAd0MHBwEABwcBAAcHAQAAR0bHAQAAR0B1QwaHAQAAd0MAh0ZHAUAAd0MAR0ZHAYAAd0MGRwHAAHVDBgcBwABHRgcBwAB3QwYHAgAFxwBHQgAFxwBHQgAFxwB+gkIAAIcEyICHAkABiILHAYiCAAFIg8cBSIHAAQiERwEIgYABSIB3QwB1QwCKAQdAtUMARwBHQHVDAMdARwEIgYAAyIC3QwBAAEoARwD3QwBHQndDAHVDAQiBQADIgH6CQQAAd0MDAAB3QwBHQEiAd0MAiIFAAIiFAAC3QwIAAIiHgACIh4AAiIeAAEiHgACIh4AAiIeAAIiHgADIhwAAR0cHAMAAh0bHAMAAd0MAR0bHAQAAfoJGxwFAAHVDBocBQABHQHVDBkcBQAB3QwBHRkcBgAB3QwZHAcAGRwHAAEdGBwHAAIdFxwHAAH6CQEdFxwIAAHdDAHVDBUcAdUMCQAB1QwUHAEdAdUMCQAB3QwUHAEdAd0MCgAUHAHdDAsAAhwPIgMcDAATIgEcCgAFIg0cBSIJAAQiDBwCHQEcBCIIAAUiAh0KHAMdBSIGAAYiDB0C3QwB1QwFIgYABSIL3QwCHQIAAd0MBSIGAAUiEAAB3QwEIgUABCIWAAEiBQADIhcAASIFAAIiHgACIh4AAiIeAAIiHgACIh4AAyIXAAEiAwACHRscAwAB3QwBHRscBAAB3QwB1QwaHAUAAR0aHAUAAd0MAR0ZHAYAAR0ZHAYAAd0MAR0YHAcAAdUMGBwHAAHdDBgcCAAB1QwXHAgAAR0B1QwVHAHVDAgAAd0MAR0VHAEdCQAB3QwBHRIcAh0B3QwKAAEdEhwCHQsAAd0MEhwC3QwMABIcDgAEHAkiBRwOABEiARwNABMiDAAEIgEdCRwHIgoABSIB1QwBHQEcAh0CHAMdAiIB3QwFIggABiIB3QwCHQHVDAIdAtUMAh0C3QwBAAYiBwAFIgHdDAEAAd0MAR0C3QwCHQPdDAQABSIHAAUiEAAEIgYAAyIB+gkUAAIiBgACIhcAASIGAAIiFwABIgYAAiIXAAEiBgACIhcAASIGAAIiFwABIgYAAiIWAAIiBgADIhUAAiIEAAEdGxwEAAHdDAEdGhwFAAIdGRwFAAHdDAEdGRwGAAHdDAEdGBwHAAEdGBwHAAHdDAEdFxwIAAEdFhwBHQgAAd0MAR0UHAIdCQABHQHVDBMcAdUMAfoJCQAB3QwB1QwTHAHdDAsAAd0MAR0RHAEdDQACHQ8cAh0NAAHdDAEdDhwCHQHdDA4AAd0MDBwDHQHdDBAADBwCHQH6CREADBwC3QwSAAEcCyISABEiDgAHIgEcCyIMAAYiAx0B1QwBHQHdDAkiCwAGIgMdAt0MAR0B3QwIIgoABSIB3QwBAALdDAEdAwABHQQiAQAEIggABSILAAEiAwAFIgcABCIB+gkRAAMiBwADIhMAAyIHAAMiEwADIgcAAyITAAMiBwADIhMAAyIHAAMiEwADIgcAAyITAAMiBwADIhMAAyIEAAH6CQHVDAEdGRwFAAHdDAEdGRwGAAHdDBkcBwABHRgcBwADHRUcAR0HAAHdDAEdAdUMFRwBHQgAAt0MFRwB3QwKAAEdExwBHQsAAh0RHAIdCwAB3QwB1QwQHAIdAfoJDAAB+gkCHQ4cAR0B3QwOAAHVDAEdAdUMDBwBHQHdDA8AAfoJAd0MAh0KHAIdEgAB3QwBHQgcAh0B1QwB3QwTAAHdDAYcBB0B3QwVAAYcAh0C3QwWAAYcAt0MGAAGHBgACyITAA8iDwAIIgEoCiIMAAkiAgABKAkiCwAIIgUACCILAAMiAfoJCQADIgMAAyIJAAQiCwACIgMAAyIJAAMiEQADIgkAAyIRAAMiCQADIhEAAyIJAAMiEQADIgkAAyIQAAQiCQADIg8ABSIJAAQiDgAFIgcAAR0B1QwYHAYAAtUMGBwGAAH6CQHdDBccAR0IAAIdFRwB1QwIAAIdFBwBHQHdDAgAAt0MAR0THAEdCwACHREcAR0B3QwLAAHdDAHVDBAcAh0NAAHdDA8cAdUMAR0B3QwOAAEdDRwBHQHVDAHdDA8AAx0LHAEdAd0MEAAB3QwB1QwCHQgcAh0B3QwSAAHdDAH6CQIdAdUMBRwDHRUAAd0MAx0DHAIdAt0MFgAB+gkB3QwFHQHdDBoAAd0MAR0B1QwBHQHdDBwAAt0MAfoJOgAHIhcACyITAA8iEAAIIgIoByIPAAYiBAABKAciDgAEIgcAByIOAAIiCgADIgEAAiIOAAEiAd0MDgADIgwAAiIPAAMiDAABIgHdDA4ABCIMAAHdDA4ABSIMAAEiDQAGIgwAAiICAA8iAd0MDAAB3QwSIgMA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinSnowLarge2: Qk("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinSnowMedium1: Qk("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinSnowMedium2: Qk("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinSnowSmall1: Qk("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: Qk("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: Qk("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: Qk("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: Qk("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("gQgAAQIWAAECCAABCgFkAWYBAAEKAWQBZgFkAQoBVAQAAVQBCgFkAWYBZAQAAQroBwABZKkDAAEcHgABiAGhBAABHBQAAWYSAAFkAwABZhsAAt4BHwAB3gEfAAHeAR8AAd4B9QEAARwfAAEcAYgBHQABiAEBVB0AAYgBHwABgQGoAQABMx4AAVQBMwFUHQABVAEzAVQdAAFUATMBVBsAAYEBAQABVAEzAVQbAAGBAQEAAVQBMwFUGwAFExsAAYEBBIgBGwABgQEBAAGIAQEAAYEBNwABAgIcBQABAg0AAWQCAAIKAwAD3gEDAALeAQIAAWQCCgIAAWQLAAEKAd4BAQAF3gEDAALeAQMAAWQBCg4AAQoB3gEBAAXeAQIAA94BAwAB7AMBCgHbAQ0AAQoB3gEBAAXeAQIAA94BAgABZAHsAwEKAdsBDQABCgHeAQEAAt4BAQAC3gECAALeAQMAAewDAQABCgHbAQ0AAQoE3gEBAALeAQIAAt4BAwABZQEAAQoOAAEKBN4BAQAC3gECAATeAQIAAewDAQoOAAEKBd4BBQAD3gECAAFmAQoOAAEKBd4BBQAD3gEBAAFkAQABCg4AAQoF3gEFAAPeAQEAAWQBAAEKDgABCgXeAQEAASMCAAEjA94BAWQCAAEKDgABCgLeAQEAAt4BAQABHAIAARwD3gEBZAIAAQoOAAEKAt4BAQAC3gEBAAQcA94BAwABCg4AAQoC3gEBAALeAQGIAQEcAoEBARwBgQEC3gEDAAEKDgABCgUTAYEBAVQCEwFUAYgBBRMBChMAAYEBBgABgQH+AQABiAEfAAGBAR4AAYgBAoEBHQABiAECgQEdAAETAYgBAYEBAQACgQEaAAaBAQIAAYgBFwABgQEHAAGBATMABRwCAgEAAxwBAgsAAQoCAAEKAR0DAAGzBwFUBAABVAEdAwABswcBCgIAAQoLAAHdAQGzBwMAAbMHAW8EAAFvAYEBAwABhwEPAAHdAQEjAwABIwFvBAABbwEjAwABIw8AAd0BAYEBAYcBAQACgQEGAAGBAQGIAQEAAYEBAYcBDwAB3QEBAAKHAQKBAQUAAeQHAQABiAECgQEBIw8AAd0BAQABhwEB5AcBiAEBgQEFAAHkBwOBAQGIAQGBAQ8AAd0BASMBhwEB5AcBiAEBIwJvAgACbwKBAQEAAYEBASMPAAHdAQGBAQGIAQEAAoEBAQADbwGHAQEAAYEBAYgBAeQHAoEBDwAB3QEBIwWBAQEjAmoBAAKBAQGIAQHkBwGIAQEjAdsBDgAB3QEBhwEDgQECiAEBIwJqASMDgQEBiAECgQEB2wEOAAHdAQEjAYcBAYgBAQABiAECgQECIwGBAQGIAQGBAQGIAQGBAQGIAQEjAdsBDgAB3QEBiAEBgQEB5AcBhwEDgQECIwGBAQGHAQGIAQGHAQHkBwGBAQGHAQHbAQ4AAd0BASMBhwEB5AcBhwEHgQECiAEB5AcBgQEBIwHbAQ4AAd0BAYEBAYcBAeQHAYcBCYEBAeQHAYEBAYgBAdsBDgABEwEjBYEBAVQCEwFUBYEBASMBEw8AAYEBAYgBAQACgQEBCgQAAQoCgQEBiAEBgQEBiAEQAAGIAQMAAYEBBgABIwKIAQEcASMbAAGBAQGIAQHkBwKIARsAASMBgQEBAAGBAQEjGwABgQEBiAEBAAKIARsAASMCiAEBgQEBIxsAAYgBAoEBAYgBAYEBGwABIwGBAQKIAQEjGwABgQEBiAEDgQEbAAKBAQGIAQGBAQEjGgAEgQEBiAEBgQEaAAGBAQGIAQGBAQGIAQKBARkAARMCgQEBiAEDgQEBiAEBExcAAYEBAYgBBAABgQEBAAGBAVMAAQIDHAECAQAGHAsAAWQIAAKHAQwAAWQOAAHaAT0AAYEBAwABiAEGAAGIAQMAAYcBEAABiAEDAAGBAQYAAYEBAwABiAEB2wEPAAGIAQMAAYEBBgABgQEDAAGBAQHbAQ4AAd0BBAABgQEGAAGBAQMAAYEBAdsBDgAB3QEBiAEDAAGBAQYAAYEBAwABgQEB2wEOAAHdAQGBAQMAAYEBBgABgQEDAAGBAQHbAQ4AAd0BAYcBAQAB2gEBAAKBAQQAAoEBAwABiAEB2wEOAAHdAQGBAQMAAoEBBAACgQEDAAGBAQHbAQ4AAd0BAYgBAwADgQECAAOBAQMAAYgBAdsBDgAB3QEBhwEDAAOBAQIAA4EBAwABiAEB2wEOAAHdAQGBAQMAB4EBBAABgQEB2wEOAAETAoEBAQABgQEBvQcBAAFUAhMBVAKBAQMAAYEBARMPAAGIAQ4AAYgBHwABgQEfAAGBAR8AAYEBGwABgQEDAAGBARsAAYEBAgACgQEbAAGBAQIAAc0BAYEBGQABVAUAAYgBGQABVAEAAYEBAwABgQEZAAFUAQABgQEDAAGIAQEAAVQXAAFUAQABgQEDAAGIAQEAAVQXAAFUAQABgQEDAAGBAQEAAVQXAAETAoEBAgABgQEBiAEBgQEBExcAAYEBAYgBBAACgQEBiAEXAAGBAQcAAYEBMAABAgEcAgAEHAECAhwBzgECHAwAAWYEAAHZAQGBAQHXAQkAAbMHBQABZg0AAdkBAYEBAdcBCQABiAECAAHbARAAAdkBAb0HAdcBCQABgQECAAHbARIAAdcBCQABgQECAAHbAQ8AAR0DAAGIAQYAAYgBAQABgQEBAAGBAQHbAQ8AAeQHAwABiAEGAAGIAQEAAYgBAgAB2wEPAAHkBwMAAYEBBgABiAEBAAGBAQEAAeQHAdsBDwAB5AcB2QEBgQEBAAGBAQYAAYEBAQABgQECAAHbAQ8AAeQHAQABgQEBAAGIAQYAAYEBAQABiAEBAAHkBwHbAQ8AAYEBAQABgQEBAAGBAQGIAQQAAoEBAQABgQEBAAGBAQHbAQ8AAYEBAQABgQEBAAKBAQQAAoEBAQABgQEBAAGBARAAAeQHAQABgQEBAAOBAQIAAYEBAQABgQEBAAGBAQEAAeQHEAAB5AcBAAGBAQEAA4EBAgABgQEBAAGBAQEAAYEBAQAB5AcQAAHkBwEAAYgBAdcBA4EBAYgBA4EBAgABgQEBAAHkBw8AARMBgQEBAAGIAQEAAYgBAYEBAVQCEwFUAYEBAgABgQEBAAGBAQETDwABgQEBAAFUCgABiAEBAAGBARAAAYEBDAABiAEBAAGIAR0AAYEBAQAB5AcfAAHkBx8AAeQHGwABgQEDAAGBARkAATMBAAGBAQMAAYgBGQABMwEAAYEBAwABgQEZAAEzBQABgQEBAAEzFwABMwEAAYEBAwABgQEBAAEzFwABMwEAAYgBAwABiAEBAAEzFwABMwHWAwGIAQMAAYgBAQABMxcAARMCgQEDAAKBAQETFwABgQEBiAEEAAOBAVAAARwBAgEcAQAJHBMAAdgBCwABswcEAAFkGgABswc8AAGIAQMAAYEBFAABiAEKAAGBAQHbAQ8AAR0KAAGBAQMAAYgBAdsBDwABiAEDAAGIAQYAAYgBAwABgQEB2wEPAAGIAQMAAYEBBgABiAEDAAGBAQHbAQ8AAYEBAwABgQEGAAKBAQIAAYgBAdsBDwABgQEDAAGBAQGIAQQAAoEBAwABgQEB2wEPAAGBAQMAAoEBBAABiAEBgQEDAAGIAQHbAQ8AAYcBAwACgQEBiAECAAGBAQEAAYEBAwABgQEB2wEPAAGIAQEAAdgBAQADgQECAAGBAQEAAYEBAwABgQEB2wEPAAGIAQQABoEBBAABgQEB2wEPAAKBAQEAAYEBAQABgQEEVAUAAYEBARMPAAGBAQ4AAYgBHwABgQEfAAGIAR8AAYEBHwABgQEbAAGIAQGBAQEAAoEBGwABiAEB0QwCAAGBARkAAVQBAAGBAQMAAYEBGQABVAEAAYgBAwABiAEZAAFUAQABiAEDAAGIARkAAVQCgQEDAAGBAQEAAVQXAAFUAQABgQEDAAGBAQEAAVQXAAETAYEBAYgBAwABgQEBiAEBExcAAYgBAYEBBQACgQEXAAGBAQcAAYEBLwABAgQcAQAGHAECBQABAggAAQoCAAHdAQGzBwQAASMEAAKIAQEAAbMHAS8BswcDAAEKCwAB3QEBhwEOAAGzBwMAAZYBDAABIw4AASMRAAGHAQoAAYEBAQACgQEPAAHdAQIAAYcBAYgBCAABgQECiAEBIw8AAd0BAgABiAEBgQEIAAGIAQOBAQHbAQ4AAd0BAgACgQEBIwYAASMBgQEBiAEBgQEBIwHbAQ4AAd0BAYgBBIEBBwABiAECgQEBiAEB2wEOAAHdAQOBAQKIAQUAA4EBAYgBAoEBAdsBDgAB3QEBiAEFgQEEAAGIAQSBAQGIAQHbAQ4AAd0BAYgBBoEBAwAFgQEBiAEB2wEOAAHdAQGIAQWBAQMAAYgBBoEBAdsBDgAB3QEBiAEPgQEB2wEOAAHdAQGIAQmBAQEABYEBAdsBDgABEwKBAQGIAQKBAQFUAYEBAlQBiAEBAAWBAQETDgACgQEKAAGHAQMABIEBAYgBDAABgQEKAAEjAwABIwEAAYEBAQABgQEXAAGIAQMAAYEBGwABIwGIAQEAAYgBASMbAASBAQGIARsAASMDgQEBIxsAAYEBAwABiAEbAAEjAwABiAEbAAGBAQMAAYEBGwACgQEBAAKBARoAB4EBGQABgQEEAAGBARkAARMBgQEeAAGIAVIAAQIFAAMcAgAFHAEAAwIMAAFUAwABVAUAAVQFAAKzBwGHAQFUAdsBAgABVAsAAd0BAW8NAAGzBwFvAdsBDgAB3QEBbw4AAW8B2wEOAAHdAQ8AAW8B2wEOAAHdAR8AAd0BHwAB3QEBbw4AAW8B2wEOAAHdAQEjDgABIwHbAQ0AAd4BAd0BAYEBCgABgQEDAAGIAQHbAQwAAt4BAd0BAoEBA4gBBwABgQEBiAECgQEB2wEMAALeAQHdAQOBAQKIAQYABYEBAdsBDAAC3gEB3QEBiAEBgQECAAKBAQQTBYEBAYcBAdsBDAAC3gEB3QEBiAEBgQECAAKBAQMAAYEBAQABMAOBAQGIAQHbAQ4AAYgBBoEBAYgBAgAHgQEBiAEOAAOBAQGIAQGBAQFUAYEBAgABbwEAAYgBAVQBAAGBAQGIAQKBAQGHAQGBAQ0AAQoOAAEKnQEAAYgBHgABgQEBAAGBAR0AAYEBAQABgQGTAgACHAEAAhwCAgQcAQIVAAGBAQIAAYEBAQABiAECAAGzBwGHARIAAd0BAdwBDwAB2wEOAAHdAQHcAQ8AAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEBbw8AAdsBDwABbw4AAW8B2wEPAAEjHwABIw4AASMPAAEjAYEBAwABiAEGAAGBAQMAAYcBDwABHASBAQEAARMEAAETAYEBAQABgQEBAAGBAQEcDAABIwIcAoEBAQACgQEGAAWBAQIcASMKAAMcBoEBBAAGgQEDHAwABVQBiAEBVAEAAW8BAAFvAVQBgQECVAEABFS6AQABiAEeAAGBAQEAAYcBsgIAARwBAgscAQISAAGHAQIAAVQCAAGBAQMAAYgBGwABzwEXAAHdARAAAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEQAAHbAQ4AAd0BAW8OAAFvAdsBLwABag4AAWoQAAEjDgABIxAAASMEAAETBAABEwQAASMPAAEcAYEBAwABiAEGAAGBAQMAAYEBARwLAAGIAQEAA4EBAQABiAECgQEGAAKBAQEABIEBAYgBCwADEwEAARMCVAEAAW8BAAJvAQABVAG9BwUTuwEAAYgBHgABiAEBAAGHAR0AAYEBAQABgQGRAgAKHAECBRwVAAFUAQABIwGHAQIAAYEBHAABiAEnAAHbAR8AAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEBbw4AAW8B2wEPAAFqDgABahAAAWofAAEjDgABIwsAAWQEAAEjBAABEwQAARMEAAEjCwABZAQAAYEBAwABiAEGAAGBAQMAAYEBARwKAAFkAYEBAocBBoEBBgACgQEBAAOBAQGHAQGBAQGIAQgACBMBVAVvAQACVAYTugEAAYEBHgABiAEBAAGBAR0AAYgBAQABgQGSAgAJHAEAAQIEHBMAAdEMBwABVIQBAAHbAR8AAdsBDwABbw4AAW8B2wEPAAFvDgABbxAAASMOAAEjHwABIw8AASMBgQEOAAGBAQEjDQABIwEcA4EBAYgBAYEBARMEAAETA4EBAYgBAYEBARwBIwkAAWQCAAIcBYEBBgAFgQECHAEjCQABIwMcA4EBAQACgQEEAAaBAQMcASMIAAdUAQABgQEBVAIAAW8BAAFUAYgBCFS5AQABhwEeAAGBAQEAAYEBrQIAAQIDAAscAQAFHAIAAQIIAAFUDAABiAEJAAFUCwAB3QEfAAHdAQFvHgAB3QEBbw4AAW8PAAHdAQFvDgABbx8AAW8QAAFvDgABbxAAASMOAAEjEAABgQEDAAGBAQoAAYgBEAACgQEBiAEBgQEIAAGIAQOBARAAAYgBA4EBAYgBBwADgQEBiAEQAAGIAQSBAQGIAQQTAYgBAYEBAgABgQEBiAEQAAGIAQWBAQHMAQMAAoEBAgABgQEBhwEPAAiBAQIAB4EBAYcBCwACiAEBhwEFgQEBVAGBAQFUAW8BAAFUAYEBAVQBiAEBgQEBiAECgQEBhwEBgQEBiAEJAAJkAQABCg4AAQqdAQABhwEeAAGBAQEAAYEBHQABgQEBAAGBAY0CAAECAgABAgwcAQADHAMAAQIIAAEKBQABhwEEAAEjAgABhwEBvQcBhwEGAAEKDAABhwEfAAEjDwAB2wEPAAGHAQGIAQoAAYEBAQACgQEB2wEPAAEjAogBCAABIwOBAQEjAdsBDwADgQEJAAKIAQGBAREAASMCgQEIAAEjAYEBAYgBAYEBASMQAAGIAQGBAQOIAQcAAYEBAYgBAoEBAdsBDwAFgQEBiAEEAAKBAQGIAQKBAQGIAQHbAQ8ABoEBBQABiAEEgQEB2wEPAAWBAQEAAYEBAgAHgQEB2wEPAAGIAQWBAQMABoEBAYcBAdsBDwAHgQEBiAEIgQEB2wEPABCBAQHbAQ0AAWQBEwSBAQGIAQFUAYEBAlQBgQEBVAWBAQETDgACgQEIAAHRDAEAAYEBAwAEgQENAAGBAQoAASMDAAEjAQABgQEZAAGIAQMAAYgBGwABgQEBiAEBAAKBARsABYEBGwADgQEBLwEjGwABgQEDAAGBARsAAYEBAwABgQGQAgABAgMcAQABAggcAQIBHA4AAWQB3QETAAFkCwAB3QEQAAHbAQ4AAd0BAgAB2gENAAHbAQ4AAd0BAYcBCgABgQEDAAGBAQHbAQ4AAd0BAYcBCgABgQEDAAGBAQHbAQ4AAd0BAYEBDgABgQEB2wEaAAGBAQQAAdsBDwABiAEDAAGBAQoAAYgBAdsBDwABgQEDAAGBAQYAAYEBAwABgQEB2wEPAAGBAQMAAoEBBAACgQEDAAGIAQHbAQ8AAYgBAwACgQEEAAKBAQMAAYEBAdsBDwABgQEDAAGBAQEAAYEBAgADgQEDAAGBAQHbAQ8AAYEBBQABgQECAAKBAQUAAdsBDwABgQEEAAaBAQQAAYEBAdsBDgABEwGIAQGBAQEAAYgBAQABgQEEVAGBAQEAAYEBAQACgQEBEw8AAYgBDgABgQEfAAGIATsAAYgBHwABgQEDAAGIARsAAYgBAgACgQEbAAGBAQMAAYEBsQIADxwBAg0AAWQCAAHZAQGzBwGHAQKzBwcAAbMHBQABZg4AAYgBAQACswcHAAGIARQAAYEBCgABgQETAAHZAQGBAQoAAYEBEgABhwEB2QEBgQEB1wEHAAGBAQEAAYEBAQABhwEB2wEPAAHkBwEAAYEBAQABgQEIAAGBAQEAAeQHAdsBEQABiAEBAAGBAQYAAYEBAQABiAECAAHbAQ8AAeQHAQABiAEBAAGBAQYAAYEBAQABgQEBAAHkBwHbAREAAYgBAQABgQEGAAGBAQEAAYgBAQAB5AcB2wEOAAFkAYEBAQABgQEBAAKBAQQAAoEBAQABgQEBAAGBAQHbAQ4AAWQBgQEBAAGIAQEAAoEBBAACgQEBAAGBAQEAAYEBAdsBDwAB5AcDAAGBAQEAAYEBAgADgQEBAAGBAQEAAeQHEAAB5AcDAAGBAQEAAYEBAgADgQEBAAGIARIAAeQHAwABgQEBAAGBAQEAAYgBA4EBAQABiAERAAETBAABiAEBvQcBVAEAARMBVAKBAQEAAYEBAQABgQEBEw8AAYEBDAABiAEBAAGIARAAAYEBDAABgQEfAAGBAR8AAYEBAQAB5AcbAAGIAQMAAeQHGwABgQEDAAGBARsAAYEBAwABgQEbAAGBAQMAAYEBkQIACRwBAgIAAxwOAAHsAwFkAgAB2AEDswcJAAGzBwMAAWQKAAFkAwAB2AECswc7AAGBAQMAAYgBBgABgQEDAAGHARAAAYgBAQAB2AEBAAGBAQYAAYEBAwABiAEPAAFkAYgBAwABgQEGAAGBAQMAAYEBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYEBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYgBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYEBAdsBDwABgQEDAAKBAQQAAoEBAwABgQEB2wEPAAGBAQMAAoEBBAACgQEDAAGBAQHbAQ8AAYEBAwADgQECAAOBAQQAAdsBDwABiAEDAAOBAQIAA4EBBAAB2wEPAAGIAQMABoEBAQABgQEDAAGBAQHbAQ4AARMBiAECAAGBAQKIAQFUAhMBVAKBAQIAAoEBARMPAAGBAQ4AAYgBWwABiAEDAAGIARsAAYgBAwABiAEbAAGIAQIAAoEBGwABgQEDAAGBAa8CAAECAgADHAIAARwBAAECBAABHA8AAewDAQoBHQMAAbMHAVQEAAFUAbMHAwABswcBvQcOAAFkAYgBAwABswcBbwQAAW8BswcDAAGzBwHbAQ4AAWYBIwMAASMBbwUAASMDAAEjAdsBDgABZgGBAQGHAQEAAYcBAR0FAAFvAR0BgQEBAAGHAQGIAQHbAQ4AAWYBIwKHAQEAAdwBAW8EAAFvASMBhwEBgQEBhwEBIwHbAQ8AAocBAeQHAYEBAdwBAW8EAAFvAYEBAYcBAeQHAYEBAYgBAdsBDwABIwGIAQHkBwGBAQEjAm8CAAJvASMBgQEBAAGHAQEjAdsBDwACgQEBAAGBAQIABG8BIwGBAQGIAQHkBwKBAQHbAQ8AASMBgQEB5AcBiAEBgQEDAAFqASMCiAEBgQEB5AcBhwEBIwHbAQ8AAoEBAYgBA4EBAQACagEjBIEBAYcBAYEBAdsBDwABIwGBAQKIAQGBAQGIAQGBAQIjAYgBAYEBAYcBAoEBAYgBASMB2wEPAAGBAQGIAQEAAYEBAYgBAoEBAiMBgQEBhwEBgQEBAAHkBwGBAQGIAQHbAQ8AASMBgQEBAAGIAQmBAQIAASMB2wEPAAKBAQEABoEBAQADgQEB5AcCgQEB2wEOAAETASMFgQEBVAITAQAFgQEBIwETDwABgQEBiAEDgQEBCgUAAoEBAogBAYEBEAABgQEBAAGBAQEAAYEBBgABIwGHAQKBAQEjHAABhwECgQEBiAEdAAKBAQEjHAAEgQEbAAEjA4EBASMcAASBAR4AAR8BgQGPAgABAgMAAQILAAECDgAB7AMBCgHcAQMAAdwBAQAB3AEIAAIKAgABZAsAAQoC3AECAAHcAQEAAtwBCAABCg4AAQoC3AECAAHcAQEAA9wBAwAB3AEDAAEKDgABCgLcAQQAA9wBAwAB3AEDAAEKDgABCgLcAQQAA9wBAwAB3AEDAAEKDgABCgLcAQQABNwBAgAB3AECAAHcAQEKDgABCgPcAQMABNwBAQAC3AECAAHcAQEKDgABCgPcAQMAB9wBAgAB3AEBCg4AAQoD3AEFAAXcAQEAAtwBAQoOAAEKBNwBBAAF3AEBAALcAQEKDgABCgTcAQIAASMBAAHcAQEjA9wBAQAC3AEBCg4AAQoC3AEBAAHcAQIAARwBAAHcAQEcA9wBAQAC3AEBCg4AAQoC3AEBAAHcAQIABBwD3AEBAALcAQEKDgABCgLcAQHbAQHcAQEAAYcBARwCgQEBHAGBAQLcAQEAAtwBAQoOAAEKBRMBgQEBVAITAVQBgQEFEwEKEwABgQEGAAGBAUEAATMeAAFUATMBVB0AAVQBMwFUHQABVAEzAVQeAAEzAVQeAAEzAVSwAgAB7AMTAAFm0gIAASMCAAEjHwABHB0AAYgBAYEBARwbAAGIAQIAARMBVAGBARkAAYgBBgABgQEYAAGBAQYAAYEBhwQAAWT1AgABIx8AARweAAETAVQBgQEgAAGBAYMEAAECDwABZAEKAWQBZgFkAQoBVAUAAQoBZAFmAQABCgFkAWYBAAEKlQMAASMgAAGIASAAAYgB7zsA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinStoneLarge2: Qk("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinStoneLarge3: Qk("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Vk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Vk.d)("gIACAA==")
          }]),
          ruinStoneMedium1: Qk("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: Qk("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinStoneMedium11: Qk("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: Qk("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("JgABiAEFAAGIARkAAYgBBQABiAEZAAGGAQUAAYYBGQABhwEFAAGBARkAAYcBBQABiAEZAAKHAQOBAQKIARkAAYcBAQABgQEBAAGBAQEAAYEBmgYABRwbAAMdAbMHAR0bAAKzBwEAAbMHASIbAAGzBwEiAQABIgGzBxsAAiIBAAGzBwEiGwACIgEAAiIZAAKHAQIiAhwBIgKBARcAAYcBBwABgQGXBgAJHBcAAYgBAbMHAuYHASMC5gcBHQGIARcAAYcBAbMHAnEBiAECcQGzBwGBARcAAYYBAbMHAuYHAYEBAuYHASIBhgEWAAKBAQEiAnEBgQECcQEiAYgBAYEBFQABgQECIgWBAQIiAYcBFAACgQECIgYEASICgQETAAGBAQQAAZwBAgAB1QgDAAGBARsAAdYI+AUAARwBIgEAARwCIgECAgABAgEclAEAAogBAoEBAgABgQECAAKBAQKHARIAAYEBASILBAEiAYEBEQABgQECAAHVCAMAAZsBAwABmwECAAGBARQAAdYI/QUAAxwDIgEcAgICHAEiARxyAAGBAQ0AAYcBEQADgQEEAAGBAQQAAYEBAocBEQABgQEDBAEcASIDHAIiAwQBgQEdAAGcAQGbAZIGAAEcAQACHAIiAQIDHAECASIBHAECARwRAAGIAQYAASMGAAGIAREAAYgBBgABiAEGAAGIAREAAYYBBgABiAEGAAGGAREAAYEBBgABgQEGAAGHAREAASIBgQEFAAGBAQUAAYEBASIQAAGBAQEiAgQBIgSHAQOBAQEiAgQBIgGBAQ8AAYEBBwABhwEHAAGBARYAAWQBiAEeAAFkAYYBHwABgQEeAAGBAQGIAQGBAR4AAYEB+AQAAhwBIgIcASIBBAEvAgIBAAEiAQIBAAEcDwABiAEBAAGzBwUAAZwBAmQFAAGzBwEAAYgBDQABgQEBAAGzBw0AAbMHAQABiAENAAGGAQEAASINAAEiAQABhgENAAGBAQEAASIIAAFkBAABIgEAAYEBDQABgQEBAAEiAYEBBgACZAMAAYEBASIBAAGIAQ0AAoEBAgQBIgKHAQQAAWQCgQEBHAIEAYEBAYgBDQABhwEFAAGHAQUAAYgBAgABnAECAAGBARMAAYgBBQABgQEZAAGGAQUAAYYBGQABiAEBZAQAAYEBGQACgQEDAAGBAQGIARoAAYgBAwABgQH1BAABHAMiAQABAgUEAhwBAgEAAc4BARwPAAEdAeYHBAABmwEBAAGcAQEAAZ0BBAAB5gcBswcPAAGzBwFxDQABcQEdDwABIgHmBw0AAeYHAbMHDwABIgFxDQABcQEiDwABIgGBAQ0AAYEBASIOAAGHAQMEASIBhwEFAAJkAYEBARwDBAGBAQ8AAZwBCgABZHgAAYEBAWQEAAGBARkAAYEBAWQEAAGHAfQEAAIcASIBAAECBwQBAgEAARwBAgEcDwABswcB5gcEAAGgAQIAAaABAQAB3QEDAAHmBwGzBw8AAbMHAXENAAFxAbMHDwABswcB5gcNAAHmBwEiDwABIgFxDQABcQGzBw8AASIBgQEJAAHdAQMAAYEBASIOAAGHAQMEARwBgQEGAAHdAQGBAQEiAgQBIgGBAQ0AAYcBDAAB3gEBAAGbAQIAAYEBGgAB3gFXAAGBAQcAAYcBGAABZPoEAAIcASIBAAEcAwQB0QwCBAIcAQIBIgIcDwABswcBIwIAASMBmwECAAEYAZ0BAZsBAWQBIwIAASMBHRAAAYgBAgABiAEDAAEYAgABZAGIAQIAAYgBEQABiAECAAGBAQMAARgCAAHdAQGBAQIAAYgBEQABgQECAAGIAQYAAd0BAYEBAgABgQERAASBAQYAAd0BAYgBA4EBDwABhwEBIgMEAYEBBgAB3QEBgQEBIgIEASIBhwEPAAHVCAIAAYgBBgAB3QEBiAEBZAHVCBIAAdYIAgABiAEGAAHdAQGIAQEAAdYIFQABhgEHAAGGARcAAYEBBwABgQEXAAGIAQcAAYcBFwABgQEBZAYAAYcB8wQAARwBAAEiARwBAgYEAxwBIgECARwPAAEdAeYHBAABnQEBmwECAAHdAQFkAwAB5gcBHQ8AAbMHAXEJAAHdAQMAAXEBswcPAAEiAeYHCQAB3QEBZAIAAeYHAR0PAAGzBwFxCQAB3QEBZAIAAXEBIg8AASIBgQEJAAFkAwABgQEBIg4AAYEBASICBAEiAYEBBgABZAGBAQEiAgQBIgGHAQ0AAYcBAQAB1QgKAAJkAQABnAEBAAGHARoAAdwBVwABgQEBZAYAAYcBFwABZAcAAWTzBAACHAEAASIBHAECBQQBAgHcAQEcASIBAAEcDwABHQHmBwUAAZwBAQABoAEBnQEC3AECAAHmBwGzBw8AAbMHAXEKAAHcAQIAAXEBIg8AAbMHAeYHCgAB3AECAAHmBwGzBw8AASIBcQ0AAXEBIg8AASIBgQENAAGBAQEiDgABgQEDBAEiAYEBBgABZAGBAQEiAwQBhwFyAAFkHwABZAGHAQUAAYEBAWQYAAGHAQUAAYEB9QQAARwBAAECASIBAgEAAwQBZAICAxwPAAGIAQEAAbMHBQABoAEBnAEGAAGzBwEAAYgBDQABiAEBAAGzBw0AAbMHAQABiAENAAGGAQEAAbMHDQABIgEAAYYBDQABgQEBAAEiDQABIgEAAYEBDQABgQEBAAEiAYEBCwABgQEBIgEAAYEBDQABgQEBhwEDBAKBAQUAAoEBARwCBAGBAQGHAQ0AAYEBAgABnAECAAGHAQUAAYgBAgABmwECAAGHARMAAYgBAgABgQECAAGBARkAAYgBAgABzwECAAGGARkAAYEBBQABgQEZAAKHAQFkAgABgQEBiAEBZBkAAYcBAQACZAGBAfYEAAIcAyIDHAICASIEHBEAAYgBBQABZAEjBgABiAERAAGIAQYAAYgBBgABgQERAAGGAQYAAYgBBgABhgERAAGBAQYAAYEBBgABiAERAAEiAYEBBQABgQEFAAGBAQEiEAABhwEDBAEcBIcBA4EBARwCBAEiAYEBDwABhwEHAAGHAQcAAYcBFwABiAEfAAGGAQIAAWQcAAGBAQIAAWQbAAGHAQGIAQGBAQFkHQABhwEBZPgEAAIcBCIBHAQiAhxyAAGBAQ0AAYEBEQADgQEEAAGHAQQAA4EBEQABhwEDBAIiAhwDIgMEAYEBHQAB1QgBnQEeAAHWCPUFAAIcAiIBHAIAARwBIgIclAEAAoEBAYcBAYEBAgABhwECAAGHAQGBAQKIARIAAYcBASILBAEiAYEBEQABhwECAAHVCAIAAZwBBwABgQEUAAHWCP8FAAIcAQABAgIcAQICHBcAAYgBAbMHAuYHASMC5gcBswcBiAEXAAGBAQGzBwJxAYgBAnEBswcBgQEXAAGGAQEiAuYHAYEBAuYHASIBhgEWAAKBAQEiAnEBhwECcQEiAoEBFQABgQECIgGBAQOHAQGBAQIiAYEBFAABgQEBhwEBZggEAYcBAYEBEwABhwEGAAHRDAEAAZwBAgABgQGXBgAFHBsABbMHGwACswcBAAGzBwEiGwABIgGzBwEAASIBswcbAAGzBwEiAQACIhsAAiIBAAIiGQACgQEBBAMiAQQChwEXAAGBAQcAAYcBuAYAAYgBBQABiAEZAAGIAQUAAYgBGQABhgEFAAGGARkAAYEBBQABgQEZAAGIAQUAAYcBGQABiAECgQEEhwEZAAGBAQEAAYEBAQABhwEBAAGHAZNuAA==")
          }]),
          ruinStoneMedium3: Qk("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinStoneMedium4: Qk("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMAAYEBCgAB3QEBgQEDAAGBAQMAAYEBAwABgQEDAAGBAQMAAYEBCgAB3QEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBCgAB3QEVgQEKAAHdAQFkAgABZJ4GAAICBQACAgMABAIOAASzBwFkAwAB3QEJswcBHQKzBwFkCgAB3AEBHQEAAbMHAWQDAAHdAQEcAQACswcBHQEAArMHAR0BAAEdAWQKAAHdAQHcAQGzBwEAAR0B2wEDAAHdAQEdAQADswcBAAEcArMHAQABswcLAAHdAQEAARwBAAEdAbMHARwBAAEiArMHAQABHAGzBwEcAQACswcBHAEAAbMHCwAB3QEBgQEHHAEEARwBIgEcBCIBBAIcASIBgQEKAAHdAQGBAQJkEQABgQEKAAHdAQFknwYAAgIBAAECBQADAgEABAIBAAECDQABHAOzBwFkAwAB3QEBzgEKswcBHA0AArMHAdsBAwAB3QEBAASzBwEdA7MHAR0BZA4AAR0BswcB2wEDAAHdAQGzBwEdCLMHAWQOAAOzBwEcAQABIguzBw4AARwCBAEcAQQBIgIcAgQCHAIiAgQBHAEEASIMAAGBAQHPAQIAAdEMDwABgQELAAJkoAYAAgIFAAECAQABAgIABQIBAAECCwAEswcB2wEDAAFkDLMHDAABswcBAAEdAdsBAwABZAGzBwEAA7MHAQABHQSzBwFkDAABHAEAAbMHAdsBAwAB3QEBswcBAAEcArMHAQABHASzBw0AAbMHAQABHAGzBwEcAQABIgGzBwEcAQABIgGzBwEiAQAEswcBIgwAAYEBAyIBBAIcASIDHAQiARwBIgEEAhwBgQELAAGBAQFkEgABgQGrBgABAgcAAgIBAAcCAQACAgsAAYgBAbMHARwBswcBiAEDAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEDswcBiAELAAGIAQMAAYgBAwABgQECAAHcAQGIAQHcAQIAAYgBA7MHAYcBCwABgQEDAAGBAQMAAYEBAwABgQEB3AECAAGIAQOzBwGHAQsAAYEBAwABgQEDAAGIAQMAAYEBAwABgQEDswcBgQELAAGGAQGBAQEAAYcBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBASIBHAEiAYYBCwABgQEBhwEBgQEEhwEIgQEChwEDAAGBAbsGAAECAQACAhwABbMHFwAB3AEEAAOzBxgAAdwBBAADswccAAHdAQKzBwEiHAABhwEDIgGBARsAAYcBAwABgQG8BgABAgEAAgIbAAEcA7MHARwcAAHcAQGzBwHbAR0AAdwBAbMHHgAB3AEBswceAAEiAQQBHBwAAYcBAwABgQG7BgAFAhsABbMHAdsBGwADswcB2wEcAAOzBwHbARwAARwBswcBHRwAAYEBARwBIgEcAYcBGwABhwEDAAGBAbsGAAMCHQABhwEDswcBiAEB2wEaAAGHAQOzBwGIAQHbARoAAYcBA7MHAYcBGwABiAEDswcBhwEbAAGGAQIcAQQBhgEbAAGBAQMAAYEBuwYAAgIeAAWzBxwAArMHAR0dAAEcArMHHQABHAGzBwEcHAABgQEDHAGBARsAAYEBAwABgQG8BgABAgEAAgIbAAEcA7MHARwdAAGzBx8AAbMHHwABswceAAEiAhwcAAGBAQMAAYEBuwYAAQIDAAECGAABZAIABLMHAR0bAAFkA7MHHAAB3gECswcBIhwAAd4BA7MHHAABgQECHAEiAYEBGwABgQEDAAGBAbsGAAICAQABAhkAA2QBiAEDswcBiAEZAAJkAYgBA7MHAYEBGgAB3QEBgQEDswcBgQEaAAHdAQGBAQOzBwGBARsAAYYBAwQBhgEbAAGBAQMAAYEBGwABgQEfAAGBAR8AAYcBHwABhwEfAAGHAZcFAAQCAQABAgEABAIBAAECEwABIgGzBwIcCLMHAR0WAAMcBbMHAR0YAAEiARwBIgEcBLMHGgAB3QEBHASzBxwAAhwBBAEcAYEBHwABgQF7AAGHAR8AAYcBlwUAAQIBAAQCAQABAgIAAwITAAEiArMHARwIswcBHBUAAhwHswcZAAEiAhwEswcbAAEiARwDswcBIhwAAxwBIh4AAdEMAQABgQGbAQABhwGZBQABAgEAAQICAAECAQAEAhQAAhwBAAmzBxUAARwBAAEcBbMHAWQBswcYAAEiAbMHARwCswcBIgEAAbMHGgABIgKzBwEcAQABIhwAAxwBIgGBAR8AAYEBewABgQEfAAGBAaAFAAECAgABLhsAAYgBAbMHAWQBswcBiAEbAAGIAQFkAQABZAGIARsAAYcBAWQCAAGIARsAAYcBAWQCAAGBARsAAYEBAYcBAQABgQEBhgEbAAGBAQKHAQFkAYEBGwABgQEDAAFkGwABgQEfAAGBAR8AAYEBHwABgQG/BQABZAIAAmR9AAFkHwABZN8GAAFkzGcA")
          }]),
          ruinStoneMedium5: Qk("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinStoneMedium6: Qk("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinStoneMedium7: Qk("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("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")
          }]),
          ruinStoneMedium8: Qk("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: Qk("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: Qk("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: Qk("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: Qk("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: Qk("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: Qk("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: Qk("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Vk.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var Pk = Ck(4174);

        function xk(kk, ek, Ck) {
          const Xk = new Gk.b;
          for (const Tk of Ck) {
            const kk = Xk.get(Tk.chunkX, Tk.chunkY, Tk.chunkZ);
            if (!(0, Sk.L)(kk)) throw new Error(`Duplicate chunk at ${Tk.chunkX}, ${Tk.chunkY}, ${Tk.chunkZ}`);
            Xk.set(Tk.chunkX, Tk.chunkY, Tk.chunkZ, Tk.rle)
          }
          return new ik.c(kk, {
            x: 0,
            y: 0,
            z: 0
          }, ek, Xk)
        }
        const ck = {
            dungeonDraugrLarge1: xk("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Vk.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Vk.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: xk("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Vk.d)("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")
            }]),
            dungeonDraugrSmall1: xk("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Vk.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: xk("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Vk.d)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Vk.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Vk.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Vk.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          Ak = {
            treeMapleLarge1: {
              schematic: dk.treeMapleLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeMapleLarge2: {
              schematic: dk.treeMapleLarge2,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge1: {
              schematic: dk.treeSpectralLarge1,
              groundingPoints: [{
                localX: 23,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge2: {
              schematic: dk.treeSpectralLarge2,
              groundingPoints: [{
                localX: 23,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge1: {
              schematic: dk.treePineLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge2: {
              schematic: dk.treePineLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge1: {
              schematic: dk.treeJungleLarge1,
              groundingPoints: [{
                localX: 9,
                localZ: 9
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 11,
                localZ: 21
              }, {
                localX: 16,
                localZ: 19
              }, {
                localX: 19,
                localZ: 21
              }, {
                localX: 22,
                localZ: 20
              }, {
                localX: 26,
                localZ: 11
              }, {
                localX: 21,
                localZ: 9
              }, {
                localX: 17,
                localZ: 9
              }, {
                localX: 18,
                localZ: 16
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge2: {
              schematic: dk.treeJungleLarge2,
              groundingPoints: [{
                localX: 8,
                localZ: 6
              }, {
                localX: 8,
                localZ: 13
              }, {
                localX: 7,
                localZ: 16
              }, {
                localX: 7,
                localZ: 20
              }, {
                localX: 13,
                localZ: 20
              }, {
                localX: 20,
                localZ: 20
              }, {
                localX: 19,
                localZ: 12
              }, {
                localX: 19,
                localZ: 10
              }, {
                localX: 18,
                localZ: 4
              }, {
                localX: 14,
                localZ: 6
              }, {
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge1: {
              schematic: dk.treePalmLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge2: {
              schematic: dk.treePalmLarge2,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge1: {
              schematic: Kk.rockSnowLarge1,
              groundingPoints: [{
                localX: 3,
                localZ: 10
              }, {
                localX: 9,
                localZ: 4
              }, {
                localX: 14,
                localZ: 10
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 4,
                localZ: 23
              }, {
                localX: 6,
                localZ: 29
              }, {
                localX: 11,
                localZ: 32
              }, {
                localX: 18,
                localZ: 32
              }, {
                localX: 31,
                localZ: 31
              }, {
                localX: 29,
                localZ: 24
              }, {
                localX: 31,
                localZ: 15
              }, {
                localX: 32,
                localZ: 4
              }, {
                localX: 26,
                localZ: 7
              }, {
                localX: 22,
                localZ: 6
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge2: {
              schematic: Kk.rockSnowLarge2,
              groundingPoints: [{
                localX: 2,
                localZ: 8
              }, {
                localX: 4,
                localZ: 18
              }, {
                localX: 3,
                localZ: 31
              }, {
                localX: 13,
                localZ: 26
              }, {
                localX: 17,
                localZ: 34
              }, {
                localX: 27,
                localZ: 33
              }, {
                localX: 29,
                localZ: 25
              }, {
                localX: 28,
                localZ: 13
              }, {
                localX: 32,
                localZ: 5
              }, {
                localX: 20,
                localZ: 6
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 18,
                localZ: 17
              }, {
                localX: 10,
                localZ: 11
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge3: {
              schematic: Kk.rockSnowLarge3,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 3,
                localZ: 9
              }, {
                localX: 10,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 15,
                localZ: 29
              }, {
                localX: 13,
                localZ: 24
              }, {
                localX: 19,
                localZ: 23
              }, {
                localX: 27,
                localZ: 27
              }, {
                localX: 32,
                localZ: 23
              }, {
                localX: 35,
                localZ: 17
              }, {
                localX: 29,
                localZ: 6
              }, {
                localX: 25,
                localZ: 3
              }, {
                localX: 18,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge1: {
              schematic: Kk.rockJungleLarge1,
              groundingPoints: [{
                localX: 7,
                localZ: 5
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 20,
                localZ: 5
              }, {
                localX: 20,
                localZ: 21
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 10,
                localY: 4,
                localZ: 22,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: Kk.rockJungleLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 6
              }, {
                localX: 5,
                localZ: 14
              }, {
                localX: 13,
                localZ: 22
              }, {
                localX: 21,
                localZ: 14
              }, {
                localX: 8,
                localZ: 10
              }, {
                localX: 9,
                localZ: 19
              }, {
                localX: 17,
                localZ: 19
              }, {
                localX: 17,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: Kk.rockJungleLarge3,
              groundingPoints: [{
                localX: 6,
                localZ: 14
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 14,
                localZ: 20
              }, {
                localX: 17,
                localZ: 18
              }, {
                localX: 20,
                localZ: 15
              }, {
                localX: 17,
                localZ: 10
              }, {
                localX: 12,
                localZ: 7
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 256,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge4: {
              schematic: Kk.rockJungleLarge4,
              groundingPoints: [{
                localX: 8,
                localZ: 7
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 20,
                localZ: 19
              }, {
                localX: 17,
                localZ: 11
              }, {
                localX: 7,
                localZ: 12
              }, {
                localX: 12,
                localZ: 20
              }, {
                localX: 21,
                localZ: 18
              }, {
                localX: 12,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge5: {
              schematic: Kk.rockJungleLarge5,
              groundingPoints: [{
                localX: 11,
                localZ: 7
              }, {
                localX: 3,
                localZ: 21
              }, {
                localX: 22,
                localZ: 22
              }, {
                localX: 23,
                localZ: 7
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 13,
                localZ: 25
              }, {
                localX: 24,
                localZ: 16
              }, {
                localX: 16,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 15,
                localY: 11,
                localZ: 20,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: Kk.rockJungleLarge6,
              groundingPoints: [{
                localX: 11,
                localZ: 9
              }, {
                localX: 8,
                localZ: 21
              }, {
                localX: 18,
                localZ: 21
              }, {
                localX: 18,
                localZ: 7
              }, {
                localX: 15,
                localZ: 5
              }, {
                localX: 7,
                localZ: 17
              }, {
                localX: 11,
                localZ: 24
              }, {
                localX: 22,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: -3,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 8,
                localY: 8,
                localZ: 14,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Jk.ruinSnowSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Jk.ruinSnowSmall2,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 11,
                localZ: 3
              }, {
                localX: 11,
                localZ: 11
              }, {
                localX: 3,
                localZ: 11
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 6,
                localZ: 8,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Jk.ruinSnowSmall3,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 9,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 4,
                localY: 3,
                localZ: 3,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Jk.ruinSnowSmall4,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 7,
                localZ: 3
              }, {
                localX: 7,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Jk.ruinSnowMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 8
              }, {
                localX: 2,
                localZ: 14
              }, {
                localX: 2,
                localZ: 20
              }, {
                localX: 2,
                localZ: 26
              }, {
                localX: 10,
                localZ: 2
              }, {
                localX: 10,
                localZ: 8
              }, {
                localX: 10,
                localZ: 14
              }, {
                localX: 10,
                localZ: 20
              }, {
                localX: 10,
                localZ: 26
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 4,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Jk.ruinSnowMedium2,
              groundingPoints: [{
                localX: 5,
                localZ: 5
              }, {
                localX: 5,
                localZ: 11
              }, {
                localX: 21,
                localZ: 4
              }, {
                localX: 21,
                localZ: 12
              }, {
                localX: 28,
                localZ: 11
              }, {
                localX: 28,
                localZ: 4
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 6,
                localZ: 12,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Jk.ruinSnowLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 7
              }, {
                localX: 7,
                localZ: 19
              }, {
                localX: 9,
                localZ: 29
              }, {
                localX: 16,
                localZ: 33
              }, {
                localX: 26,
                localZ: 28
              }, {
                localX: 31,
                localZ: 19
              }, {
                localX: 27,
                localZ: 9
              }, {
                localX: 17,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 21,
                localY: 19,
                localZ: 14,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Jk.ruinSnowLarge2,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 13,
                localZ: 28
              }, {
                localX: 24,
                localZ: 30
              }, {
                localX: 30,
                localZ: 21
              }, {
                localX: 33,
                localZ: 9
              }, {
                localX: 26,
                localZ: 4
              }, {
                localX: 13,
                localZ: 3
              }, {
                localX: 6,
                localZ: 15
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 25,
                localZ: 19,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Jk.ruinStoneSmall1,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 9,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Jk.ruinStoneSmall2,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 2,
                localZ: 9
              }, {
                localX: 5,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 2,
                localZ: 1,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Jk.ruinStoneSmall3,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 7,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Jk.ruinStoneSmall4,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Jk.ruinStoneSmall5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 2,
                localY: 2,
                localZ: 9,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Jk.ruinStoneSmall6,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Jk.ruinStoneMedium1,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 10,
                localZ: 13,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Jk.ruinStoneMedium2,
              groundingPoints: [{
                localX: 2,
                localZ: 9
              }, {
                localX: 9,
                localZ: 2
              }, {
                localX: 9,
                localZ: 16
              }, {
                localX: 16,
                localZ: 9
              }],
              groundingRadius: 1,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 9,
                localZ: 9,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Jk.ruinStoneMedium3,
              groundingPoints: [{
                localX: 4,
                localZ: 5
              }, {
                localX: 8,
                localZ: 5
              }, {
                localX: 4,
                localZ: 25
              }, {
                localX: 12,
                localZ: 25
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 13,
                localY: 10,
                localZ: 25,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Jk.ruinStoneMedium4,
              groundingPoints: [{
                localX: 3,
                localZ: 2
              }, {
                localX: 3,
                localZ: 19
              }, {
                localX: 15,
                localZ: 10
              }, {
                localX: 15,
                localZ: 19
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 2,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Jk.ruinStoneMedium5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 9,
                localY: 13,
                localZ: 10,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Jk.ruinStoneMedium6,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 4,
                localZ: 20
              }, {
                localX: 16,
                localZ: 4
              }, {
                localX: 16,
                localZ: 20
              }, {
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 5,
                localZ: 3,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Jk.ruinStoneMedium7,
              groundingPoints: [{
                localX: 8,
                localZ: 5
              }, {
                localX: 5,
                localZ: 4
              }, {
                localX: 4,
                localZ: 14
              }, {
                localX: 12,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 7,
                localZ: 8,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Jk.ruinStoneMedium8,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 12,
                localZ: 3
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 100,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 7,
                localY: 3,
                localZ: 3,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 1
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Jk.ruinStoneMedium9,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 3,
                localZ: 8
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 7,
                localZ: 2,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Jk.ruinStoneMedium10,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 13
              }, {
                localX: 5,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 1
                }, {
                  value: Sk.g.EPIC,
                  weight: 2
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Jk.ruinStoneMedium11,
              groundingPoints: [{
                localX: 3,
                localZ: 7
              }, {
                localX: 3,
                localZ: 14
              }, {
                localX: 3,
                localZ: 21
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 1,
                localY: 13,
                localZ: 23,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Jk.ruinStoneLarge1,
              groundingPoints: [{
                localX: 6,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 19,
                localZ: 6
              }, {
                localX: 19,
                localZ: 19
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 12,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 1
                }, {
                  value: Sk.g.EPIC,
                  weight: 2
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 1
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Jk.ruinStoneLarge2,
              groundingPoints: [{
                localX: 6,
                localZ: 7
              }, {
                localX: 4,
                localZ: 26
              }, {
                localX: 27,
                localZ: 31
              }, {
                localX: 26,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 20,
                localY: 7,
                localZ: 11,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 1
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 1
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Jk.ruinStoneLarge3,
              groundingPoints: [{
                localX: 18,
                localZ: 8
              }, {
                localX: 18,
                localZ: 20
              }, {
                localX: 18,
                localZ: 31
              }, {
                localX: 6,
                localZ: 20
              }, {
                localX: 30,
                localZ: 20
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 2,
                localZ: 14,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 1
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: ck.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                de: -15,
                Ye: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.COMMON,
                  weight: 1
                }, {
                  value: Sk.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrMedium1: {
              schematic: ck.dungeonDraugrMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 24
              }, {
                localX: 24,
                localZ: 2
              }, {
                localX: 24,
                localZ: 24
              }, {
                localX: 13,
                localZ: 13
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                de: -40,
                Ye: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrLarge1: {
              schematic: ck.dungeonDraugrLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 18,
                localZ: 2
              }, {
                localX: 18,
                localZ: 37
              }, {
                localX: 10,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                de: -60,
                Ye: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 2
                }, {
                  value: Sk.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new Pk.d([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 30,
                mobTypeDistribution: new Pk.d([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonMagmaLarge1: {
              schematic: ck.dungeonMagmaLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 37,
                localZ: 2
              }, {
                localX: 37,
                localZ: 37
              }, {
                localX: 20,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                de: -70,
                Ye: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Sk.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 2
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new Pk.d([{
                  value: Sk.g.EPIC,
                  weight: 2
                }, {
                  value: Sk.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Pk.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Pk.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Pk.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Pk.d([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          yk = [{
            Te: "ruinStoneSmall1",
            frequency: .15
          }, {
            Te: "ruinStoneSmall2",
            frequency: .15
          }, {
            Te: "ruinStoneSmall3",
            frequency: .15
          }, {
            Te: "ruinStoneSmall4",
            frequency: .15
          }, {
            Te: "ruinStoneMedium1",
            frequency: .15
          }, {
            Te: "ruinStoneSmall5",
            frequency: .15
          }, {
            Te: "ruinStoneSmall6",
            frequency: .15
          }, {
            Te: "ruinStoneMedium2",
            frequency: .15
          }, {
            Te: "ruinStoneMedium3",
            frequency: .15
          }, {
            Te: "ruinStoneMedium4",
            frequency: .15
          }, {
            Te: "ruinStoneMedium5",
            frequency: .15
          }, {
            Te: "ruinStoneMedium6",
            frequency: .15
          }, {
            Te: "ruinStoneMedium7",
            frequency: .15
          }, {
            Te: "ruinStoneMedium8",
            frequency: .15
          }, {
            Te: "ruinStoneMedium9",
            frequency: .15
          }, {
            Te: "ruinStoneMedium10",
            frequency: .15
          }, {
            Te: "ruinStoneMedium11",
            frequency: .15
          }, {
            Te: "ruinStoneLarge1",
            frequency: .15
          }, {
            Te: "ruinStoneLarge2",
            frequency: .15
          }, {
            Te: "ruinStoneLarge3",
            frequency: .15
          }],
          Uk = [{
            Te: "treeMapleLarge1",
            frequency: 1
          }, {
            Te: "treeMapleLarge2",
            frequency: 1.5
          }],
          Rk = {
            ruins: [{
              Te: "ruinStoneSmall1",
              frequency: .3
            }, {
              Te: "ruinStoneSmall2",
              frequency: .3
            }, {
              Te: "ruinStoneSmall3",
              frequency: .3
            }, {
              Te: "ruinStoneSmall4",
              frequency: .3
            }, {
              Te: "ruinStoneMedium1",
              frequency: .3
            }, {
              Te: "ruinStoneSmall5",
              frequency: .3
            }, {
              Te: "ruinStoneSmall6",
              frequency: .3
            }, {
              Te: "ruinStoneMedium2",
              frequency: .3
            }, {
              Te: "ruinStoneMedium3",
              frequency: .3
            }, {
              Te: "ruinStoneMedium4",
              frequency: .3
            }, {
              Te: "ruinStoneMedium5",
              frequency: .3
            }, {
              Te: "ruinStoneMedium6",
              frequency: .3
            }, {
              Te: "ruinStoneMedium7",
              frequency: .3
            }, {
              Te: "ruinStoneMedium8",
              frequency: .3
            }, {
              Te: "ruinStoneMedium9",
              frequency: .3
            }, {
              Te: "ruinStoneMedium10",
              frequency: .3
            }, {
              Te: "ruinStoneMedium11",
              frequency: .3
            }, {
              Te: "ruinStoneLarge1",
              frequency: .3
            }, {
              Te: "ruinStoneLarge2",
              frequency: .3
            }, {
              Te: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Te: "treeMapleLarge1",
              frequency: 2
            }, {
              Te: "treeMapleLarge2",
              frequency: 3
            }]
          },
          lk = {
            ruins: Rk.ruins,
            trees: [{
              Te: "treePineLarge1",
              frequency: 5
            }, {
              Te: "treePineLarge2",
              frequency: 5
            }]
          },
          pk = [{
            Te: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Te: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Te: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Te: "dungeonMagmaLarge1",
            frequency: 25
          }],
          nk = yk.map((kk => {
            let {
              Te: ek
            } = kk;
            return ek
          }));

        function fk(kk) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          return Zk(kk, Ck.flat().map((kk => {
            let {
              Te: ek,
              frequency: Ck
            } = kk;
            return {
              prefab: ek,
              frequency: Ck
            }
          })))
        }

        function Zk(kk, ek) {
          let Ck = 0;
          for (const Xk of ek) Ck += Xk.frequency;
          if (Ck > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Ck}`);
          return {
            density: kk,
            frequencyParams: {
              noPrefabFrequency: 100 - Ck,
              prefabFrequencies: ek
            }
          }
        }
        class ak {
          constructor(kk, ek, Ck, Xk, Sk) {
            let {
              oreGenerator: Tk
            } = Sk, ik = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.Jd = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.Jd = kk, this.blockMetadata = ek, this.seed = Xk, this.topsoilBlockType = ek["Grass Block"].id, this.lowsoilBlockType = ek.Dirt.id, this.topwaterBlockType = ek.Water.id, this.worldGenerator = Ck, this.oreGenerator = Tk;
            const Gk = Math.ceil(Ck.prefabSize / 2),
              Vk = {
                [wk.q.SURFACE]: ik,
                [wk.q.UNDERGROUND]: fk(wk.m.MEDIUM, pk)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(wk.q).filter((kk => Number.isInteger(kk))).map((kk => Number(kk))).map((kk => {
              const ek = Vk[kk];
              if (!ek || 0 === ek.frequencyParams.prefabFrequencies.length) return [kk, null];
              const {
                density: Xk,
                frequencyParams: Sk
              } = ek;
              return [kk, {
                density: Xk,
                distribution: new Pk.d([...Sk.noPrefabFrequency > 0 ? [{
                  weight: Sk.noPrefabFrequency,
                  value: null
                }] : [], ...Sk.prefabFrequencies.map((kk => {
                  let {
                    prefab: ek,
                    frequency: Xk
                  } = kk;
                  const Sk = "string" === typeof ek ? {
                      ...Ak[ek],
                      name: ek
                    } : ek,
                    Tk = Sk.name;
                  if ("string" !== typeof ek && Object.hasOwn(Ak, Tk)) throw new Error(`Prefab definition "${Tk}" has a built-in prefab's name`);
                  const wk = Math.floor(Math.sqrt(Sk.clearingRadiusSquared));
                  if (wk > Gk) throw new Error(`Prefab ${Tk} has clearing radius ${wk} which is greater than the world generator's prefab radius ${Gk}`);
                  if (Sk.groundingRadius > Ck.maxPrefabGroundingRadius) throw new Error(`Prefab ${Tk} has grounding radius ${Sk.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Ck.maxPrefabGroundingRadius}`);
                  if ("centre" !== Sk.groundingPoints && 0 === Sk.groundingPoints.length) throw new Error(`Prefab ${Tk} has no grounding points`);
                  const ik = Sk.schematic.dimensions;
                  if (ik.x > Ck.prefabSize || ik.y > Ck.prefabSize || ik.z > Ck.prefabSize) throw new Error(`Prefab ${Tk} has dimensions ${JSON.stringify(ik)} which are too large for the world generator's prefab size of ${Ck.prefabSize}`);
                  return {
                    weight: Xk,
                    value: {
                      ...Sk,
                      dimensionX: ik.x,
                      dimensionY: ik.y,
                      dimensionZ: ik.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new Tk.e(this.blockMetadata, this.Jd, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
              cactusChance: this.cactusChance,
              maxCactusHeight: this.maxCactusHeight
            }, {
              flowerPatchDistApart: this.flowerPatchDistApart,
              defaultFlowerInsidePatchSpawnChance: this.defaultFlowerInsidePatchSpawnChance,
              defaultFlowerPatchRadius: this.defaultFlowerPatchRadius,
              dandelionChance: this.dandelionChance,
              poppyChance: this.poppyChance,
              forgetMeNotChance: this.forgetMeNotChance,
              redTulipChance: this.redTulipChance,
              pinkTulipChance: this.pinkTulipChance,
              whiteTulipChance: this.whiteTulipChance,
              orangeTulipChance: this.orangeTulipChance,
              daisyChance: this.daisyChance,
              bluebellChance: this.bluebellChance,
              alliumChance: this.alliumChance,
              shadowRoseChance: this.shadowRoseChance,
              fallenMapleLeavesChance: this.fallenMapleLeavesChance,
              fallenCherryLeavesChance: this.fallenCherryLeavesChance,
              melonChance: this.melonChance,
              watermelonChance: this.watermelonChance,
              pumpkinChance: this.pumpkinChance,
              riceChance: this.riceChance,
              cranberryChance: this.cranberryChance,
              redMushroomChance: this.redMushroomChance,
              brownMushroomChance: this.brownMushroomChance,
              fatRedMushroomChance: this.fatRedMushroomChance,
              fatBrownMushroomChance: this.fatBrownMushroomChance,
              cottonChance: this.cottonChance,
              chiliPepperChance: this.chiliPepperChance,
              lavaChiliPepperChance: this.lavaChiliPepperChance,
              fallenPineConeChance: this.fallenPineConeChance
            }), this.treeChances = [{
              treeType: Sk.w.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: Sk.w.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: Sk.w.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: Sk.w.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: Sk.w.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: Sk.w.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: Sk.w.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: Sk.w.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: Sk.w.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: Sk.w.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: Sk.w.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: Sk.w.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: Sk.w.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: Sk.w.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: Sk.w.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: kk
              }
              of this.treeChances) this.totalTreeChance += kk
          }
          xzId(kk, ek) {
            return `${kk}|${ek}`
          }
          getHeightmapVal(kk, ek) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(kk, ek)
          }
          carveGround(kk, ek, Ck) {
            return null
          }
          getTopsoilBlock(kk, ek, Ck) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(kk, ek, Ck, Xk) {
            return this.lowsoilBlockType
          }
          getStrataBlock(kk, ek, Ck, Xk) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(kk, ek, Ck) {
            return this.getTopsoilBlock(kk, ek, Ck)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(kk, ek) {
            const Ck = this.prefabDataPerType[kk];
            return null !== Ck && Ck.density === ek
          }
          canPlaceSurfacePrefab(kk, ek) {
            return !0
          }
          allowsPrefab(kk, ek, Ck, Xk, Sk) {
            return !0
          }
          getRandomPrefab(kk, ek, Ck) {
            const Xk = this.prefabDataPerType[ek];
            return null === Xk || Xk.density !== Ck ? null : Xk.distribution.sample(kk)
          }
        }
        class qk extends ak {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, `${Sk}Desert`, Tk, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = ek.Sand.id, this.lowsoilBlockType = ek.Sand.id, this._heightmapSimplex = new Xk.m([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Sk}DesertBiomeHeightMap`)
          }
        }
        class bk extends qk {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class rk extends qk {
          constructor(kk, ek, Ck, Tk, ik) {
            super(kk, ek, Ck, Tk, ik, fk(wk.m.VERY_HIGH, [{
              Te: "treePalmLarge1",
              frequency: 45
            }, {
              Te: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Sk.c.OASIS), this._heightmapSimplex = new Xk.m([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${Tk}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(kk, ek) {
            return !(this.worldGenerator.getDistToLakeEdge(kk, ek, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class Mk extends qk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, `${Xk}RedDesert`, Sk), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = ek["Red Sand"].id, this.lowsoilBlockType = ek["Red Sand"].id
          }
        }
        class jk extends ak {
          constructor(kk, ek, Ck, Tk, ik) {
            super(kk, ek, Ck, `${Tk}Plains`, ik, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fk(wk.m.MEDIUM, yk, Uk)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(Sk.c.PLAINS), this.topsoilBlockType = ek["Grass Block"].id, this.lowsoilBlockType = ek.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new Xk.m([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Tk}PlainsBiomeHeightMap`)
          }
        }
        class Lk extends jk {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class zk extends jk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk, fk(wk.m.MEDIUM, [{
              Te: "treeMapleLarge1",
              frequency: 6
            }, {
              Te: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class hk extends jk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk, fk(wk.m.MEDIUM, Uk)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = ek.Snow.id, this.topwaterBlockType = ek.Ice.id
          }
        }
        class Dk extends ak {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, `${Sk}Forest`, Tk, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fk(wk.m.MEDIUM, Rk.ruins, Rk.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = ek["Grass Block"].id, this.lowsoilBlockType = ek.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new Xk.m([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Sk}ForestBiomeHeightMap`)
          }
        }
        class Ek extends Dk {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class sk extends Dk {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class Ik extends Dk {
          constructor(kk, ek, Ck, Xk, Tk) {
            super(kk, ek, Ck, Xk, Tk, fk(wk.m.MEDIUM, Rk.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(Sk.c.AUTUMN)
          }
        }
        class tk extends Dk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk, fk(wk.m.HIGH, [{
              Te: "treeJungleLarge1",
              frequency: 20
            }, {
              Te: "treeJungleLarge2",
              frequency: 20
            }, {
              Te: "rockJungleLarge1",
              frequency: 8
            }, {
              Te: "rockJungleLarge2",
              frequency: 8
            }, {
              Te: "rockJungleLarge3",
              frequency: 8
            }, {
              Te: "rockJungleLarge4",
              frequency: 8
            }, {
              Te: "rockJungleLarge5",
              frequency: 8
            }, {
              Te: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = ek["Jungle Grass Block"].id
          }
        }
        class Wk extends Dk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fk(wk.m.MEDIUM, lk.ruins, lk.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = ek["Pine Grass Block"].id
          }
        }
        class Hk extends Wk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = ek.Snow.id, this.topwaterBlockType = ek.Ice.id
          }
        }
        class vk extends Dk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, `${Xk}Blue`, Sk), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class mk extends Dk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk, Sk, fk(wk.m.MEDIUM, Rk.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Ok extends ak {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, `${Sk}RollingHills`, Tk), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = ek["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new Xk.m([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${Sk}RollingHillsBiomeHeightMap`)
          }
        }
        class gk extends ak {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, `${Sk}SnowyMountains`, Tk), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new Xk.m([{
              amplitude: 80,
              frequency: .005
            }], `${Sk}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new Xk.m([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${Sk}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new Xk.m([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${Sk}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, Xk.y)(this.ridgedNoiseOctave1) + (0, Xk.y)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(kk, ek) {
            const Ck = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(kk, ek)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(kk, ek));
            return this.offsettedHeight + Ck + this.nonRidgedNoise.getOctaves(kk, ek)
          }
          getTopsoilBlock(kk, ek, Ck) {
            return ek > 80 ? this.blockMetadata.Snow.id : ek > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(kk, ek, Ck, Xk) {
            return ek > 85 && ek >= Xk - 2 ? this.blockMetadata.Snow.id : ek > 57 ? this.blockMetadata.Stone.id : ek > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Nk extends jk {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, Sk, Tk, fk(wk.m.HIGH, [{
              Te: "treeSpectralLarge1",
              frequency: 4
            }, {
              Te: "treeSpectralLarge2",
              frequency: 4
            }, {
              Te: "rockSnowLarge1",
              frequency: 18
            }, {
              Te: "rockSnowLarge2",
              frequency: 18
            }, {
              Te: "rockSnowLarge3",
              frequency: 18
            }, {
              Te: "ruinSnowSmall1",
              frequency: 4
            }, {
              Te: "ruinSnowSmall2",
              frequency: 4
            }, {
              Te: "ruinSnowSmall3",
              frequency: 4
            }, {
              Te: "ruinSnowSmall4",
              frequency: 4
            }, {
              Te: "ruinSnowMedium1",
              frequency: 4
            }, {
              Te: "ruinSnowMedium2",
              frequency: 4
            }, {
              Te: "ruinSnowLarge1",
              frequency: 3
            }, {
              Te: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = ek["Packed Snow"].id, this.lowsoilBlockType = ek.Snow.id, this.topwaterBlockType = ek.Ice.id, this._heightmapSimplex = new Xk.m([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Sk}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Bk extends Dk {
          constructor(kk, ek, Ck, Sk, Tk) {
            super(kk, ek, Ck, Sk, Tk, fk(wk.m.HIGH, [{
              Te: "treeSpectralLarge1",
              frequency: 8
            }, {
              Te: "treeSpectralLarge2",
              frequency: 8
            }, {
              Te: "rockSnowLarge1",
              frequency: 4
            }, {
              Te: "rockSnowLarge2",
              frequency: 4
            }, {
              Te: "rockSnowLarge3",
              frequency: 4
            }, {
              Te: "ruinSnowSmall1",
              frequency: 6
            }, {
              Te: "ruinSnowSmall2",
              frequency: 6
            }, {
              Te: "ruinSnowSmall3",
              frequency: 6
            }, {
              Te: "ruinSnowSmall4",
              frequency: 6
            }, {
              Te: "ruinSnowMedium1",
              frequency: 4
            }, {
              Te: "ruinSnowMedium2",
              frequency: 4
            }, {
              Te: "ruinSnowLarge1",
              frequency: 3
            }, {
              Te: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = ek["Packed Snow"].id, this.lowsoilBlockType = ek.Snow.id, this.topwaterBlockType = ek.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new Xk.m([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Sk}FrozenBadlandsForestHeightMap`)
          }
        }
        class Fk extends ak {
          constructor(kk, ek, Ck, Tk, wk, ik) {
            super(kk, ek, Ck, `${Tk}Custom_${ik.ze}_${ik.he}`, wk), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, Sk.H)(ik.ze, ek), this.lowsoilBlockType = (0, Sk.H)(ik.he, ek), this._heightmapSimplex = new Xk.m([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Tk}CustomBiomeHeightMap`)
          }
        }
      },
      67148: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => Yk,
          g: () => Jk,
          i: () => Qk,
          j: () => uk
        });
        var Xk = Ck(67097),
          Sk = Ck(67110),
          Tk = Ck(67042),
          wk = Ck(435),
          ik = Ck(67034),
          Gk = Ck(4174),
          Vk = Ck(67094);
        class Yk {
          constructor(kk, ek, Ck, Sk, wk, Gk) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.je = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.Jd = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Ck, this.blockMetadata = wk, this.Jd = Sk, this.biomePointGen = new ik.d("biome", 150, !1, !0, Ck, 3, Sk), this.biomeOffsetSimplex = new Tk.m([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Ck}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Tk.y)(this.biomeOffsetSimplex)), this.baseBiome = new Xk.j(Sk, wk, kk, Ck, {
              oreGenerator: ek
            }), this.baseBiome.init(), this.je = Gk, this.anyStrata = Gk.some((kk => {
              let {
                biome: ek
              } = kk;
              return ek.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.je.length);
            for (let Xk = 0; Xk < this.je.length; Xk++) {
              const kk = this.je[Xk],
                {
                  biome: ek,
                  frequency: Ck,
                  altBiome: Sk
                } = kk;
              if (this.biomeFrequencies[Xk] = Ck, null !== Sk) {
                if (Sk.init(), Sk.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${Xk}`);
                let kk = !1;
                for (let ek = 0; ek < this.je.length; ek++)
                  if (this.je[ek].biome === Sk) {
                    kk = !0;
                    break
                  } if (!kk) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${Xk}`)
              } else if (ek.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${Xk}`);
              this.biomesTotalFrequency += Ck, ek.init()
            }
          }
          generate(kk, ek) {
            const [Ck, Xk] = this.getBiomeOffsets(kk, ek), Sk = this.biomePointGen.getKClosestPointsWithWeights(kk + Ck, ek + Xk, 60), Tk = [];
            for (let wk = 0; wk < Sk.length; wk++) {
              const kk = Sk[wk],
                {
                  biome: ek,
                  biomeId: Ck
                } = this.getBiomeForBiomePoint(kk.pt),
                Xk = {
                  weight: kk.weight,
                  biome: ek,
                  biomeId: Ck,
                  biomeModifiers: null
                };
              0 === wk && (Xk.biomeModifiers = this.getBiomeModifiersForBiomePoint(kk.pt)), Tk.push(Xk)
            }
            return Tk
          }
          getBiome(kk, ek) {
            const [Ck, Xk] = this.getBiomeOffsets(kk, ek), Sk = this.biomePointGen.getClosestPoint(kk + Ck, ek + Xk);
            return this.getBiomeForBiomePoint(Sk)
          }
          regionMayHaveScatteredLakes(kk, ek) {
            const Ck = this.biomePointGen.gridSize;
            if (kk >= this.lastScatteredLakeCellX * Ck + this.biomeOffsetBound && kk < (this.lastScatteredLakeCellX + 1) * Ck - this.biomeOffsetBound && ek >= this.lastScatteredLakeCellZ * Ck + this.biomeOffsetBound && ek < (this.lastScatteredLakeCellZ + 1) * Ck - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [Xk, Sk] = this.getBiomeOffsets(kk, ek), Tk = kk + Xk, wk = ek + Sk, ik = this.biomePointGen.getCellCoordFromGlobalCoord(Tk, wk), Gk = ik[0], Vk = ik[1];
            if (Gk === this.lastScatteredLakeCellX && Vk === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let Yk = !1;
            for (const dk of this.biomePointGen.getPointsAroundPoint(Tk, wk))
              if (this.getBiomeForBiomePoint(dk).biome.hasScatteredLakes) {
                Yk = !0;
                break
              } return this.lastScatteredLakeCellX = Gk, this.lastScatteredLakeCellZ = Vk, this.lastScatteredLakeCellResult = Yk, Yk
          }
          regionMayHaveVeryHighSurfacePrefabs(kk, ek, Ck, Xk) {
            const Tk = this.biomePointGen.gridSize,
              wk = Math.floor((kk - this.biomeOffsetBound) / Tk),
              ik = Math.floor((ek - this.biomeOffsetBound) / Tk),
              Gk = Math.floor((Ck + this.biomeOffsetBound) / Tk),
              Vk = Math.floor((Xk + this.biomeOffsetBound) / Tk);
            for (let Yk = wk; Yk <= Gk; Yk++)
              for (let kk = ik; kk <= Vk; kk++) {
                const ek = this.biomePointGen.getPointsAroundPoint(Yk * Tk, kk * Tk);
                let Ck = this.veryHighSurfacePrefabCells.get(ek);
                if (void 0 === Ck) {
                  Ck = !1;
                  for (const kk of ek)
                    if (this.getBiomeForBiomePoint(kk).biome.hasPrefabs(Sk.q.SURFACE, Sk.m.VERY_HIGH)) {
                      Ck = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(ek, Ck)
                }
                if (Ck) return !0
              }
            return !1
          }
          getBiomeOffsets(kk, ek) {
            if (kk === this.lastBiomeOffsetAtX && ek === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Ck = Math.floor(this.biomeOffsetSimplex.getOctaves(kk, ek)),
              Xk = Math.floor(this.biomeOffsetSimplex.getOctaves(kk + 500, ek + 860));
            return this.lastBiomeOffsetAtX = kk, this.lastBiomeOffsetAtZ = ek, this.lastBiomeOffsets[0] = Ck, this.lastBiomeOffsets[1] = Xk, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(kk) {
            if (this.mostRecentlyAccessedBiome && kk[0] === this.mostRecentlyAccessedPtForBiome[0] && kk[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const ek = (0, Vk.e)(kk[0], kk[1]);
            let Ck = this.biomesByPoint.get(ek);
            return void 0 === Ck && (Ck = this.pickBiomeForBiomePoint(kk), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(ek, Ck)), this.mostRecentlyAccessedBiome = Ck, this.mostRecentlyAccessedPtForBiome[0] = kk[0], this.mostRecentlyAccessedPtForBiome[1] = kk[1], Ck
          }
          pickBiomeForBiomePoint(kk) {
            const ek = Math.max(Math.abs(kk[0]), Math.abs(kk[1])),
              Ck = new Gk.h(`${kk[0]}|${kk[1]}|${this.seed}`);
            let Xk = Kk(this.biomeFrequencies, this.biomesTotalFrequency, Ck),
              Sk = this.je[Xk].biome;
            if (ek < Sk.minDistanceFromOrigin) {
              Sk = this.je[Xk].altBiome;
              for (let kk = 0; kk < this.je.length; kk++)
                if (this.je[kk].biome === Sk) {
                  Xk = kk;
                  break
                }
            }
            return {
              biome: Sk,
              biomeId: Xk
            }
          }
          getBiomeModifiersForBiomePoint(kk) {
            if (this.mostRecentlyAccessedModifier && kk[0] === this.mostRecentlyAccessedModifierPt[0] && kk[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: ek
            } = this.getBiomeForBiomePoint(kk), {
              De: Ck,
              stoneFrequencies: Xk,
              stonesTotalFrequency: Sk
            } = this.je[ek], Tk = {
              stoneTypeId: Ck[Kk(Xk, Sk, new Gk.h(`${kk[0]}|${kk[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = Tk, this.mostRecentlyAccessedModifierPt[0] = kk[0], this.mostRecentlyAccessedModifierPt[1] = kk[1], Tk
          }
          getBiomeInfoForChunkFill(kk, ek, Ck) {
            const Xk = {
              biomeIds: new Tk.i(this.Jd, [kk, ek]),
              stoneTypeIds: new Tk.i(this.Jd, [kk, ek])
            };
            for (let Sk = kk; Sk < kk + this.Jd; Sk++)
              for (let kk = ek; kk < ek + this.Jd; kk++) Xk.biomeIds.set(Sk, kk, Ck.biomeId(Sk, kk)), Xk.stoneTypeIds.set(Sk, kk, Ck.stoneTypeId(Sk, kk));
            return Xk
          }
          getBiomeFromId(kk) {
            return this.je[kk].biome
          }
        }

        function dk(kk) {
          let ek = 0;
          const Ck = [];
          for (const Xk of kk) ek += Xk.frequency, Ck.push(Xk.frequency);
          return {
            De: kk,
            stoneFrequencies: Ck,
            stonesTotalFrequency: ek
          }
        }

        function uk(kk) {
          return dk(function(kk) {
            return [{
              stoneId: kk.Stone.id,
              frequency: 100
            }, {
              stoneId: kk.Andesite.id,
              frequency: 4
            }, {
              stoneId: kk.Diorite.id,
              frequency: 2
            }, {
              stoneId: kk.Granite.id,
              frequency: 1
            }]
          }(kk))
        }

        function Kk(kk, ek, Ck) {
          const Xk = Ck.next() * ek;
          let Sk = 0,
            Tk = 0;
          for (; Sk <= Xk;) Sk += kk[Tk], Tk++;
          return Tk - 1
        }

        function Qk(kk) {
          let {
            Jd: ek,
            blockMetadata: Ck,
            worldGenerator: Sk,
            seed: Tk,
            biomeOpts: wk
          } = kk;
          const ik = new Xk.q(ek, Ck, Sk, Tk, wk),
            Gk = new Xk.D(ek, Ck, Sk, Tk, wk),
            Vk = new Xk.I(ek, Ck, Sk, Tk, wk),
            Yk = new Xk.Q(ek, Ck, Sk, Tk, wk),
            dk = new Xk.O(ek, Ck, Sk, Tk, wk),
            Kk = new Xk.u(ek, Ck, Sk, Tk, wk),
            Qk = new Xk.P(ek, Ck, Sk, Tk, wk),
            Jk = new Xk.K(ek, Ck, Sk, Tk, wk),
            Pk = new Xk.L(ek, Ck, Sk, Tk, wk),
            xk = new Xk.X(ek, Ck, Sk, Tk, wk),
            ck = new Xk.C(ek, Ck, Sk, Tk, wk),
            Ak = new Xk.e(ek, Ck, Sk, Tk, wk),
            yk = new Xk.T(ek, Ck, Sk, Tk, wk),
            Uk = new Xk.U(ek, Ck, Sk, Tk, wk),
            Rk = new Xk.k(ek, Ck, Sk, Tk, wk),
            lk = new Xk.o(ek, Ck, Sk, Tk, wk),
            pk = new Xk.$(ek, Ck, Sk, Tk, wk),
            nk = new Xk.db(ek, Ck, Sk, Tk, wk),
            fk = new Xk.H(ek, Ck, Sk, Tk, wk),
            Zk = new Xk.y(ek, Ck, Sk, Tk, wk),
            ak = new Xk.w(ek, Ck, Sk, Tk, wk),
            qk = uk(Ck);
          return [{
            biome: ck,
            frequency: 2,
            altBiome: Kk
          }, {
            biome: ik,
            frequency: 23,
            altBiome: null
          }, {
            biome: Vk,
            frequency: 8,
            altBiome: null
          }, {
            biome: Zk,
            frequency: 2,
            altBiome: dk
          }, {
            biome: Gk,
            frequency: 1,
            altBiome: null
          }, {
            biome: Yk,
            frequency: 4,
            altBiome: null
          }, {
            biome: ck,
            frequency: 6,
            altBiome: Kk
          }, {
            biome: dk,
            frequency: 62,
            altBiome: null
          }, {
            biome: Zk,
            frequency: 2,
            altBiome: dk
          }, {
            biome: fk,
            frequency: 4,
            altBiome: null
          }, {
            biome: nk,
            frequency: 2,
            altBiome: null
          }, {
            biome: pk,
            frequency: 4,
            altBiome: null
          }, {
            biome: Kk,
            frequency: 16,
            altBiome: null
          }, {
            biome: lk,
            frequency: 4,
            altBiome: null
          }, {
            biome: Jk,
            frequency: 6,
            altBiome: null
          }, {
            biome: Ak,
            frequency: 6,
            altBiome: null
          }, {
            biome: Qk,
            frequency: 24,
            altBiome: null
          }, {
            biome: ak,
            frequency: 2,
            altBiome: Kk
          }, {
            biome: lk,
            frequency: 2,
            altBiome: null
          }, {
            biome: ck,
            frequency: 4,
            altBiome: Kk
          }, {
            biome: Pk,
            frequency: 12,
            altBiome: Kk
          }, {
            biome: ak,
            frequency: 2,
            altBiome: Kk
          }, {
            biome: xk,
            frequency: 2,
            altBiome: Kk
          }, {
            biome: yk,
            frequency: 32,
            altBiome: null
          }, {
            biome: Uk,
            frequency: 16,
            altBiome: null
          }, {
            biome: Rk,
            frequency: 4,
            altBiome: null
          }].map((kk => ({
            ...kk,
            ...qk
          })))
        }

        function Jk(kk, ek) {
          let {
            Jd: Ck,
            blockMetadata: Sk,
            worldGenerator: Tk,
            seed: ik,
            biomeOpts: Gk
          } = ek;
          if (0 === kk.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return kk.map((kk => {
            const ek = new Xk.p(Ck, Sk, Tk, ik, Gk, kk),
              Vk = kk.De.map((kk => ({
                stoneId: (0, wk.H)(kk.blockName, Sk),
                frequency: kk.frequency
              })));
            return {
              biome: ek,
              frequency: kk.frequency,
              altBiome: null,
              ...dk(Vk)
            }
          }))
        }
      },
      67135: (kk, ek, Ck) => {
        Ck.d(ek, {
          d: () => xk
        });
        var Xk = Ck(67110),
          Sk = Ck(67042),
          Tk = Ck(2317),
          wk = Ck.n(Tk),
          ik = Ck(435),
          Gk = Ck(67001),
          Vk = Ck.n(Gk),
          Yk = Ck(43976),
          dk = Ck(67112),
          uk = Ck(67117),
          Kk = Ck(67123);

        function Qk(kk, ek, Ck) {
          const Xk = new uk.b;
          for (const Sk of Ck) {
            const kk = Xk.get(Sk.chunkX, Sk.chunkY, Sk.chunkZ);
            if (!(0, ik.L)(kk)) throw new Error(`Duplicate chunk at ${Sk.chunkX}, ${Sk.chunkY}, ${Sk.chunkZ}`);
            Xk.set(Sk.chunkX, Sk.chunkY, Sk.chunkZ, Sk.rle)
          }
          return new dk.c(kk, {
            x: 0,
            y: 0,
            z: 0
          }, ek, Xk)
        }
        const Jk = {
            platformStone: Qk("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Kk.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Kk.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Kk.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Kk.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: Qk("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Kk.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Kk.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Kk.d)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Kk.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          Pk = [];
        class xk {
          constructor(kk, ek) {
            this.Jd = ek, this.chunkToFixedPointPrefabs = void 0;
            const Ck = {},
              Xk = ek + Ak;
            for (const {
                Te: Sk,
                x: Tk,
                y: wk,
                z: ik
              }
              of kk) {
              const kk = Jk[Sk];
              if (void 0 === kk) throw new Error(`Fixed-point prefab "${Sk}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Gk
              } = kk, Vk = Gk.x, Yk = Gk.y, dk = Gk.z, uk = Tk - (Vk >> 1), Kk = ik - (dk >> 1), Qk = uk + Vk - 1, Pk = Kk + dk - 1, xk = {
                schematic: kk,
                bottomLeftX: uk,
                bottomLeftZ: Kk,
                floorY: wk,
                ceilingY: wk + Yk - 1,
                topRightX: Qk,
                topRightZ: Pk
              }, ck = uk - Xk, Ak = Qk + Xk, yk = Kk - Xk, Uk = Pk + Xk, Rk = Math.floor(ck / ek) * ek, lk = Math.floor(yk / ek) * ek;
              for (let Xk = Rk; Xk <= Ak; Xk += ek)
                for (let kk = lk; kk <= Uk; kk += ek) {
                  const ek = this.getKeyForChunk(Xk, kk);
                  Ck[ek] ??= [], Ck[ek].push(xk)
                }
            }
            this.chunkToFixedPointPrefabs = Ck
          }
          fixedPointPrefabsForChunk(kk, ek) {
            var Ck;
            return null !== (Ck = this.chunkToFixedPointPrefabs[this.getKeyForChunk(kk, ek)]) && void 0 !== Ck ? Ck : Pk
          }
          getFixedPointPrefabInfoForChunk(kk, ek) {
            const Ck = this.getKeyForChunk(kk, ek),
              Tk = this.chunkToFixedPointPrefabs[Ck];
            if (void 0 === Tk) return {
              fixedPointPrefabsForChunk: Pk,
              nearestFixedPrefabInfoForChunk: null
            };
            const wk = new ck(Tk);
            return {
              fixedPointPrefabsForChunk: Tk,
              nearestFixedPrefabInfoForChunk: Sk.s.create(this.Jd, [kk, ek], Xk.k.NumFields, wk)
            }
          }
          static smoothHeightmapForFixedPointPrefab(kk, ek, Ck, Sk) {
            if (null === Sk) return null;
            const Tk = Sk.getOrGenerate(kk, ek, Xk.k.DistanceToNearestFixedPrefab);
            if (Tk > Ak) return null;
            let wk = Tk / Ak;
            wk *= wk;
            const ik = Sk.getOrGenerate(kk, ek, Xk.k.HeightOfNearestFixedPrefab);
            return Math.floor(Ck * wk + (1 - wk) * ik)
          }
          static isNearFixedPointPrefab(kk, ek, Ck) {
            if (null === Ck) return !1;
            return Ck.getOrGenerate(kk, ek, Xk.k.DistanceToNearestFixedPrefab) <= Ak
          }
          static isWithinFixedPointPrefab(kk, ek, Ck) {
            if (null === Ck) return !1;
            return 0 === Ck.getOrGenerate(kk, ek, Xk.k.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(kk, ek, Ck, Xk, Sk) {
            const {
              bottomLeftX: Tk,
              bottomLeftZ: wk,
              floorY: ik,
              ceilingY: Gk,
              topRightX: Vk,
              topRightZ: Yk
            } = Xk;
            if (kk < Tk || Vk < kk || ek < ik || Gk < ek || Ck < wk || Yk < Ck) return 0;
            const dk = kk - Tk,
              uk = ek - ik,
              Kk = Ck - wk;
            return Sk.get(dk, uk, Kk)
          }
          getKeyForChunk(kk, ek) {
            return `${kk}|${ek}`
          }
          static getDecodedPrefabSchematic(kk) {
            const ek = kk.name,
              Ck = xk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(ek);
            if (!(0, ik.L)(Ck)) return Ck;
            const {
              dimensions: Xk
            } = kk, Sk = Vk()(new Uint16Array(Xk.x * Xk.y * Xk.z), [Xk.x, Xk.y, Xk.z]);
            for (let Tk = 0; Tk < Xk.x; Tk += ik.A)
              for (let ek = 0; ek < Xk.y; ek += ik.A)
                for (let Ck = 0; Ck < Xk.z; Ck += ik.A) {
                  const wk = Vk()(new Uint16Array(ik.A * ik.A * ik.A), [ik.A, ik.A, ik.A]),
                    Gk = kk.getRLEChunk((0, ik.Q)(Tk), (0, ik.Q)(ek), (0, ik.Q)(Ck));
                  Yk.decode(Gk, wk.data);
                  const dk = Math.min(ik.A, Xk.x - Tk),
                    uk = Math.min(ik.A, Xk.y - ek),
                    Kk = Math.min(ik.A, Xk.z - Ck);
                  for (let kk = 0; kk < dk; kk++)
                    for (let Xk = 0; Xk < uk; Xk++)
                      for (let ik = 0; ik < Kk; ik++) {
                        const Gk = wk.get(kk, Xk, ik),
                          Vk = Tk + kk,
                          Yk = ek + Xk,
                          dk = Ck + ik;
                        Sk.set(Vk, Yk, dk, Gk)
                      }
                }
            return xk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(ek, Sk), Sk
          }
        }
        xk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(wk())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class ck {
          constructor(kk) {
            this.fixedPointPrefabsForChunk = kk
          }
          generateAndSet(kk, ek, Ck) {
            let Sk = Ak + 1,
              Tk = 0;
            for (const Xk of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Ck,
                bottomLeftZ: wk,
                topRightX: ik,
                topRightZ: Gk
              } = Xk, Vk = Math.max(Ck - kk, 0, kk - ik) + Math.max(wk - ek, 0, ek - Gk);
              Vk < Sk && (Sk = Vk, Tk = Xk.floorY)
            }
            Ck.set(kk, ek, Xk.k.DistanceToNearestFixedPrefab, Sk), Ck.set(kk, ek, Xk.k.HeightOfNearestFixedPrefab, Tk)
          }
        }
        const Ak = 12
      },
      67105: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => wk
        });
        var Xk = Ck(67042),
          Sk = Ck(67034),
          Tk = Ck(4174);
        class wk {
          constructor(kk, ek, Ck, Xk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk) {
            let {
              cactusChance: Pk,
              maxCactusHeight: xk
            } = Qk;
            this.columnRandom = new Tk.h(""), this.flowerPatchRandom = new Tk.h(""), this.cactusRandom = new Tk.h(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.Jd = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = kk, this.seed = Ck, this.grassChance = Xk, this.tallGrassChance = wk, this.cornChance = ik, this.spectralGrassChance = Gk, this.pineGrassChance = Vk, this.pineFernChance = Yk, this.jungleTallGrassChance = dk, this.catnipChance = uk, this.autumnFernChance = Kk, this.cactusChance = Pk, this.maxCactusHeight = xk, this.Jd = ek, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Jk.dandelionChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Jk.poppyChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Jk.forgetMeNotChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Jk.redTulipChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Jk.pinkTulipChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Jk.whiteTulipChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Jk.orangeTulipChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Jk.daisyChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Jk.alliumChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Jk.shadowRoseChance,
              insidePatchSpawnChance: Jk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Jk.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Jk.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Jk.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Jk.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Jk.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Jk.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Jk.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Jk.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Jk.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Jk.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Jk.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Jk.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Jk.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Jk.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Jk.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Jk.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Jk.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: Sk
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Sk);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: Sk
              }
              of this.flowerInfos) this.totalFlowerPatchChance += Sk;
            this.doFlowerGen = null !== Jk.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Sk.d("flwrPtch", Jk.flowerPatchDistApart, !1, !0, Ck, 4, ek)), this.grassId = kk.Grass.id, this.tallGrassId = kk["Tall Grass"].id, this.tallGrassTopId = kk["Tall Grass|Top"].id, this.cornSeedsId = kk["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = kk["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = kk["Spectral Grass"].id, this.pineGrassId = kk["Pine Grass"].id, this.pineFernId = kk["Pine Fern"].id, this.jungleTallGrassId = kk["Jungle Tall Grass"].id, this.jungleTallGrassTopId = kk["Jungle Tall Grass|Top"].id, this.catnipId = kk.Catnip.id, this.autumnFernId = kk["Autumn Fern"].id, this.cactusId = kk.Cactus.id, this.fatCactusId = kk["Fat Cactus"].id
          }
          addBiomeFloraToColumn(kk, ek, Ck, Sk, Tk, wk, ik) {
            if (ik + 3 >= Tk && ik + 1 < Tk + this.Jd) {
              const Gk = this.columnRandom;
              Gk.reseed(`${Sk}${wk}${this.seed}flora`);
              const Vk = Gk.next();
              if (Vk < this.grassChance) {
                const Xk = ik + 1 - Tk;
                0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.grassId)
              } else {
                if (Vk < this.grassChance + this.tallGrassChance) {
                  {
                    const Xk = ik + 1 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.tallGrassId)
                  } {
                    const Xk = ik + 2 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.tallGrassTopId)
                  }
                  return
                }
                if (Vk < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const Xk = ik + 1 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.cornSeedsId)
                  } {
                    const Xk = ik + 2 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.cornPlantId)
                  } {
                    const Xk = ik + 3 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.cornPlantId)
                  }
                  return
                }
                if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const Xk = ik + 1 - Tk;
                  0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.spectralGrassId)
                } else if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const Xk = ik + 1 - Tk;
                  0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.pineGrassId)
                } else if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const Xk = ik + 1 - Tk;
                  0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.pineFernId)
                } else {
                  if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const Xk = ik + 1 - Tk;
                      0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.jungleTallGrassId)
                    } {
                      const Xk = ik + 2 - Tk;
                      0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const Xk = ik + 1 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.catnipId)
                  } else if (Vk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const Xk = ik + 1 - Tk;
                    0 <= Xk && Xk < this.Jd && kk.set(Sk - ek, Xk, wk - Ck, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && ik + 1 >= Tk) {
                const Vk = this.flowerPatchPointGen.getClosestPoint(Sk, wk),
                  Yk = (0, Xk.A)(Vk, Sk, wk);
                if (Yk < this.maxPatchRadius) {
                  const Xk = this.flowerPatchRandom;
                  Xk.reseed(`${Vk[0]}${Vk[1]}${this.seed}flowerpatch`);
                  const dk = Math.floor(Xk.next() * this.totalFlowerPatchChance);
                  let uk = 0,
                    Kk = 0;
                  for (; uk <= dk;) uk += this.flowerInfos[Kk].patchChance, Kk++;
                  const Qk = this.flowerInfos[Kk - 1];
                  if (Yk < Qk.patchRadius && Gk.next() < Qk.insidePatchSpawnChance) {
                    const Xk = Qk.flower;
                    kk.set(Sk - ek, ik + 1 - Tk, wk - Ck, this.blockMetadata[Xk].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const Xk = this.cactusRandom;
              Xk.reseed(`${Sk}${wk}${this.seed}cactus`);
              const Gk = Xk.next();
              if (Gk < this.cactusChance) {
                const Vk = Math.floor(Xk.next() * (this.maxCactusHeight - 1)) + 1,
                  Yk = Math.min(ik + Vk + 1, Tk + this.Jd),
                  dk = Gk < this.cactusChance * (2 / 3);
                for (let Xk = Math.max(ik + 1, Tk); Xk < Yk; Xk++) kk.set(Sk - ek, Xk - Tk, wk - Ck, dk ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      67131: (kk, ek, Ck) => {
        Ck.d(ek, {
          c: () => Yk,
          e: () => Vk,
          h: () => Gk
        });
        var Xk = Ck(67042),
          Sk = Ck(67110),
          Tk = Ck(67023),
          wk = Ck(67135),
          ik = Ck(67139);

        function Gk(kk) {
          return new Xk.m([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${kk}GlobalHeightmapOffset`)
        }
        class Vk {
          constructor(kk) {
            this.globalHeightmap = kk
          }
          getNoWaterHeightmapVal(kk, ek, Ck) {
            const Xk = kk,
              Sk = ek;
            let Tk = 0;
            for (const {
                biome: ik,
                weight: Gk
              }
              of Ck) Tk += ik.getHeightmapVal(Xk, Sk) * Gk;
            const wk = this.globalHeightmap.getOctaves(Xk, Sk);
            return Math.floor(Tk) + Math.floor(wk)
          }
        }
        class Yk {
          constructor(kk, ek, Ck, Xk, Sk, Tk) {
            this.closestBiomesForChunk = kk, this.nearestFixedPrefabInfoForChunk = ek, this.noWaterHeightmapGenerator = Ck, this.heightmapPerturb = Xk, this.waterBodyGenerator = Sk, this.caveFree = Tk
          }
          generateAndSet(kk, ek, Ck) {
            const Xk = this.closestBiomesForChunk.getOrGenerate(kk, ek),
              Sk = Math.floor(this.heightmapPerturb.getOctaves(kk, ek)),
              wk = Math.floor(this.heightmapPerturb.getOctaves(kk + 200, ek + 778)),
              ik = this.waterBodyGenerator.columnMayHaveScatteredLakes(Xk, kk, ek),
              Gk = this.getWithWaterHeightmapVal(kk + Sk, ek + wk, Xk, ik);
            let {
              groundHeight: Vk,
              waterHeight: Yk,
              cavesAllowedBelowY: dk,
              isLake: uk
            } = Gk;
            const Kk = Xk[0].biome.carveGround(kk, ek, Vk);
            null !== Kk && (Vk = Kk, Yk = Tk.m, dk = Kk - Tk.d, uk = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(kk, ek, Sk, wk, Ck, Vk, Yk, dk, uk)
          }
          getWithWaterHeightmapVal(kk, ek, Ck, Xk) {
            const Sk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk, ek, Ck),
              {
                distFromWater: wk,
                waterRadius: ik,
                waterHeight: Gk,
                waterbedHeight: Vk,
                isLake: Yk,
                needOutsideWaterDist: dk
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(kk, ek, Xk);
            let uk = 0,
              Kk = Tk.m,
              Qk = Tk.k,
              Jk = 0;
            const Pk = ik + dk;
            if (wk <= Pk) {
              const kk = ik + 4,
                ek = Gk + 2;
              if (wk <= ik) {
                let kk = wk / ik;
                Yk ? (kk *= kk * kk, uk = Math.floor(Vk + (Gk - Vk) * kk - 2)) : (kk *= kk, uk = Math.floor(Vk + (Gk - Vk) * kk)), Kk = Gk, Jk = Yk ? 1 : 0;
                const ek = Ck[0].biome.waterKept;
                ek < 1 && (Kk = Vk + Math.floor((Gk - Vk) * ek), uk >= Kk && (Kk = Tk.m, Jk = Tk.g))
              } else if (wk <= kk) {
                const Ck = (wk - ik) / (kk - ik);
                uk = Gk + Math.ceil((ek - Gk) * Ck)
              } else {
                const Ck = (wk - kk) / (Pk - kk);
                uk = ek + Math.ceil((Sk - ek) * Ck)
              }
              Qk = uk - Tk.d
            } else uk = Sk;
            return {
              groundHeight: uk,
              waterHeight: Kk,
              cavesAllowedBelowY: Qk,
              isLake: Jk
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(kk, ek, Ck, Xk, ik, Gk, Vk, Yk, dk) {
            const uk = wk.d.smoothHeightmapForFixedPointPrefab(Math.round(kk + Ck / 4), Math.round(ek + Xk / 4), Gk, this.nearestFixedPrefabInfoForChunk);
            null !== uk && Vk > (Gk = uk) && (Vk = Tk.m, dk = 0), ik.set(kk, ek, Sk.h.GroundHeight, Gk), ik.set(kk, ek, Sk.h.WaterHeight, Vk), ik.set(kk, ek, Sk.h.CavesAllowedBelowY, Yk), ik.set(kk, ek, Sk.h.IsLake, dk), this.shouldCurtailCave(kk, ek, null !== uk) && ik.set(kk, ek, Sk.h.CavesAllowedBelowY, Gk - Tk.d)
          }
          shouldCurtailCave(kk, ek, Ck) {
            return Ck || (0, ik.g)(this.caveFree, kk, ek)
          }
        }
      },
      67034: (kk, ek, Ck) => {
        Ck.d(ek, {
          d: () => Yk
        });
        var Xk = Ck(67042),
          Sk = Ck(67051),
          Tk = Ck.n(Sk),
          wk = Ck(4174),
          ik = Ck(67094),
          Gk = Ck(67049);
        const Vk = new ik.b("point cells", 500, 6e4);
        class Yk {
          constructor(kk, ek, Ck, Xk, Sk, Tk, wk) {
            let ik = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Yk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              dk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = kk, this.seed = Sk, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Vk.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Gk.eb)(), console.assert(Number.isInteger(ek)), this.minDist = ek, this.variableDensitySettings = ik, this.customCellGap = dk, this.useJitteredGrid = Yk, this.gridSize = Math.floor(Math.sqrt(Tk * Math.pow(ek, 2))), Yk) {
              const kk = this.gridSize % ek;
              0 !== kk && (this.gridSize += ek - kk)
            } else {
              const kk = this.gridSize % wk;
              0 !== kk && (this.gridSize += wk - kk)
            }
            this.useIsPoint = Ck, this.useKthClosestPoint = Xk
          }
          assertReachableFromChunkCentre(kk, ek) {
            const Ck = kk / 2 + ek - 1;
            if (this.gridSize < Ck) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Ck} (chunkSize=${kk}, halfBox=${ek}). Points near chunk edges would be missed.`)
          }
          isPoint(kk, ek) {
            const Ck = this.getCellCoordFromGlobalCoord(kk, ek),
              {
                pointsSet: Xk
              } = this.getCell(Ck[0], Ck[1]);
            return !!Xk.has((0, ik.e)(kk, ek))
          }
          getClosestPoint(kk, ek) {
            const Ck = this.getCellCoordFromGlobalCoord(kk, ek),
              Sk = this.getCell(Ck[0], Ck[1]),
              Tk = this._getPointsSurroundingCell(Ck, Sk);
            let wk = [0, 0],
              ik = 1e4;
            for (const Gk of Tk) {
              const Ck = (0, Xk.H)(Gk, kk, ek);
              Ck < ik && (wk = Gk, ik = Ck)
            }
            return wk
          }
          getKClosestPointsWithWeights(kk, ek, Ck) {
            const Xk = this.getCellCoordFromGlobalCoord(kk, ek),
              Sk = this.getCell(Xk[0], Xk[1]);
            return this._getPointsSurroundingCell(Xk, Sk), this._getClosestPointsForGeneratedCell(Sk, kk, ek, Ck)
          }
          getPointsAroundPoint(kk, ek) {
            const Ck = this.getCellCoordFromGlobalCoord(kk, ek),
              Xk = this.getCell(Ck[0], Ck[1]);
            return this._getPointsSurroundingCell(Ck, Xk)
          }
          _getPointsSurroundingCell(kk, ek) {
            if (!ek.surroundingPoints) {
              const Tk = [...ek.points];
              for (let ek = kk[0] - 1; ek <= kk[0] + 1; ek++)
                for (let wk = kk[1] - 1; wk <= kk[1] + 1; wk++) Xk = ek, Sk = wk, ((Ck = kk)[0] !== Xk || Ck[1] !== Sk) && Tk.push(...this.getCell(ek, wk).points);
              ek.surroundingPoints = Tk
            }
            var Ck, Xk, Sk;
            return ek.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(kk, ek, Ck, Sk) {
            let Tk = [0, 0],
              wk = 1e5;
            for (const Vk of kk.surroundingPoints) {
              const kk = (0, Xk.H)(Vk, ek, Ck);
              kk < wk && (Tk = Vk, wk = kk)
            }
            const ik = [{
              pt: Tk,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Gk = Sk;
            for (let Vk = 0; Vk < kk.surroundingPoints.length; Vk++) {
              const Yk = kk.surroundingPoints[Vk];
              if (Yk[0] === Tk[0] && Yk[1] === Tk[1]) continue;
              const dk = (0, Xk.H)(Yk, ek, Ck) - wk;
              dk < Sk && (ik.push({
                pt: Yk,
                distDiffFromFirstPt: dk,
                weight: 0
              }), Gk += Sk - dk)
            }
            for (const Xk of ik) Xk.weight = (Sk - Xk.distDiffFromFirstPt) / Gk;
            return ik
          }
          getCellCoordFromGlobalCoord(kk, ek) {
            return this._tempCellCoord[0] = Math.floor(kk / this.gridSize), this._tempCellCoord[1] = Math.floor(ek / this.gridSize), this._tempCellCoord
          }
          getCell(kk, ek) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === kk && this.mostRecentlyAccessedCell.coord[1] === ek) return this.mostRecentlyAccessedCell;
            const Ck = this.cachedCells.get(kk, ek);
            if (Ck) return this.mostRecentlyAccessedCell = Ck, Ck;
            const {
              points: Xk,
              pointsSet: Sk
            } = this.generateRandomPointsForCell(kk, ek), Tk = {
              coord: [kk, ek],
              points: Xk,
              pointsSet: Sk,
              surroundingPoints: null
            };
            return this.cachedCells.set(kk, ek, Tk), this.mostRecentlyAccessedCell = Tk, Tk
          }
          generateRandomPointsForCell(kk, ek) {
            const Ck = kk * this.gridSize,
              Xk = ek * this.gridSize;
            let Sk;
            const Gk = this.useJitteredGrid ? null : this.poissonCell(kk, ek, Ck, Xk),
              Vk = null === Gk ? null : this.backendPoints(Gk, Ck, Xk);
            if (null !== Vk) {
              Sk = [];
              for (let kk = 0; kk + 1 < Vk.length; kk += 2) Sk.push([Vk[kk], Vk[kk + 1]])
            } else if (null !== Gk) {
              const kk = new wk.h(Gk.seed),
                ek = () => kk.next();
              let ik;
              const {
                shapeSize: Vk,
                variable: Yk
              } = Gk;
              ik = null === Yk ? new(Tk())({
                shape: [Vk, Vk],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, ek) : new(Tk())({
                shape: [Vk, Vk],
                minDistance: Yk.min,
                maxDistance: Yk.max,
                tries: 10,
                distanceFunction: kk => Yk.ki(kk[0], kk[1])
              }, ek);
              Sk = ik.fill().map((kk => [Math.floor(Ck + kk[0]), Math.floor(Xk + kk[1])]))
            } else {
              const Tk = new wk.h(`${kk}${ek}${this.seed}jitter`);
              Sk = [];
              const ik = Ck + this.gridSize,
                Gk = Xk + this.gridSize;
              for (let kk = Ck; kk < ik; kk += this.minDist)
                for (let ek = Xk; ek < Gk; ek += this.minDist) {
                  const Ck = kk + Math.floor(Tk.next() * this.minDist),
                    Xk = ek + Math.floor(Tk.next() * this.minDist);
                  Sk.push([Ck, Xk])
                }
            }
            let Yk;
            if (this.useIsPoint) {
              Yk = new Set;
              for (const kk of Sk) Yk.add((0, ik.e)(kk[0], kk[1]))
            }
            return {
              pointsSet: Yk,
              points: this.useKthClosestPoint ? Sk : null
            }
          }
          poissonCell(kk, ek, Ck, Xk) {
            const Sk = `${kk}${ek}${this.seed}pts`,
              Tk = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: Sk,
              shapeSize: Tk,
              variable: null
            };
            const {
              func: wk,
              min: ik,
              max: Gk
            } = this.variableDensitySettings, Vk = Gk - ik;
            return {
              seed: Sk,
              shapeSize: Tk,
              variable: {
                min: ik,
                max: Gk,
                ki: (kk, ek) => (wk([kk + Ck, ek + Xk]) - ik) / Vk
              }
            }
          }
          backendPoints(kk, ek, Ck) {
            let {
              seed: Xk,
              shapeSize: Sk,
              variable: Tk
            } = kk;
            const wk = this.backend;
            return null === wk ? null : null === Tk ? wk.poissonCell(Xk, ek, Ck, Sk, this.minDist) : wk.poissonCellVariable(Xk, ek, Ck, Sk, Tk.min, Tk.max, Tk.ki)
          }
        }
      },
      67155: (kk, ek, Ck) => {
        Ck.r(ek), Ck.d(ek, {
          WorldGenerator: () => fX
        });
        var Xk = Ck(67042),
          Sk = Ck(67034),
          Tk = Ck(67110),
          wk = Ck(67023),
          ik = Ck(43976),
          Gk = Ck(435),
          Vk = Ck(4174);
        class Yk {
          constructor(kk, ek, Ck, Xk) {
            this.Jd = kk, this.pointsGenerator = ek, this.seed = Xk, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Ck / this.Jd) + 1
          }
          getChunkCoordFromGlobalCoord(kk, ek) {
            return this.tempChunkCoord[0] = Math.floor(kk / this.Jd), this.tempChunkCoord[1] = Math.floor(ek / this.Jd), this.tempChunkCoord
          }
          getSurroundingFeatures(kk, ek) {
            const Ck = this.getChunkCoordFromGlobalCoord(kk, ek),
              Xk = [];
            for (let Sk = Ck[0] - this.chunkSearchRadius; Sk <= Ck[0] + this.chunkSearchRadius; Sk++)
              for (let kk = Ck[1] - this.chunkSearchRadius; kk <= Ck[1] + this.chunkSearchRadius; kk++) this.pointsGenerator.isPoint(Sk, kk) && Xk.push(this.getRandomPointInChunk(Sk, kk));
            return Xk
          }
          getRandomPointInChunk(kk, ek) {
            const Ck = kk * this.Jd,
              Xk = ek * this.Jd,
              Sk = new Vk.h(`${kk}|${ek}|${this.seed}`);
            return [Ck + Math.floor(Sk.next() * this.Jd), Xk + Math.floor(Sk.next() * this.Jd)]
          }
        }
        var dk = Ck(67094),
          uk = Ck(67049);
        class Kk {
          constructor(kk, ek, Ck, Xk) {
            this.numCaveTypes = kk, this.caveTypeToBlockIds = ek, this.caveTypePrioritization = Ck, this.Jd = Xk
          }
        }
        class Qk extends Kk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk), this.data = Sk
          }
          getOrGenerate(kk, ek, Ck, Xk) {
            return this.data.getOrGenerate(kk, ek, Ck, Xk)
          }
          viewJustInnerChunk() {
            return new Jk(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Jd, this.data.viewJustInnerChunk())
          }
        }
        class Jk extends Kk {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Ck, Xk), this.data = Sk
          }
          getOrGenerate(kk, ek, Ck, Xk) {
            return this.data.get(kk, ek, Ck, Xk)
          }
          int16DataAt(kk, ek) {
            var Ck, Xk, Sk;
            return null !== (Ck = null === (Xk = (Sk = this.data).int16DataAt) || void 0 === Xk ? void 0 : Xk.call(Sk, kk, ek)) && void 0 !== Ck ? Ck : null
          }
        }

        function Pk(kk) {
          const ek = kk.high - kk.low;
          return {
            low: kk.low,
            high: kk.high,
            midpoint: (kk.low + kk.high) / 2,
            width: ek,
            halfWidth: ek / 2
          }
        }
        const xk = new Float64Array(2 * Gk.A * Gk.A);
        class ck {
          constructor(kk, ek, Ck, Xk) {
            this.Jd = ek, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new lk(kk, ek, Ck, Xk), this.native = ek === Gk.A && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, uk.X)(kk) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(kk, ek, Ck, Xk) {
            for (let Sk = 0; Sk < Xk.numCaveTypes; Sk++) {
              const wk = Xk.getOrGenerate(kk, Ck, Sk, Tk.e.FloorY),
                ik = Xk.getOrGenerate(kk, Ck, Sk, Tk.e.CeilingY);
              if (wk <= ek && ek <= ik) return !0
            }
            return !1
          }
          static addCavesToChunk(kk, ek, Ck, Xk, Sk, ik) {
            const Gk = new Vk.h(`caveBlocks${ek}|${Ck}|${Xk}`);
            for (let Vk = ek; Vk < ek + ik.Jd; Vk++)
              for (let Yk = Xk; Yk < Xk + ik.Jd; Yk++) {
                const dk = Sk.get(Vk, Yk, Tk.h.GroundHeight);
                for (const Sk of ik.caveTypePrioritization) {
                  const uk = ik.getOrGenerate(Vk, Yk, Sk, Tk.e.FloorY);
                  if (uk === wk.l) continue;
                  const Kk = ik.getOrGenerate(Vk, Yk, Sk, Tk.e.CeilingY),
                    Qk = Math.min(Kk + 1, Ck + ik.Jd, dk + 1),
                    Jk = ik.caveTypeToBlockIds[Sk];
                  for (let Sk = Math.max(uk, Ck); Sk < Qk; Sk++) {
                    const Tk = "number" === typeof Jk ? Jk : Jk.sample(Gk);
                    kk.set(Vk - ek, Sk - Ck, Yk - Xk, Tk)
                  }
                }
              }
          }
          getCaveHeightmapVals(kk, ek, Ck) {
            const Sk = null === this.native ? null : ck.nativeChunk(this.native, kk, ek, Ck);
            if (null !== Sk) return this.getCaveHeightmapValsFromInner(kk, ek, Ck, Sk);
            const wk = new yk(this.caveMetadataForChunkCache, Ck, this.Jd),
              {
                numCaveTypes: ik,
                caveTypeToBlockId: Gk,
                caveTypePrioritization: Vk
              } = this.caveMetadataForChunkCache,
              Yk = Xk.e.create(this.Jd, [kk, ek], ik, Tk.e.NumFields, wk);
            return new Qk(ik, Gk, Vk, this.Jd, Yk)
          }
          getCaveHeightmapValsFromInner(kk, ek, Ck, Sk) {
            const wk = new yk(this.caveMetadataForChunkCache, Ck, this.Jd),
              {
                numCaveTypes: ik,
                caveTypeToBlockId: Gk,
                caveTypePrioritization: Vk
              } = this.caveMetadataForChunkCache,
              Yk = null === this.native ? wk : new Ak(this.native, Ck, wk),
              dk = Xk.e.fromInner(Sk, this.Jd, [kk, ek], ik, Tk.e.NumFields, Yk);
            return new Qk(ik, Gk, Vk, this.Jd, dk)
          }
          static nativeChunk(kk, ek, Ck, Xk) {
            const Sk = xk,
              wk = Gk.A * Gk.A;
            let ik = 0;
            for (let Vk = ek; Vk < ek + Gk.A; Vk++)
              for (let kk = Ck; kk < Ck + Gk.A; kk++) Sk[ik] = Xk.getOrGenerate(Vk, kk, Tk.h.GroundHeight), Sk[wk + ik] = Xk.getOrGenerate(Vk, kk, Tk.h.CavesAllowedBelowY), ik++;
            return kk.chunk(ek, Ck, Sk)
          }
        }
        class Ak {
          constructor(kk, ek, Ck) {
            this.native = kk, this.heightmapVals = ek, this.js = Ck
          }
          generateAndSet(kk, ek, Ck) {
            const Xk = this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight),
              Sk = this.heightmapVals.getOrGenerate(kk, ek, Tk.h.CavesAllowedBelowY),
              wk = this.native.column(kk, ek, Xk, Sk);
            if (null !== wk)
              for (let ik = 0; ik < 16; ik++) Ck.set(kk, ek, ik, Tk.e.FloorY, wk[2 * ik]), Ck.set(kk, ek, ik, Tk.e.CeilingY, wk[2 * ik + 1]);
            else this.js.generateAndSet(kk, ek, Ck)
          }
        }
        class yk {
          constructor(kk, ek, Ck) {
            if (this.caveMetadataForChunkCache = kk, this.heightmapVals = ek, this.caveGeneratorsPerChunk = [], Ck !== Gk.A) throw new Error(`Cave generation is not supported for chunk sizes other than ${Gk.A}`)
          }
          generateAndSet(kk, ek, Ck) {
            const Xk = (0, Gk.Q)(kk),
              Sk = (0, Gk.Q)(ek);
            this.getOrCreateCaveGeneratorForChunk(Xk, Sk).generateAndSet(kk, ek, Ck)
          }
          getOrCreateCaveGeneratorForChunk(kk, ek) {
            return void 0 === this.caveGeneratorsPerChunk[kk] && (this.caveGeneratorsPerChunk[kk] = []), void 0 === this.caveGeneratorsPerChunk[kk][ek] && (this.caveGeneratorsPerChunk[kk][ek] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(kk, ek, this.heightmapVals)), this.caveGeneratorsPerChunk[kk][ek]
          }
        }
        class Uk {
          constructor(kk, ek, Ck, Xk, Sk, Tk) {
            this.heightmapVals = kk, this.spaghettiCaveMetadataForChunk = ek, this.pitCaveMetadataForChunk = Ck, this.ravineCaveMetadataForChunk = Xk, this.sphereCaveMetadataForChunk = Sk, this.numCaveTypes = Tk
          }
          generateAndSet(kk, ek, Ck) {
            this.setDefaultCaves(kk, ek, Ck), this.generateAndSetSpaghettiCaves(kk, ek, Ck), this.generateAndSetPitCaves(kk, ek, Ck), this.generateAndSetRavineCaves(kk, ek, Ck), this.generateAndSetSphereCaves(kk, ek, Ck), this.removeCavesNearWater(kk, ek, Ck)
          }
          setDefaultCaves(kk, ek, Ck) {
            for (let Xk = 0; Xk < this.numCaveTypes; Xk++) Ck.set(kk, ek, Xk, Tk.e.FloorY, wk.l), Ck.set(kk, ek, Xk, Tk.e.CeilingY, wk.l)
          }
          generateAndSetSpaghettiCaves(kk, ek, Ck) {
            for (const Xk of this.spaghettiCaveMetadataForChunk) {
              const Sk = Xk.caveEdgeNoiseGenerator.getOctaves(kk, ek);
              if (Sk >= Uk.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const ik = Xk.caveHeightNoiseGenerator.getOctaves(kk, ek);
              if (ik === wk.b) continue;
              if (!(Xk.caveHeightThreshold.low < ik && ik < Xk.caveHeightThreshold.high)) continue;
              let Gk;
              {
                let kk = 1 - Math.abs(ik - Xk.caveHeightThreshold.midpoint) / Xk.caveHeightThreshold.halfWidth;
                kk = Math.min(Xk.caveHeightPercentageUpperBound, kk), Gk = Xk.caveHeightMax * kk
              }
              Sk > 0 && (Gk *= (Uk.SPAGHETTI_CAVE_EDGE_CUTOFF - Sk) / Uk.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Vk = Xk.caveXZPerturbNoiseGenerator.getOctaves(kk, ek),
                Yk = Xk.caveXZPerturbNoiseGenerator.getOctaves(kk + 980, ek - 370),
                dk = Xk.caveYPerturbNoiseGenerator.getOctaves(kk + Vk, ek + Yk),
                uk = Math.floor(Xk.caveCentreY + dk - Gk);
              let Kk = Math.floor(Xk.caveCentreY + dk + Gk);
              Kk + 1 === this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight) && Kk++, Ck.set(kk, ek, Xk.caveType, Tk.e.FloorY, uk), Ck.set(kk, ek, Xk.caveType, Tk.e.CeilingY, Kk)
            }
          }
          generateAndSetPitCaves(kk, ek, Ck) {
            for (const Xk of this.pitCaveMetadataForChunk) {
              const Sk = Xk.pitMinX,
                wk = Xk.pitMaxX,
                ik = Xk.pitMinZ,
                Gk = Xk.pitMaxZ;
              if (kk < Xk.reachMinX || kk > Xk.reachMaxX || ek < Xk.reachMinZ || ek > Xk.reachMaxZ) continue;
              const Vk = kk + Xk.pitXZPerturbNoiseGenerator.getOctaves(kk, ek),
                Yk = ek + Xk.pitXZPerturbNoiseGenerator.getOctaves(kk + 430, ek - 330);
              if (Vk < Sk || Vk > wk || Yk < ik || Yk > Gk) continue;
              const dk = null === Xk.pitHeightPerturbNoiseGenerator,
                uk = Xk.pitFloorYPerturbNoiseGenerator.getOctaves(kk, ek),
                Kk = dk ? 0 : Xk.pitHeightPerturbNoiseGenerator.getOctaves(kk, ek);
              let Qk = Xk.pitFloorY + uk,
                Jk = Xk.pitFloorY + Xk.pitHeight + Kk;
              const Pk = 4,
                xk = Math.min(Vk - Sk, wk - Vk),
                ck = Math.min(Yk - ik, Gk - Yk),
                Ak = Math.min(xk, ck);
              if (Ak < Pk) {
                const Ck = 1 - Ak / Pk;
                Qk += (5 + Xk.pitMidpointYPerturbNoiseGenerator.getOctaves(kk, ek)) * Ck, dk || (Jk -= (Jk - Qk) * Ck)
              }
              Qk = Math.floor(Qk), Jk = Math.floor(Jk), (dk || Jk + 1 === this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight)) && Jk++;
              let yk = Xk.caveType;
              null !== Xk.wallType && (xk <= .9 || ck <= .9) ? yk = Xk.wallType : Xk.pitCeilingThickness > 0 && (Jk -= Xk.pitCeilingThickness, Ck.set(kk, ek, Xk.ceilingType, Tk.e.FloorY, Jk), Ck.set(kk, ek, Xk.ceilingType, Tk.e.CeilingY, Jk + Xk.pitCeilingThickness)), Ck.set(kk, ek, yk, Tk.e.FloorY, Qk), Ck.set(kk, ek, yk, Tk.e.CeilingY, Jk)
            }
          }
          generateAndSetRavineCaves(kk, ek, Ck) {
            for (const Sk of this.ravineCaveMetadataForChunk) {
              const wk = Sk.ravineCentre,
                ik = Sk.ravineWidth,
                Gk = Sk.ravineLength,
                Vk = kk - wk[0],
                Yk = ek - wk[1];
              if (Vk * Vk + Yk * Yk > Sk.reachDistanceSquared) continue;
              if (Math.abs(Vk * Sk.axisNormalX + Yk * Sk.axisNormalZ) > Sk.reachFromAxis) continue;
              const dk = kk + Sk.ravineXZPerturbNoiseGenerator.getOctaves(kk, ek),
                uk = ek + Sk.ravineXZPerturbNoiseGenerator.getOctaves(kk + 430, ek - 330),
                Kk = (0, Xk.H)(wk, dk, uk);
              if (Kk > Gk) continue;
              const Qk = [dk, uk],
                Jk = wk,
                Pk = [wk[0] + Sk.ravineDirection[0], wk[1] + Sk.ravineDirection[1]],
                xk = (0, Xk.u)(Qk, Jk, Pk),
                ck = ik * (1 - Kk / Gk);
              if (xk > ck) continue;
              const Ak = Sk.ravineYPerturbNoiseGenerator.getOctaves(kk, ek);
              let yk = Sk.ravineFloorY + Ak,
                Uk = Sk.ravineFloorY + Sk.ravineHeight + Ak;
              const Rk = 3,
                lk = ck - xk;
              if (lk < Rk) {
                const kk = 1 - lk / Rk;
                yk += Sk.ravineHeight * kk
              }
              yk = Math.floor(yk), Uk = Math.floor(Uk), Uk + 1 === this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight) && Uk++, Ck.set(kk, ek, Sk.caveType, Tk.e.FloorY, yk), Ck.set(kk, ek, Sk.caveType, Tk.e.CeilingY, Uk)
            }
          }
          generateAndSetSphereCaves(kk, ek, Ck) {
            for (const Xk of this.sphereCaveMetadataForChunk) {
              const Sk = kk - Xk.sphereCentreX,
                wk = ek - Xk.sphereCentreZ;
              if (Sk * Sk + wk * wk > Xk.reachDistanceSquared) continue;
              const ik = kk + Xk.sphereXZPerturbNoiseGenerator.getOctaves(kk, ek),
                Gk = ek + Xk.sphereXZPerturbNoiseGenerator.getOctaves(kk + 430, ek - 330),
                Vk = Xk.sphereCentreX - ik,
                Yk = Xk.sphereCentreZ - Gk,
                dk = Vk * Vk + Yk * Yk;
              if (dk > Xk.sphereRadiusSquared) continue;
              const uk = Math.sqrt(Xk.sphereRadiusSquared - dk),
                Kk = Math.floor(Xk.sphereCentreY - uk);
              let Qk = Math.floor(Xk.sphereCentreY + uk);
              Qk + 1 === this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight) && Qk++, Ck.set(kk, ek, Xk.caveType, Tk.e.FloorY, Kk), Ck.set(kk, ek, Xk.caveType, Tk.e.CeilingY, Qk)
            }
          }
          removeCavesNearWater(kk, ek, Ck) {
            const Xk = this.heightmapVals.getOrGenerate(kk, ek, Tk.h.CavesAllowedBelowY);
            if (Xk !== wk.k)
              for (let Sk = 0; Sk < this.numCaveTypes; Sk++) {
                if (Ck.get(kk, ek, Sk, Tk.e.CeilingY) <= Xk) continue;
                Ck.get(kk, ek, Sk, Tk.e.FloorY) <= Xk ? Ck.set(kk, ek, Sk, Tk.e.CeilingY, Xk) : (Ck.set(kk, ek, Sk, Tk.e.FloorY, wk.l), Ck.set(kk, ek, Sk, Tk.e.CeilingY, wk.l))
              }
          }
        }
        Uk.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Rk = new dk.b("cave chunk metadata", 100, 6e4);
        class lk {
          constructor(kk, ek, Ck, Tk) {
            this.seed = kk, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Rk.partition();
            let wk = 0;
            const ik = [],
              dk = [];
            {
              const {
                spaghettiCaveMetadata: ek,
                nextCaveType: Ck
              } = function(kk, ek) {
                const Ck = {
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 210
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: 1.5,
                      frequency: 1 / 300
                    }, {
                      amplitude: .5,
                      frequency: 1 / 150
                    }, {
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.1,
                      high: .1
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 18
                    }, {
                      amplitude: 4,
                      frequency: 1 / 40
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 25,
                      frequency: 1 / 330
                    }, {
                      amplitude: 12,
                      frequency: 1 / 240
                    }],
                    caveHeightMax: 9,
                    caveHeightPercentageUpperBound: .5
                  },
                  Sk = [...[{
                    caveCentreYMin: -15,
                    count: 1
                  }, {
                    caveCentreYMin: -35,
                    count: 1
                  }, {
                    caveCentreYMin: -55,
                    count: 2
                  }, {
                    caveCentreYMin: -75,
                    count: 1
                  }, {
                    caveCentreYMin: -99,
                    count: 1
                  }].map((kk => ({
                    ...Ck,
                    ...kk
                  }))), {
                    count: 2,
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 210
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: 1.5,
                      frequency: 1 / 300
                    }, {
                      amplitude: .5,
                      frequency: 1 / 150
                    }, {
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.1,
                      high: .1
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 18
                    }, {
                      amplitude: 4,
                      frequency: 1 / 40
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 18,
                      frequency: 1 / 210
                    }, {
                      amplitude: 6,
                      frequency: 1 / 160
                    }],
                    caveHeightMax: 9,
                    caveHeightPercentageUpperBound: .5,
                    caveCentreYMin: -98
                  }, {
                    count: 2,
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 310
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.06,
                      high: .06
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 30
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 40,
                      frequency: 1 / 300
                    }, {
                      amplitude: 15,
                      frequency: 1 / 210
                    }],
                    caveHeightMax: 12,
                    caveHeightPercentageUpperBound: .5,
                    caveCentreYMin: -98
                  }],
                  Tk = [];
                for (let wk = 0; wk < Sk.length; wk++) {
                  const Ck = Sk[wk];
                  let ik = 0;
                  for (const kk of Ck.caveYPerturbNoiseParams) ik += kk.amplitude;
                  for (let Sk = 0; Sk < Ck.count; Sk++) Tk.push({
                    caveType: ek++,
                    caveEdgeNoiseGenerator: new Xk.m(Ck.caveEdgeNoiseParams, `${kk}CaveCutoff${wk}${Sk}`),
                    caveHeightNoiseGenerator: new Xk.n(Ck.caveHeightNoiseParams, Ck.caveHeightNoiseThresholdParams, `${kk}Cave${wk}${Sk}`),
                    caveHeightThreshold: Pk(Ck.caveHeightNoiseThresholdParams),
                    caveHeightMax: Ck.caveHeightMax,
                    caveHeightPercentageUpperBound: Ck.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new Xk.m(Ck.caveXZPerturbNoiseParams, `${kk}CaveHeightPerturb${wk}${Sk}`),
                    caveYPerturbNoiseGenerator: new Xk.m(Ck.caveYPerturbNoiseParams, `${kk}CaveHeightNoise${wk}${Sk}`),
                    caveCentreY: Ck.caveCentreYMin + ik
                  })
                }
                return {
                  spaghettiCaveMetadata: Tk,
                  nextCaveType: ek
                }
              }(kk, wk);
              this.spaghettiCaveMetadata = ek, wk = Ck
            } {
              const {
                pitCaveMetadata: uk,
                nextCaveType: Kk
              } = function(kk, ek, Ck, Tk, wk, ik, dk) {
                const uk = [{
                    count: 1,
                    pitXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }, {
                      amplitude: 10,
                      frequency: .01
                    }, {
                      amplitude: 29,
                      frequency: .002
                    }],
                    pitFloorYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    pitHeightPerturbNoiseParams: [{
                      amplitude: 3,
                      frequency: .1
                    }, {
                      amplitude: 10,
                      frequency: .02
                    }],
                    pitMidpointNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 3
                    }, {
                      amplitude: 2,
                      frequency: 1 / 7
                    }, {
                      amplitude: 2,
                      frequency: 1 / 15
                    }],
                    pitMinWidth: 15,
                    pitMaxWidth: 40,
                    pitMinFloorY: -99,
                    pitMaxFloorY: -25,
                    pitMinHeight: 25,
                    pitMaxHeight: 45,
                    fillBlockId: 0,
                    wallBlockIds: null,
                    ceilingParams: null,
                    numChunksBetweenPits: 5
                  }, {
                    count: 1,
                    priority: -1,
                    pitXZPerturbNoiseParams: [{
                      amplitude: 10,
                      frequency: .01
                    }],
                    pitFloorYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    pitHeightPerturbNoiseParams: null,
                    pitMidpointNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 3
                    }, {
                      amplitude: 2,
                      frequency: 1 / 7
                    }, {
                      amplitude: 2,
                      frequency: 1 / 15
                    }],
                    pitMinWidth: 10,
                    pitMaxWidth: 15,
                    pitMinFloorY: -99,
                    pitMaxFloorY: -10,
                    pitMinHeight: 7,
                    pitMaxHeight: 15,
                    fillBlockId: (0, Gk.H)(Tk, Ck),
                    wallBlockIds: new Vk.d([{
                      value: Ck.Stone.id,
                      weight: 3
                    }, {
                      value: Ck["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Ck.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  Kk = [];
                for (const Gk of uk) {
                  let Ck = 0;
                  for (const kk of Gk.pitXZPerturbNoiseParams) Ck += kk.amplitude;
                  for (let Tk = 0; Tk < Gk.count; Tk++) {
                    const Tk = Kk.length,
                      uk = new Xk.m(Gk.pitXZPerturbNoiseParams, `${kk}DistPitPerturb${Tk}`),
                      Qk = `${kk}PitGen${Tk}`,
                      Jk = new Sk.d("cavePit", Gk.numChunksBetweenPits, !0, !1, Qk, 100, ek),
                      Pk = new Yk(ek, Jk, Gk.pitMaxWidth + 2 * Ck, Qk);
                    console.assert(Pk.chunkSearchRadius <= Gk.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Pk.chunkSearchRadius} ${Gk.numChunksBetweenPits/2}`);
                    const xk = new Vk.i(Gk.pitMinWidth, Gk.pitMaxWidth),
                      ck = new Vk.i(Gk.pitMinFloorY, Gk.pitMaxFloorY),
                      Ak = new Vk.i(Gk.pitMinHeight, Gk.pitMaxHeight),
                      yk = new Xk.m(Gk.pitFloorYPerturbNoiseParams, `${kk}yPitPerturb${Tk}`);
                    let Uk = null;
                    null !== Gk.pitHeightPerturbNoiseParams && (Uk = new Xk.m(Gk.pitHeightPerturbNoiseParams, `${kk}heightPitPerturb${Tk}`));
                    const Rk = new Xk.m(Gk.pitMidpointNoiseParams, `${kk}edgesPitPerturb${Tk}`),
                      lk = wk++;
                    ik[lk] = Gk.fillBlockId;
                    let pk = null;
                    null !== Gk.wallBlockIds && (pk = wk++, ik[pk] = Gk.wallBlockIds);
                    let nk = null,
                      fk = null;
                    null !== Gk.ceilingParams && (nk = wk++, fk = new Vk.i(Gk.ceilingParams.minThickness, Gk.ceilingParams.maxThickness), ik[nk] = Gk.ceilingParams.blockIds), void 0 !== Gk.priority && (dk[lk] = Gk.priority, null !== pk && (dk[pk] = Gk.priority), null !== nk && (dk[nk] = Gk.priority)), Kk.push({
                      caveType: lk,
                      wallType: pk,
                      ceilingType: nk,
                      pitCeilingThicknessDistribution: fk,
                      pitPointGenerator: Pk,
                      pitXZPerturbNoiseGenerator: uk,
                      pitWidthDistribution: xk,
                      pitLengthDistribution: xk,
                      pitFloorYDistribution: ck,
                      pitHeightDistribution: Ak,
                      pitFloorYPerturbNoiseGenerator: yk,
                      pitHeightPerturbNoiseGenerator: Uk,
                      pitMidpointYPerturbNoiseGenerator: Rk
                    })
                  }
                }
                return {
                  pitCaveMetadata: Kk,
                  nextCaveType: wk
                }
              }(kk, ek, Ck, Tk, wk, ik, dk);
              this.pitCaveMetadata = uk, wk = Kk
            } {
              const {
                ravineCaveMetadata: Ck,
                nextCaveType: Tk
              } = function(kk, ek, Ck) {
                const Tk = {
                    count: 2,
                    ravineXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }, {
                      amplitude: 10,
                      frequency: .01
                    }, {
                      amplitude: 30,
                      frequency: .002
                    }],
                    ravineYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    ravineMinWidth: 10,
                    ravineMaxWidth: 15,
                    ravineMinLength: 50,
                    ravineMaxLength: 90,
                    ravineMinFloorY: -99,
                    ravineMaxFloorY: -5,
                    ravineMinHeight: 25,
                    ravineMaxHeight: 45,
                    numChunksBetweenRavines: 7
                  },
                  wk = [];
                for (let ik = 0; ik < Tk.count; ik++) {
                  const Gk = Tk,
                    dk = new Xk.m(Gk.ravineXZPerturbNoiseParams, `${kk}DistRavPerturb${ik}`);
                  let uk = 0;
                  for (const kk of Gk.ravineXZPerturbNoiseParams) uk += kk.amplitude;
                  const Kk = new Xk.m(Gk.ravineYPerturbNoiseParams, `${kk}yRavinePerturb${ik}`),
                    Qk = `${kk}RavineGen${ik}`,
                    Jk = new Sk.d("caveRav", Gk.numChunksBetweenRavines, !0, !1, Qk, 100, ek),
                    Pk = new Yk(ek, Jk, Math.max(Gk.ravineMaxLength, Gk.ravineMaxWidth) + 2 * uk, Qk);
                  console.assert(Pk.chunkSearchRadius <= Gk.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Pk.chunkSearchRadius} ${Gk.numChunksBetweenRavines/2}`);
                  const xk = new Vk.i(Gk.ravineMinWidth, Gk.ravineMaxWidth),
                    ck = new Vk.i(Gk.ravineMinLength, Gk.ravineMaxLength),
                    Ak = new Vk.i(Gk.ravineMinFloorY, Gk.ravineMaxFloorY, !0),
                    yk = new Vk.i(Gk.ravineMinHeight, Gk.ravineMaxHeight),
                    Uk = new Vk.m(-1, 1);
                  wk.push({
                    caveType: Ck++,
                    ravinePointGenerator: Pk,
                    ravineXZPerturbNoiseGenerator: dk,
                    ravineYPerturbNoiseGenerator: Kk,
                    ravineWidthDistribution: xk,
                    ravineLengthDistribution: ck,
                    ravineFloorYDistribution: Ak,
                    ravineHeightDistribution: yk,
                    ravineXZDirectionDistribution: Uk
                  })
                }
                return {
                  ravineCaveMetadata: wk,
                  nextCaveType: Ck
                }
              }(kk, ek, wk);
              this.ravineCaveMetadata = Ck, wk = Tk
            } {
              const {
                sphereCaveMetadata: Ck,
                nextCaveType: Tk
              } = function(kk, ek, Ck) {
                const Tk = {
                    count: 1,
                    sphereXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }],
                    sphereMinRadius: 6,
                    sphereMaxRadius: 20,
                    sphereMinCentreY: -79,
                    sphereMaxCentreY: 10,
                    numChunksBetweenSpheres: 4
                  },
                  wk = [];
                for (let ik = 0; ik < Tk.count; ik++) {
                  const Gk = Tk,
                    dk = new Xk.m(Gk.sphereXZPerturbNoiseParams, `${kk}DistSpherePerturb${ik}`);
                  let uk = 0;
                  for (const kk of Gk.sphereXZPerturbNoiseParams) uk += kk.amplitude;
                  const Kk = `${kk}SphereGen${ik}`,
                    Qk = new Sk.d("caveSph", Gk.numChunksBetweenSpheres, !0, !1, Kk, 100, ek),
                    Jk = new Yk(ek, Qk, 2 * (Gk.sphereMaxRadius + uk), Kk);
                  console.assert(Jk.chunkSearchRadius <= Gk.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Jk.chunkSearchRadius} ${Gk.numChunksBetweenSpheres/2}`);
                  const Pk = new Vk.i(Gk.sphereMinRadius, Gk.sphereMaxRadius, !0),
                    xk = new Vk.i(Gk.sphereMinCentreY, Gk.sphereMaxCentreY);
                  wk.push({
                    caveType: Ck,
                    spherePointGenerator: Jk,
                    sphereXZPerturbNoiseGenerator: dk,
                    sphereRadiusDistribution: Pk,
                    sphereCentreYDistribution: xk
                  })
                }
                return {
                  sphereCaveMetadata: wk,
                  nextCaveType: Ck
                }
              }(kk, ek, wk);
              this.sphereCaveMetadata = Ck, wk = Tk
            }
            this.numCaveTypes = wk;
            for (let Xk = 0; Xk < this.numCaveTypes; Xk++) void 0 === ik[Xk] && (ik[Xk] = 0), void 0 === dk[Xk] && (dk[Xk] = 0);
            this.caveTypeToBlockId = ik, this.caveTypePrioritization = dk.map(((kk, ek) => ({
              caveType: ek,
              priority: kk
            }))).sort(((kk, ek) => kk.priority - ek.priority)).map((kk => {
              let {
                caveType: ek
              } = kk;
              return ek
            }))
          }
          getOrCreateCaveGeneratorForChunk(kk, ek, Ck) {
            const Xk = this.getOrBuildCaveMetadataForChunk(kk, ek);
            return new Uk(Ck, Xk.spaghettiCaveMetadataForChunk, Xk.pitCaveMetadataForChunk, Xk.ravineCaveMetadataForChunk, Xk.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(kk, ek) {
            const Ck = this.perChunkCache.get(kk, ek);
            if (!(0, Gk.L)(Ck)) return Ck;
            const Xk = [(0, Gk.y)(kk), (0, Gk.y)(ek)],
              Sk = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(Xk),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(Xk),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(Xk)
              };
            return this.perChunkCache.set(kk, ek, Sk), Sk
          }
          buildPitCaveMetadataForChunk(kk) {
            const ek = [];
            for (let Sk = 0; Sk < this.pitCaveMetadata.length; Sk++) {
              const Tk = this.pitCaveMetadata[Sk],
                wk = Tk.pitPointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of wk) {
                var Ck, Xk;
                const wk = kk[0],
                  ik = kk[1],
                  Gk = new Vk.h(`pit${wk}|${ik}|${Sk}${this.seed}`),
                  Yk = Tk.pitWidthDistribution.sample(Gk) >> 1,
                  dk = Tk.pitLengthDistribution.sample(Gk) >> 1,
                  uk = wk - Yk,
                  Kk = wk + Yk,
                  Qk = ik - dk,
                  Jk = ik + dk,
                  Pk = Tk.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  xk = Tk.pitFloorYDistribution.sample(Gk),
                  ck = Tk.pitHeightDistribution.sample(Gk),
                  Ak = null !== (Ck = null === (Xk = Tk.pitCeilingThicknessDistribution) || void 0 === Xk ? void 0 : Xk.sample(Gk)) && void 0 !== Ck ? Ck : 0;
                ek.push({
                  caveType: Tk.caveType,
                  wallType: Tk.wallType,
                  ceilingType: Tk.ceilingType,
                  pitCeilingThickness: Ak,
                  pitMinX: uk,
                  pitMaxX: Kk,
                  pitMinZ: Qk,
                  pitMaxZ: Jk,
                  reachMinX: uk - Pk,
                  reachMaxX: Kk + Pk,
                  reachMinZ: Qk - Pk,
                  reachMaxZ: Jk + Pk,
                  pitFloorY: xk,
                  pitHeight: ck,
                  pitXZPerturbNoiseGenerator: Tk.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: Tk.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: Tk.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: Tk.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return ek
          }
          buildRavineCaveMetadataForChunk(kk) {
            const ek = [];
            for (let Ck = 0; Ck < this.ravineCaveMetadata.length; Ck++) {
              const Sk = this.ravineCaveMetadata[Ck],
                Tk = Sk.ravinePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of Tk) {
                const Tk = kk[0],
                  wk = kk[1],
                  ik = new Vk.h(`rav${Tk}|${wk}|${Ck}${this.seed}`),
                  Gk = Sk.ravineWidthDistribution.sample(ik),
                  Yk = Sk.ravineLengthDistribution.sample(ik),
                  dk = Sk.ravineFloorYDistribution.sample(ik),
                  uk = Sk.ravineHeightDistribution.sample(ik),
                  Kk = [Sk.ravineXZDirectionDistribution.sample(ik), Sk.ravineXZDirectionDistribution.sample(ik)];
                (0, Xk.D)(Kk);
                const Qk = Math.SQRT2 * Sk.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Jk = Yk + Qk,
                  Pk = Math.hypot(Kk[0], Kk[1]);
                ek.push({
                  caveType: Sk.caveType,
                  ravineCentre: kk,
                  ravineWidth: Gk,
                  ravineLength: Yk,
                  ravineFloorY: dk,
                  ravineHeight: uk,
                  ravineDirection: Kk,
                  reachDistanceSquared: Jk * Jk,
                  axisNormalX: -Kk[1] / Pk,
                  axisNormalZ: Kk[0] / Pk,
                  reachFromAxis: Math.max(Gk, 0) + Qk,
                  ravineXZPerturbNoiseGenerator: Sk.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: Sk.ravineYPerturbNoiseGenerator
                })
              }
            }
            return ek
          }
          buildSphereCaveMetadataForChunk(kk) {
            const ek = [];
            for (let Ck = 0; Ck < this.sphereCaveMetadata.length; Ck++) {
              const Xk = this.sphereCaveMetadata[Ck],
                Sk = Xk.spherePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of Sk) {
                const Sk = kk[0],
                  Tk = kk[1],
                  wk = new Vk.h(`sph${Sk}|${Tk}|${Ck}${this.seed}`),
                  ik = Xk.sphereRadiusDistribution.sample(wk),
                  Gk = ik * ik,
                  Yk = Xk.sphereCentreYDistribution.sample(wk),
                  dk = ik + Math.SQRT2 * Xk.sphereXZPerturbNoiseGenerator.maxMagnitude();
                ek.push({
                  caveType: Xk.caveType,
                  sphereRadiusSquared: Gk,
                  sphereCentreX: Sk,
                  sphereCentreY: Yk,
                  sphereCentreZ: Tk,
                  reachDistanceSquared: dk * dk,
                  sphereXZPerturbNoiseGenerator: Xk.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return ek
          }
        }
        var pk = Ck(405),
          nk = Ck(67117);
        class fk {
          constructor(kk) {
            this.itemMetadata = kk
          }
          getPossibleEnchantmentsForItem(kk) {
            var ek, Ck;
            if (!Object.hasOwn(this.itemMetadata, kk)) return [];
            const Xk = this.itemMetadata[kk].name;
            return null !== (ek = null !== (Ck = Zk[Xk]) && void 0 !== Ck ? Ck : Zk[Xk.slice(Xk.lastIndexOf(" ") + 1)]) && void 0 !== ek ? ek : []
          }
          chooseRandomEnchantmentAttributes(kk, ek, Ck, Xk) {
            const Sk = [...Ck],
              Tk = {
                enchantments: {},
                enchantmentTier: ek,
                id: Xk
              },
              wk = ak[ek];
            for (let Gk = 0; Gk < wk; Gk++) {
              var ik;
              if (0 === Sk.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: ek
              } = Tk, Ck = Sk[Math.floor(kk.next() * Sk.length)];
              ek[Ck] = (null !== (ik = ek[Ck]) && void 0 !== ik ? ik : 0) + 1, ek[Ck] >= qk && Sk.splice(Sk.indexOf(Ck), 1)
            }
            return Tk
          }
        }
        const Zk = {
            Sword: ["Damage", "Attack Speed", "Critical Damage"],
            Spear: ["Damage", "Attack Speed", "Critical Damage"],
            Dagger: ["Damage", "Attack Speed", "Critical Damage"],
            Mace: ["Damage", "Attack Speed", "Critical Damage"],
            Whip: ["Damage", "Attack Speed", "Critical Damage"],
            Helmet: ["Protection", "Health", "Health Regen"],
            Chestplate: ["Protection", "Health", "Health Regen"],
            Leggings: ["Protection", "Health", "Health Regen"],
            Boots: ["Protection", "Health", "Health Regen"],
            Gauntlets: ["Protection", "Health", "Health Regen"],
            Bow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Crossbow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Pickaxe: ["Break Speed", "Momentum", "Mining Yield", "Mining Aura"],
            Spade: ["Break Speed", "Momentum", "Digging Aura"],
            Axe: ["Break Speed", "Momentum", "Lumber Aura"],
            Hoe: ["Break Speed", "Momentum", "Farming Yield", "Farming Aura"],
            Glider: ["Firecracker Cooldown", "Firecracker Boost", "Gliding Speed"],
            "Knight Sword": ["Damage", "Attack Speed", "Critical Damage", "Horizontal Knockback"],
            "Moonstone Pickaxe": ["Break Speed", "Momentum"],
            Stick: ["Horizontal Knockback", "Vertical Knockback", "Damage"],
            "Fur Chestplate": ["Protection", "Health", "Health Regen", "Knockback Resist"],
            "Spiked Boots": ["Protection", "Health", "Health Regen", "Stomp Damage"]
          },
          ak = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          qk = 3;
        const bk = [0, 90, 180, 270],
          rk = /^(meta\|rot\d)\|([lrud]+)$/,
          Mk = "nesw",
          jk = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Lk = ["nx", "px", "ny", "py", "nz", "pz"],
          zk = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          hk = /^meta\|conn\|([a-z_]+)$/;

        function Dk(kk, ek, Ck) {
          const Xk = new Set(kk.split("_").map((kk => {
            const [Xk, Sk, Tk] = zk[Lk.indexOf(kk)];
            let [wk, ik] = [Xk, Tk];
            Ck && ([wk, ik] = [ik, wk]);
            for (let Ck = 0; Ck < ek; Ck++)[wk, ik] = [-ik, wk];
            return zk.findIndex((kk => kk[0] === wk && kk[1] === Sk && kk[2] === ik))
          })));
          return Lk.filter(((kk, ek) => Xk.has(ek))).join("_")
        }
        const Ek = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          sk = /(?:^| )Glass Pane$/,
          Ik = /^Patterned .+ Glass Pane$/,
          tk = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          Wk = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          Hk = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function vk(kk) {
          const ek = kk.split("_").filter((kk => !kk.endsWith("y")));
          return 2 !== ek.length ? void 0 : ek[0][0] === ek[1][0] ? "z" : "x"
        }
        const mk = function(kk) {
          const ek = new WeakMap;
          return (Ck, Xk) => {
            let Sk = ek.get(Ck);
            return void 0 === Sk && (Sk = kk(Ck, Xk), ek.set(Ck, Sk)), Sk
          }
        }((kk => new Ok(kk)));
        class Ok {
          constructor(kk) {
            this.blockMetadata = kk, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const ek = new Set(Object.keys(kk).map((ek => kk[ek].id)));
            ek.add(0), this.maxBlockId = Math.max(...ek)
          }
          static
          for (kk) {
            return mk(kk)
          }
          getBlockIdMapping(kk, ek) {
            const Ck = this.getBlockIdMappingKey(kk, ek);
            let Xk = this.blockIdMappings.get(Ck);
            return void 0 === Xk && bk.includes(kk) && (Xk = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, kk, ek), this.blockIdMappings.set(Ck, Xk)), Xk
          }
          turnBlockId(kk, ek, Ck) {
            return this.mapBlockId(this.blockMetadata[kk], ek, this.getRotationMapping(ek, Ck), Ck)
          }
          getBlockIdMappingKey(kk, ek) {
            return `r${kk}|m${Number(ek)}`
          }
          createBlockIdMapping(kk, ek, Ck, Xk) {
            const Sk = new Uint16Array(ek + 1),
              Tk = this.getRotationMapping(Ck, Xk);
            for (const wk in kk) {
              const ek = kk[wk];
              Sk[ek.id] = this.mapBlockId(ek, Ck, Tk, Xk)
            }
            return Sk
          }
          getRotationMapping(kk, ek) {
            const Ck = Math.round(kk / 90),
              Xk = new Uint8Array(4);
            for (let Sk = 0; Sk < 4; Sk++) Xk[Sk] = (4 + Sk - Ck) % 4;
            if (ek) {
              let kk = Xk[0];
              Xk[0] = Xk[1], Xk[1] = kk, kk = Xk[2], Xk[2] = Xk[3], Xk[3] = kk
            }
            return Xk
          }
          mapBlockId(kk, ek, Ck, Xk) {
            var Sk, Tk, wk, ik;
            const {
              blockMetadata: Gk
            } = this, Vk = Math.round(ek / 90), {
              id: Yk,
              meta: dk
            } = kk, {
              rot: uk,
              rootName: Kk,
              metaStr: Qk
            } = dk;
            let Jk;
            const [, Pk, xk] = null !== (Sk = jk.exec(Qk)) && void 0 !== Sk ? Sk : [], ck = !0 === (null === (Tk = Gk[Kk]) || void 0 === Tk ? void 0 : Tk.connectedTexture) ? null === (wk = hk.exec(Qk)) || void 0 === wk ? void 0 : wk[1] : void 0, Ak = !0 === (null === (ik = Gk[Kk]) || void 0 === ik ? void 0 : ik.connectedTexture) ? Ek.exec(Qk) : null;
            if (null !== Ak) {
              var yk, Uk, Rk;
              const [, kk, Sk] = Ak, Tk = `${Kk}|${kk}`, wk = Gk[Kk], ik = null !== (yk = Gk[Tk]) && void 0 !== yk ? yk : wk.rootMetaDesc === Tk ? wk : void 0, dk = void 0 === ik ? void 0 : Gk[this.mapBlockId(ik, ek, Ck, Xk)], uk = null === dk || void 0 === dk ? void 0 : dk.name;
              Jk = null !== (Uk = null === (Rk = Gk[`${void 0===uk||uk.includes("|meta|")?uk:`${uk}|meta|rot1`}|conn|${Dk(Sk,Vk,Xk)}`]) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== Uk ? Uk : Yk
            } else if (sk.test(Kk)) {
              var lk, pk;
              Jk = null !== (lk = null === (pk = Gk[function(kk, ek, Ck, Xk) {
                var Sk, Tk;
                const wk = kk => (Number(Xk) + Ck) % 2 === 0 ? kk : "x" === kk ? "z" : "x",
                  [, ik, Gk] = null !== (Sk = Wk.exec(ek)) && void 0 !== Sk ? Sk : [];
                if (void 0 !== ik) {
                  const ek = Dk(ik, Ck, Xk),
                    Sk = null !== Gk && void 0 !== Gk ? Gk : vk(ik),
                    Tk = Sk && wk(Sk);
                  return `${kk}|meta|arms|${ek}${Tk===vk(ek)?"":`|${Tk}`}`
                }
                const [, Vk = "z", Yk] = null !== (Tk = tk.exec(ek)) && void 0 !== Tk ? Tk : [], dk = wk(Vk);
                if (Ik.test(kk)) return "z" === dk ? kk : `${kk}|meta|x`;
                const uk = null !== Yk && void 0 !== Yk ? Yk : Hk[Vk],
                  Kk = "none" === uk ? "" : Dk(uk, Ck, Xk);
                return "z" === dk && Kk === Hk.z ? kk : `${kk}|meta|${dk}|${""===Kk?"none":Kk}`
              }(Kk, Qk, Vk, Xk)]) || void 0 === pk ? void 0 : pk.id) && void 0 !== lk ? lk : Yk
            } else if (void 0 !== ck) {
              var nk, fk;
              Jk = null !== (nk = null === (fk = Gk[`${Kk}|meta|conn|${Dk(ck,Vk,Xk)}`]) || void 0 === fk ? void 0 : fk.id) && void 0 !== nk ? nk : Yk
            } else if (void 0 !== Pk) {
              var Zk, ak;
              Jk = null !== (Zk = null === (ak = Gk[`${Kk}|meta|${[Mk.split("").filter(((kk,ek)=>Pk.split("").some((kk=>{const Ck=Mk.indexOf(kk);return((Xk?3-Ck:Ck)+Vk)%4===ek})))).join(""),xk].filter(Boolean).join("|")}`]) || void 0 === ak ? void 0 : ak.id) && void 0 !== Zk ? Zk : Yk
            } else if (null === uk) Jk = Yk;
            else {
              var qk, bk, Lk;
              const kk = Ck[uk - 1] + 1;
              let ek = Qk.replace(`rot${uk}`, `rot${kk}`);
              Xk && dk.stairsCorner && (ek = ek.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), Xk && "Chest" === Kk && (ek = ek.replace(/\|(left|right)$/, ((kk, ek) => "left" === ek ? "|right" : "|left"))), Xk && "door" === (null === (qk = Gk[Kk]) || void 0 === qk ? void 0 : qk.model) && (ek = ek.endsWith("|right") ? ek.slice(0, -6) : `${ek}|right`);
              const Sk = rk.exec(ek);
              if (Xk && null !== Sk) {
                const kk = "lrud".split("").filter((kk => Sk[2].includes("l" === kk ? "r" : "r" === kk ? "l" : kk)));
                ek = `${Sk[1]}|${kk.join("")}`
              }
              const Tk = `${Kk}|${ek}`;
              if (Jk = null !== (bk = null === (Lk = Gk[Tk]) || void 0 === Lk ? void 0 : Lk.id) && void 0 !== bk ? bk : null, null === Jk) {
                const kk = Gk[Kk];
                Jk = kk.rootMetaDesc === Tk ? kk.id : Yk
              }
            }
            return Jk
          }
        }
        var gk = Ck(67001),
          Nk = Ck.n(gk);
        let Bk = (kk, ek, Ck) => {
            let Xk = (2 << Math.log(kk.length - 1) / Math.LN2) - 1,
              Sk = -~(1.6 * Xk * ek / kk.length);
            return function() {
              let Tk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ek,
                wk = "";
              for (;;) {
                let ek = Ck(Sk),
                  ik = 0 | Sk;
                for (; ik--;)
                  if (wk += kk[ek[ik] & Xk] || "", wk.length === Tk) return wk
              }
            }
          },
          Fk = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var ke = Ck(67135),
          ee = Ck(67031),
          Ce = Ck(67148);
        const Xe = [0, -1, 0],
          Se = [0, 1, 0],
          oe = [-1, 0, 0],
          Te = [1, 0, 0],
          we = [0, 0, -1],
          ie = [0, 0, 1];

        function Ge(kk, ek) {
          const {
            Re: Ck,
            ae: Xk,
            shallowClusterY: Sk,
            deepClusterY: Tk
          } = kk;
          if (void 0 === Xk || void 0 === Sk || void 0 === Tk) return Ck;
          return Ck + (Xk - Ck) * Math.max(0, Math.min(1, (Sk - ek) / (Sk - Tk)))
        }

        function Ve(kk, ek, Ck) {
          const Xk = [];
          return Ck.Ae && Xk.push({
            offset: Xe,
            Ei: kk[ek].id
          }), Ck.ye && Xk.push({
            offset: oe,
            Ei: kk[`${ek}|meta|rot2|side`].id
          }, {
            offset: Te,
            Ei: kk[`${ek}|meta|rot4|side`].id
          }, {
            offset: we,
            Ei: kk[`${ek}|meta|rot1|side`].id
          }, {
            offset: ie,
            Ei: kk[`${ek}|meta|rot3|side`].id
          }), Ck.Ue && Xk.push({
            offset: Se,
            Ei: kk[`${ek}|meta|rot1|top`].id
          }), Xk
        }

        function Ye(kk, ek) {
          return null === ek ? function(kk) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Ve(kk, "Crystal", {
                Ae: !0,
                ye: !0,
                Ue: !0
              }),
              clusterBoxSize: 4,
              pe: .8,
              ne: 0,
              Re: .12,
              ae: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Ve(kk, "Glowing Mushroom", {
                Ae: !0,
                ye: !0,
                Ue: !1
              }),
              clusterBoxSize: 4,
              pe: .7,
              ne: 2,
              Re: .58
            }]
          }(kk) : ek.map((ek => function(kk, ek) {
            const Ck = ek.fe;
            return {
              seedPrefix: ek.blockName,
              anchorOptions: Ve(kk, ek.blockName, {
                Ae: ek.Ae,
                ye: ek.ye,
                Ue: ek.Ue
              }),
              clusterBoxSize: 4,
              pe: ek.pe,
              ne: ek.ne,
              Re: ek.Re,
              ae: null === Ck || void 0 === Ck ? void 0 : Ck.ae,
              shallowClusterY: null === Ck || void 0 === Ck ? void 0 : Ck.qe,
              deepClusterY: null === Ck || void 0 === Ck ? void 0 : Ck.Me
            }
          }(kk, ek)))
        }

        function de(kk, ek, Ck, Xk, Sk) {
          for (let ik = 0; ik < Ck.numCaveTypes; ik++) {
            if (Xk && 0 !== Ck.caveTypeToBlockIds[ik]) continue;
            const Gk = Ck.getOrGenerate(kk, ek, ik, Tk.e.FloorY);
            if (Gk === wk.l) continue;
            Ke(Sk, Gk, Ck.getOrGenerate(kk, ek, ik, Tk.e.CeilingY))
          }
        }

        function ue(kk, ek, Ck, Xk) {
          const Sk = [];
          return de(kk, ek, Ck, Xk, Sk), Sk
        }

        function Ke(kk, ek, Ck) {
          let Xk = 0;
          for (; Xk < kk.length;) {
            const Sk = kk[Xk];
            if (ek > Sk.ceilingY) break;
            Ck < Sk.floorY ? Xk++ : (ek = Math.min(Sk.floorY, ek), Ck = Math.max(Sk.ceilingY, Ck), kk.splice(Xk, 1))
          }
          kk.splice(Xk, 0, {
            floorY: ek,
            ceilingY: Ck
          })
        }
        class Qe {
          constructor(kk) {
            this.caveHeightmapVals = kk
          }
          generate(kk, ek) {
            return ue(kk, ek, this.caveHeightmapVals, !1)
          }
        }
        class Je {
          constructor(kk, ek, Ck, Xk) {
            this.caveHeightmapVals = kk, this.heightmapVals = ek, this.surfaceMargin = Ck, this.minCaveHeight = Xk
          }
          generate(kk, ek) {
            const Ck = ue(kk, ek, this.caveHeightmapVals, !0);
            if (0 === Ck.length) return Ck;
            const Xk = this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: Sk
              } = this,
              wk = [];
            for (const Tk of Ck) {
              const kk = Math.min(Tk.ceilingY, Xk);
              kk - Tk.floorY + 1 < Sk || wk.push(kk === Tk.ceilingY ? Tk : {
                floorY: Tk.floorY,
                ceilingY: kk
              })
            }
            return wk
          }
        }
        class Pe {
          constructor(kk, ek, Ck, Sk) {
            this.heightmapVals = kk, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Xk.q(new Qe(ek)), this.decoratableCavesCache = new Xk.q(new Je(ek, kk, Ck, Sk))
          }
          getAllCaves(kk, ek) {
            return this.allCavesCache.getOrGenerate(kk, ek)
          }
          getGroundHeight(kk, ek) {
            return this.heightmapVals.getOrGenerate(kk, ek, Tk.h.GroundHeight)
          }
          getDecoratableCaves(kk, ek) {
            return this.decoratableCavesCache.getOrGenerate(kk, ek)
          }
        }

        function xe(kk, ek, Ck, Xk) {
          if (ek > Xk.getGroundHeight(kk, Ck)) return !1;
          const Sk = Xk.getAllCaves(kk, Ck);
          for (const Tk of Sk)
            if (ek >= Tk.floorY && ek <= Tk.ceilingY) return !1;
          return !0
        }

        function ce(kk, ek, Ck, Xk, Sk, Tk) {
          let wk = null;
          const ik = [];
          for (const Gk of Xk) {
            xe(kk + Gk.offset[0], ek + Gk.offset[1], Ck + Gk.offset[2], Tk) && (Gk.offset === Xe ? wk = Gk : ik.push(Gk))
          }
          return null !== wk ? wk : 0 === ik.length ? null : ik[Math.floor(Sk * ik.length)]
        }
        class Ae {
          constructor(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.Jd = ek, this.seed = Ck, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const Tk = Ye(kk, Xk);
            let wk = 0,
              ik = 0;
            for (const Sk of Tk) {
              var Gk;
              if (!Number.isInteger(Sk.clusterBoxSize) || Sk.clusterBoxSize < 2 || Sk.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Sk.seedPrefix}" has invalid clusterBoxSize (${Sk.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const kk = Sk.clusterBoxSize >> 1;
              kk > wk && (wk = kk), ik += Math.max(Sk.Re, null !== (Gk = Sk.ae) && void 0 !== Gk ? Gk : Sk.Re)
            }
            if (ik > 1) throw new Error(`Cave decoration cluster chances sum to ${ik} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new Sk.d("caveDeco", 10, !1, !0, Ck, 4, ek, null, !0), this.pointsGen.assertReachableFromChunkCentre(ek, wk), this.configs = Tk, this.maxHalfBox = wk
          }
          getDecorationsForChunkColumn(kk, ek, Ck, Xk) {
            const Sk = [],
              Tk = this.Jd,
              wk = kk + Tk,
              ik = ek + Tk,
              Gk = new Pe(Ck, Xk, 4, 3),
              Vk = kk + (Tk >> 1),
              Yk = ek + (Tk >> 1),
              dk = this.pointsGen.getPointsAroundPoint(Vk, Yk),
              uk = this.maxHalfBox;
            for (const Kk of dk) {
              const Ck = Kk[0],
                Xk = Kk[1];
              Ck + uk <= kk || Ck - uk >= wk || Xk + uk <= ek || Xk - uk >= ik || this.collectClusterPlacements(Ck, Xk, kk, wk, ek, ik, Gk, Sk)
            }
            return Sk
          }
          static addCaveDecorationsToChunk(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = Ck + Sk;
            for (const ik of Tk) ik.y >= Ck && ik.y < wk && kk.set(ik.x - ek, ik.y - Ck, ik.z - Xk, ik.Ei)
          }
          collectClusterPlacements(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
            const Gk = wk.getDecoratableCaves(kk, ek);
            if (0 === Gk.length) return;
            const Yk = new Vk.h(`${this.seed}|${kk}|${ek}|cluster`),
              dk = Yk.next(),
              uk = Yk.next(),
              Kk = Yk.next(),
              Qk = Gk[Math.floor(dk * Gk.length)],
              Jk = Qk.floorY + Math.floor(uk * (Qk.ceilingY - Qk.floorY + 1));
            let Pk = 0,
              xk = null;
            for (const Vk of this.configs)
              if (Pk += Ge(Vk, Jk), Kk < Pk) {
                xk = Vk;
                break
              } if (null === xk) return;
            const ck = [];
            if (this.scatterClusterCells(kk, Jk, ek, xk, wk, Yk, ck), !(ck.length < xk.ne))
              for (const Vk of ck) Vk.x >= Ck && Vk.x < Xk && Vk.z >= Sk && Vk.z < Tk && ik.push(Vk)
          }
          scatterClusterCells(kk, ek, Ck, Xk, Sk, Tk, wk) {
            const {
              clusterBoxSize: ik,
              pe: Gk,
              anchorOptions: Vk
            } = Xk, Yk = ik >> 1, dk = kk - Yk, uk = ek - Yk, Kk = Ck - Yk;
            for (let Qk = 0; Qk < Yk; Qk++)
              for (let kk = 0; kk < Yk; kk++)
                for (let ek = 0; ek < Yk; ek++) {
                  const Ck = Tk.next(),
                    Xk = Tk.next(),
                    ik = Tk.next();
                  if (Ck >= Gk) continue;
                  const Yk = Math.floor(8 * Xk),
                    Jk = dk + 2 * Qk + (1 & Yk),
                    Pk = uk + 2 * kk + (Yk >> 1 & 1),
                    xk = Kk + 2 * ek + (Yk >> 2 & 1);
                  if (!ye(Jk, Pk, xk, Sk)) continue;
                  const ck = ce(Jk, Pk, xk, Vk, ik, Sk);
                  null !== ck && wk.push({
                    x: Jk,
                    y: Pk,
                    z: xk,
                    Ei: ck.Ei
                  })
                }
          }
        }

        function ye(kk, ek, Ck, Xk) {
          const Sk = Xk.getDecoratableCaves(kk, Ck);
          for (const Tk of Sk)
            if (ek >= Tk.floorY && ek <= Tk.ceilingY) return !0;
          return !1
        }
        var Ue = Ck(67105),
          Re = Ck(67026);
        const le = [{
          blockName: "Moonstone Ore",
          radius: 2,
          te: 40,
          Ye: -85,
          de: -85,
          He: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          te: 13,
          Ye: -100,
          de: -85,
          He: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          te: 10,
          Ye: -100,
          de: -75,
          He: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          te: 5,
          Ye: -80,
          de: 15,
          He: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          te: 4,
          Ye: -60,
          de: 40,
          He: .5
        }];
        class pe {
          constructor(kk, ek, Ck, Xk) {
            this.seed = ek, this.Jd = Ck, this.se = void 0, this.se = Xk.map((Xk => {
              const Tk = new Sk.d("ore", Xk.te, !1, !0, `${ek}${Xk.blockName}`, 20, Ck, null, !0);
              return Tk.assertReachableFromChunkCentre(Ck, Xk.radius), {
                Ei: (0, Gk.H)(Xk.blockName, kk),
                radius: Xk.radius,
                te: Xk.te,
                Ye: Xk.Ye,
                de: Xk.de,
                He: Xk.He,
                pointGenerator: Tk
              }
            }))
          }
          getOreBlocksForChunk(kk, ek) {
            const Ck = [],
              Sk = new Vk.h(`${kk}${ek}${this.seed}oreExists`);
            for (const Tk of this.se) {
              const wk = Tk.pointGenerator.getPointsAroundPoint(kk + this.Jd / 2, ek + this.Jd / 2),
                ik = kk + this.Jd + Tk.radius,
                Gk = kk - Tk.radius - 1,
                Yk = ek + this.Jd + Tk.radius,
                dk = ek - Tk.radius - 1;
              for (const uk of wk) {
                if (uk[0] >= ik || uk[0] <= Gk || uk[1] >= Yk || uk[1] <= dk) continue;
                const wk = new Vk.h(`${uk[0]}${uk[1]}${this.seed}ore`),
                  Kk = Math.floor(wk.next() * (Tk.de + 1 - Tk.Ye)) + Tk.Ye,
                  Qk = Math.max(kk, uk[0] - Tk.radius),
                  Jk = Math.min(kk + this.Jd - 1, uk[0] + Tk.radius),
                  Pk = Math.max(ek, uk[1] - Tk.radius),
                  xk = Math.min(ek + this.Jd - 1, uk[1] + Tk.radius);
                for (let kk = Qk; kk <= Jk; kk++)
                  for (let ek = Pk; ek <= xk; ek++) {
                    (0, Xk.A)(uk, kk, ek) > Tk.radius || (Sk.next() >= Tk.He || Ck.push(kk, Kk, ek, Tk.Ei))
                  }
              }
            }
            return new Int32Array(Ck)
          }
          addOresToChunk(kk, ek, Ck, Xk, Sk, wk, ik) {
            const Gk = Ck + this.Jd,
              Vk = ik.length;
            for (let Yk = 0; Yk < Vk; Yk += 4) {
              const Vk = ik[Yk + 1];
              if (Vk < Ck || Vk >= Gk) continue;
              const dk = ik[Yk],
                uk = ik[Yk + 2];
              if (Vk < wk.get(dk, uk, Tk.h.GroundHeight) - Sk) {
                const Sk = ik[Yk + 3];
                kk.set(dk - ek, Vk - Ck, uk - Xk, Sk)
              }
            }
          }
        }
        class ne {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(kk, ek, Ck, Xk) {
            return this.blocks.push(kk, this.startY + ek, Ck, Xk), Xk
          }
        }
        class fe {
          constructor(kk, ek, Ck, Xk) {
            this.Jd = kk, this.biomeSelector = ek, this.seed = Ck, this.random = new Vk.h(""), this.lilyPadId = void 0, this.lilyPadId = Xk["Lily Pad"].id
          }
          getInfoForChunkColumn(kk, ek, Ck, Xk, Sk, ik) {
            const Gk = [],
              Vk = [],
              Yk = [],
              dk = new ne;
            let uk = 1 / 0,
              Kk = -1 / 0,
              Qk = !1;
            for (let Jk = kk; Jk < kk + this.Jd; Jk++)
              for (let Pk = ek; Pk < ek + this.Jd; Pk++) {
                const xk = this.biomeSelector.getBiomeFromId(Sk.biomeIds.get(Jk, Pk)),
                  Ak = Ck.getOrGenerate(Jk, Pk, Tk.h.GroundHeight),
                  yk = Ck.getOrGenerate(Jk, Pk, Tk.h.WaterHeight);
                uk = Math.min(uk, Ak), Kk = Math.max(Kk, Ak);
                const Uk = Jk - kk,
                  Rk = Pk - ek;
                if (yk !== wk.m) {
                  Qk = !0, Ak < yk && Gk.push(Uk, Rk, Ak + 1, yk, xk.topwaterBlockType), xk.hasScatteredLakes && 1 === Ck.getOrGenerate(Jk, Pk, Tk.h.IsLake) && (this.random.reseed(`${Jk}|${Pk}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Jk, Pk, Ck) && Yk.push(Uk, yk + 1, Rk, this.lilyPadId));
                  continue
                }
                let lk = xk.floraGenerator;
                if (xk.hasScatteredLakes && this.isBesideLake(Jk, Pk, Ck) && (this.random.reseed(`${Jk}|${Pk}|${this.seed}oasisShore`), this.random.next() < .85 && (Vk.push(Uk, Ak, Rk), lk = this.biomeSelector.baseBiome.floraGenerator)), !ck.isInCave(Jk, Ak, Pk, Xk) && !ke.d.isWithinFixedPointPrefab(Jk, Pk, ik))
                  for (let Ck = Ak + 1; Ck <= Ak + xk.maxFloraHeight; Ck += this.Jd) dk.startY = Ck, lk.addBiomeFloraToColumn(dk, kk, ek, Jk, Ck, Pk, Ak)
              }
            return {
              minTerrainHeight: uk,
              maxTerrainHeight: Kk,
              hasWater: Qk,
              water: new Int32Array(Gk),
              banks: new Int32Array(Vk),
              flora: new Int32Array(dk.blocks),
              lilyPads: new Int32Array(Yk)
            }
          }
          static hasFloraAt(kk, ek, Ck, Xk) {
            let {
              flora: Sk
            } = kk;
            for (let Tk = 0; Tk < Sk.length; Tk += 4)
              if (Sk[Tk] === ek && Sk[Tk + 2] === Ck && Xk.has(Sk[Tk + 3])) return !0;
            return !1
          }
          isInsideWater(kk, ek, Ck) {
            return Ck.getOrGenerate(kk + 1, ek, Tk.h.WaterHeight) !== wk.m && Ck.getOrGenerate(kk - 1, ek, Tk.h.WaterHeight) !== wk.m && Ck.getOrGenerate(kk, ek + 1, Tk.h.WaterHeight) !== wk.m && Ck.getOrGenerate(kk, ek - 1, Tk.h.WaterHeight) !== wk.m
          }
          isBesideLake(kk, ek, Ck) {
            return this.isLakeWater(kk + 1, ek, Ck) || this.isLakeWater(kk - 1, ek, Ck) || this.isLakeWater(kk, ek + 1, Ck) || this.isLakeWater(kk, ek - 1, Ck)
          }
          isLakeWater(kk, ek, Ck) {
            return Ck.getOrGenerate(kk, ek, Tk.h.WaterHeight) !== wk.m && 1 === Ck.getOrGenerate(kk, ek, Tk.h.IsLake)
          }
        }
        const Ze = 32,
          ae = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function qe(kk) {
          return 65535 & kk
        }

        function be(kk, ek, Ck) {
          return "object" === typeof kk && null !== kk && kk.constructor === ek && Ck.every((Ck => kk[Ck] === ek.prototype[Ck]))
        }

        function re(kk) {
          return 0 | kk
        }

        function Me(kk) {
          const ek = [];
          for (const Ck of kk) {
            const kk = (0, ee.c)(Ck);
            if (null === kk) return null;
            ek.push(kk)
          }
          return ek
        }

        function je(kk) {
          if (!be(kk, Sk.d, ae)) return null;
          const ek = kk,
            Ck = (0, ee.c)(ek.gridSize),
            Xk = (0, ee.c)(ek.minDist);
          return ek.useJitteredGrid && ek.useKthClosestPoint && "string" === typeof ek.seed && null !== Ck && null !== Xk ? {
            seed: ek.seed,
            gridSize: Ck,
            minDistance: Xk
          } : null
        }

        function Le(kk) {
          const ek = [];
          for (const dk of kk.anchorOptions) {
            const kk = Me([dk.offset[0], dk.offset[1], dk.offset[2], dk.Ei]);
            if (null === kk) return null;
            const [Ck, Xk, Sk, Tk] = kk;
            ek.push({
              offset: [Ck, Xk, Sk],
              Ei: Tk,
              below: dk.offset === Xe
            })
          }
          const Ck = Me([kk.clusterBoxSize, kk.pe, kk.ne, kk.Re]);
          if (null === Ck) return null;
          const [Xk, Sk, Tk, wk] = Ck, {
            ae: ik,
            shallowClusterY: Gk,
            deepClusterY: Vk
          } = kk;
          let Yk = null;
          if (void 0 !== ik && void 0 !== Gk && void 0 !== Vk) {
            const kk = Me([ik, Gk, Vk]);
            if (null === kk) return null;
            Yk = [kk[0], kk[1], kk[2]]
          }
          return {
            anchors: ek,
            clusterBoxSize: Xk,
            pe: Sk,
            ne: Tk,
            Re: wk,
            ramp: Yk
          }
        }

        function ze(kk) {
          if (!be(kk, Ue.e, ["addBiomeFloraToColumn"])) return null;
          const ek = kk,
            Ck = Me([ek.grassChance, ek.tallGrassChance, ek.cornChance, ek.spectralGrassChance, ek.pineGrassChance, ek.pineFernChance, ek.jungleTallGrassChance, ek.catnipChance, ek.autumnFernChance]),
            Xk = Me([ek.cactusChance, ek.maxCactusHeight]),
            Tk = function(kk) {
              const ek = (0, ee.c)(kk.totalFlowerPatchChance);
              if (null === ek) return;
              if (!kk.doFlowerGen || !(ek > 0)) return null;
              const Ck = kk.flowerPatchPointGen,
                Xk = be(Ck, Sk.d, ae) ? (0, ee.h)(Ck) : null,
                Tk = (0, ee.c)(kk.maxPatchRadius);
              if (null === Xk || null === Tk || !Array.isArray(kk.flowerInfos)) return;
              const wk = [];
              for (const Sk of kk.flowerInfos) {
                var ik, Gk;
                const ek = Me([null === Sk || void 0 === Sk ? void 0 : Sk.patchChance, null === Sk || void 0 === Sk ? void 0 : Sk.insidePatchSpawnChance, null === Sk || void 0 === Sk ? void 0 : Sk.patchRadius]),
                  Ck = (0, ee.c)(null === (ik = kk.blockMetadata) || void 0 === ik || null === (Gk = ik[null === Sk || void 0 === Sk ? void 0 : Sk.flower]) || void 0 === Gk ? void 0 : Gk.id);
                if (null === ek || null === Ck) return;
                const [Xk, Tk, Vk] = ek;
                wk.push({
                  patchChance: Xk,
                  insidePatchSpawnChance: Tk,
                  patchRadius: Vk,
                  Ei: re(Ck)
                })
              }
              return {
                points: Xk,
                flowers: wk,
                maxPatchRadius: Tk,
                totalPatchChance: ek
              }
            }(ek);
          if (ek.Jd !== Ze || "string" !== typeof ek.seed || null === Ck || null === Xk || void 0 === Tk) return null;
          const wk = [ek.grassId, ek.tallGrassId, ek.tallGrassTopId, ek.cornSeedsId, ek.cornPlantId, ek.spectralGrassId, ek.pineGrassId, ek.pineFernId, ek.jungleTallGrassId, ek.jungleTallGrassTopId, ek.catnipId, ek.autumnFernId, ek.cactusId, ek.fatCactusId].map(re);
          return {
            seed: ek.seed,
            chances: Ck,
            ids: wk,
            cactusChance: Xk[0],
            maxCactusHeight: Xk[1],
            flowers: Tk
          }
        }

        function he(kk) {
          const {
            biomeSelector: ek,
            surfaceGenerator: Ck,
            caveDecorationGenerator: Xk,
            chunkFiller: Sk
          } = kk, Tk = Sk.oreGenerator;
          if (kk.Jd !== Ze || !be(ek, Ce.e, ["getBiomeFromId"]) || !be(Ck, fe, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Ck.Jd !== Ze || Ck.biomeSelector !== ek || "string" !== typeof Ck.seed || Tk.seed !== Ck.seed || Xk.seed !== Ck.seed) return null;
          const wk = function(kk) {
              if (!be(kk, pe, ["getOreBlocksForChunk"]) || kk.Jd !== Ze) return null;
              const ek = [];
              for (const Ck of kk.se) {
                const kk = je(Ck.pointGenerator),
                  Xk = Me([Ck.radius, Ck.Ye, Ck.de, Ck.He]);
                if (null === kk || null === Xk) return null;
                const [Sk, Tk, wk, ik] = Xk;
                ek.push({
                  Ei: re(Ck.Ei),
                  radius: Sk,
                  Ye: Tk,
                  de: wk,
                  He: ik,
                  points: kk
                })
              }
              return ek
            }(Tk),
            ik = function(kk, ek) {
              if (!be(kk, Ae, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || kk.Jd !== Ze) return null;
              const Ck = je(kk.pointsGen),
                Xk = (0, ee.c)(kk.maxHalfBox),
                {
                  numCaveTypes: Sk,
                  caveTypeToBlockId: Tk
                } = ek.caveMetadataForChunkCache;
              if (null === Ck || null === Xk || 16 !== Sk) return null;
              const wk = [];
              for (const Gk of kk.configs) {
                const kk = Le(Gk);
                if (null === kk) return null;
                wk.push(kk)
              }
              const ik = [];
              for (let Gk = 0; Gk < 16; Gk++) ik.push(0 === Tk[Gk]);
              return {
                points: Ck,
                configs: wk,
                maxHalfBox: Xk,
                air: ik
              }
            }(Xk, kk.caveGenerator);
          if (null === wk || null === ik) return null;
          const Gk = [],
            Vk = [],
            Yk = kk => {
              let ek = Gk.indexOf(kk);
              if (-1 === ek) {
                const Ck = ze(kk);
                if (null === Ck) return -1;
                ek = Gk.length, Gk.push(kk), Vk.push(Ck)
              }
              return ek
            },
            dk = Yk(ek.baseBiome.floraGenerator);
          if (-1 === dk) return null;
          const uk = [];
          for (const {
              biome: Kk
            }
            of ek.je) {
            const kk = Kk.wastelandTables(),
              ek = null === kk ? Yk(Kk.floraGenerator) : (0, Re.k)(kk),
              Ck = (0, ee.c)(Kk.maxFloraHeight);
            if (Kk.oreGenerator !== Tk || -1 === ek || null === ek || null === Ck) return null;
            uk.push({
              topwaterBlock: re(Kk.topwaterBlockType),
              hasScatteredLakes: Boolean(Kk.hasScatteredLakes),
              maxFloraHeight: Ck,
              flora: ek
            })
          }
          return {
            seed: Ck.seed,
            se: wk,
            xe: ik,
            floras: Vk,
            je: uk,
            baseFlora: dk,
            lilyPadId: re(Ck.lilyPadId)
          }
        }
        var De = Ck(67097);
        let Ee = null;
        class se {
          constructor(kk, ek, Ck, Tk, wk, ik, Gk, Vk) {
            this.biomeSelector = kk, this.noWaterHeightmapGenerator = ek, this.hydrology = Ck, this.lakeRadiusNoiseModifier = Tk, this.seed = wk, this.needOutsideWaterDist = Gk, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Ee || (Ee = new dk.b("scattered lakes", Vk ? 4e3 : 500, 6e4)), this.lakes = Ee.partition(), this.pointGenerator = new Sk.d("oasisLake", this.distApart, !1, !0, `${wk}oasisLake`, 6, ik), this.lakeRadiusNoiseAmplitude = (0, Xk.y)(Tk)
          }
          getWaterGenInfo(kk, ek, Ck) {
            const Sk = this.maxRadius + Ck,
              Tk = Sk * Sk;
            let wk, ik = null,
              Gk = 0,
              Vk = 0,
              Yk = 1e4;
            for (const dk of this.pointGenerator.getPointsAroundPoint(kk, ek)) {
              if ((0, Xk.J)(dk, kk, ek) > Tk) continue;
              const Ck = this.getLakeAtOrigin(dk);
              if (null === Ck) continue;
              void 0 === wk && (wk = this.lakeRadiusNoiseModifier.getOctaves(kk, ek) + this.lakeRadiusNoiseAmplitude);
              const Sk = (0, Xk.H)(Ck.origin, kk, ek),
                uk = wk * (Ck.radius / this.maxRadius),
                Kk = Ck.radius - uk,
                Qk = Sk - Kk;
              Qk >= Yk || (Yk = Qk, ik = Ck, Gk = Sk, Vk = Kk)
            }
            return null === ik ? null : {
              distFromWater: Gk,
              waterRadius: Vk,
              waterHeight: ik.waterHeight,
              waterbedHeight: ik.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(kk) {
            const ek = this.lakes.get(kk[0], kk[1]);
            if (!(0, Gk.L)(ek)) return ek.lake;
            const Ck = this.buildLake(kk);
            return this.lakes.set(kk[0], kk[1], {
              lake: Ck
            }), Ck
          }
          buildLake(kk) {
            const ek = this.biomeSelector.generate(kk[0], kk[1]);
            if (!ek[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Ck,
              maxRadius: Xk,
              minGapFromHydrologyWater: Sk
            } = this, Tk = new Vk.h(`${kk[0]}|${kk[1]}${this.seed}oasisLake`), wk = this.hydrology.getHydrologyWaterGenInfo(kk[0], kk[1]), ik = Math.floor(wk.distFromWater - wk.waterRadius - Sk);
            if (ik < Ck) return null;
            const Gk = Math.min(Ck + Math.floor(Tk.next() * (Xk - Ck + 1)), ik),
              Yk = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk[0], kk[1], ek) - 7);
            return {
              origin: [kk[0], kk[1]],
              radius: Gk,
              waterHeight: Yk,
              bedHeight: Math.floor(Yk - (4 + .35 * Gk))
            }
          }
        }
        class Ie {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let te = null;
        class We {
          constructor(kk, ek, Ck, Sk, Tk, wk, ik, Gk) {
            this.biomeSelector = kk, this.noWaterHeightmapGenerator = ek, this.needOutsideWaterBodyDist = wk, this.Ke = Gk, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
              width: 23,
              atFlux: 800
            }, this.lakeSettings = {
              minRadius: 15,
              maxRadius: 60,
              maxRadiusAtFlux: 1700,
              noLakeFluxCutoff: 50
            }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
              cellX: NaN,
              cellZ: NaN,
              info: null
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, te || (te = new dk.b("water cells", ik ? 800 : 60, 6e4)), this.waterBodyInfos = te.partition();
            const Vk = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + wk + Tk;
            this.cellCenterMaxOffset = this.gridSize / 2 - Vk, this.seed = Ck, this.lakeRadiusNoiseModifier = new Xk.m([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Ck}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, Xk.y)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new se(kk, ek, this, this.lakeRadiusNoiseModifier, Ck, Sk, wk, ik)
          }
          getInfoNeededForWaterGen(kk, ek) {
            let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.Ke) return ve(this.needOutsideWaterBodyDist);
            const Xk = this.getHydrologyWaterGenInfo(kk, ek);
            if (!Ck) return Xk;
            const Sk = this.scatteredLakes.getWaterGenInfo(kk, ek, this.needOutsideWaterBodyDist);
            return null === Sk || He(Xk) <= He(Sk) ? Xk : Sk
          }
          columnMayHaveScatteredLakes(kk, ek, Ck) {
            for (const {
                biome: Xk
              }
              of kk)
              if (Xk.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(ek, Ck)
          }
          getDistToScatteredLakeEdge(kk, ek, Ck) {
            const Xk = this.scatteredLakes.getWaterGenInfo(kk, ek, Ck);
            return null === Xk ? 1e4 : He(Xk)
          }
          getHydrologyWaterGenInfo(kk, ek) {
            const Ck = [kk, ek],
              Sk = this.getWaterInfo(kk, ek, !0);
            let Tk = 1e4,
              wk = 0,
              ik = 0,
              Gk = 0,
              Vk = 0,
              Yk = 0,
              dk = 0;
            if (Sk.downhill) {
              const {
                ki: kk,
                fracAlong: ek,
                lineSegmentLength: uk
              } = (0, Xk.x)(Ck, Sk.origin, Sk.downhill.origin);
              wk = Math.floor(kk);
              let Kk = Sk.incomingFlux;
              if (Kk += ek * Sk.selfFlux, Gk = Math.min(1, Kk / this.maxRiverSettings.atFlux), ik = Math.max(1, Math.ceil(Gk * this.maxRiverSettings.width)), Tk = wk - ik / 2, Yk = Sk.originNoWaterHeight + -3, Sk.downhill.lakeInfo.hasLake) {
                dk = Sk.downhill.lakeInfo.lakeWaterHeight;
                const kk = uk - Sk.downhill.lakeInfo.lakeRadius,
                  Ck = uk * ek;
                Vk = Math.min(1, Ck / kk)
              } else dk = Sk.downhill.originNoWaterHeight + -3, Vk = ek
            }
            for (const uk of Sk.uphills) {
              const {
                ki: kk,
                fracAlong: ek,
                lineSegmentLength: Kk
              } = (0, Xk.x)(Ck, uk.origin, Sk.origin), Qk = Math.floor(kk);
              let Jk = uk.incomingFlux;
              Jk += ek * uk.selfFlux;
              const Pk = Math.min(1, Jk / this.maxRiverSettings.atFlux),
                xk = Math.max(1, Math.ceil(Pk * this.maxRiverSettings.width)),
                ck = Qk - xk / 2;
              if (ck < Tk)
                if (Tk = ck, wk = Qk, Gk = Pk, ik = xk, Yk = uk.originNoWaterHeight + -3, Sk.lakeInfo.hasLake) {
                  dk = Sk.lakeInfo.lakeWaterHeight;
                  const kk = Kk - Sk.lakeInfo.lakeRadius,
                    Ck = Kk * ek;
                  Vk = Math.min(1, Ck / kk)
                } else dk = Sk.originNoWaterHeight + -3, Vk = ek
            }
            if (1e4 !== Tk) {
              let Ck = 1e4,
                uk = 0;
              if (Sk.lakeInfo.hasLake) {
                const Tk = Sk.lakeInfo;
                let wk = this.lakeRadiusNoiseModifier.getOctaves(kk, ek);
                wk += this.lakeRadiusNoiseAmplitude;
                wk *= Tk.lakeRadius / this.lakeSettings.maxRadius, uk = Tk.lakeRadius - wk, Ck = (0, Xk.H)(Sk.origin, kk, ek) - uk
              }
              const Kk = Math.floor(dk + (Yk - dk) * (1 - Vk)),
                Qk = Kk - (Math.ceil(10 * Gk) + 2);
              if (Tk < Ck) {
                return {
                  distFromWater: wk,
                  waterRadius: (ik + this.widthOffset) / 2,
                  waterHeight: Kk,
                  waterbedHeight: Qk,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Ck = (0, Xk.H)(Sk.origin, kk, ek),
                  Tk = Sk.lakeInfo;
                return {
                  distFromWater: Ck,
                  waterRadius: uk,
                  waterHeight: Tk.lakeWaterHeight,
                  waterbedHeight: Tk.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return ve(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(kk, ek, Ck) {
            const Xk = Math.floor(kk / this.gridSize),
              Sk = Math.floor(ek / this.gridSize),
              Tk = this.getCellInfo(Xk, Sk);
            if (Tk.uphills || this.fillInUphillInfo(Xk, Sk, Tk), Tk.downhill || Tk.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Tk), Tk.lakeInfo.lakeCreationHasBeenAttempted = !0), Ck && Tk.downhill) {
              const kk = this.getWaterInfo(Tk.downhill.origin[0], Tk.downhill.origin[1], !1);
              Tk.downhill.lakeInfo = kk.lakeInfo
            }
            return Tk
          }
          getCellInfo(kk, ek) {
            if (kk === this.lastReadInfo.cellX && ek === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Ck = this.waterBodyInfos.get(kk, ek);
            if (!(0, Gk.L)(Ck)) return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = ek, this.lastReadInfo.info = Ck, Ck;
            const Xk = this.getCellOrigin(kk, ek),
              Sk = this.biomeSelector.generate(Xk[0], Xk[1]),
              Tk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Xk[0], Xk[1], Sk),
              wk = {
                origin: Xk,
                originNoWaterHeight: Tk,
                downhill: this.getDownhillFromCell(kk, ek, Tk),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(Xk[0], Xk[1]),
                lakeInfo: new Ie
              };
            return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = ek, this.lastReadInfo.info = wk, this.waterBodyInfos.set(kk, ek, wk), wk
          }
          fillInUphillInfo(kk, ek, Ck) {
            const Xk = this.getUphillsFromCell(kk, ek);
            let Sk = 0;
            for (const {
                incomingFlux: Tk,
                selfFlux: wk
              }
              of Xk) Sk += Tk + wk;
            Ck.uphills = Xk, Ck.incomingFlux = Sk
          }
          getUphillsFromCell(kk, ek) {
            const Ck = [];
            for (let Tk = -1; Tk <= 1; Tk++)
              for (let wk = -1; wk <= 1; wk++) {
                var Xk, Sk;
                const ik = kk + Tk,
                  Gk = ek + wk,
                  Vk = Math.abs(Tk) + Math.abs(wk);
                if (2 === Vk || 0 === Vk) continue;
                const Yk = this.getCellInfo(ik, Gk);
                (null === (Xk = Yk.downhill) || void 0 === Xk ? void 0 : Xk.cell[0]) === kk && (null === (Sk = Yk.downhill) || void 0 === Sk ? void 0 : Sk.cell[1]) === ek && (Yk.uphills || this.fillInUphillInfo(ik, Gk, Yk), Ck.push({
                  incomingFlux: Yk.incomingFlux,
                  selfFlux: Yk.selfFlux,
                  origin: Yk.origin,
                  originNoWaterHeight: Yk.originNoWaterHeight
                }))
              }
            return Ck
          }
          getDownhillFromCell(kk, ek, Ck) {
            const Xk = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new Ie
            };
            let Sk = -1;
            for (let Tk = -1; Tk <= 1; Tk++)
              for (let wk = -1; wk <= 1; wk++) {
                const ik = kk + Tk,
                  Gk = ek + wk,
                  Vk = Math.abs(Tk) + Math.abs(wk);
                if (2 === Vk || 0 === Vk) continue;
                const Yk = this.getCellOrigin(ik, Gk),
                  dk = this.biomeSelector.generate(Yk[0], Yk[1]),
                  uk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Yk[0], Yk[1], dk),
                  Kk = Ck - uk;
                Kk > 0 && Kk > Sk && (Sk = Kk, Xk.cell[0] = ik, Xk.cell[1] = Gk, Xk.origin = Yk, Xk.originNoWaterHeight = uk)
              }
            return -1 !== Sk ? Xk : null
          }
          getCellOrigin(kk, ek) {
            const Ck = kk * this.gridSize + this.gridSize / 2,
              Xk = ek * this.gridSize + this.gridSize / 2,
              Sk = new Vk.h(`${kk}${ek}${this.seed}riverCell`);
            return [Ck + Math.floor(Sk.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), Xk + Math.floor(Sk.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(kk) {
            const ek = kk.lakeInfo,
              Ck = kk.incomingFlux + kk.selfFlux;
            if (Ck < this.lakeSettings.noLakeFluxCutoff) return;
            ek.hasLake = !0;
            const Xk = Ck / this.lakeSettings.maxRadiusAtFlux,
              Sk = this.lakeSettings.minRadius + Math.ceil(Xk * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            ek.lakeRadius = Sk, ek.lakeWaterHeight = Math.floor(kk.originNoWaterHeight - 7);
            const Tk = 4 + .35 * Sk;
            ek.lakeBedHeight = Math.floor(ek.lakeWaterHeight - Tk)
          }
          getRainfall(kk, ek) {
            return 100
          }
        }

        function He(kk) {
          let {
            distFromWater: ek,
            waterRadius: Ck
          } = kk;
          return ek - Ck
        }

        function ve(kk) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: kk
          }
        }
        const me = [0, 90, 180, 270];

        function Oe(kk) {
          var ek;
          return null === kk ? null : null !== (ek = (0, ee.c)(kk)) && void 0 !== ek ? ek : void 0
        }

        function ge(kk) {
          if (!be(kk, Vk.d, ["sample"])) return null;
          const ek = kk.distribution;
          if (!Array.isArray(ek) || 0 === ek.length) return null;
          const Ck = [],
            Xk = [];
          for (const Sk of ek) {
            const kk = (0, ee.c)(Sk.cumulativeProbability);
            if (null === kk) return null;
            Ck.push(kk), Xk.push(Sk.value)
          }
          return {
            spec: {
              cumulative: Ck
            },
            values: Xk
          }
        }

        function Ne(kk, ek) {
          if (!Array.isArray(kk)) return null;
          const Ck = [];
          for (const Xk of kk) {
            const kk = (0, ee.c)(Xk.localX),
              Sk = (0, ee.c)(Xk.localY),
              Tk = (0, ee.c)(Xk.localZ),
              wk = ge(Xk[ek]);
            if (null === kk || null === Sk || null === Tk || null === wk) return null;
            Ck.push({
              local: [kk, Sk, Tk],
              ki: wk.spec
            })
          }
          return Ck
        }

        function Be(kk, ek) {
          if (null === kk) return null;
          if ("object" !== typeof kk || void 0 === kk) return;
          const {
            density: Ck,
            distribution: Xk
          } = kk, Sk = (0, ee.c)(Ck), Tk = ge(Xk);
          if (null === Sk || null === Tk) return;
          const wk = [];
          for (const ik of Tk.values) {
            const kk = null === ik ? -1 : ek(ik);
            if (-2 === kk) return;
            wk.push(kk)
          }
          return {
            density: Sk,
            ki: Tk.spec,
            prefabs: wk
          }
        }

        function Fe(kk) {
          var ek, Ck, Xk;
          const {
            biomeSelector: wk,
            treeGenerator: ik,
            prefabGenerator: Vk
          } = kk, Yk = Vk, dk = ik;
          if (32 !== kk.Jd || 32 !== Yk.Jd || !be(kk, fX, ["getDistToLakeEdge"]) || !be(kk.waterBodyGenerator, We, ["getDistToScatteredLakeEdge"]) || !be(Vk, MC, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !be(wk, Ce.e, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof Yk.seed) return null;
          const Kk = Yk.seed,
            Qk = (0, ee.c)(Yk.prefabRadius),
            Jk = ge(TC),
            Pk = ge(wC);
          if (null === Qk || null === Jk || null === Pk || !Jk.values.every((kk => me.includes(kk))) || !Pk.values.every((kk => "boolean" === typeof kk))) return null;
          const xk = [],
            ck = Yk.prefabCentrePointGeneratorPerDensityPerType;
          for (const Sk in ck) {
            const kk = ck[Sk];
            for (const ek in kk) {
              const Ck = kk[ek];
              if (null === Ck) continue;
              const Xk = je(Ck);
              if (null === Xk) return null;
              xk.push({
                prefabType: Number(Sk),
                density: Number(ek),
                points: Xk
              })
            }
          }
          const Ak = [],
            yk = [],
            Uk = kk => {
              let ek = Ak.indexOf(kk);
              if (-1 === ek) {
                const Ck = "object" === typeof kk && null !== kk ? function(kk) {
                  const ek = [(0, ee.c)(kk.dimensionX), (0, ee.c)(kk.dimensionY), (0, ee.c)(kk.dimensionZ)],
                    Ck = (0, ee.c)(kk.groundingRadius),
                    Xk = (0, ee.c)(kk.yOffset),
                    Sk = (0, ee.c)(kk.clearingRadiusSquared);
                  if (ek.includes(null) || null === Ck || null === Xk || null === Sk) return null;
                  const Tk = "centre" === kk.groundingPoints,
                    wk = [];
                  if (!Tk) {
                    if (!Array.isArray(kk.groundingPoints)) return null;
                    for (const ek of kk.groundingPoints) {
                      const kk = (0, ee.c)(ek.localX),
                        Ck = (0, ee.c)(ek.localZ);
                      if (null === kk || null === Ck) return null;
                      wk.push([kk, Ck])
                    }
                  }
                  const ik = kk.undergroundYInterval;
                  let Gk = null;
                  if (null !== ik) {
                    if ("object" !== typeof ik || void 0 === ik) return null;
                    const {
                      Ye: kk,
                      de: ek
                    } = ik, Ck = (0, ee.c)(kk), Xk = (0, ee.c)(ek);
                    if (null === Ck || null === Xk) return null;
                    Gk = [Ck, Xk]
                  }
                  const Vk = Ne(kk.chestLocations, "qualityDistribution"),
                    Yk = Ne(kk.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Vk || null === Yk ? null : {
                    dims: ek,
                    centreGrounding: Tk,
                    groundingPoints: wk,
                    groundingRadius: Ck,
                    underground: Gk,
                    yOffset: Xk,
                    transformations: Boolean(kk.transformationsEnabled),
                    clearingRadiusSq: Sk,
                    chests: Vk,
                    spawners: Yk
                  }
                }(kk) : null;
                if (null === Ck) return -2;
                ek = Ak.length, Ak.push(kk), yk.push(Ck)
              }
              return ek
            };
          let Rk = !0;
          const lk = be(ik, HC, ["getTreesForChunk", "getRandTreeInfo"]) && dk.seed === Kk ? function(kk) {
              const ek = kk.variableDensitySettings;
              if (!be(kk, Sk.d, [...ae, "isPoint", "poissonCell", "backendPoints"]) || kk.useJitteredGrid || !kk.useIsPoint || null === ek || "string" !== typeof kk.seed) return null;
              const Ck = (0, ee.c)(kk.gridSize),
                Xk = (0, ee.c)(kk.minDist),
                Tk = (0, ee.c)(kk.gridSize - (kk.customCellGap || kk.minDist)),
                wk = (0, ee.c)(ek.min),
                ik = (0, ee.c)(ek.max);
              return null === Ck || null === Xk || null === Tk || null === wk || null === ik ? null : {
                cells: {
                  seed: kk.seed,
                  gridSize: Ck,
                  minDistance: Xk,
                  shapeSize: Tk
                },
                min: wk,
                max: ik
              }
            }(dk.treePointGen) : null,
            pk = (0, ee.c)(dk.maxTreeRadius);
          null !== lk && null !== pk || (Rk = !1);
          const nk = null !== (ek = null === lk || void 0 === lk ? void 0 : lk.max) && void 0 !== ek ? ek : 0,
            fk = function(kk) {
              const ek = (0, ee.c)(kk.minTreeHeight),
                Ck = (0, ee.c)(kk.maxTreeHeight);
              if (null === ek || null === Ck || "object" !== typeof kk.treeInfos || null === kk.treeInfos) return null;
              const Xk = {};
              for (const Sk of Object.keys(kk.treeInfos)) {
                const Tk = kk.treeInfos[Sk],
                  wk = Number(Sk);
                if (void 0 === Tk || !Number.isInteger(wk) || wk < 0 || wk > 255) return null;
                const ik = void 0 === Tk.minHeight || null === Tk.minHeight ? ek : (0, ee.c)(Tk.minHeight),
                  Gk = void 0 === Tk.maxHeight || null === Tk.maxHeight ? Ck : (0, ee.c)(Tk.maxHeight),
                  Vk = (0, ee.c)(Tk.vineProbability);
                if (null === ik || null === Gk || null === Vk) return null;
                Xk[wk] = {
                  minHeight: ik,
                  maxHeight: Gk,
                  vineProbability: Vk
                }
              }
              return Xk
            }(dk);
          null === fk && (Rk = !1);
          const Zk = [];
          for (const {
              biome: Sk
            }
            of wk.je) {
            const ek = (0, Re.f)(Sk);
            if (Sk.getRandomPrefab !== De.j.prototype.getRandomPrefab || Sk.hasPrefabs !== De.j.prototype.hasPrefabs || !ek && Sk.allowsPrefab !== De.j.prototype.allowsPrefab) return null;
            let Ck = null;
            if (Sk.canPlaceSurfacePrefab !== De.j.prototype.canPlaceSurfacePrefab) {
              const ek = Sk;
              if (Ck = (0, ee.c)(ek.maxPrefabDistFromLakeEdge), !(Sk instanceof De.I) || Sk.canPlaceSurfacePrefab !== De.I.prototype.canPlaceSurfacePrefab || ek.worldGenerator !== kk || null === Ck) return null
            }
            const Xk = Sk.prefabDataPerType,
              wk = Be(Xk[Tk.q.SURFACE], Uk),
              ik = Be(Xk[Tk.q.UNDERGROUND], Uk),
              Gk = Oe(Sk.maxSurfacePrefabRelief);
            if (void 0 === wk || void 0 === ik || void 0 === Gk) return null;
            const Vk = Oe(Sk.treeMinDist),
              Yk = [];
            let dk = 0;
            if (void 0 !== Vk && Sk.getTotalTreeChance === De.j.prototype.getTotalTreeChance && Array.isArray(Sk.treeChances)) {
              const kk = (0, ee.c)(Sk.getTotalTreeChance());
              dk = null !== kk && void 0 !== kk ? kk : 0;
              for (const ek of Sk.treeChances) {
                const kk = (0, ee.c)(ek.treeType),
                  Ck = (0, ee.c)(ek.chance);
                if (null === kk || null === Ck || null !== fk && void 0 === fk[kk]) {
                  Rk = !1;
                  break
                }
                Yk.push([kk, Ck])
              }
              null === Vk || null !== kk && Number.isFinite(kk) && kk > 0 || (Rk = !1)
            } else Rk = !1;
            Zk.push({
              tables: [wk, ik],
              lakeEdgeMax: Ck,
              maxRelief: Gk,
              clearsSinkholes: ek,
              treeMinDist: null !== Vk && void 0 !== Vk ? Vk : null,
              densityDist: (null !== Vk && void 0 !== Vk ? Vk : 0) || nk,
              treeChances: Yk,
              totalTreeChance: dk
            })
          }
          const ak = {
              seed: Kk,
              prefabRadius: Qk,
              dL: xk,
              rotation: Jk.spec,
              mirror: Pk.spec,
              rotationValues: Jk.values,
              mirrorValues: Pk.values,
              prefabs: yk,
              je: Zk,
              treePoints: null !== (Ck = null === lk || void 0 === lk ? void 0 : lk.cells) && void 0 !== Ck ? Ck : {
                seed: Kk,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (Xk = null === lk || void 0 === lk ? void 0 : lk.min) && void 0 !== Xk ? Xk : 0,
              treeMax: nk,
              maxTreeRadius: null !== pk && void 0 !== pk ? pk : 0,
              treeInfos: kC(fk),
              fallenLogType: Gk.w.FallenLog
            },
            qk = {
              prefabs: Ak,
              rotationValues: Jk.values,
              mirrorValues: Pk.values
            };
          return !Zk.some((kk => {
            let {
              treeMinDist: ek
            } = kk;
            return null !== ek
          })) || null === lk || lk.max > lk.min || (Rk = !1), {
            spec: ak,
            live: qk,
            stages: uk.J | (Rk ? uk.M : 0)
          }
        }

        function kC(kk) {
          const ek = [];
          if (null === kk) return ek;
          const Ck = Math.max(-1, ...Object.keys(kk).map(Number));
          for (let Sk = 0; Sk <= Ck; Sk++) {
            var Xk;
            ek.push(null !== (Xk = kk[Sk]) && void 0 !== Xk ? Xk : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return ek
        }

        function eC(kk) {
          return JSON.stringify(kk).slice(1, -1)
        }

        function CC(kk) {
          if (!be(kk, Vk.i, ["sample"])) return null;
          const ek = kk.uniformRealDistribution;
          if (!be(ek, Vk.m, ["sample"])) return null;
          const {
            multiplier: Ck,
            offset: Xk
          } = ek, Sk = (0, ee.c)(Ck), Tk = (0, ee.c)(Xk);
          return null !== Sk && null !== Tk && Number.isFinite(Sk) && Number.isFinite(Tk) ? {
            multiplier: Sk,
            offset: Tk
          } : null
        }

        function XC(kk, ek) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            name: Ck,
            amountDistribution: Xk,
            attributesDistribution: Sk
          } = kk;
          if ("string" !== typeof Ck) return null;
          const Tk = null === Xk ? null : CC(Xk);
          if (null !== Xk && null === Tk) return null;
          let wk = null;
          if (null !== Sk) {
            if (!be(Sk, dC, ["sample"])) return null;
            const kk = Sk.mobType;
            if ("string" !== typeof kk) return null;
            wk = eC(kk)
          }
          const ik = ek.getPossibleEnchantmentsForItem(Ck);
          return Array.isArray(ik) && new Set(ik).size === ik.length && ik.every((kk => "string" === typeof kk && ! function(kk) {
            return /^(0|[1-9][0-9]*)$/.test(kk) && Number(kk) < 2 ** 32 - 1
          }(kk))) ? {
            name: eC(Ck),
            amount: Tk,
            mob: wk,
            perks: ik.map(eC)
          } : null
        }

        function SC(kk, ek) {
          if (!be(kk, uC, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Ck,
            shouldEnchantDistribution: Xk,
            enchantmentTier: Sk
          } = kk;
          if (!Array.isArray(Ck) || !be(Xk, Vk.b, ["sample"]) || "string" !== typeof Sk) return null;
          const Tk = (0, ee.c)(Xk.probability),
            wk = Object.hasOwn(ak, Sk) ? (0, ee.c)(ak[Sk]) : null;
          if (null === Tk || null === wk) return null;
          const ik = [];
          for (const Gk of Ck) {
            const kk = CC(Gk.numItemsDistribution),
              Ck = ge(Gk.itemDistribution);
            if (null === kk || null === Ck) return null;
            const Xk = [];
            for (const Sk of Ck.values) {
              const kk = XC(Sk, ek);
              if (null === kk) return null;
              Xk.push(kk)
            }
            ik.push({
              numItems: kk,
              ki: Ck.spec,
              items: Xk
            })
          }
          return {
            categories: ik,
            enchantProbability: Tk,
            tier: eC(Sk),
            enchantments: wk
          }
        }

        function oC() {
          const kk = VC();
          if (void 0 === kk || !be(kk, fk, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== qk || ! function() {
              let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bk;
              const ek = [],
                Ck = Uint8Array.from({
                  length: 34
                }, ((kk, ek) => 7 * ek + 3)),
                Xk = kk(Fk, 21, (kk => (ek.push(kk), Ck.slice(0, kk))))();
              let Sk = "";
              for (let Tk = 33; Tk >= 13; Tk--) Sk += Fk[63 & Ck[Tk]];
              return 1 === ek.length && 34 === ek[0] && Xk === Sk
            }()) return null;
          const ek = [];
          for (const Xk of [Gk.g.COMMON, Gk.g.UNCOMMON, Gk.g.RARE, Gk.g.EPIC, Gk.g.LEGENDARY]) {
            if (Xk !== ek.length) return null;
            const Ck = SC(qC[Xk], kk);
            if (null === Ck) return null;
            ek.push(Ck)
          }
          const Ck = ge(YC);
          return null !== Ck && Ck.values.every((kk => "string" === typeof kk)) ? {
            slots: Gk.j,
            qualities: ek,
            adjectives: Ck.spec,
            adjectiveNames: Ck.values.map(eC),
            alphabet: Fk
          } : null
        }
        const TC = new Vk.d([{
            value: 0,
            weight: 1
          }, {
            value: 90,
            weight: 1
          }, {
            value: 180,
            weight: 1
          }, {
            value: 270,
            weight: 1
          }]),
          wC = new Vk.d([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let iC, GC = function(kk) {
          return kk[kk.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", kk
        }({});

        function VC() {
          return iC
        }
        const YC = new Vk.d(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((kk => ({
          value: kk,
          weight: 1
        }))));
        class dC {
          constructor(kk) {
            this.mobType = kk
          }
          sample(kk) {
            const ek = `${YC.sample(kk)} ${this.mobType}`;
            return {
              customDisplayName: ek,
              customAttributes: {
                mobSettings: {
                  name: ek
                }
              }
            }
          }
        }
        class uC {
          constructor(kk) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const ek = [];
            for (const Xk of kk.itemCategories) {
              const kk = new Vk.i(Xk.minItems, Xk.maxItems + 1),
                Sk = [];
              for (const ek of Xk.items) {
                var Ck;
                const kk = ek.amount ? new Vk.i(ek.amount.min, ek.amount.max + 1) : null,
                  Xk = null !== (Ck = ek.itemAttributesDistribution) && void 0 !== Ck ? Ck : null;
                Sk.push({
                  weight: ek.frequency,
                  value: {
                    name: ek.name,
                    amountDistribution: kk,
                    attributesDistribution: Xk
                  }
                })
              }
              const Tk = new Vk.d(Sk);
              ek.push({
                numItemsDistribution: kk,
                itemDistribution: Tk
              })
            }
            this.itemCategoryDistributions = ek, this.shouldEnchantDistribution = new Vk.b(kk.enchantmentProbability), this.enchantmentTier = kk.enchantmentTier
          }
          sample(kk, ek) {
            const Ck = Array(Gk.j).fill(null);
            let Xk = 0;
            for (const Gk of this.itemCategoryDistributions) {
              const Vk = Gk.numItemsDistribution.sample(kk);
              for (let uk = 0; uk < Vk; uk++, Xk++) {
                var Sk, Tk, wk, ik, Yk, dk;
                const Vk = Gk.itemDistribution.sample(kk),
                  uk = Vk.name,
                  Kk = null !== (Sk = null === (Tk = Vk.amountDistribution) || void 0 === Tk ? void 0 : Tk.sample(kk)) && void 0 !== Sk ? Sk : null,
                  Qk = null !== (wk = null === (ik = Vk.attributesDistribution) || void 0 === ik ? void 0 : ik.sample(kk)) && void 0 !== wk ? wk : {},
                  Jk = null !== (Yk = this.getEnchantmentAttributesForItem(kk, ek, uk)) && void 0 !== Yk ? Yk : {};
                Ck[Xk] = {
                  name: uk,
                  amount: Kk,
                  attributes: {
                    ...Qk,
                    customAttributes: {
                      ...null !== (dk = Qk.customAttributes) && void 0 !== dk ? dk : {},
                      ...Jk
                    }
                  }
                }
              }
            }
            return (0, Vk.q)(Ck, kk), Ck
          }
          getEnchantmentAttributesForItem(kk, ek, Ck) {
            if (!this.shouldEnchantDistribution.sample(kk)) return null;
            const Xk = iC.getPossibleEnchantmentsForItem(Ck);
            return 0 === Xk.length ? null : iC.chooseRandomEnchantmentAttributes(kk, this.enchantmentTier, Xk, ek())
          }
        }

        function KC(kk, ek) {
          let Ck = 0;
          for (const Tk of kk) Ck += Tk.frequency;
          const Xk = ek / Ck,
            Sk = [];
          for (const Tk of kk) Sk.push({
            ...Tk,
            frequency: Tk.frequency * Xk
          });
          return Sk
        }
        var QC = function(kk) {
          return kk.WOOD = "Wood", kk.STONE = "Stone", kk.IRON = "Iron", kk.GOLD = "Gold", kk.DIAMOND = "Diamond", kk
        }(QC || {});
        const JC = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          PC = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          xC = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          cC = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          AC = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function yC(kk) {
          return KC([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], kk)
        }

        function UC(kk) {
          return KC([...KC([{
            name: "Wheat",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Wheat Seeds",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Bone Meal",
            frequency: 1,
            amount: {
              min: 4,
              max: 9
            }
          }], 4), ...KC([{
            name: "Leather",
            frequency: 2,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Flesh",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Brain",
            frequency: 1,
            amount: {
              min: 1,
              max: 3
            }
          }], 2), ...KC([{
            name: "Firecracker",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Firecracker Pebble",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Net",
            frequency: 2,
            amount: {
              min: 4,
              max: 9
            }
          }], 1), ...KC([{
            name: "Saddle",
            frequency: 4,
            amount: null
          }, {
            name: "Mob Catcher",
            frequency: 4,
            amount: null
          }, {
            name: "Name Tag",
            frequency: 2,
            amount: null
          }, {
            name: "Bucket",
            frequency: 1,
            amount: null
          }, {
            name: "Chaos Potion",
            frequency: 1,
            amount: null
          }], 2)], kk)
        }

        function RC(kk) {
          const ek = {
              min: 2,
              max: 4
            },
            Ck = [{
              name: "Carrot",
              frequency: 1,
              amount: ek
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: ek
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: ek
            }];
          return KC([...KC([{
            name: "Apple",
            frequency: 1,
            amount: ek
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: ek
          }, {
            name: "Cherry",
            frequency: 1,
            amount: ek
          }, {
            name: "Bowl of Cranberries",
            frequency: 1,
            amount: null
          }, {
            name: "Mushroom Soup",
            frequency: 1,
            amount: null
          }, {
            name: "Pear",
            frequency: 1,
            amount: ek
          }, {
            name: "Plum",
            frequency: 1,
            amount: ek
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: ek
          }], 2), ...KC(Ck, 1)], kk)
        }

        function lC(kk) {
          return KC([{
            name: "Stone",
            frequency: 1,
            amount: {
              min: 40,
              max: 80
            }
          }, {
            name: "Maple Log",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Bricks",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }, {
            name: "Chalk",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }], kk)
        }

        function pC(kk) {
          const ek = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Ck = [];
          for (const Tk of ek) {
            const kk = [];
            for (const ek of Tk) kk.push({
              name: ek,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Ck.push(...KC(kk, 1))
          }
          const Xk = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            Sk = [];
          for (const Tk of Xk) Sk.push({
            name: Tk,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...KC(Ck, .999 * kk), ...KC(Sk, .001 * kk)]
        }

        function nC(kk, ek) {
          return KC([{
            name: `${kk} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${kk} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${kk} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${kk} Hoe`,
            frequency: .2,
            amount: null
          }], ek)
        }

        function fC(kk, ek) {
          if (ek < 0 || ek > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${ek}`);
          const Ck = [{
              name: "Arrow",
              frequency: 1 - ek,
              amount: {
                min: 15,
                max: 25
              }
            }],
            Xk = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            Sk = [];
          for (const Tk of Xk) Sk.push({
            name: Tk,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Ck.push(...KC(Sk, ek)), KC(Ck, kk)
        }

        function ZC(kk, ek) {
          return KC([{
            name: `${kk} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${kk} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${kk} Crossbow`,
            frequency: .15,
            amount: null
          }, ...fC(1, {
            [QC.WOOD]: .05,
            [QC.STONE]: .1,
            [QC.IRON]: .3,
            [QC.GOLD]: .5,
            [QC.DIAMOND]: .7
          } [kk])], ek)
        }

        function aC(kk, ek) {
          if (kk === QC.STONE) throw new Error(`${kk} armour is not supported`);
          const Ck = [{
              name: `${kk} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Boots`,
              frequency: 1,
              amount: null
            }],
            Xk = [...ZC(kk, 1), ...KC(Ck, 1.5)];
          return KC(Xk, ek)
        }
        const qC = {
          [Gk.g.COMMON]: new uC({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: yC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: UC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: RC(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: lC(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nC(QC.WOOD, 1), ...nC(QC.STONE, 1), ...aC(QC.WOOD, 1), ...ZC(QC.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [JC]
            }]
          }),
          [Gk.g.UNCOMMON]: new uC({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: yC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: UC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: RC(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...lC(2), ...pC(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nC(QC.STONE, 1), ...nC(QC.IRON, 1), ...ZC(QC.STONE, 1), ...aC(QC.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [JC, PC]
            }]
          }),
          [Gk.g.RARE]: new uC({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: yC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: UC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: RC(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...pC(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nC(QC.IRON, 1), ...nC(QC.GOLD, 1), ...aC(QC.IRON, 1), ...aC(QC.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [JC, PC, xC, AC]
            }]
          }),
          [Gk.g.EPIC]: new uC({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: yC(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: UC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: RC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...pC(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nC(QC.GOLD, 1), ...nC(QC.DIAMOND, 1), ...aC(QC.GOLD, 1), ...aC(QC.DIAMOND, 1), ...KC([{
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [xC, cC, AC]
            }]
          }),
          [Gk.g.LEGENDARY]: new uC({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: yC(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...pC(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nC(QC.DIAMOND, 1), ...aC(QC.DIAMOND, 2), ...KC([{
                name: "Knight Sword",
                frequency: 2,
                amount: null
              }, {
                name: "Golem Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Axe",
                frequency: 1,
                amount: null
              }, {
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 4,
              maxItems: 5,
              items: [xC, cC, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, AC]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (bC = 1, KC([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new dC("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new dC("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new dC("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new dC("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new dC("Spirit Gorilla")
              }], bC))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(kk) {
                return KC([{
                  name: "Moonstone Explosive",
                  frequency: 2,
                  amount: {
                    min: 2,
                    max: 4
                  }
                }, {
                  name: "Fireball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Iceball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Bouncy Bomb",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }], kk)
              }(1)
            }]
          })
        };
        var bC;
        class rC {
          constructor(kk, ek, Ck, Xk, Sk, Tk, wk) {
            this.lootChestBlockId = kk, this.seed = ek, this.x = Ck, this.y = Xk, this.z = Sk, this.chestQuality = Tk, this.nativeLoot = wk, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = qC[Tk]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var kk, ek;
            return {
              data: {
                persisted: {
                  chestStr: null !== (kk = null === (ek = this.nativeLoot) || void 0 === ek ? void 0 : ek.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== kk ? kk : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const kk = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              ek = new Vk.h(`${kk}|lootChestIds`),
              Ck = Bk(Fk, 21, (kk => Uint8Array.from({
                length: kk
              }, (() => Math.floor(256 * ek.next()))))),
              Xk = this.lootChestInventoryDistribution.sample(new Vk.h(`${kk}|lootChest`), Ck);
            return (0, Gk.E)(Xk)
          }
        }
        class MC {
          constructor(kk) {
            this.seed = void 0, this.Jd = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: ek,
              Jd: Ck,
              blockMetadata: Xk,
              itemMetadata: wk,
              prefabSize: ik,
              typeSettings: Gk
            } = kk;
            MC.BLOCK_ID_MAPPINGS || (MC.BLOCK_ID_MAPPINGS = new Ok(Xk)), iC || (iC = new fk(wk)), this.seed = ek, this.Jd = Ck, this.nativeLoot = uk.D ? (0, uk.Y)((() => function(kk) {
              const ek = oC();
              return null === ek ? null : {
                seed: kk,
                ...ek
              }
            }(ek))) : null, this.invisibleSolidBlockId = Xk["Invisible Solid"].id, this.emptySpawnerBlockId = Xk["Empty Spawner Block"].id, this.chestToLootChestBlockId = new pk.c({
              [Xk.Chest.id]: Xk["Loot Chest"].id,
              [Xk["Chest|meta|rot2"].id]: Xk["Loot Chest|meta|rot2"].id,
              [Xk["Chest|meta|rot3"].id]: Xk["Loot Chest|meta|rot3"].id,
              [Xk["Chest|meta|rot4"].id]: Xk["Loot Chest|meta|rot4"].id
            }, "number");
            const Vk = {};
            for (const Sk of Tk.s) Vk[Sk] = Xk[`${Sk} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Vk, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[MC.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(ik / 2);
            const Yk = {};
            for (const Tk in Gk) {
              const kk = Number(Tk);
              Yk[kk] = {};
              const {
                densitySettings: Xk
              } = Gk[kk];
              for (const Tk in Xk) {
                const wk = Number(Tk),
                  ik = Xk[wk];
                let Gk = null;
                if (null !== ik) {
                  const Xk = Math.ceil(400 / ik.minDistanceBetweenPrefabs);
                  Gk = new Sk.d(`prefab|${kk}|${wk}`, ik.minDistanceBetweenPrefabs, !1, !0, ek, Xk, Ck, null, !0)
                }
                Yk[kk][wk] = Gk
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = Yk
          }
          static isWithinPrefabClearing(kk, ek, Ck) {
            for (const Xk of Ck) {
              if ((kk - Xk.centreX) ** 2 + (ek - Xk.centreZ) ** 2 < Xk.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(kk, ek) {
            return new Vk.h(`${kk}|${ek}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(kk, ek, Ck, Xk, Sk) {
            const Tk = [];
            for (const wk in this.prefabCentrePointGeneratorPerDensityPerType) {
              const ik = Number(wk),
                Gk = this.prefabCentrePointGeneratorPerDensityPerType[ik];
              for (const wk in Gk) {
                const Vk = Number(wk),
                  Yk = Gk[Vk];
                if (null === Yk) continue;
                const dk = Yk.gridSize;
                for (let wk = Math.floor(kk / dk); wk <= Math.floor((Ck - 1) / dk); wk++)
                  for (let Gk = Math.floor(ek / dk); Gk <= Math.floor((Xk - 1) / dk); Gk++)
                    for (const [dk, uk] of Yk.getCell(wk, Gk).points) {
                      if (dk < kk || dk >= Ck || uk < ek || uk >= Xk) continue;
                      const wk = Sk.generate(dk, uk)[0].biome.getRandomPrefab(this.prefabRandomAt(dk, uk), ik, Vk);
                      null !== wk && wk.chestLocations.length > 0 && Tk.push({
                        x: dk,
                        z: uk,
                        prefab: wk
                      })
                    }
              }
            }
            return Tk
          }
          getPrefabsForChunk(kk, ek, Ck, Xk, Sk, wk, ik) {
            const Gk = [],
              Vk = this.Jd >> 1,
              Yk = kk - this.prefabRadius,
              dk = kk + this.Jd + this.prefabRadius,
              uk = ek - this.prefabRadius,
              Kk = ek + this.Jd + this.prefabRadius;
            for (const Qk in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Jk = Number(Qk),
                Pk = this.prefabCentrePointGeneratorPerDensityPerType[Jk];
              for (const Qk in Pk) {
                const xk = Number(Qk),
                  ck = Pk[xk];
                if (null === ck) continue;
                if (Jk === Tk.q.SURFACE && xk === Tk.m.VERY_HIGH && !ik.regionMayHaveVeryHighSurfacePrefabs(Yk, uk, dk, Kk)) continue;
                const Ak = ck.getPointsAroundPoint(kk + Vk, ek + Vk);
                for (const kk of Ak) {
                  const ek = kk[0],
                    ik = kk[1];
                  if (ek < Yk || ek >= dk || ik < uk || ik >= Kk) continue;
                  const Vk = Xk.biome(ek, ik),
                    Qk = this.prefabRandomAt(ek, ik),
                    Pk = Vk.getRandomPrefab(Qk, Jk, xk);
                  if (null === Pk) continue;
                  if (Jk === Tk.q.SURFACE && !Vk.canPlaceSurfacePrefab(ek, ik)) continue;
                  const ck = Pk.transformationsEnabled ? TC.sample(Qk) : 0,
                    Ak = !!Pk.transformationsEnabled && wC.sample(Qk),
                    yk = zC(Pk, ek, ik, ck, Ak),
                    {
                      anchorY: Uk,
                      isOnSolidGround: Rk
                    } = this.getPrefabGroundingInfo(yk, Qk, Ck, Sk, wk);
                  if (!Rk) continue;
                  if (Jk === Tk.q.SURFACE && null !== Vk.maxSurfacePrefabRelief) {
                    const kk = yk.shouldSwapXZ ? Pk.dimensionZ : Pk.dimensionX,
                      Xk = yk.shouldSwapXZ ? Pk.dimensionX : Pk.dimensionZ;
                    if (MC.footprintRelief(ek, ik, kk, Xk, Ck) > Vk.maxSurfacePrefabRelief) continue
                  }
                  const lk = Math.ceil(Math.sqrt(Pk.dimensionX * Pk.dimensionX + Pk.dimensionZ * Pk.dimensionZ) / 2);
                  if (!Vk.allowsPrefab(ek, ik, lk, Uk, Uk + Pk.dimensionY - 1)) continue;
                  const pk = [];
                  for (const kk of Pk.chestLocations) pk.push(kk.qualityDistribution.sample(Qk));
                  const nk = [];
                  for (const kk of Pk.spawnerBlockLocations) nk.push(kk.mobTypeDistribution.sample(Qk));
                  Gk.push(this.prefabAtPoint(yk, ck, Ak, Uk, pk, nk))
                }
              }
            }
            return Gk
          }
          prefabAtPoint(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = kk.prefab,
              ik = new nk.b;
            for (let Yk = 0; Yk < wk.chestLocations.length; Yk++) {
              const ek = wk.chestLocations[Yk],
                Ck = DC(kk, ek.localX, ek.localZ),
                Tk = EC(kk, ek.localX, ek.localZ),
                Gk = Xk + ek.localY;
              ik.set(Ck, Gk, Tk, Sk[Yk])
            }
            const Gk = new nk.b;
            for (let Yk = 0; Yk < wk.spawnerBlockLocations.length; Yk++) {
              const ek = wk.spawnerBlockLocations[Yk],
                Ck = DC(kk, ek.localX, ek.localZ),
                Sk = EC(kk, ek.localX, ek.localZ),
                ik = Xk + ek.localY,
                Vk = this.mobTypeToSpawnerBlockId[Tk[Yk]];
              Gk.set(Ck, ik, Sk, Vk)
            }
            let Vk = null;
            return (0 !== ek || Ck) && (Vk = MC.BLOCK_ID_MAPPINGS.getBlockIdMapping(ek, Ck)), {
              ...kk,
              anchorY: Xk,
              chestLocationToQuality: ik,
              spawnerBlockLocationToBlockId: Gk,
              blockIdMapping: Vk,
              worldBox: hC(kk, Xk)
            }
          }
          static footprintRelief(kk, ek, Ck, Xk, Sk) {
            let wk = 1 / 0,
              ik = -1 / 0;
            const Gk = Ck >> 1,
              Vk = Xk >> 1;
            for (let Yk = -Gk; Yk <= Gk; Yk += Math.max(1, Gk))
              for (let Ck = -Vk; Ck <= Vk; Ck += Math.max(1, Vk)) {
                const Xk = Sk.getOrGenerate(kk + Yk, ek + Ck, Tk.h.GroundHeight);
                wk = Math.min(wk, Xk), ik = Math.max(ik, Xk)
              }
            return ik - wk
          }
          getPrefabGroundingInfo(kk, ek, Ck, Xk, Sk) {
            const Tk = kk.prefab,
              wk = kk.centreX,
              ik = kk.centreZ,
              Gk = [];
            if ("centre" === Tk.groundingPoints) Gk.push([wk, ik]);
            else
              for (const dk of Tk.groundingPoints) {
                const ek = DC(kk, dk.localX, dk.localZ),
                  Ck = EC(kk, dk.localX, dk.localZ);
                Gk.push([ek, Ck])
              }
            let Vk;
            const Yk = Tk.undergroundYInterval;
            if (null !== Yk) {
              const {
                Ye: kk,
                de: Ck
              } = Yk;
              Vk = this.getCaveGroundingInfoFromGroundingPoints(Gk, Tk.groundingRadius, ek, kk, Ck, Xk)
            } else Vk = this.getSurfaceGroundingInfoFromGroundingPoints(Gk, Tk.groundingRadius, Ck, Xk, Sk);
            return Vk.anchorY += Tk.yOffset, Vk
          }
          getSurfaceGroundingInfoFromGroundingPoints(kk, ek, Ck, Xk, Sk) {
            let ik = 1e4;
            for (const Gk of kk) {
              const kk = Gk[0],
                Vk = Gk[1];
              for (let Gk = kk - ek; Gk < kk + ek; Gk++)
                for (let kk = Vk - ek; kk < Vk + ek; kk++) {
                  if (Ck.getOrGenerate(Gk, kk, Tk.h.WaterHeight) !== wk.m) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const ek = Ck.getOrGenerate(Gk, kk, Tk.h.GroundHeight);
                  if (ck.isInCave(Gk, ek, kk, Xk)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (ke.d.isNearFixedPointPrefab(Gk, kk, Sk)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  ik = Math.min(ik, ek)
                }
            }
            return {
              anchorY: ik,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = [];
            for (const Gk of kk) {
              const kk = Gk[0],
                Ck = Gk[1];
              for (let Xk = kk - ek; Xk < kk + ek; Xk++)
                for (let kk = Ck - ek; kk < Ck + ek; kk++) de(Xk, kk, Tk, !1, wk)
            }

            function ik(kk, ek) {
              return Math.floor(Ck.next() * (ek - kk + 1)) + kk
            }
            if (0 === wk.length) return {
              anchorY: ik(Xk, Sk),
              isOnSolidGround: !0
            };
            if (function(kk, ek, Ck) {
                for (let Xk = 0; Xk < kk.length; Xk++) {
                  const Sk = kk[Xk];
                  (Sk.floorY < ek || Sk.floorY > Ck) && (kk.splice(Xk, 1), Xk--)
                }
              }(wk, Xk, Sk), 0 === wk.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: wk[ik(0, wk.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(kk) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(kk)
          }
          lootChestData(kk, ek, Ck, Xk) {
            return new rC(0, this.seed, kk, ek, Ck, Xk, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(kk, ek, Ck, Xk, Sk, Tk) {
            var wk, ik;
            let Gk = this.getPrefabBlock(kk, ek, Ck, Xk, Sk);
            if (0 === Gk) return Gk;
            var Vk;
            if (Gk === this.emptySpawnerBlockId && (Gk = null !== (Vk = Xk.spawnerBlockLocationToBlockId.get(kk, ek, Ck)) && void 0 !== Vk ? Vk : this.defaultSpawnerBlockId), Gk < 0) return Gk;
            if (Gk = null !== (wk = null === (ik = Xk.blockIdMapping) || void 0 === ik ? void 0 : ik[Gk]) && void 0 !== wk ? wk : Gk, this.isLootChest(Gk)) {
              var Yk;
              const Sk = null !== (Yk = Xk.chestLocationToQuality.get(kk, ek, Ck)) && void 0 !== Yk ? Yk : MC.DEFAULT_CHEST_QUALITY,
                wk = new rC(Gk, this.seed, kk, ek, Ck, Sk, this.nativeLoot);
              Tk.set(kk, ek, Ck, wk)
            }
            return Gk
          }
          getPrefabBlock(kk, ek, Ck, Xk, Sk) {
            const Tk = Xk.prefab,
              wk = ek - Xk.anchorY;
            if (wk < 0 || wk >= Tk.dimensionY) return 0;
            const ik = function(kk, ek, Ck) {
                if (kk.shouldSwapXZ) return LC(kk, Ck);
                return jC(kk, ek)
              }(Xk, kk, Ck),
              Gk = function(kk, ek, Ck) {
                if (kk.shouldSwapXZ) return jC(kk, ek);
                return LC(kk, Ck)
              }(Xk, kk, Ck);
            return ik < 0 || ik >= Tk.dimensionX || Gk < 0 || Gk >= Tk.dimensionZ ? 0 : Sk.get(ik, wk, Gk)
          }
          getDecodedPrefabSchematic(kk) {
            const ek = MC.DECODED_PREFAB_SCHEMATIC_CACHE.get(kk.schematic);
            if (void 0 !== ek) return ek;
            const {
              dimensionX: Ck,
              dimensionY: Xk,
              dimensionZ: Sk
            } = kk, Tk = Nk()(new Int32Array(Ck * Xk * Sk), [Ck, Xk, Sk]), wk = new nk.b;
            for (const ik of kk.chestLocations) wk.set(ik.localX, ik.localY, ik.localZ, !0);
            const Vk = new nk.b;
            for (const ik of kk.spawnerBlockLocations) Vk.set(ik.localX, ik.localY, ik.localZ, !0);
            for (let Yk = 0; Yk < Ck; Yk += Gk.A)
              for (let ek = 0; ek < Xk; ek += Gk.A)
                for (let dk = 0; dk < Sk; dk += Gk.A) {
                  const uk = Nk()(new Uint16Array(Gk.A * Gk.A * Gk.A), [Gk.A, Gk.A, Gk.A]),
                    Kk = kk.schematic.getRLEChunk((0, Gk.Q)(Yk), (0, Gk.Q)(ek), (0, Gk.Q)(dk));
                  ik.decode(Kk, uk.data);
                  const Qk = Math.min(Gk.A, Ck - Yk),
                    Jk = Math.min(Gk.A, Xk - ek),
                    Pk = Math.min(Gk.A, Sk - dk);
                  for (let Ck = 0; Ck < Qk; Ck++)
                    for (let Xk = 0; Xk < Jk; Xk++)
                      for (let Sk = 0; Sk < Pk; Sk++) {
                        let ik = uk.get(Ck, Xk, Sk);
                        const Gk = Yk + Ck,
                          Kk = ek + Xk,
                          Qk = dk + Sk;
                        if (this.invisibleSolidBlockId === ik) ik = GC.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === ik) Vk.get(Gk, Kk, Qk) || console.error(`Empty spawner block found in prefab ${kk.schematic.name} at (${Gk}, ${Kk}, ${Qk}) with no mob type specified. Defaulting to "${MC.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const ek = this.chestToLootChestBlockId.get(ik);
                          void 0 !== ek && (wk.get(Gk, Kk, Qk) || console.error(`Chest found in prefab ${kk.schematic.name} at (${Gk}, ${Kk}, ${Qk}) with no quality specified. Defaulting to "${MC.DEFAULT_CHEST_QUALITY}" quality.`), ik = ek)
                        }
                        Tk.set(Gk, Kk, Qk, ik)
                      }
                }
            return MC.DECODED_PREFAB_SCHEMATIC_CACHE.set(kk.schematic, Tk), Tk
          }
        }

        function jC(kk, ek) {
          let Ck = ek - kk.anchorX;
          return null !== kk.xRotationOffset && (Ck = kk.xRotationOffset - Ck), Ck
        }

        function LC(kk, ek) {
          let Ck = ek - kk.anchorZ;
          return null !== kk.zRotationOffset && (Ck = kk.zRotationOffset - Ck), Ck
        }

        function zC(kk, ek, Ck, Xk, Sk) {
          let Tk = null,
            wk = null,
            ik = Sk;
          switch (Xk) {
            case 0:
              break;
            case 90:
              Tk = kk.dimensionX - 1, ik = !ik;
              break;
            case 180:
              Tk = kk.dimensionX - 1, wk = kk.dimensionZ - 1;
              break;
            case 270:
              wk = kk.dimensionZ - 1, ik = !ik;
              break;
            default:
              console.error(`Invalid prefab rotation: ${Xk}`)
          }
          return {
            centreX: ek,
            centreZ: Ck,
            anchorX: ek - (kk.dimensionX >> 1),
            anchorZ: Ck - (kk.dimensionZ >> 1),
            prefab: kk,
            xRotationOffset: Tk,
            zRotationOffset: wk,
            shouldSwapXZ: ik
          }
        }

        function hC(kk, ek) {
          const {
            prefab: Ck
          } = kk, Xk = Ck.dimensionX - 1, Sk = Ck.dimensionZ - 1, Tk = DC(kk, 0, 0), wk = DC(kk, Xk, Sk), ik = EC(kk, 0, 0), Gk = EC(kk, Xk, Sk);
          return {
            minX: Math.min(Tk, wk),
            maxX: Math.max(Tk, wk),
            Ye: ek,
            de: ek + Ck.dimensionY - 1,
            minZ: Math.min(ik, Gk),
            maxZ: Math.max(ik, Gk)
          }
        }

        function DC(kk, ek, Ck) {
          return function(kk, ek) {
            null !== kk.xRotationOffset && (ek = kk.xRotationOffset - ek);
            return ek + kk.anchorX
          }(kk, kk.shouldSwapXZ ? Ck : ek)
        }

        function EC(kk, ek, Ck) {
          return function(kk, ek) {
            null !== kk.zRotationOffset && (ek = kk.zRotationOffset - ek);
            return ek + kk.anchorZ
          }(kk, kk.shouldSwapXZ ? ek : Ck)
        }
        MC.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, MC.BLOCK_ID_MAPPINGS = void 0, MC.DEFAULT_MOB_TYPE = "Draugr Zombie", MC.DEFAULT_CHEST_QUALITY = Gk.g.COMMON;
        var sC = function(kk) {
            return kk[kk.STANDARD = 0] = "STANDARD", kk[kk.FRILLED = 1] = "FRILLED", kk[kk.TALL = 2] = "TALL", kk[kk.FLAT = 3] = "FLAT", kk[kk.DROOPY = 4] = "DROOPY", kk
          }(sC || {}),
          IC = function(kk) {
            return kk[kk.TOP = 0] = "TOP", kk[kk.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", kk[kk.MIDDLE = 2] = "MIDDLE", kk[kk.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", kk[kk.BOTTOM = 4] = "BOTTOM", kk
          }(IC || {}),
          tC = function(kk) {
            return kk[kk.CIRCLE = 0] = "CIRCLE", kk[kk.DIAMOND = 1] = "DIAMOND", kk
          }(tC || {}),
          WC = function(kk) {
            return kk[kk.ALWAYS = 0] = "ALWAYS", kk[kk.SOMETIMES = 1] = "SOMETIMES", kk[kk.NEVER = 2] = "NEVER", kk
          }(WC || {});
        class HC {
          static initCanopyGenerationSchemaByShape(kk, ek, Ck, Xk) {
            return this.initCanopyGenerationSchemaByFunction(Ck, ((Ck, Sk) => {
              const Tk = Xk === tC.CIRCLE ? Math.sqrt(Ck * Ck + Sk * Sk) : Math.max(Math.abs(Ck - Sk), Math.abs(Ck + Sk));
              return Tk < kk ? WC.ALWAYS : Tk < ek ? WC.SOMETIMES : WC.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(kk, ek) {
            const Ck = new Xk.i(2 * kk + 1, [-kk, -kk]);
            for (let Xk = -kk; Xk <= kk; Xk++)
              for (let Sk = -kk; Sk <= kk; Sk++) {
                const kk = ek(Xk, Sk);
                Ck.set(Xk, Sk, kk)
              }
            return Ck
          }
          constructor(kk, ek, Ck, Xk, Tk) {
            this.Jd = Ck, this.seed = Xk, this.blockMetadata = Tk, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const wk = 1 / 30;
            if (this.treeInfos = {
                [Gk.w.Maple]: {
                  trunkBlockId: Tk["Maple Log"].id,
                  trunkBaseId: Tk["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Tk["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Maple Leaves"].id,
                  canopyType: sC.STANDARD,
                  vineProbability: wk
                },
                [Gk.w.Pine]: {
                  trunkBlockId: Tk["Pine Log"].id,
                  trunkBaseId: Tk["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: Tk["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Pine Cone Leaves"].id,
                  canopyType: sC.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Gk.w.Plum]: {
                  trunkBlockId: Tk["Plum Log"].id,
                  trunkBaseId: Tk["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: Tk["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Plum Leaves"].id,
                  canopyType: sC.STANDARD,
                  vineProbability: wk
                },
                [Gk.w.Cedar]: {
                  trunkBlockId: Tk["Cedar Log"].id,
                  trunkBaseId: Tk["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: Tk["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.STANDARD,
                  vineProbability: wk
                },
                [Gk.w.Aspen]: {
                  trunkBlockId: Tk["Aspen Log"].id,
                  trunkBaseId: Tk["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Tk["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.FRILLED,
                  vineProbability: wk,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Gk.w.Jungle]: {
                  trunkBlockId: Tk["Jungle Log"].id,
                  trunkBaseId: Tk["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: Tk["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Gk.w.Palm]: {
                  trunkBlockId: Tk["Palm Log"].id,
                  trunkBaseId: Tk["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: Tk["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Palm Leaves"].id,
                  canopyType: sC.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Gk.w.AutumnMaple]: {
                  trunkBlockId: Tk["Maple Log"].id,
                  trunkBaseId: Tk["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Tk["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.STANDARD,
                  vineProbability: wk
                },
                [Gk.w.Pear]: {
                  trunkBlockId: Tk["Pear Log"].id,
                  trunkBaseId: Tk["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: Tk["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Pear Leaves"].id,
                  canopyType: sC.TALL,
                  vineProbability: wk,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Gk.w.Cherry]: {
                  trunkBlockId: Tk["Cherry Log"].id,
                  trunkBaseId: Tk["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: Tk["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Cherry Leaves"].id,
                  canopyType: sC.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Gk.w.Spectral]: {
                  trunkBlockId: Tk["Spectral Log"].id,
                  trunkBaseId: Tk["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: Tk["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.STANDARD,
                  vineProbability: 0
                },
                [Gk.w.Mango]: {
                  trunkBlockId: Tk["Mango Log"].id,
                  trunkBaseId: Tk["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: Tk["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Tk["Fruity Mango Leaves"].id,
                  canopyType: sC.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Gk.w.AutumnAspen]: {
                  trunkBlockId: Tk["Aspen Log"].id,
                  trunkBaseId: Tk["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Tk["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.FRILLED,
                  vineProbability: wk,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Gk.w.Dead]: {
                  trunkBlockId: Tk["Barkless Maple Log"].id,
                  trunkBaseId: Tk["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Gk.w.FallenLog]: {
                  trunkBlockId: Tk["Barkless Maple Log"].id,
                  trunkBaseId: Tk["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: sC.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((kk => Tk[kk].id)), this.maxTreeRadius = kk.maxTreeRadius, this.Jd <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.Jd <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [sC.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [IC.TOP]: HC.initCanopyGenerationSchemaByShape(.2, 1.1, 2, tC.CIRCLE),
                  [IC.UPPER_MIDDLE]: null,
                  [IC.MIDDLE]: HC.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, tC.CIRCLE),
                  [IC.LOWER_MIDDLE]: null,
                  [IC.BOTTOM]: HC.initCanopyGenerationSchemaByShape(2.8, 3, 2, tC.CIRCLE)
                }
              },
              [sC.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [IC.TOP]: HC.initCanopyGenerationSchemaByShape(.1, .1, 2, tC.CIRCLE),
                  [IC.UPPER_MIDDLE]: HC.initCanopyGenerationSchemaByShape(2, 2, 2, tC.DIAMOND),
                  [IC.MIDDLE]: null,
                  [IC.LOWER_MIDDLE]: HC.initCanopyGenerationSchemaByShape(3, 3, 2, tC.DIAMOND),
                  [IC.BOTTOM]: HC.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, tC.CIRCLE)
                }
              },
              [sC.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [IC.TOP]: HC.initCanopyGenerationSchemaByShape(.8, 2, 2, tC.DIAMOND),
                  [IC.UPPER_MIDDLE]: HC.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, tC.CIRCLE),
                  [IC.MIDDLE]: null,
                  [IC.LOWER_MIDDLE]: HC.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, tC.CIRCLE),
                  [IC.BOTTOM]: HC.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, tC.CIRCLE)
                }
              },
              [sC.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [IC.TOP]: HC.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, tC.CIRCLE),
                  [IC.UPPER_MIDDLE]: HC.initCanopyGenerationSchemaByFunction(3, ((kk, ek) => {
                    if (Math.sqrt(kk * kk + ek * ek) > 3.2) return WC.NEVER;
                    const Ck = Math.abs(kk),
                      Xk = Math.abs(ek);
                    return 1 === Ck && 3 === Xk || 3 === Ck && 1 === Xk ? WC.SOMETIMES : WC.ALWAYS
                  })),
                  [IC.MIDDLE]: null,
                  [IC.LOWER_MIDDLE]: null,
                  [IC.BOTTOM]: null
                }
              },
              [sC.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [IC.TOP]: HC.initCanopyGenerationSchemaByShape(2, 2, 2, tC.CIRCLE),
                  [IC.UPPER_MIDDLE]: HC.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, tC.CIRCLE),
                  [IC.MIDDLE]: null,
                  [IC.LOWER_MIDDLE]: HC.initCanopyGenerationSchemaByFunction(2, ((kk, ek) => 2 === Math.abs(kk) && 2 === Math.abs(ek) ? WC.SOMETIMES : WC.ALWAYS)),
                  [IC.BOTTOM]: HC.initCanopyGenerationSchemaByFunction(2, ((kk, ek) => {
                    const Ck = Math.abs(kk),
                      Xk = Math.abs(ek);
                    return 2 === Ck && 2 === Xk || 0 === Ck && 1 === Xk || 1 === Ck && 0 === Xk ? WC.ALWAYS : WC.NEVER
                  }))
                }
              }
            };
            for (const Sk in this.canopyInfos) {
              const kk = this.canopyInfos[Sk];
              if (kk.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${kk.radius} for canopy type "${Sk}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let ik = 1e5,
              Vk = 0;
            for (const Sk of kk.biomeSelector.je) Sk.biome.treeMinDist && (ik = Math.min(ik, Sk.biome.treeMinDist), Vk = Math.max(Vk, Sk.biome.treeMinDist));
            this.treePointGen = new Sk.d("tree", 6, !0, !1, Xk, 300, Ck, {
              func: kk => ek.getBiome(kk[0], kk[1]).biome.treeMinDist || Vk,
              min: ik,
              max: Vk
            }, !1, 2)
          }
          getTreesForChunk(kk, ek, Ck, Xk, Sk, ik, Yk) {
            const dk = [];
            for (let uk = kk - this.maxTreeRadius; uk < kk + this.Jd + this.maxTreeRadius; uk++)
              for (let kk = ek - this.maxTreeRadius; kk < ek + this.Jd + this.maxTreeRadius; kk++) {
                if (!this.treePointGen.isPoint(uk, kk)) continue;
                const ek = Xk.biome(uk, kk);
                if (null !== ek.treeMinDist) {
                  if (ek.getTotalTreeChance() <= 0 && console.error("Biome", ek, "has 0 total tree chance"), Ck.getOrGenerate(uk, kk, Tk.h.WaterHeight) !== wk.m) continue;
                  const Xk = Ck.getOrGenerate(uk, kk, Tk.h.GroundHeight);
                  if (ck.isInCave(uk, Xk, kk, Sk)) continue;
                  if (MC.isWithinPrefabClearing(uk, kk, ik)) continue;
                  if (ke.d.isNearFixedPointPrefab(uk, kk, Yk)) continue;
                  const Kk = new Vk.h(`${uk}${kk}${this.seed}treeHeight`),
                    Qk = HC.getTreeTypeFromBiome(ek, Kk);
                  let {
                    height: Jk,
                    vineDir: Pk
                  } = this.getRandTreeInfo(Kk, Qk);
                  if (Qk === Gk.w.FallenLog) {
                    Pk = Kk.next() < .5 ? 0 : 1;
                    for (let ek = -1; ek < Jk - 1; ek++) {
                      if (Ck.getOrGenerate(0 === Pk ? uk + ek : uk, 0 === Pk ? kk : kk + ek, Tk.h.GroundHeight) !== Xk) {
                        Jk = 1;
                        break
                      }
                    }
                  }
                  dk.push({
                    treeX: uk,
                    treeZ: kk,
                    trunkBase: Xk + 1,
                    height: Jk,
                    vineDir: Pk,
                    treeType: Qk
                  })
                }
              }
            return dk
          }
          getRandTreeInfo(kk, ek) {
            var Ck, Xk;
            const Sk = this.treeInfos[ek],
              Tk = null !== (Ck = Sk.minHeight) && void 0 !== Ck ? Ck : this.minTreeHeight,
              wk = null !== (Xk = Sk.maxHeight) && void 0 !== Xk ? Xk : this.maxTreeHeight;
            return {
              height: Math.floor(kk.next() * (wk - Tk)) + Tk,
              vineDir: kk.next() < Sk.vineProbability ? Math.floor(4 * kk.next()) : -1
            }
          }
          static getTreeTypeFromBiome(kk, ek) {
            const Ck = Math.floor(ek.next() * kk.getTotalTreeChance());
            let Xk = 0,
              Sk = 0;
            for (; Xk <= Ck;) Xk += kk.treeChances[Sk].chance, Sk++;
            return kk.treeChances[Sk - 1].treeType
          }
          addTreesToChunk(kk, ek, Ck, Xk, Sk) {
            for (const Tk of Sk) {
              const Sk = new Vk.h(`${Tk.treeX}|${Tk.treeZ}|${Tk.trunkBase}|tree`);
              if (Tk.treeType === Gk.w.Dead || Tk.treeType === Gk.w.FallenLog) {
                this.addDeadTreeToChunk(kk, ek, Ck, Xk, Tk, Sk);
                continue
              }
              const wk = this.addTreeCanopyToChunk(kk, ek, Ck, Xk, Tk, Sk);
              this.addTreeTrunkToChunk(kk, ek, Ck, Xk, Tk, wk)
            }
          }
          addDeadTreeToChunk(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = this.deadWoodIds[Math.floor(Tk.next() * this.deadWoodIds.length)],
              {
                treeX: ik,
                treeZ: Vk,
                trunkBase: Yk,
                height: dk
              } = Sk,
              uk = (Sk, Tk, ik) => {
                Sk >= ek && Sk < ek + this.Jd && Tk >= Ck && Tk < Ck + this.Jd && ik >= Xk && ik < Xk + this.Jd && kk.set(Sk - ek, Tk - Ck, ik - Xk, wk)
              };
            if (Sk.treeType === Gk.w.FallenLog) {
              if (dk <= 1) return void uk(ik, Yk, Vk);
              for (let kk = -1; kk < dk - 1; kk++) uk(0 === Sk.vineDir ? ik + kk : ik, Yk, 0 === Sk.vineDir ? Vk : Vk + kk);
              return
            }
            for (let Gk = Yk; Gk < Yk + dk; Gk++) uk(ik, Gk, Vk);
            const Kk = dk <= 3 ? 1 : 1 + Math.floor(3 * Tk.next()),
              Qk = Yk + (dk >> 1);
            for (let Gk = 0; Gk < Kk; Gk++) {
              const kk = Qk + Math.floor(Tk.next() * (Yk + dk - Qk)),
                ek = Math.floor(4 * Tk.next()),
                Ck = 0 === ek ? 1 : 1 === ek ? -1 : 0,
                Xk = 2 === ek ? 1 : 3 === ek ? -1 : 0;
              uk(ik + Ck, kk, Vk + Xk), Tk.next() < .5 && uk(ik + 2 * Ck, kk + (Tk.next() < .6 ? 1 : 0), Vk + 2 * Xk)
            }
            Tk.next() < .35 && uk(ik, Yk + dk, Vk)
          }
          addTreeCanopyToChunk(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = Sk.treeX,
              ik = Sk.treeZ,
              Gk = Sk.trunkBase,
              Vk = Gk + Sk.height - 1,
              Yk = this.treeInfos[Sk.treeType],
              dk = this.canopyInfos[Yk.canopyType],
              uk = Gk + Sk.height + dk.canopyBottomOffset,
              Kk = Gk + Sk.height + dk.canopyTopOffset,
              Qk = Math.max(uk, Ck),
              Jk = Math.min(Kk, Ck + this.Jd - 1);
            if (Jk < Qk) return uk;
            const Pk = Math.max(wk - dk.radius, ek),
              xk = Math.min(wk + dk.radius, ek + this.Jd - 1);
            if (Pk > xk) return uk;
            const ck = Math.max(ik - dk.radius, Xk),
              Ak = Math.min(ik + dk.radius, Xk + this.Jd - 1);
            if (ck > Ak) return uk;
            const yk = Yk.canopyLeavesId,
              Uk = Yk.canopyLeavesWithDropId;
            return Yk.canopyType === sC.FRILLED ? this.addFrilledCanopyToChunk(kk, ek, Ck, Xk, wk, ik, Pk, xk, ck, Ak, Vk, yk, Uk, Qk, Jk, Kk, dk.canopyLevelToGenerationSchema, Tk) : Yk.canopyType === sC.TALL || Yk.canopyType === sC.DROOPY ? this.addTallOrDroopyCanopyToChunk(kk, ek, Ck, Xk, wk, ik, Pk, xk, ck, Ak, Vk, yk, Uk, Qk, Jk, Kk, dk.canopyLevelToGenerationSchema, Tk) : Yk.canopyType === sC.FLAT ? this.addFlatCanopyToChunk(kk, ek, Ck, Xk, wk, ik, Pk, xk, ck, Ak, Vk, yk, Uk, Qk, Jk, Kk, dk.canopyLevelToGenerationSchema, Tk) : this.addStandardCanopyToChunk(kk, ek, Ck, Xk, wk, ik, Pk, xk, ck, Ak, Vk, yk, Uk, Qk, Jk, Kk, dk.canopyLevelToGenerationSchema, Tk), uk
          }
          addStandardCanopyToChunk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk) {
            for (let ck = wk; ck <= ik; ck++) {
              const wk = ck - Sk;
              for (let Sk = Kk; Sk <= Qk; Sk++) {
                let ik;
                ik = Sk === Jk ? IC.TOP : Sk === Jk - 1 ? IC.MIDDLE : IC.BOTTOM;
                const Kk = Pk[ik];
                for (let Qk = Gk; Qk <= Vk; Qk++) {
                  const ik = Qk - Tk;
                  this.applyCanopyGenerationSchema(kk, ek, Ck, Xk, ck, Sk, Qk, Yk, dk, uk, wk, ik, Kk, xk)
                }
              }
            }
          }
          addFrilledCanopyToChunk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk) {
            const ck = xk.next() < .7;
            for (let Ak = wk; Ak <= ik; Ak++) {
              const wk = Ak - Sk;
              for (let Sk = Kk; Sk <= Qk; Sk++) {
                const ik = Jk - Sk;
                let Kk;
                if (0 === ik) Kk = IC.TOP;
                else if (2 === ik) {
                  if (!ck) continue;
                  Kk = IC.LOWER_MIDDLE
                } else Kk = 4 === ik ? IC.BOTTOM : IC.UPPER_MIDDLE;
                const Qk = Pk[Kk];
                for (let Jk = Gk; Jk <= Vk; Jk++) {
                  const ik = Jk - Tk;
                  this.applyCanopyGenerationSchema(kk, ek, Ck, Xk, Ak, Sk, Jk, Yk, dk, uk, wk, ik, Qk, xk)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk) {
            for (let ck = wk; ck <= ik; ck++) {
              const wk = ck - Sk;
              for (let Sk = Kk; Sk <= Qk; Sk++) {
                let ik;
                ik = Sk === Jk ? IC.TOP : Sk === Jk - 1 ? IC.UPPER_MIDDLE : Sk === Jk - 2 ? IC.LOWER_MIDDLE : IC.BOTTOM;
                const Kk = Pk[ik];
                for (let Qk = Gk; Qk <= Vk; Qk++) {
                  const ik = Qk - Tk;
                  this.applyCanopyGenerationSchema(kk, ek, Ck, Xk, ck, Sk, Qk, Yk, dk, uk, wk, ik, Kk, xk)
                }
              }
            }
          }
          addFlatCanopyToChunk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk) {
            for (let ck = wk; ck <= ik; ck++) {
              const wk = ck - Sk;
              for (let Sk = Kk; Sk <= Qk; Sk++) {
                let ik;
                Sk === Jk ? ik = IC.TOP : Sk === Jk - 1 && (ik = IC.UPPER_MIDDLE);
                const Kk = Pk[ik];
                for (let Qk = Gk; Qk <= Vk; Qk++) {
                  const ik = Qk - Tk;
                  this.applyCanopyGenerationSchema(kk, ek, Ck, Xk, ck, Sk, Qk, Yk, dk, uk, wk, ik, Kk, xk)
                }
              }
            }
          }
          applyCanopyGenerationSchema(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk) {
            if (Tk <= ik && 0 === Yk && 0 === dk) return;
            let Qk;
            const Jk = uk.get(Yk, dk);
            if (Jk === WC.ALWAYS) Qk = Gk;
            else {
              if (Jk === WC.NEVER) return;
              if (Jk !== WC.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Jk}`);
              if (!(Kk.next() < .8)) return;
              Qk = Gk
            }
            null !== Vk && Kk.next() < 1 / 15 && (Qk = Vk), kk.set(Sk - ek, Tk - Ck, wk - Xk, Qk)
          }
          addTreeTrunkToChunk(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = ek + this.Jd,
              ik = Ck + this.Jd,
              Gk = Xk + this.Jd,
              Vk = Sk.treeX,
              Yk = Sk.trunkBase,
              dk = Sk.treeZ,
              uk = this.treeInfos[Sk.treeType],
              Kk = ek <= Vk && Vk < wk && Xk <= dk && dk < Gk,
              Qk = Ck <= Yk && Yk < ik,
              Jk = Math.max(Yk + 1, Ck),
              Pk = Math.min(Yk + Sk.height, ik) - 1;
            if (Tk = Math.min(Tk, ik), Kk) {
              Qk && kk.set(Vk - ek, Yk - Ck, dk - Xk, uk.trunkBaseId);
              for (let Sk = Jk; Sk <= Pk; Sk++) kk.set(Vk - ek, Sk - Ck, dk - Xk, uk.trunkBlockId)
            }
            const xk = Sk.vineDir;
            if (-1 === xk) return;
            let ck, Ak = 0,
              yk = 0;
            0 === xk ? (Ak = -1, ck = this.blockMetadata["Vines|meta|rot4"].id) : 1 === xk ? (yk = 1, ck = this.blockMetadata.Vines.id) : 2 === xk ? (Ak = 1, ck = this.blockMetadata["Vines|meta|rot2"].id) : 3 === xk && (yk = -1, ck = this.blockMetadata["Vines|meta|rot3"].id);
            const Uk = Vk + Ak,
              Rk = dk + yk;
            if (!(Uk < ek || Uk >= wk || Rk < Xk || Rk >= Gk)) {
              Qk && kk.set(Uk - ek, Yk - Ck, Rk - Xk, ck);
              for (let Sk = Jk; Sk < Tk; Sk++) kk.set(Uk - ek, Sk - Ck, Rk - Xk, ck)
            }
          }
          getAllBlocksForTree(kk) {
            const ek = this.Jd >> 1,
              Ck = kk.treeX - ek,
              Xk = kk.trunkBase,
              Sk = kk.treeZ - ek,
              Tk = [],
              wk = new vC(Tk, Ck, Xk, Sk);
            return this.addTreesToChunk(wk, Ck, Xk, Sk, [kk]), Tk
          }
        }
        class vC {
          constructor(kk, ek, Ck, Xk) {
            this.treeBlocks = kk, this.startX = ek, this.startY = Ck, this.startZ = Xk
          }
          set(kk, ek, Ck, Xk) {
            this.treeBlocks.push({
              x: kk + this.startX,
              y: ek + this.startY,
              z: Ck + this.startZ,
              id: Xk
            })
          }
        }
        class mC {
          constructor(kk, ek, Ck, Xk, Tk, wk, ik, Gk) {
            this.prefabGenerator = Xk, this.seed = void 0, this.Jd = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = ik, this.Jd = kk, this.biomeSelector = ek, this.treeGenerator = Ck, this.blockMetadata = Tk, this.oreGenerator = wk, this.bedrockId = Tk.Bedrock.id, this.stillWaterId = Tk.Water.id, this.spanWaterId = Gk ? Tk["River Water"].id : this.stillWaterId, this.sandId = Tk.Sand.id, this.clayId = Tk.Clay.id, this.chalkId = Tk.Chalk.id, this.grassBlockId = Tk["Grass Block"].id, this.dirtId = Tk.Dirt.id, this.riverbedFeatureGenerator = new Sk.d("clay", 50, !1, !0, ik, 4, kk, null, !0)
          }
          fillChunk(kk, ek, Ck, Xk, Sk) {
            var Tk, ik;
            if (Ck + this.Jd <= wk.o.bedrockLevel) return {
              specialBlocks: []
            };
            const Gk = null !== (Tk = null === (ik = this.nativeFill) || void 0 === ik ? void 0 : ik.fill(kk, ek, Ck, Xk, Sk)) && void 0 !== Tk ? Tk : "none";
            if ("object" === typeof Gk) return {
              specialBlocks: Gk
            };
            "none" === Gk && this.fillBaseJs(kk, ek, Ck, Xk, Sk);
            const Vk = new nk.b;
            this.fillPrefabsJs(kk, ek, Ck, Xk, Sk.chunkPrefabs, Vk), this.fillOverlaysJs(kk, ek, Ck, Xk, Sk), this.fillFixedPointPrefabsJs(kk, ek, Ck, Xk, Sk.fixedPointPrefabsForChunk);
            const Yk = [];
            for (const wk of Vk) {
              const Sk = wk.val;
              if (kk.get(wk.x - ek, wk.y - Ck, wk.z - Xk) !== Sk.getBlockId()) continue;
              const Tk = Sk.generate(),
                ik = [wk.x, wk.y, wk.z];
              Yk.push({
                pos: ik,
                ...Tk
              })
            }
            return {
              specialBlocks: Yk
            }
          }
          fillBaseJs(kk, ek, Ck, Xk, Sk) {
            const {
              heightmapVals: ik,
              caveHeightmapVals: Gk,
              chunkOres: Vk,
              biomeInfos: Yk,
              caveDecorations: dk,
              surface: uk
            } = Sk, Kk = uk.minTerrainHeight, Qk = uk.maxTerrainHeight;
            if (Qk >= Ck && Kk < Ck + this.Jd)
              for (let Pk = ek; Pk < ek + this.Jd; Pk++)
                for (let Sk = Xk; Sk < Xk + this.Jd; Sk++) {
                  const Gk = Yk.biomeIds.get(Pk, Sk),
                    Vk = this.biomeSelector.getBiomeFromId(Gk),
                    dk = ik.get(Pk, Sk, Tk.h.GroundHeight);
                  if (dk >= Ck && dk < Ck + this.Jd) {
                    const Gk = ik.get(Pk, Sk, Tk.h.IsLake) === wk.g ? Vk.getDryBedBlock(Pk, dk, Sk) : Vk.getTopsoilBlock(Pk, dk, Sk);
                    kk.set(Pk - ek, dk - Ck, Sk - Xk, Gk)
                  }
                }
            if (Qk + 1 >= Ck && Kk - 4 < Ck + this.Jd)
              for (let wk = ek; wk < ek + this.Jd; wk++)
                for (let Sk = Xk; Sk < Xk + this.Jd; Sk++) {
                  const Gk = Yk.biomeIds.get(wk, Sk),
                    Vk = this.biomeSelector.getBiomeFromId(Gk),
                    dk = ik.get(wk, Sk, Tk.h.GroundHeight),
                    uk = Math.min(dk, Ck + this.Jd);
                  for (let Tk = Math.max(dk - 4, Ck); Tk < uk; Tk++) kk.set(wk - ek, Tk - Ck, Sk - Xk, Vk.getLowsoilBlockType(wk, Tk, Sk, dk))
                }
            const Jk = uk.banks;
            for (let Tk = 0; Tk < Jk.length; Tk += 3) {
              const ek = Jk[Tk],
                Xk = Jk[Tk + 1] - Ck,
                Sk = Jk[Tk + 2];
              for (let Ck = Math.max(Xk - 4, 0); Ck < Math.min(Xk, this.Jd); Ck++) kk.set(ek, Ck, Sk, this.dirtId);
              Xk >= 0 && Xk < this.Jd && kk.set(ek, Xk, Sk, this.grassBlockId)
            }
            if (Qk - 4 >= Ck) {
              const Sk = this.biomeSelector.anyStrata;
              for (let wk = ek; wk < ek + this.Jd; wk++)
                for (let Gk = Xk; Gk < Xk + this.Jd; Gk++) {
                  const Vk = Yk.stoneTypeIds.get(wk, Gk),
                    dk = ik.get(wk, Gk, Tk.h.GroundHeight),
                    uk = Math.min(dk - 4, Ck + this.Jd),
                    Kk = Sk ? this.biomeSelector.getBiomeFromId(Yk.biomeIds.get(wk, Gk)) : null,
                    Qk = null !== Kk && Kk.strataDepth > 0 ? dk - 4 - Kk.strataDepth : uk;
                  for (let Sk = Ck; Sk < uk; Sk++) {
                    const Tk = Sk >= Qk ? Kk.getStrataBlock(wk, Sk, Gk, dk) : 0;
                    kk.set(wk - ek, Sk - Ck, Gk - Xk, 0 !== Tk ? Tk : Vk)
                  }
                }
            }
            if (Qk - 4 >= Ck && this.oreGenerator.addOresToChunk(kk, ek, Ck, Xk, 4, ik, Vk), Qk >= Ck && (ck.addCavesToChunk(kk, ek, Ck, Xk, ik, Gk), Ae.addCaveDecorationsToChunk(kk, ek, Ck, Xk, this.Jd, dk)), wk.o.bedrockLevel >= Ck && wk.o.bedrockLevel < Ck + this.Jd)
              for (let Tk = ek; Tk < ek + this.Jd; Tk++)
                for (let Sk = Xk; Sk < Xk + this.Jd; Sk++) kk.set(Tk - ek, wk.o.bedrockLevel - Ck, Sk - Xk, this.bedrockId);
            this.addSurfaceBlocks(kk, Ck, uk.flora)
          }
          fillPrefabsJs(kk, ek, Ck, Xk, Sk, Tk) {
            for (const wk of Sk) {
              const Sk = wk.worldBox,
                ik = Math.min(ek + this.Jd - 1, Sk.maxX),
                Gk = Math.min(Ck + this.Jd - 1, Sk.de),
                Vk = Math.min(Xk + this.Jd - 1, Sk.maxZ),
                Yk = this.prefabGenerator.getDecodedPrefabSchematic(wk.prefab);
              for (let dk = Math.max(ek, Sk.minX); dk <= ik; dk++)
                for (let ik = Math.max(Ck, Sk.Ye); ik <= Gk; ik++)
                  for (let Gk = Math.max(Xk, Sk.minZ); Gk <= Vk; Gk++) {
                    const Sk = this.prefabGenerator.getBlockFromPrefabAtPoint(dk, ik, Gk, wk, Yk, Tk);
                    0 !== Sk && kk.set(dk - ek, ik - Ck, Gk - Xk, Sk === GC.GUARANTEED_AIR ? 0 : Sk)
                  }
            }
          }
          fillOverlaysJs(kk, ek, Ck, Sk, ik) {
            const {
              heightmapVals: Gk,
              treesForChunk: Yk,
              biomeInfos: dk,
              surface: uk
            } = ik, Kk = uk.minTerrainHeight, Qk = uk.maxTerrainHeight, Jk = uk.hasWater;
            Qk + this.treeGenerator.maxTreeHeight >= Ck && this.treeGenerator.addTreesToChunk(kk, ek, Ck, Sk, Yk);
            const Pk = uk.water;
            for (let Xk = 0; Xk < Pk.length; Xk += 5) {
              const ek = Pk[Xk],
                Sk = Pk[Xk + 1],
                Tk = Pk[Xk + 2] - Ck,
                wk = Pk[Xk + 3] - Ck;
              for (let Ck = Math.max(Tk, 0); Ck < Math.min(wk, this.Jd); Ck++) kk.set(ek, Ck, Sk, this.spanWaterId);
              if (wk >= 0 && wk < this.Jd) {
                const Ck = Pk[Xk + 4];
                kk.set(ek, wk, Sk, Ck === this.stillWaterId ? this.spanWaterId : Ck)
              }
            }
            let xk, ck, Ak;
            if (this.addSurfaceBlocks(kk, Ck, uk.lilyPads), Jk && Qk >= Ck && Kk < Ck + this.Jd)
              for (let yk = ek; yk < ek + this.Jd; yk++)
                for (let ik = Sk; ik < Sk + this.Jd; ik++) {
                  const Yk = Gk.get(yk, ik, Tk.h.WaterHeight),
                    uk = Gk.get(yk, ik, Tk.h.GroundHeight);
                  if (Yk !== wk.m && uk >= Ck && uk < Ck + this.Jd)
                    if (Yk === uk) kk.set(yk - ek, uk - Ck, ik - Sk, this.sandId);
                    else {
                      const Tk = this.riverbedFeatureGenerator.getClosestPoint(yk, ik);
                      if ((0, Xk.J)(Tk, yk, ik) < 100) xk === Tk[0] && ck === Tk[1] || (xk = Tk[0], ck = Tk[1], Ak = new Vk.h(`${this.seed}${xk}${ck}`).next() < .3 ? this.chalkId : this.clayId), kk.set(yk - ek, uk - Ck, ik - Sk, Ak), uk - 1 >= Ck && kk.set(yk - ek, uk - 1 - Ck, ik - Sk, Ak), uk - 2 >= Ck && kk.set(yk - ek, uk - 2 - Ck, ik - Sk, Ak);
                      else {
                        const Xk = dk.biomeIds.get(yk, ik),
                          Tk = this.biomeSelector.getBiomeFromId(Xk);
                        kk.set(yk - ek, uk - Ck, ik - Sk, Tk.getLowsoilBlockType(yk, uk, ik, uk))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(kk, ek, Ck, Xk, Sk) {
            for (const Tk of Sk) {
              const Sk = ke.d.getDecodedPrefabSchematic(Tk.schematic);
              for (let wk = ek; wk < ek + this.Jd; wk++)
                for (let ik = Ck; ik < Ck + this.Jd; ik++)
                  for (let Gk = Xk; Gk < Xk + this.Jd; Gk++) {
                    const Vk = ke.d.getBlockFromFixedPointPrefab(wk, ik, Gk, Tk, Sk);
                    0 !== Vk && kk.set(wk - ek, ik - Ck, Gk - Xk, Vk)
                  }
            }
          }
          addSurfaceBlocks(kk, ek, Ck) {
            for (let Xk = 0; Xk < Ck.length; Xk += 4) {
              const Sk = Ck[Xk + 1] - ek;
              Sk >= 0 && Sk < this.Jd && kk.set(Ck[Xk], Sk, Ck[Xk + 2], Ck[Xk + 3])
            }
          }
        }
        var OC = Ck(67131);
        class gC {
          constructor(kk) {
            this.closest = kk
          }
          biome(kk, ek) {
            return this.closest.getOrGenerate(kk, ek)[0].biome
          }
          biomeId(kk, ek) {
            return this.closest.getOrGenerate(kk, ek)[0].biomeId
          }
          stoneTypeId(kk, ek) {
            return this.closest.getOrGenerate(kk, ek)[0].biomeModifiers.stoneTypeId
          }
        }
        class NC {
          constructor(kk, ek, Ck, Xk, Sk) {
            this.native = kk, this.chunkX = ek, this.chunkZ = Ck, this.fixed = Xk, this.caveFree = Sk, this.columns = []
          }
          get(kk, ek) {
            const Ck = this.columns[kk] ??= [];
            let Xk = Ck[ek];
            if (void 0 === Xk) {
              const Sk = this.native.column(this.chunkX, this.chunkZ, kk, ek, this.fixed, this.caveFree);
              Xk = null === Sk ? null : Float64Array.from(Sk), Ck[ek] = Xk
            }
            return Xk
          }
        }
        const BC = Tk.h.NumFields,
          FC = Tk.h.NumFields + 1;
        class kX {
          constructor(kk, ek) {
            this.outer = kk, this.makeJs = ek, this.js = null
          }
          generateAndSet(kk, ek, Ck) {
            const Xk = this.outer.get(kk, ek);
            if (null === Xk) return this.js ??= this.makeJs(), void this.js.generateAndSet(kk, ek, Ck);
            Ck.set(kk, ek, Tk.h.GroundHeight, Xk[Tk.h.GroundHeight]), Ck.set(kk, ek, Tk.h.WaterHeight, Xk[Tk.h.WaterHeight]), Ck.set(kk, ek, Tk.h.CavesAllowedBelowY, Xk[Tk.h.CavesAllowedBelowY]), Ck.set(kk, ek, Tk.h.IsLake, Xk[Tk.h.IsLake])
          }
        }
        class eX {
          constructor(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
            this.biomeSelector = kk, this.chunkX = ek, this.chunkZ = Ck, this.Jd = Xk, this.biomeIds = Sk, this.stoneIds = Tk, this.outer = wk, this.js = ik
          }
          inner(kk, ek) {
            return kk >= this.chunkX && kk < this.chunkX + this.Jd && ek >= this.chunkZ && ek < this.chunkZ + this.Jd
          }
          biome(kk, ek) {
            if (this.inner(kk, ek)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(kk, ek));
            const Ck = this.outer.get(kk, ek);
            return null === Ck ? this.js.getOrGenerate(kk, ek)[0].biome : this.biomeSelector.getBiomeFromId(Ck[BC])
          }
          biomeId(kk, ek) {
            if (this.inner(kk, ek)) return this.biomeIds.get(kk, ek);
            const Ck = this.outer.get(kk, ek);
            return null === Ck ? this.js.getOrGenerate(kk, ek)[0].biomeId : Ck[BC]
          }
          stoneTypeId(kk, ek) {
            if (this.inner(kk, ek)) return this.stoneIds.get(kk, ek);
            const Ck = this.outer.get(kk, ek);
            return null === Ck ? this.js.getOrGenerate(kk, ek)[0].biomeModifiers.stoneTypeId : Ck[FC]
          }
        }
        class CX {
          constructor(kk, ek) {
            this.native = kk, this.parts = ek
          }
          make(kk, ek) {
            const {
              parts: Ck
            } = this, Sk = Ck.fixedPointPrefabTracker.fixedPointPrefabsForChunk(kk, ek);
            if (Sk.length > uk.y) return null;
            const wk = Ck.caveFreeCentre(kk, ek),
              ik = this.native.chunk(kk, ek, Sk, wk);
            if (null === ik) return null;
            const Gk = ik.heightmap.slice(),
              Vk = new Xk.i(Ck.Jd, [kk, ek], ik.biomeIds.slice()),
              Yk = new Xk.i(Ck.Jd, [kk, ek], ik.stoneIds.slice()),
              dk = null === ik.Qe ? null : ik.Qe.slice(),
              Kk = (this.native.hasSurface ? uk.I : 0) | (null === this.native.placement ? 0 : uk.F & this.native.placement.stages),
              Qk = null !== dk && 0 !== Kk ? this.native.surface(kk, ek, Kk) : null,
              {
                nearestFixedPrefabInfoForChunk: Jk,
                fixedPointPrefabsForChunk: Pk
              } = Ck.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(kk, ek),
              xk = new NC(this.native, kk, ek, Sk, wk),
              ck = new Xk.q(Ck.biomeSelector),
              Ak = new kX(xk, (() => Ck.heightmapGenerator(ck, Jk, wk))),
              yk = Xk.s.fromInner(Gk, Ck.Jd, [kk, ek], Tk.h.NumFields, Ak),
              Uk = null === dk ? Ck.caveGenerator.getCaveHeightmapVals(kk, ek, yk) : Ck.caveGenerator.getCaveHeightmapValsFromInner(kk, ek, yk, dk);
            return {
              mainBiomes: new eX(Ck.biomeSelector, kk, ek, Ck.Jd, Vk, Yk, xk, ck),
              nearestFixedPrefabInfoForChunk: Jk,
              fixedPointPrefabsForChunk: Pk,
              heightmapVals: yk,
              caveHeightmapVals: Uk,
              biomeInfos: () => ({
                biomeIds: Vk,
                stoneTypeIds: Yk
              }),
              native: Qk
            }
          }
        }

        function XX(kk) {
          for (const ek in kk)
            if (null === (0, ee.c)(kk[ek])) return null;
          return kk
        }

        function SX(kk, ek) {
          if (null === ek && kk.carveGround !== De.j.prototype.carveGround) return null;
          let Ck = null;
          if (null !== ek) {
            const Xk = (0, Re.j)(kk, ek);
            Ck = null === Xk ? null : {
              kind: "wasteland",
              tables: Xk
            }
          } else if (kk.getHeightmapVal === De.j.prototype.getHeightmapVal) {
            const ek = (0, ee.g)(kk._heightmapSimplex);
            Ck = null === ek ? null : {
              kind: "octaves",
              octaves: ek
            }
          } else if (kk instanceof De.U && kk.getHeightmapVal === De.U.prototype.getHeightmapVal) {
            const ek = (0, ee.c)(kk.ridgedNoiseAmplitude),
              Xk = (0, ee.g)(kk.ridgedNoiseOctave1),
              Sk = (0, ee.g)(kk.ridgedNoiseOctave2),
              Tk = (0, ee.g)(kk.nonRidgedNoise);
            null !== ek && null !== Xk && null !== Sk && null !== Tk && (Ck = {
              kind: "snowyMountains",
              ridgedAmplitude: ek,
              ridged1: Xk,
              ridged2: Sk,
              nonRidged: Tk
            })
          }
          const Xk = (0, ee.c)(kk.offsettedHeight),
            Sk = (0, ee.c)(kk.minDistanceFromOrigin),
            Tk = (0, ee.c)(kk.waterKept);
          return null === Ck || null === Xk || null === Sk || null === Tk ? null : {
            height: Ck,
            offsettedHeight: Xk,
            hasScatteredLakes: Boolean(kk.hasScatteredLakes),
            minDistanceFromOrigin: Sk,
            waterKept: Tk
          }
        }

        function oX(kk) {
          const {
            biomeSelector: ek,
            noWaterHeightmapGenerator: Ck,
            waterBodyGenerator: Xk
          } = kk;
          if (32 !== kk.Jd || ek.constructor !== Ce.e || 32 !== ek.Jd || Ck.getNoWaterHeightmapVal !== OC.e.prototype.getNoWaterHeightmapVal || "string" !== typeof ek.seed) return null;
          const Sk = [],
            Tk = [],
            wk = [];
          let ik = null;
          const Gk = ek.je;
          for (let ck = 0; ck < Gk.length; ck++) {
            const {
              biome: kk,
              altBiome: Ck,
              De: Xk,
              stoneFrequencies: Vk
            } = Gk[ck];
            let Yk = Sk.indexOf(kk);
            if (-1 === Yk) {
              const ek = kk.wastelandTables(),
                Ck = SX(kk, ek);
              if (null === Ck) return null;
              if (null !== ek) {
                if (null !== ik && ik !== ek.shared) return null;
                ik = ek.shared
              }
              Yk = Sk.length, Sk.push(kk), Tk.push(Ck)
            }
            let dk = -1;
            if (null !== Ck && (dk = Gk.findIndex((kk => kk.biome === Ck)), -1 === dk)) return null;
            const uk = (0, ee.c)(ek.biomeFrequencies[ck]),
              Kk = (0, ee.c)(Gk[ck].stonesTotalFrequency),
              Qk = Xk.map((kk => {
                let {
                  stoneId: ek
                } = kk;
                return (0, ee.c)(ek)
              })),
              Jk = Vk.map(ee.c);
            if (null === uk || null === Kk || Qk.length !== Jk.length || [...Qk, ...Jk].some((kk => null === kk))) return null;
            wk.push({
              biome: Yk,
              frequency: uk,
              altEntry: dk,
              stoneIds: Qk,
              stoneFrequencies: Jk,
              stonesTotalFrequency: Kk
            })
          }
          const Vk = null === ik ? null : (0, Re.o)(ik, ek.blockMetadata),
            Yk = (0, ee.h)(ek.biomePointGen),
            dk = (0, ee.g)(ek.biomeOffsetSimplex),
            uk = (0, ee.g)(Ck.globalHeightmap),
            Kk = (0, ee.g)(kk.heightmapPerturb),
            Qk = function(kk) {
              const ek = (0, ee.g)(kk.lakeRadiusNoiseModifier),
                Ck = XX({
                  gridSize: kk.gridSize,
                  cellCenterMaxOffset: kk.cellCenterMaxOffset,
                  riverMaxWidth: kk.maxRiverSettings.width,
                  riverMaxWidthAtFlux: kk.maxRiverSettings.atFlux,
                  lakeMinRadius: kk.lakeSettings.minRadius,
                  lakeMaxRadius: kk.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: kk.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: kk.lakeSettings.noLakeFluxCutoff,
                  widthOffset: kk.widthOffset,
                  needOutsideWaterDist: kk.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: kk.lakeRadiusNoiseAmplitude
                });
              if (kk.constructor !== We || null === ek || "string" !== typeof kk.seed || null === Ck) return null;
              const {
                lakeRadiusNoiseAmplitude: Xk,
                ...Sk
              } = Ck;
              return {
                seed: kk.seed,
                ...Sk,
                lakeRadiusNoise: ek,
                lakeRadiusNoiseAmplitude: Xk
              }
            }(Xk),
            Jk = function(kk) {
              const ek = (0, ee.h)(kk.pointGenerator),
                Ck = (0, ee.g)(kk.lakeRadiusNoiseModifier),
                Xk = XX({
                  minRadius: kk.minRadius,
                  maxRadius: kk.maxRadius,
                  minGapFromHydrologyWater: kk.minGapFromHydrologyWater,
                  needOutsideWaterDist: kk.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: kk.lakeRadiusNoiseAmplitude
                });
              if (kk.constructor !== se || null === ek || null === Ck || "string" !== typeof kk.seed || null === Xk) return null;
              const {
                lakeRadiusNoiseAmplitude: Sk,
                ...Tk
              } = Xk;
              return {
                seed: kk.seed,
                points: ek,
                ...Tk,
                lakeRadiusNoise: Ck,
                lakeRadiusNoiseAmplitude: Sk
              }
            }(Xk.scatteredLakes),
            Pk = (0, ee.c)(ek.biomesTotalFrequency),
            xk = (0, ee.c)(ek.biomeOffsetBound);
          return null === Yk || null === dk || null === uk || null === Kk || null === Qk || null === Jk || null === Pk || null === xk || null !== ik && null === Vk ? null : {
            seed: ek.seed,
            je: Tk,
            entries: wk,
            biomesTotalFrequency: Pk,
            biomePoints: Yk,
            biomeOffset: dk,
            biomeOffsetBound: xk,
            globalOffset: uk,
            perturb: Kk,
            Ke: Boolean(Xk.Ke),
            water: Qk,
            scatteredLakes: Jk,
            wasteland: Vk
          }
        }
        const TX = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          wX = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function iX(kk) {
          const {
            seed: ek,
            spanWaterId: Ck,
            stillWaterId: Xk,
            sandId: Sk,
            clayId: Tk,
            chalkId: wk
          } = kk, ik = function(kk) {
            const ek = kk;
            if (!be(kk, HC, wX) || ek.Jd !== Ze || !Array.isArray(ek.deadWoodIds)) return null;
            const Ck = [];
            for (let wk = 0; wk < 5; wk++) {
              const kk = ek.canopyInfos[wk];
              if (void 0 === kk) return null;
              const {
                canopyBottomOffset: Sk,
                canopyTopOffset: Tk,
                radius: ik,
                canopyLevelToGenerationSchema: Gk
              } = kk;
              if (![ik, Sk, Tk].every(Number.isInteger)) return null;
              const Vk = [];
              for (let ek = 0; ek < 5; ek++) {
                var Xk;
                const kk = null !== (Xk = Gk[ek]) && void 0 !== Xk ? Xk : null,
                  Ck = [];
                if (null !== kk)
                  for (let ek = -ik; ek <= ik; ek++)
                    for (let Xk = -ik; Xk <= ik; Xk++) Ck.push(kk.get(ek, Xk));
                Vk.push(null === kk ? null : Ck)
              }
              Ck.push({
                bottomOffset: Sk,
                topOffset: Tk,
                radius: ik,
                levels: Vk
              })
            }
            const Sk = [];
            for (const wk of Object.keys(ek.treeInfos)) {
              const {
                trunkBlockId: kk,
                trunkBaseId: Xk,
                canopyLeavesId: Tk,
                canopyLeavesWithDropId: ik,
                canopyType: Gk
              } = ek.treeInfos[wk], Vk = Number(wk);
              if (!Number.isInteger(Vk) || Vk < 0 || Vk > 255 || !Ck[Gk] || void 0 === ik) return null;
              for (; Sk.length <= Vk;) Sk.push(null);
              Sk[Vk] = {
                trunk: qe(kk),
                trunkBase: qe(Xk),
                leaves: qe(Tk),
                leavesWithDrop: null === ik ? null : qe(ik),
                canopy: Gk
              }
            }
            const Tk = [];
            for (const wk of TX) {
              const kk = ek.blockMetadata[wk];
              if (void 0 === kk || null === kk) return null;
              Tk.push(qe(kk.id))
            }
            return {
              maxHeight: kk.maxTreeHeight,
              types: Sk,
              canopies: Ck,
              dead: Gk.w.Dead,
              fallenLog: Gk.w.FallenLog,
              deadWoods: ek.deadWoodIds.map(qe),
              vines: Tk
            }
          }(kk.treeGenerator), Vk = je(kk.riverbedFeatureGenerator);
          return null !== ik && null !== Vk && be(kk, mC, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && be(kk.prefabGenerator, MC, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof ek && (0 | Xk) === Xk ? {
            trees: ik,
            seed: ek,
            riverbed: Vk,
            spanWater: qe(Ck),
            stillWater: Xk,
            sand: qe(Sk),
            clay: qe(Tk),
            chalk: qe(wk)
          } : null
        }
        const GX = new WeakMap;

        function VX(kk, ek, Ck) {
          let Xk = GX.get(kk);
          void 0 === Xk && (Xk = new WeakMap, GX.set(kk, Xk));
          let Sk = Xk.get(Ck);
          return void 0 === Sk && (Sk = new uk.b(kk, (() => {
            const kk = function(kk) {
                const {
                  dimensions: ek
                } = kk, Ck = [], Xk = [];
                let Sk = 0;
                for (let wk = 0; wk < ek.x; wk += Gk.A)
                  for (let Tk = 0; Tk < ek.y; Tk += Gk.A)
                    for (let ik = 0; ik < ek.z; ik += Gk.A) {
                      const ek = kk.getRLEChunk((0, Gk.Q)(wk), (0, Gk.Q)(Tk), (0, Gk.Q)(ik));
                      if (!(ek instanceof Uint8Array)) return null;
                      Ck.push(ek), Sk += ek.length, Xk.push(Sk)
                    }
                const Tk = new Uint8Array(Sk);
                return Ck.forEach(((kk, ek) => {
                  Tk.set(kk, Xk[ek] - kk.length)
                })), {
                  bytes: Tk,
                  ends: Uint32Array.from(Xk)
                }
              }(Ck),
              {
                x: Xk,
                y: Sk,
                z: Tk
              } = Ck.dimensions;
            return null === kk ? -1 : ek.addSchematic(Xk, Sk, Tk, kk.bytes, kk.ends)
          })), Xk.set(Ck, Sk)), Sk.idNow()
        }
        const YX = new Uint16Array(0),
          dX = "fixed",
          uX = new WeakMap;

        function KX(kk, ek) {
          let Ck = uX.get(kk);
          void 0 === Ck && (Ck = new Map, uX.set(kk, Ck));
          const Xk = ek.join();
          let Sk = Ck.get(Xk);
          return void 0 === Sk && (Sk = new WeakMap, Ck.set(Xk, Sk)), Sk
        }
        class QX {
          constructor(kk, ek, Ck) {
            var Xk;
            this.methods = ek, this.prefabGenerator = Ck, this.shared = null, this.backend = void 0, this.backend = null !== (Xk = kk.prefabOwner) && void 0 !== Xk ? Xk : kk
          }
          lookIndex(kk, ek) {
            if (null === this.shared) {
              const kk = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: kk,
                looks: KX(this.backend, kk)
              }
            }
            const {
              shared: Ck
            } = this;
            let Xk = Ck.looks.get(kk);
            void 0 === Xk && (Xk = new Map, Ck.looks.set(kk, Xk));
            let Sk = Xk.get(ek);
            if (void 0 === Sk) {
              const {
                backend: Tk,
                methods: wk
              } = this, ik = ek === dX ? YX : Ck.special, Gk = ek === dX || null === ek ? YX : ek;
              Sk = new uk.b(Tk, (() => {
                const ek = VX(Tk, wk, kk);
                return -1 === ek ? -1 : wk.addLook(ek, ik, Gk)
              })), Xk.set(ek, Sk)
            }
            return Sk.idNow()
          }
          columnValues(kk, ek, Ck, Xk) {
            const Sk = [],
              Tk = (Ck, Xk, Sk, Tk) => Ck < kk + Ze && Xk >= kk && Sk < ek + Ze && Tk >= ek;
            for (const ik of Ck) {
              const {
                prefab: kk,
                worldBox: ek,
                blockIdMapping: Ck,
                chestLocationToQuality: Xk,
                spawnerBlockLocationToBlockId: wk
              } = ik;
              if (!Tk(ek.minX, ek.maxX, ek.minZ, ek.maxZ)) continue;
              const {
                x: Gk,
                y: Vk,
                z: Yk
              } = kk.schematic.dimensions, dk = this.lookIndex(kk.schematic, Ck);
              if (-1 === dk || Gk !== kk.dimensionX || Vk !== kk.dimensionY || Yk !== kk.dimensionZ) return null;
              const uk = (ik.shouldSwapXZ ? 1 : 0) | (null === ik.xRotationOffset ? 0 : 2) | (null === ik.zRotationOffset ? 0 : 4);
              Sk.push(dk, ek.minX, ek.Ye, ek.minZ, uk, Xk.getNumItems(), wk.getNumItems()), Xk.forEachUnordered(((kk, ek, Ck, Xk) => {
                Sk.push(kk, ek, Ck, Xk)
              }));
              let Kk = !1;
              if (wk.forEachUnordered(((kk, ek, Xk, Tk) => {
                  var wk;
                  const ik = null !== (wk = null === Ck || void 0 === Ck ? void 0 : Ck[Tk]) && void 0 !== wk ? wk : Tk;
                  Kk ||= this.prefabGenerator.isLootChest(ik), Sk.push(kk, ek, Xk, ik)
                })), Kk) return null
            }
            for (const {
                schematic: ik,
                bottomLeftX: Gk,
                bottomLeftZ: Vk,
                floorY: Yk,
                topRightX: dk,
                topRightZ: uk
              }
              of Xk) {
              if (!Tk(Gk, dk, Vk, uk)) continue;
              const kk = this.lookIndex(ik, dX);
              if (-1 === kk) return null;
              Sk.push(kk, Gk, Yk, Vk, 8, 0, 0)
            }
            const wk = Int32Array.from(Sk);
            return wk.every(((kk, ek) => kk === Sk[ek])) ? wk : null
          }
        }
        const JX = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function PX(kk) {
          if (!(kk instanceof De.j)) return null;
          if ((0, Re.f)(kk)) return {
            wasteland: !0
          };
          const ek = De.j.prototype;
          if (JX.every((Ck => kk[Ck] === ek[Ck]))) return {
            snowy: !1,
            topsoil: qe(kk.topsoilBlockType),
            lowsoil: qe(kk.lowsoilBlockType)
          };
          const Ck = De.U.prototype;
          if (kk.getTopsoilBlock !== Ck.getTopsoilBlock || kk.getLowsoilBlockType !== Ck.getLowsoilBlockType || kk.getDryBedBlock !== ek.getDryBedBlock || kk.getStrataBlock !== ek.getStrataBlock) return null;
          const Xk = [];
          for (const Yk of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var Sk;
            const ek = null === (Sk = kk.blockMetadata) || void 0 === Sk ? void 0 : Sk[Yk];
            if (void 0 === ek || null === ek) return null;
            Xk.push(qe(ek.id))
          }
          const [Tk, wk, ik, Gk, Vk] = Xk;
          return {
            snowy: !0,
            snow: Tk,
            stone: wk,
            grass: ik,
            rockyDirt: Gk,
            dirt: Vk
          }
        }

        function xX(kk, ek, Ck) {
          return (0 | kk) === kk && (0 | ek) === ek && (0 | Ck) === Ck
        }
        class cX {
          constructor(kk, ek, Ck, Xk, Sk) {
            this.methods = ek, this.tables = Ck, this.prefabGenerator = Xk, this.caveFreeCentre = Sk, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Ck.spec.overlays ? null : new QX(kk, ek, Xk), this.isWasteland = Ck.spec.je.some((kk => "wasteland" in kk)), this.registration = new uk.b(kk, (() => ek.addFill(Ck.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(kk, ek, Ck, Xk) {
            var Sk, Tk;
            return null !== (Sk = null === (Tk = this.prefabs) || void 0 === Tk ? void 0 : Tk.columnValues(kk, ek, Ck, Xk)) && void 0 !== Sk ? Sk : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(kk, ek, Ck, Xk, Sk) {
            var Tk;
            const wk = kk.data;
            if (this.isWasteland || !(wk instanceof Uint16Array) || 32768 !== wk.length || 0 !== kk.offset || 1024 !== kk.stride[0] || 32 !== kk.stride[1] || 1 !== kk.stride[2] || !xX(ek, Ck, Xk)) return "none";
            const {
              methods: ik
            } = this, Gk = this.registration.idNow(), Vk = this.caveFreeCentre(ek, Xk);
            let Yk = ik.fillChunk(Gk, ek, Ck, Xk, Vk);
            if (Yk === uk.x) {
              const kk = this.prefabValues(ek, Xk, Sk.chunkPrefabs, Sk.fixedPointPrefabsForChunk),
                Tk = function(kk, ek, Ck, Xk, Sk) {
                  var Tk, wk;
                  const {
                    heightmapVals: ik,
                    biomeInfos: Gk,
                    caveHeightmapVals: Vk,
                    chunkOres: Yk,
                    caveDecorations: dk,
                    surface: uk,
                    treesForChunk: Kk
                  } = Xk;
                  if (16 !== Vk.numCaveTypes || Vk.Jd !== Ze || Vk.caveTypeToBlockIds !== kk.caveTypeToBlockIds || Vk.caveTypePrioritization !== kk.caveTypePrioritization || !(Yk instanceof Int32Array) || !(uk.banks instanceof Int32Array) || !(uk.flora instanceof Int32Array) || !(uk.water instanceof Int32Array) || !(uk.lilyPads instanceof Int32Array)) return null;
                  const Qk = null !== (Tk = null === (wk = ik.int16DataAt) || void 0 === wk ? void 0 : wk.call(ik, ek, Ck)) && void 0 !== Tk ? Tk : null,
                    Jk = Gk.biomeIds.int16DataAt(ek, Ck),
                    Pk = Gk.stoneTypeIds.int16DataAt(ek, Ck),
                    xk = Vk.int16DataAt(ek, Ck);
                  if (null === Qk || null === Jk || null === Pk || null === xk) return null;
                  const ck = new Float64Array(4 * dk.length);
                  dk.forEach(((kk, ek) => {
                    ck[4 * ek] = kk.x, ck[4 * ek + 1] = kk.y, ck[4 * ek + 2] = kk.z, ck[4 * ek + 3] = kk.Ei
                  }));
                  const Ak = null === Sk ? [] : Kk,
                    yk = new Int32Array(6 * Ak.length);
                  let Uk = 0;
                  for (const {
                      treeX: Rk,
                      treeZ: lk,
                      trunkBase: pk,
                      height: nk,
                      vineDir: fk,
                      treeType: Zk
                    }
                    of Ak)
                    for (const kk of [Rk, lk, pk, nk, fk, Zk])
                      if (yk[Uk] = kk, yk[Uk++] !== kk) return null;
                  return {
                    heightmap: Qk,
                    biomeIds: Jk,
                    stoneIds: Pk,
                    Qe: xk,
                    se: Yk,
                    xe: ck,
                    banks: uk.banks,
                    flora: uk.flora,
                    trees: yk,
                    water: uk.water,
                    lilyPads: uk.lilyPads,
                    hasWater: uk.hasWater,
                    prefabs: Sk,
                    minTerrainHeight: uk.minTerrainHeight,
                    maxTerrainHeight: uk.maxTerrainHeight
                  }
                }(this.tables, ek, Xk, Sk, kk);
              if (null === Tk || !ik.fillColumn(Gk, ek, Xk, Vk, Tk)) return "none";
              Yk = ik.fillChunk(Gk, ek, Ck, Xk, Vk)
            }
            if (Yk === uk.i) return [];
            const dk = Yk === uk.o ? "base" : null !== (Tk = this.specialBlocksOf(Yk)) && void 0 !== Tk ? Tk : "none";
            return "none" !== dk && wk.set(ik.fillOut()), dk
          }
          specialBlocksOf(kk) {
            return kk === uk.i ? [] : (kk & uk.k) === uk.u ? this.lootChests(kk >> uk.s) : null
          }
          lootChests(kk) {
            if (0 === kk) return [];
            const ek = this.methods.fillChests(kk).slice();
            return Array.from({
              length: kk
            }, ((kk, Ck) => {
              const [Xk, Sk, Tk, wk] = ek.subarray(4 * Ck);
              return {
                pos: [Xk, Sk, Tk],
                ...this.prefabGenerator.lootChestData(Xk, Sk, Tk, wk)
              }
            }))
          }
        }

        function AX(kk, ek, Ck) {
          const Xk = [];
          let Sk = 0;
          for (; Sk < kk.length;) {
            if (Sk + UX > kk.length) return null;
            const Tk = ek.prefabs[kk[Sk]],
              wk = kk[Sk + 6],
              ik = kk[Sk + 7],
              Gk = Sk + UX + wk + ik;
            if (void 0 === Tk || wk !== Tk.chestLocations.length || ik !== Tk.spawnerBlockLocations.length || Gk > kk.length) return null;
            const Vk = Tk.transformationsEnabled ? ek.rotationValues[kk[Sk + 3]] : 0,
              Yk = !!Tk.transformationsEnabled && ek.mirrorValues[kk[Sk + 4]];
            if (void 0 === Vk || void 0 === Yk) return null;
            const dk = [];
            for (let ek = 0; ek < wk; ek++) {
              const Ck = yX(Tk.chestLocations[ek].qualityDistribution, kk[Sk + UX + ek]);
              if (void 0 === Ck) return null;
              dk.push(Ck)
            }
            const uk = [];
            for (let ek = 0; ek < ik; ek++) {
              const Ck = yX(Tk.spawnerBlockLocations[ek].mobTypeDistribution, kk[Sk + UX + wk + ek]);
              if (void 0 === Ck) return null;
              uk.push(Ck)
            }
            const Kk = zC(Tk, kk[Sk + 1], kk[Sk + 2], Vk, Yk);
            Xk.push(Ck.prefabAtPoint(Kk, Vk, Yk, kk[Sk + 5], dk, uk)), Sk = Gk
          }
          return Xk
        }

        function yX(kk, ek) {
          var Ck;
          return null === (Ck = kk.distribution[ek]) || void 0 === Ck ? void 0 : Ck.value
        }
        const UX = 8,
          RX = 6;
        class lX {
          constructor(kk, ek, Ck, Xk, Sk, Tk) {
            this.methods = kk, this.terrain = ek, this.fill = Ck, this.parts = Xk, this.live = Sk, this.prefabGenerator = Tk
          }
          make(kk, ek, Ck) {
            if (!xX(kk, ek, Ck)) return null;
            const {
              methods: Xk,
              parts: Sk
            } = this, Tk = Sk.fixedPointPrefabTracker.fixedPointPrefabsForChunk(kk, Ck);
            if (Tk.length > uk.y) return null;
            const wk = this.fill.idNow();
            let ik = Xk.makeChunk(this.terrain.idNow(), wk, kk, ek, Ck, Tk, Sk.caveFreeCentre(kk, Ck));
            if (ik === uk.f) {
              const Sk = AX(Xk.chunkPrefabs(), this.live, this.prefabGenerator),
                Gk = null === Sk ? null : this.fill.prefabValues(kk, Ck, Sk, Tk);
              if (null === Gk) return null;
              ik = Xk.finishChunk(wk, kk, ek, Ck, Gk)
            }
            const Gk = this.fill.specialBlocksOf(ik);
            return null === Gk ? null : {
              blocks: this.fill.out(),
              specialBlocks: Gk
            }
          }
        }
        var pX = Ck(67139);
        let nX = null;
        class fX {
          constructor(kk, ek, Ck, Sk, wk, ik, Gk, Vk, Yk, Kk, Qk) {
            var Jk, Pk, xk, Ak, yk, Uk, Rk, lk, pk;
            if (this.Jd = kk, this.hashChunkContents = Yk, this.kC = Qk, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !nX) {
              const kk = wk ? 1750 : 125;
              nX = new dk.b("chunk columns", kk, 4e4)
            }
            this.chunkColumnInfos = nX.partition(), this.cactusIds = new Set([ek.Cactus.id, ek["Fat Cactus"].id]), this.caveGenerator = new ck(Sk, kk, ek, null !== (Jk = null === Gk || void 0 === Gk ? void 0 : Gk.Qe.Pe) && void 0 !== Jk ? Jk : "Lava");
            const nk = new pe(ek, Sk, kk, null !== (Pk = null === Gk || void 0 === Gk ? void 0 : Gk.se) && void 0 !== Pk ? Pk : [...le, ...null !== (xk = null === Vk || void 0 === Vk ? void 0 : Vk.Fe) && void 0 !== xk ? xk : []]),
              fk = {
                Jd: kk,
                blockMetadata: ek,
                worldGenerator: this,
                seed: Sk,
                biomeOpts: {
                  oreGenerator: nk
                }
              },
              Zk = null !== (Ak = null === Gk || void 0 === Gk ? void 0 : Gk.je) && void 0 !== Ak ? Ak : null,
              ak = null !== (yk = null === Vk || void 0 === Vk ? void 0 : Vk.buildBiomes) && void 0 !== yk ? yk : null,
              qk = null !== Zk ? (0, Ce.g)(Zk, fk) : null !== ak ? this.buildTerrainBiomes(ak, fk) : (0, Ce.i)(fk);
            this.biomeSelector = new Ce.e(this, nk, Sk, kk, ek, qk), this.treeGenerator = new HC(this, this.biomeSelector, kk, Sk, ek), this.fixedPointPrefabTracker = new ke.d(ik, kk), this.prefabGenerator = new MC({
              seed: Sk,
              Jd: kk,
              blockMetadata: ek,
              itemMetadata: Ck,
              typeSettings: {
                [Tk.q.SURFACE]: {
                  densitySettings: {
                    [Tk.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [Tk.m.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [Tk.m.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [Tk.q.UNDERGROUND]: {
                  densitySettings: {
                    [Tk.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [Tk.m.HIGH]: null,
                    [Tk.m.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new OC.e((0, OC.h)(Sk)), this.heightmapPerturb = new Xk.m([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${Sk}HeightmapPerturb`);
            let bk = 0;
            for (const {
                amplitude: Xk
              }
              of this.heightmapPerturb.customOctaves) bk += Xk;
            this.waterBodyGenerator = new We(this.biomeSelector, this.noWaterHeightmapGenerator, Sk, kk, bk, this.needOutsideWaterDist, wk, null === (Uk = null === Gk || void 0 === Gk ? void 0 : Gk.Ke) || void 0 === Uk || Uk), this.caveDecorationGenerator = new Ae(ek, kk, Sk, null !== (Rk = null === Gk || void 0 === Gk ? void 0 : Gk.Qe.xe) && void 0 !== Rk ? Rk : null), this.surfaceGenerator = new fe(kk, this.biomeSelector, Sk, ek), this.chunkFiller = new mC(kk, this.biomeSelector, this.treeGenerator, this.prefabGenerator, ek, nk, Sk, Kk), this.terrainParts = {
              Jd: kk,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (kk, ek) => this.getClosestBiomesForChunk(kk, ek),
              heightmapGenerator: (kk, ek, Ck) => new OC.c(kk, ek, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Ck),
              caveFreeCentre: (ek, Ck) => (0, pX.d)(ek, Ck, kk, this.kC)
            };
            const rk = (0, uk.ab)((() => oX(this)), this.caveGenerator.nativeCaves, (() => he(this)), (() => Fe(this)));
            this.nativeColumnTerrain = null === rk ? null : new CX(rk, this.terrainParts), this.nativePlacementLive = null !== (lk = null === rk || void 0 === rk || null === (pk = rk.placement) || void 0 === pk ? void 0 : pk.live) && void 0 !== lk ? lk : null, this.chunkFiller.nativeFill = function(kk, ek, Ck) {
              const Xk = (0, uk.eb)(),
                Sk = null === Xk || void 0 === Xk ? void 0 : Xk.fill;
              if (!uk.z || void 0 === Sk) return null;
              const Tk = kk();
              return null === Tk ? null : new cX(Xk, Sk, Tk, ek, Ck)
            }((() => function(kk) {
              const {
                biomeSelector: ek,
                chunkFiller: Ck,
                caveGenerator: Xk
              } = kk;
              if (kk.Jd !== Ze || !be(Ck, mC, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Ck.Jd !== Ze || Ck.biomeSelector !== ek || !be(ek, Ce.e, ["getBiomeFromId"]) || !be(Ck.oreGenerator, pe, ["addOresToChunk"]) || Ck.oreGenerator.Jd !== Ze) return null;
              const Sk = [];
              for (const Kk of ek.je) {
                const kk = PX(null === Kk || void 0 === Kk ? void 0 : Kk.biome);
                if (null === kk) return null;
                if (Kk.biome.strataDepth > 0 && !("wasteland" in kk)) return null;
                Sk.push(kk)
              }
              const {
                numCaveTypes: Tk,
                caveTypeToBlockId: wk,
                caveTypePrioritization: ik
              } = Xk.caveMetadataForChunkCache;
              if (16 !== Tk || !Array.isArray(wk) || !Array.isArray(ik)) return null;
              const Gk = [];
              for (const Kk of ik) {
                if (!Number.isInteger(Kk) || Kk < 0 || Kk >= 16) return null;
                Gk.push(Kk)
              }
              const Vk = [];
              for (let Kk = 0; Kk < 16; Kk++) {
                const kk = wk[Kk];
                if ("number" === typeof kk) Vk.push({
                  block: qe(kk)
                });
                else if (Gk.includes(Kk)) {
                  const ek = ge(kk);
                  if (null === ek) return null;
                  Vk.push({
                    ki: ek.spec,
                    values: ek.values.map(qe)
                  })
                } else Vk.push({
                  block: 0
                })
              }
              const {
                bedrockId: Yk,
                dirtId: dk,
                grassBlockId: uk
              } = Ck;
              return {
                spec: {
                  je: Sk,
                  Qe: Vk,
                  priority: Gk,
                  bedrock: qe(Yk),
                  dirt: qe(dk),
                  grass: qe(uk),
                  overlays: iX(Ck)
                },
                caveTypeToBlockIds: wk,
                caveTypePrioritization: ik
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(kk, ek, Ck, Xk) {
              var Sk, Tk;
              const wk = null === (Sk = (0, uk.eb)()) || void 0 === Sk ? void 0 : Sk.chunk,
                ik = null !== (Tk = null === kk || void 0 === kk ? void 0 : kk.placement) && void 0 !== Tk ? Tk : null;
              return void 0 !== wk && null !== kk && kk.hasSurface && null !== ik && (ik.stages & uk.F) === uk.F && null !== ek && ek.isWhole ? new lX(wk, kk, ek, Ck, ik.live, Xk) : null
            }(rk, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(kk) {
            this.kC = kk, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = nX.partition()
          }
          getChunk(kk, ek, Ck, Xk) {
            try {
              var Sk;
              const {
                blocks: Tk,
                specialBlocks: wk
              } = null !== (Sk = this.nativeChunk(ek, Ck, Xk)) && void 0 !== Sk ? Sk : {
                blocks: kk.data,
                ...this.getChunkInternal(kk, ek, Ck, Xk)
              };
              return {
                hash: this.hashChunkContents(Tk, JSON.stringify(wk)),
                specialBlocks: wk
              }
            } catch (Tk) {
              return console.log(Tk.stack), void console.error(Tk.stack)
            }
          }
          getDistToLakeEdge(kk, ek, Ck) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(kk, ek, Ck)
          }
          getOresForChunkColumn(kk, ek) {
            const Ck = this.Jd,
              Xk = Math.floor(kk / Ck) * Ck,
              Sk = Math.floor(ek / Ck) * Ck,
              Tk = Math.floor(Ck / 2);
            return this.getClosestBiomesForChunk(Xk, Sk).getOrGenerate(Xk + Tk, Sk + Tk)[0].biome.oreGenerator.getOreBlocksForChunk(Xk, Sk)
          }
          getGroundColumn(kk, ek) {
            const Ck = Math.floor(kk / this.Jd) * this.Jd,
              Xk = Math.floor(ek / this.Jd) * this.Jd,
              {
                heightmapVals: Sk,
                caveHeightmapVals: wk,
                treesForChunk: ik,
                chunkPrefabs: Gk,
                surface: Vk
              } = this.getInfoForChunkColumn(Ck, Xk),
              Yk = Sk.get(kk, ek, Tk.h.GroundHeight);
            return {
              ue: Yk,
              hasWater: Sk.get(kk, ek, Tk.h.WaterHeight) > Yk,
              hasCaveOpening: ck.isInCave(kk, Yk, ek, wk),
              isOccupied: ik.some((Ck => {
                let {
                  treeX: Xk,
                  treeZ: Sk
                } = Ck;
                return Xk === kk && Sk === ek
              })) || Gk.some((Ck => {
                let {
                  worldBox: Xk
                } = Ck;
                return Xk.minX <= kk && kk <= Xk.maxX && Xk.minZ <= ek && ek <= Xk.maxZ && Xk.de > Yk
              })) || fe.hasFloraAt(Vk, kk - Ck, ek - Xk, this.cactusIds)
            }
          }
          buildTerrainBiomes(kk, ek) {
            const Ck = kk({
              ...ek,
              biomeAt: (kk, ek) => this.biomeSelector.getBiome(kk, ek).biome
            });
            if (0 === Ck.length) throw new Error("A world-gen terrain must build at least one biome");
            const Xk = new Map;
            for (const {
                biome: Tk
              }
              of Ck) {
              var Sk;
              if ((null !== (Sk = Xk.get(Tk.key)) && void 0 !== Sk ? Sk : Tk) !== Tk) throw new Error(`A world-gen terrain built two biomes keyed "${Tk.key}"`);
              Xk.set(Tk.key, Tk)
            }
            return [...Ck]
          }
          getPrefabLootChests(kk, ek, Ck, Xk, Sk) {
            const Tk = new Map;
            for (const Gk of this.prefabGenerator.getLootPrefabCentres(kk, ek, Ck, Xk, this.biomeSelector)) {
              var wk;
              if (void 0 !== Sk && Gk.prefab.name !== Sk) continue;
              const kk = `${Math.floor(Gk.x/this.Jd)}|${Math.floor(Gk.z/this.Jd)}`,
                ek = null !== (wk = Tk.get(kk)) && void 0 !== wk ? wk : [];
              ek.push(Gk), Tk.set(kk, ek)
            }
            const ik = [];
            for (const Gk of Tk.values()) {
              const kk = Math.floor(Gk[0].x / this.Jd) * this.Jd,
                ek = Math.floor(Gk[0].z / this.Jd) * this.Jd,
                {
                  mainBiomes: Ck,
                  nearestFixedPrefabInfoForChunk: Xk,
                  heightmapVals: Sk,
                  caveHeightmapVals: Tk
                } = this.getColumnTerrain(kk, ek),
                wk = this.prefabGenerator.getPrefabsForChunk(kk, ek, Sk, Ck, Tk, Xk, this.biomeSelector);
              for (const Vk of wk) {
                if (!Gk.some((kk => kk.x === Vk.centreX && kk.z === Vk.centreZ && kk.prefab === Vk.prefab))) continue;
                const kk = null !== Vk.prefab.undergroundYInterval;
                for (const {
                    x: ek,
                    y: Ck,
                    z: Xk
                  }
                  of Vk.chestLocationToQuality.entries()) ik.push({
                  x: ek,
                  y: Ck,
                  z: Xk,
                  underground: kk,
                  Te: Vk.prefab.name
                })
              }
            }
            return ik
          }
          nativeChunk(kk, ek, Ck) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(kk, Ck) ? null : this.nativeChunks.make(kk, ek, Ck)
          }
          getChunkInternal(kk, ek, Ck, Xk) {
            return this.chunkFiller.fillChunk(kk, ek, Ck, Xk, this.getInfoForChunkColumn(ek, Xk))
          }
          getInfoForChunkColumn(kk, ek) {
            var Ck, Xk, Sk;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === kk && this.mostRecentlyAccessedChunkColumnPos[1] === ek) return this.mostRecentlyAccessedChunkColumn;
            const Tk = this.chunkColumnInfos.get(kk, ek);
            if (Tk) return this.mostRecentlyAccessedChunkColumnPos[0] = kk, this.mostRecentlyAccessedChunkColumnPos[1] = ek, this.mostRecentlyAccessedChunkColumn = Tk, Tk;
            const wk = this.getColumnTerrain(kk, ek),
              {
                mainBiomes: ik,
                nearestFixedPrefabInfoForChunk: Gk,
                fixedPointPrefabsForChunk: Vk,
                heightmapVals: Yk,
                caveHeightmapVals: dk,
                native: uk
              } = wk,
              Kk = null !== uk && void 0 !== uk && uk.prefabs && null !== this.nativePlacementLive ? AX(uk.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              Qk = null !== Kk && void 0 !== Kk ? Kk : this.prefabGenerator.getPrefabsForChunk(kk, ek, Yk, ik, dk, Gk, this.biomeSelector),
              Jk = null !== uk && void 0 !== uk && uk.trees ? function(kk) {
                const ek = [];
                for (let Ck = 0; Ck + RX <= kk.length; Ck += RX) ek.push({
                  treeX: kk[Ck],
                  treeZ: kk[Ck + 1],
                  trunkBase: kk[Ck + 2],
                  height: kk[Ck + 3],
                  vineDir: kk[Ck + 4],
                  treeType: kk[Ck + 5]
                });
                return ek
              }(uk.trees) : this.treeGenerator.getTreesForChunk(kk, ek, Yk, ik, dk, Qk, Gk);
            let Pk = null !== (Ck = null === uk || void 0 === uk ? void 0 : uk.se) && void 0 !== Ck ? Ck : null;
            if (null === Pk) {
              Pk = ik.biome(kk + Math.floor(this.Jd / 2), ek + Math.floor(this.Jd / 2)).oreGenerator.getOreBlocksForChunk(kk, ek)
            }
            const xk = null !== (Xk = null === uk || void 0 === uk ? void 0 : uk.xe) && void 0 !== Xk ? Xk : this.caveDecorationGenerator.getDecorationsForChunkColumn(kk, ek, Yk, dk),
              ck = wk.biomeInfos(),
              Ak = null !== (Sk = null === uk || void 0 === uk ? void 0 : uk.surface) && void 0 !== Sk ? Sk : this.surfaceGenerator.getInfoForChunkColumn(kk, ek, Yk, dk, ck, Gk),
              yk = {
                biomeInfos: ck,
                heightmapVals: Yk.viewJustInnerChunk(),
                caveHeightmapVals: dk.viewJustInnerChunk(),
                treesForChunk: Jk,
                chunkPrefabs: Qk,
                chunkOres: Pk,
                fixedPointPrefabsForChunk: Vk,
                caveDecorations: xk,
                surface: Ak
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = kk, this.mostRecentlyAccessedChunkColumnPos[1] = ek, this.mostRecentlyAccessedChunkColumn = yk, this.chunkColumnInfos.set(kk, ek, yk), yk
          }
          getColumnTerrain(kk, ek) {
            var Ck, Sk;
            return null !== (Ck = null === (Sk = this.nativeColumnTerrain) || void 0 === Sk ? void 0 : Sk.make(kk, ek)) && void 0 !== Ck ? Ck : function(kk, ek, Ck) {
              const Sk = kk.closestBiomesForChunk(ek, Ck),
                {
                  nearestFixedPrefabInfoForChunk: wk,
                  fixedPointPrefabsForChunk: ik
                } = kk.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ek, Ck),
                Gk = kk.heightmapGenerator(Sk, wk, kk.caveFreeCentre(ek, Ck)),
                Vk = Xk.s.create(kk.Jd, [ek, Ck], Tk.h.NumFields, Gk),
                Yk = kk.caveGenerator.getCaveHeightmapVals(ek, Ck, Vk),
                dk = new gC(Sk);
              return {
                mainBiomes: dk,
                nearestFixedPrefabInfoForChunk: wk,
                fixedPointPrefabsForChunk: ik,
                heightmapVals: Vk,
                caveHeightmapVals: Yk,
                biomeInfos: () => kk.biomeSelector.getBiomeInfoForChunkFill(ek, Ck, dk),
                native: null
              }
            }(this.terrainParts, kk, ek)
          }
          getClosestBiomesForChunk(kk, ek) {
            return Xk.t.create(this.Jd, [kk, ek], this.biomeSelector)
          }
        }
      },
      67139: (kk, ek, Ck) => {
        Ck.d(ek, {
          d: () => wk,
          g: () => ik
        });
        const Xk = 50,
          Sk = {
            x: 0,
            z: 0
          };

        function Tk(kk) {
          return 1e3 * Math.round((kk - 300) / 1e3) + 300
        }

        function wk(kk, ek, Ck, Xk) {
          const wk = kk + Ck / 2,
            ik = ek + Ck / 2,
            Gk = Math.max(Math.abs(wk), Math.abs(ik));
          if (null === Xk) {
            if (Gk < 5e3) return Sk;
            const kk = Tk(wk),
              ek = Tk(ik);
            return Math.max(Math.abs(kk), Math.abs(ek)) > 1e4 ? {
              x: kk,
              z: ek
            } : null
          }
          let Vk = Sk,
            Yk = Gk;
          for (const Sk of Xk) {
            const kk = Math.max(Math.abs(Sk.x - wk), Math.abs(Sk.z - ik));
            kk < Yk && (Vk = Sk, Yk = kk)
          }
          return Vk
        }

        function ik(kk, ek, Ck) {
          return null !== kk && Math.abs(ek - kk.x) < Xk && Math.abs(Ck - kk.z) < Xk
        }
      },
      67031: (kk, ek, Ck) => {
        Ck.d(ek, {
          c: () => Tk,
          g: () => wk,
          h: () => ik
        });
        var Xk = Ck(67034),
          Sk = Ck(67042);

        function Tk(kk) {
          return "number" === typeof kk ? kk : null
        }

        function wk(kk) {
          if (!(kk instanceof Sk.m) || kk.getOctaves !== Sk.m.prototype.getOctaves) return null;
          const ek = [],
            Ck = [],
            Xk = [],
            wk = kk.customOctaves;
          for (let Sk = 0; Sk < wk.length; Sk++) {
            const ik = Tk(wk[Sk].amplitude),
              Gk = Tk(wk[Sk].frequency);
            if (null === ik || null === Gk) return null;
            ek.push(`${kk.seed}${Sk}`), Ck.push(ik), Xk.push(Gk)
          }
          return {
            seeds: ek,
            amplitudes: Ck,
            frequencies: Xk
          }
        }

        function ik(kk) {
          if (kk.constructor !== Xk.d || kk.useJitteredGrid || null !== kk.variableDensitySettings || !kk.useKthClosestPoint || "string" !== typeof kk.seed) return null;
          const ek = Tk(kk.gridSize - (kk.customCellGap || kk.minDist)),
            Ck = Tk(kk.gridSize),
            Sk = Tk(kk.minDist);
          return null === ek || null === Ck || null === Sk ? null : {
            seed: kk.seed,
            gridSize: Ck,
            minDistance: Sk,
            shapeSize: ek
          }
        }
      },
      67026: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => wk,
          f: () => Vk,
          j: () => dk,
          k: () => uk,
          o: () => Kk
        });
        var Xk = Ck(67031);
        const Sk = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          Tk = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          wk = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          ik = 65535;

        function Gk(kk) {
          return Number.isInteger(kk) && kk >= 0 && kk <= ik
        }

        function Vk(kk) {
          return null !== kk.wastelandTables()
        }

        function Yk(kk) {
          const ek = [];
          for (const Ck of kk) {
            const kk = (0, Xk.g)(Ck);
            if (null === kk) return null;
            ek.push(kk)
          }
          return ek
        }

        function dk(kk, ek) {
          const Ck = Sk.indexOf(ek.look),
            Tk = Yk(ek.heights),
            {
              lowsoilBlockType: wk,
              strataDepth: ik
            } = kk,
            Vk = (0, Xk.c)(ek.canyonCut),
            dk = (0, Xk.c)(ek.outcropChance);
          return -1 !== Ck && null !== Tk && null !== Vk && null !== dk && Gk(wk) && Gk(ik) ? {
            look: Ck,
            heights: Tk,
            canyonCut: Vk,
            outcropChance: dk,
            lowsoil: wk,
            strataDepth: ik
          } : null
        }

        function uk(kk) {
          let {
            floraSalt: ek,
            floraChances: Ck,
            outcropChance: Sk
          } = kk;
          const Tk = wk.map((kk => {
            var ek;
            return null !== (ek = Ck[kk]) && void 0 !== ek ? ek : 0
          }));
          return [ek, Sk, ...Tk].map(Xk.c).includes(null) ? null : {
            salt: 0 | ek,
            chances: Tk,
            outcropChance: Sk
          }
        }

        function Kk(kk, ek) {
          const Ck = Yk([kk.globalHeight, kk.canyon, kk.canyonWarp, kk.canyonMask, kk.patch, kk.fine]),
            Sk = Tk.map((kk => {
              var Ck;
              return null === (Ck = ek[kk]) || void 0 === Ck ? void 0 : Ck.id
            }));
          if (null === (0, Xk.c)(kk.salt) || null === Ck || !Sk.every(Gk)) return null;
          const [wk, ik, Vk, dk, uk, Kk] = Ck;
          return {
            salt: 0 | kk.salt,
            globalHeight: wk,
            canyon: ik,
            canyonWarp: Vk,
            canyonMask: dk,
            patch: uk,
            fine: Kk,
            blocks: Sk
          }
        }
      },
      67049: (kk, ek, Ck) => {
        Ck.d(ek, {
          $: () => nk,
          D: () => dk,
          F: () => Yk,
          I: () => ik,
          J: () => Gk,
          M: () => Vk,
          P: () => Tk,
          T: () => Sk,
          W: () => wk,
          X: () => Zk,
          Y: () => rk,
          ab: () => qk,
          b: () => lk,
          eb: () => Rk,
          f: () => xk,
          i: () => Jk,
          ib: () => Uk,
          k: () => Ak,
          o: () => Pk,
          s: () => ck,
          u: () => Kk,
          x: () => Qk,
          y: () => Xk,
          z: () => uk
        });
        const Xk = 16,
          Sk = 1,
          Tk = 2,
          wk = 4,
          ik = Sk | Tk | wk,
          Gk = 8,
          Vk = 16,
          Yk = Gk | Vk,
          dk = !0,
          uk = !0,
          Kk = 1,
          Qk = 2,
          Jk = 4,
          Pk = 5,
          xk = 6,
          ck = 8,
          Ak = (1 << ck) - 1;
        let yk = null;

        function Uk(kk, ek) {
          const Ck = yk;
          yk = kk;
          try {
            return ek()
          } finally {
            yk = Ck
          }
        }

        function Rk() {
          return yk
        }
        class lk {
          constructor(kk, ek) {
            this.backend = kk, this.add = ek, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const kk = this.backend.generation.value;
            this.id = this.add(), this.generation = kk
          }
        }
        class pk {
          constructor(kk, ek, Ck, Xk, Sk) {
            this.backend = kk, this.registration = void 0, this.registration = new lk(kk, (() => void 0 === Sk ? kk.addOctaves(ek, Ck, Xk) : kk.addThreshold(ek, Ck, Xk, Sk.remaining, Sk.low, Sk.high)))
          }
          getOctaves(kk, ek) {
            return this.backend.octaves(this.registration.idNow(), kk, ek)
          }
        }

        function nk(kk, ek, Ck) {
          const Xk = yk;
          if (null === Xk) return null;
          const Sk = ek.map(((ek, Ck) => `${kk}${Ck}`)),
            Tk = ek.map((kk => {
              let {
                amplitude: ek
              } = kk;
              return ek
            })),
            wk = ek.map((kk => {
              let {
                frequency: ek
              } = kk;
              return ek
            }));
          return new pk(Xk, Sk, Tk, wk, Ck)
        }
        class fk {
          constructor(kk, ek) {
            this.backend = kk, this.registration = void 0, this.registration = new lk(kk, (() => kk.addCaves(ek)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(kk, ek, Ck) {
            return this.backend.cavesChunk(this.registration.idNow(), kk, ek, Ck)
          }
          column(kk, ek, Ck, Xk) {
            return this.backend.cavesColumn(this.registration.idNow(), kk, ek, Ck, Xk)
          }
        }

        function Zk(kk) {
          return null === yk ? null : new fk(yk, kk)
        }
        class ak {
          constructor(kk, ek, Ck, Xk, Sk) {
            this.backend = kk, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== Xk, this.placement = Sk, this.registration = new lk(kk, (() => kk.addTerrain(ek, null === Ck ? null : Ck.idNow(), Xk, null === Sk ? null : Sk.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(kk, ek, Ck, Xk) {
            return this.backend.terrainChunk(this.registration.idNow(), kk, ek, Ck, Xk)
          }
          column(kk, ek, Ck, Xk, Sk, Tk) {
            return this.backend.terrainColumn(this.registration.idNow(), kk, ek, Ck, Xk, Sk, Tk)
          }
          surface(kk, ek, Ck) {
            return this.backend.terrainSurface(this.registration.idNow(), kk, ek, Ck)
          }
        }

        function qk(kk, ek, Ck, Xk) {
          const Sk = yk;
          if (null === Sk) return null;
          const Tk = kk();
          return null === Tk ? null : new ak(Sk, Tk, ek, null === ek ? null : Ck(), null === ek ? null : Xk())
        }
        class bk {
          constructor(kk, ek) {
            this.backend = kk, this.registration = void 0, this.registration = new lk(kk, (() => kk.addLoot(ek)))
          }
          chest(kk, ek, Ck, Xk) {
            return this.backend.lootChest(this.registration.idNow(), kk, ek, Ck, Xk)
          }
        }

        function rk(kk) {
          const ek = yk;
          if (null === ek) return null;
          const Ck = kk();
          return null === Ck ? null : new bk(ek, Ck)
        }
      },
      67042: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => Ik,
          i: () => fk,
          m: () => pk,
          n: () => nk,
          q: () => rk,
          s: () => hk,
          t: () => bk,
          u: () => Uk,
          x: () => yk,
          y: () => lk,
          A: () => Pk,
          D: () => Rk,
          H: () => Ak,
          J: () => ck
        });
        var Xk = Ck(67001),
          Sk = Ck.n(Xk);
        const Tk = .5 * (Math.sqrt(3) - 1),
          wk = (3 - Math.sqrt(3)) / 6,
          ik = 1 / 3,
          Gk = 1 / 6,
          Vk = (Math.sqrt(5) - 1) / 4,
          Yk = (5 - Math.sqrt(5)) / 20,
          dk = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          uk = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const Kk = class {
          constructor() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const ek = "function" == typeof kk ? kk : function(kk) {
              let ek = 0,
                Ck = 0,
                Xk = 0,
                Sk = 1;
              const Tk = function() {
                let kk = 4022871197;
                return function(ek) {
                  ek = ek.toString();
                  for (let Ck = 0; Ck < ek.length; Ck++) {
                    kk += ek.charCodeAt(Ck);
                    let Xk = .02519603282416938 * kk;
                    kk = Xk >>> 0, Xk -= kk, Xk *= kk, kk = Xk >>> 0, Xk -= kk, kk += 4294967296 * Xk
                  }
                  return 2.3283064365386963e-10 * (kk >>> 0)
                }
              }();
              ek = Tk(" "), Ck = Tk(" "), Xk = Tk(" "), ek -= Tk(kk), ek < 0 && (ek += 1);
              Ck -= Tk(kk), Ck < 0 && (Ck += 1);
              Xk -= Tk(kk), Xk < 0 && (Xk += 1);
              return function() {
                const kk = 2091639 * ek + 2.3283064365386963e-10 * Sk;
                return ek = Ck, Ck = Xk, Xk = kk - (Sk = 0 | kk)
              }
            }(kk);
            this.p = function(kk) {
              const ek = new Uint8Array(256);
              for (let Ck = 0; Ck < 256; Ck++) ek[Ck] = Ck;
              for (let Ck = 0; Ck < 255; Ck++) {
                const Xk = Ck + ~~(kk() * (256 - Ck)),
                  Sk = ek[Ck];
                ek[Ck] = ek[Xk], ek[Xk] = Sk
              }
              return ek
            }(ek), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Ck = 0; Ck < 512; Ck++) this.perm[Ck] = this.p[255 & Ck], this.permMod12[Ck] = this.perm[Ck] % 12
          }
          noise2D(kk, ek) {
            const Ck = this.permMod12,
              Xk = this.perm;
            let Sk = 0,
              ik = 0,
              Gk = 0;
            const Vk = (kk + ek) * Tk,
              Yk = Math.floor(kk + Vk),
              uk = Math.floor(ek + Vk),
              Kk = (Yk + uk) * wk,
              Qk = kk - (Yk - Kk),
              Jk = ek - (uk - Kk);
            let Pk, xk;
            Qk > Jk ? (Pk = 1, xk = 0) : (Pk = 0, xk = 1);
            const ck = Qk - Pk + wk,
              Ak = Jk - xk + wk,
              yk = Qk - 1 + 2 * wk,
              Uk = Jk - 1 + 2 * wk,
              Rk = 255 & Yk,
              lk = 255 & uk;
            let pk = .5 - Qk * Qk - Jk * Jk;
            if (pk >= 0) {
              const kk = 3 * Ck[Rk + Xk[lk]];
              pk *= pk, Sk = pk * pk * (dk[kk] * Qk + dk[kk + 1] * Jk)
            }
            let nk = .5 - ck * ck - Ak * Ak;
            if (nk >= 0) {
              const kk = 3 * Ck[Rk + Pk + Xk[lk + xk]];
              nk *= nk, ik = nk * nk * (dk[kk] * ck + dk[kk + 1] * Ak)
            }
            let fk = .5 - yk * yk - Uk * Uk;
            if (fk >= 0) {
              const kk = 3 * Ck[Rk + 1 + Xk[lk + 1]];
              fk *= fk, Gk = fk * fk * (dk[kk] * yk + dk[kk + 1] * Uk)
            }
            return 70 * (Sk + ik + Gk)
          }
          noise3D(kk, ek, Ck) {
            const Xk = this.permMod12,
              Sk = this.perm;
            let Tk, wk, Vk, Yk;
            const uk = (kk + ek + Ck) * ik,
              Kk = Math.floor(kk + uk),
              Qk = Math.floor(ek + uk),
              Jk = Math.floor(Ck + uk),
              Pk = (Kk + Qk + Jk) * Gk,
              xk = kk - (Kk - Pk),
              ck = ek - (Qk - Pk),
              Ak = Ck - (Jk - Pk);
            let yk, Uk, Rk, lk, pk, nk;
            xk >= ck ? ck >= Ak ? (yk = 1, Uk = 0, Rk = 0, lk = 1, pk = 1, nk = 0) : xk >= Ak ? (yk = 1, Uk = 0, Rk = 0, lk = 1, pk = 0, nk = 1) : (yk = 0, Uk = 0, Rk = 1, lk = 1, pk = 0, nk = 1) : ck < Ak ? (yk = 0, Uk = 0, Rk = 1, lk = 0, pk = 1, nk = 1) : xk < Ak ? (yk = 0, Uk = 1, Rk = 0, lk = 0, pk = 1, nk = 1) : (yk = 0, Uk = 1, Rk = 0, lk = 1, pk = 1, nk = 0);
            const fk = xk - yk + Gk,
              Zk = ck - Uk + Gk,
              ak = Ak - Rk + Gk,
              qk = xk - lk + 2 * Gk,
              bk = ck - pk + 2 * Gk,
              rk = Ak - nk + 2 * Gk,
              Mk = xk - 1 + .5,
              jk = ck - 1 + .5,
              Lk = Ak - 1 + .5,
              zk = 255 & Kk,
              hk = 255 & Qk,
              Dk = 255 & Jk;
            let Ek = .6 - xk * xk - ck * ck - Ak * Ak;
            if (Ek < 0) Tk = 0;
            else {
              const kk = 3 * Xk[zk + Sk[hk + Sk[Dk]]];
              Ek *= Ek, Tk = Ek * Ek * (dk[kk] * xk + dk[kk + 1] * ck + dk[kk + 2] * Ak)
            }
            let sk = .6 - fk * fk - Zk * Zk - ak * ak;
            if (sk < 0) wk = 0;
            else {
              const kk = 3 * Xk[zk + yk + Sk[hk + Uk + Sk[Dk + Rk]]];
              sk *= sk, wk = sk * sk * (dk[kk] * fk + dk[kk + 1] * Zk + dk[kk + 2] * ak)
            }
            let Ik = .6 - qk * qk - bk * bk - rk * rk;
            if (Ik < 0) Vk = 0;
            else {
              const kk = 3 * Xk[zk + lk + Sk[hk + pk + Sk[Dk + nk]]];
              Ik *= Ik, Vk = Ik * Ik * (dk[kk] * qk + dk[kk + 1] * bk + dk[kk + 2] * rk)
            }
            let tk = .6 - Mk * Mk - jk * jk - Lk * Lk;
            if (tk < 0) Yk = 0;
            else {
              const kk = 3 * Xk[zk + 1 + Sk[hk + 1 + Sk[Dk + 1]]];
              tk *= tk, Yk = tk * tk * (dk[kk] * Mk + dk[kk + 1] * jk + dk[kk + 2] * Lk)
            }
            return 32 * (Tk + wk + Vk + Yk)
          }
          noise4D(kk, ek, Ck, Xk) {
            const Sk = this.perm;
            let Tk, wk, ik, Gk, dk;
            const Kk = (kk + ek + Ck + Xk) * Vk,
              Qk = Math.floor(kk + Kk),
              Jk = Math.floor(ek + Kk),
              Pk = Math.floor(Ck + Kk),
              xk = Math.floor(Xk + Kk),
              ck = (Qk + Jk + Pk + xk) * Yk,
              Ak = kk - (Qk - ck),
              yk = ek - (Jk - ck),
              Uk = Ck - (Pk - ck),
              Rk = Xk - (xk - ck);
            let lk = 0,
              pk = 0,
              nk = 0,
              fk = 0;
            Ak > yk ? lk++ : pk++, Ak > Uk ? lk++ : nk++, Ak > Rk ? lk++ : fk++, yk > Uk ? pk++ : nk++, yk > Rk ? pk++ : fk++, Uk > Rk ? nk++ : fk++;
            const Zk = lk >= 3 ? 1 : 0,
              ak = pk >= 3 ? 1 : 0,
              qk = nk >= 3 ? 1 : 0,
              bk = fk >= 3 ? 1 : 0,
              rk = lk >= 2 ? 1 : 0,
              Mk = pk >= 2 ? 1 : 0,
              jk = nk >= 2 ? 1 : 0,
              Lk = fk >= 2 ? 1 : 0,
              zk = lk >= 1 ? 1 : 0,
              hk = pk >= 1 ? 1 : 0,
              Dk = nk >= 1 ? 1 : 0,
              Ek = fk >= 1 ? 1 : 0,
              sk = Ak - Zk + Yk,
              Ik = yk - ak + Yk,
              tk = Uk - qk + Yk,
              Wk = Rk - bk + Yk,
              Hk = Ak - rk + 2 * Yk,
              vk = yk - Mk + 2 * Yk,
              mk = Uk - jk + 2 * Yk,
              Ok = Rk - Lk + 2 * Yk,
              gk = Ak - zk + 3 * Yk,
              Nk = yk - hk + 3 * Yk,
              Bk = Uk - Dk + 3 * Yk,
              Fk = Rk - Ek + 3 * Yk,
              ke = Ak - 1 + 4 * Yk,
              ee = yk - 1 + 4 * Yk,
              Ce = Uk - 1 + 4 * Yk,
              Xe = Rk - 1 + 4 * Yk,
              Se = 255 & Qk,
              oe = 255 & Jk,
              Te = 255 & Pk,
              we = 255 & xk;
            let ie = .6 - Ak * Ak - yk * yk - Uk * Uk - Rk * Rk;
            if (ie < 0) Tk = 0;
            else {
              const kk = Sk[Se + Sk[oe + Sk[Te + Sk[we]]]] % 32 * 4;
              ie *= ie, Tk = ie * ie * (uk[kk] * Ak + uk[kk + 1] * yk + uk[kk + 2] * Uk + uk[kk + 3] * Rk)
            }
            let Ge = .6 - sk * sk - Ik * Ik - tk * tk - Wk * Wk;
            if (Ge < 0) wk = 0;
            else {
              const kk = Sk[Se + Zk + Sk[oe + ak + Sk[Te + qk + Sk[we + bk]]]] % 32 * 4;
              Ge *= Ge, wk = Ge * Ge * (uk[kk] * sk + uk[kk + 1] * Ik + uk[kk + 2] * tk + uk[kk + 3] * Wk)
            }
            let Ve = .6 - Hk * Hk - vk * vk - mk * mk - Ok * Ok;
            if (Ve < 0) ik = 0;
            else {
              const kk = Sk[Se + rk + Sk[oe + Mk + Sk[Te + jk + Sk[we + Lk]]]] % 32 * 4;
              Ve *= Ve, ik = Ve * Ve * (uk[kk] * Hk + uk[kk + 1] * vk + uk[kk + 2] * mk + uk[kk + 3] * Ok)
            }
            let Ye = .6 - gk * gk - Nk * Nk - Bk * Bk - Fk * Fk;
            if (Ye < 0) Gk = 0;
            else {
              const kk = Sk[Se + zk + Sk[oe + hk + Sk[Te + Dk + Sk[we + Ek]]]] % 32 * 4;
              Ye *= Ye, Gk = Ye * Ye * (uk[kk] * gk + uk[kk + 1] * Nk + uk[kk + 2] * Bk + uk[kk + 3] * Fk)
            }
            let de = .6 - ke * ke - ee * ee - Ce * Ce - Xe * Xe;
            if (de < 0) dk = 0;
            else {
              const kk = Sk[Se + 1 + Sk[oe + 1 + Sk[Te + 1 + Sk[we + 1]]]] % 32 * 4;
              de *= de, dk = de * de * (uk[kk] * ke + uk[kk + 1] * ee + uk[kk + 2] * Ce + uk[kk + 3] * Xe)
            }
            return 27 * (Tk + wk + ik + Gk + dk)
          }
        };
        var Qk = Ck(67023),
          Jk = Ck(67049);

        function Pk(kk, ek, Ck) {
          return Math.abs(kk[0] - ek) + Math.abs(kk[1] - Ck)
        }

        function xk(kk, ek) {
          const Ck = kk[0] - ek[0],
            Xk = kk[1] - ek[1];
          return Ck * Ck + Xk * Xk
        }

        function ck(kk, ek, Ck) {
          const Xk = kk[0] - ek,
            Sk = kk[1] - Ck;
          return Xk * Xk + Sk * Sk
        }

        function Ak(kk, ek, Ck) {
          const Xk = kk[0] - ek,
            Sk = kk[1] - Ck;
          return Math.sqrt(Xk * Xk + Sk * Sk)
        }

        function yk(kk, ek, Ck) {
          const Xk = xk(ek, Ck),
            Sk = ((kk[0] - ek[0]) * (Ck[0] - ek[0]) + (kk[1] - ek[1]) * (Ck[1] - ek[1])) / Xk;
          let Tk, wk, ik;
          return Sk < 0 ? (Tk = ek[0], wk = ek[1], ik = 0) : Sk > 1 ? (Tk = Ck[0], wk = Ck[1], ik = 1) : (Tk = ek[0] + Sk * (Ck[0] - ek[0]), wk = ek[1] + Sk * (Ck[1] - ek[1]), ik = Sk), {
            ki: Ak(kk, Tk, wk),
            fracAlong: ik,
            lineSegmentLength: Math.sqrt(Xk)
          }
        }

        function Uk(kk, ek, Ck) {
          const Xk = xk(ek, Ck),
            Sk = ((kk[0] - ek[0]) * (Ck[0] - ek[0]) + (kk[1] - ek[1]) * (Ck[1] - ek[1])) / Xk;
          return Ak(kk, ek[0] + Sk * (Ck[0] - ek[0]), ek[1] + Sk * (Ck[1] - ek[1]))
        }

        function Rk(kk) {
          if (Math.abs(kk[0]) < 1e-4) kk[0] = 0, kk[1] = 1;
          else {
            const ek = Math.sqrt(kk[0] * kk[0] + kk[1] * kk[1]);
            kk[0] = kk[0] / ek, kk[1] = kk[1] / ek
          }
        }

        function lk(kk) {
          let ek = 0;
          for (const {
              amplitude: Ck
            }
            of kk.customOctaves) ek += Ck;
          return ek
        }
        class pk {
          constructor(kk, ek) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== ek, "Seed must be defined"), this.customOctaves = kk, this.seed = ek, this.native = (0, Jk.$)(ek, kk), null === this.native)
              for (let Ck = 0; Ck < kk.length; Ck++) this._simplexes.push(new Kk(`${ek}${Ck}`))
          }
          maxMagnitude() {
            let kk = 1;
            for (const {
                amplitude: ek
              }
              of this.customOctaves) kk += Math.abs(ek);
            return kk
          }
          getOctaves(kk, ek) {
            if (null !== this.native) return this.native.getOctaves(kk, ek);
            let Ck = 0;
            for (let Xk = 0; Xk < this.customOctaves.length; Xk++) {
              const {
                amplitude: Sk,
                frequency: Tk
              } = this.customOctaves[Xk];
              Ck += this._simplexes[Xk].noise2D(kk * Tk, ek * Tk) * Sk
            }
            return Ck
          }
        }
        class nk {
          constructor(kk, ek, Ck) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Ck, "Seed must be defined"), this.customOctaves = kk, this.threshold = ek, this.remainingAmplitudes = new Array(kk.length);
            let Xk = 0;
            for (let Sk = this.remainingAmplitudes.length - 1; Sk >= 0; Sk--) Xk += this.customOctaves[Sk].amplitude, this.remainingAmplitudes[Sk] = Xk;
            if (this.native = (0, Jk.$)(Ck, kk, {
                remaining: this.remainingAmplitudes,
                low: ek.low,
                high: ek.high
              }), null === this.native)
              for (let Sk = 0; Sk < kk.length; Sk++) this._simplexes.push(new Kk(`${Ck}${Sk}`))
          }
          getOctaves(kk, ek) {
            if (null !== this.native) return this.native.getOctaves(kk, ek);
            let Ck = 0;
            for (let Xk = 0; Xk < this.customOctaves.length; Xk++) {
              if (Ck - this.remainingAmplitudes[Xk] > this.threshold.high || Ck + this.remainingAmplitudes[Xk] < this.threshold.low) return Qk.b;
              const {
                amplitude: Sk,
                frequency: Tk
              } = this.customOctaves[Xk];
              Ck += this._simplexes[Xk].noise2D(kk * Tk, ek * Tk) * Sk
            }
            return Ck
          }
        }
        class fk {
          constructor(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(kk * kk);
            this.chunkBottomLeft = ek, this.array = void 0, this.array = Sk()(Ck, [kk, kk])
          }
          set(kk, ek, Ck) {
            this.array.set(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1], Ck)
          }
          get(kk, ek) {
            return this.array.get(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1])
          }
          int16DataAt(kk, ek) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === ek ? this.array.data : null
          }
        }
        class Zk {
          constructor(kk, ek, Ck, Xk) {
            let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(kk * kk * Ck * Xk);
            if (this.chunkBottomLeft = ek, this.chunkTopRight = void 0, this.array = void 0, Tk.length !== kk * kk * Ck * Xk) throw new Error(`Int16FourDArray data holds ${Tk.length} values, not ${kk*kk*Ck*Xk}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = Sk()(Tk, [kk, kk, Ck, Xk])
          }
          isInBounds(kk, ek) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && ek >= this.chunkBottomLeft[1] && ek <= this.chunkTopRight[1]
          }
          set(kk, ek, Ck, Xk, Sk) {
            this.array.set(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1], Ck, Xk, Sk)
          }
          get(kk, ek, Ck, Xk) {
            return this.array.get(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1], Ck, Xk)
          }
          int16DataAt(kk, ek) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === ek ? this.array.data : null
          }
          fill(kk) {
            for (let ek = 0; ek < this.array.shape[0]; ek++)
              for (let Ck = 0; Ck < this.array.shape[1]; Ck++)
                for (let Xk = 0; Xk < this.array.shape[2]; Xk++)
                  for (let Sk = 0; Sk < this.array.shape[3]; Sk++) this.array.set(ek, Ck, Xk, Sk, kk)
          }
        }
        class ak {
          constructor(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(kk * kk * Ck);
            this.chunkBottomLeft = ek, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = Sk()(Xk, [kk, kk, Ck])
          }
          isInBounds(kk, ek) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && ek >= this.chunkBottomLeft[1] && ek <= this.chunkTopRight[1]
          }
          set(kk, ek, Ck, Xk) {
            this.array.set(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1], Ck, Xk)
          }
          get(kk, ek, Ck) {
            return this.array.get(kk - this.chunkBottomLeft[0], ek - this.chunkBottomLeft[1], Ck)
          }
          int16DataAt(kk, ek) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === ek ? this.array.data : null
          }
        }
        class qk {
          constructor(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = ek, this.needOutsideChunkDist = Ck, this.chunkTopRight = void 0, this.array = void 0;
            const Xk = kk + 2 * Ck,
              Tk = new Array(Xk * Xk);
            this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = Sk()(Tk, [Xk, Xk])
          }
          isInBounds(kk, ek) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && ek >= this.chunkBottomLeft[1] && ek <= this.chunkTopRight[1]
          }
          set(kk, ek, Ck) {
            this.array.set(kk - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ek - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Ck)
          }
          get(kk, ek) {
            return this.array.get(kk - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ek - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class bk {
          constructor(kk, ek) {
            this.innerContiguousArray = kk, this.generator = ek, this.outerSparseArray = []
          }
          static create(kk, ek, Ck) {
            const Xk = new qk(kk, ek);
            for (let Sk = ek[0]; Sk < ek[0] + kk; Sk++)
              for (let Tk = ek[1]; Tk < ek[1] + kk; Tk++) {
                const kk = Ck.generate(Sk, Tk);
                Xk.set(Sk, Tk, kk)
              }
            return new bk(Xk, Ck)
          }
          getOrGenerate(kk, ek) {
            var Ck;
            if (this.innerContiguousArray.isInBounds(kk, ek)) return this.innerContiguousArray.get(kk, ek);
            let Xk = null === (Ck = this.outerSparseArray[kk]) || void 0 === Ck ? void 0 : Ck[ek];
            return void 0 !== Xk || (Xk = this.generator.generate(kk, ek), this.outerSparseArray[kk] || (this.outerSparseArray[kk] = []), this.outerSparseArray[kk][ek] = Xk), Xk
          }
        }
        class rk {
          constructor(kk) {
            this.generator = kk, this.cache = new Map
          }
          getOrGenerate(kk, ek) {
            let Ck = this.cache.get(kk);
            if (void 0 !== Ck) {
              const kk = Ck.get(ek);
              if (void 0 !== kk) return kk
            } else Ck = new Map, this.cache.set(kk, Ck);
            const Xk = this.generator.generate(kk, ek);
            return Ck.set(ek, Xk), Xk
          }
        }
        class Mk {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(kk, ek) {
            if (kk !== this.lastX || ek !== this.lastZ) {
              var Ck;
              const Xk = null === (Ck = this.columns[kk]) || void 0 === Ck ? void 0 : Ck[ek];
              if (void 0 === Xk) return;
              this.keep(kk, ek, Xk)
            }
            return this.lastColumn
          }
          getOrCreate(kk, ek) {
            return kk === this.lastX && ek === this.lastZ || this.keep(kk, ek, (this.columns[kk] ??= [])[ek] ??= []), this.lastColumn
          }
          keep(kk, ek, Ck) {
            this.lastX = kk, this.lastZ = ek, this.lastColumn = Ck
          }
        }
        class jk {
          constructor() {
            this.columns = new Mk
          }
          get(kk, ek, Ck) {
            var Xk;
            return null === (Xk = this.columns.get(kk, ek)) || void 0 === Xk ? void 0 : Xk[Ck]
          }
          set(kk, ek, Ck, Xk) {
            this.columns.getOrCreate(kk, ek)[Ck] = Xk
          }
        }
        class Lk {
          constructor(kk, ek) {
            this.outerSparseArray = kk, this.innerContiguousArray = ek
          }
          get(kk, ek, Ck) {
            if (this.innerContiguousArray.isInBounds(kk, ek)) return this.innerContiguousArray.get(kk, ek, Ck);
            const Xk = this.outerSparseArray.get(kk, ek, Ck);
            if (void 0 === Xk) throw new Error(`Number not found for x=${kk}, z=${ek}, thirdIndex=${Ck}`);
            return Xk
          }
          int16DataAt(kk, ek) {
            return this.innerContiguousArray.int16DataAt(kk, ek)
          }
        }
        const zk = new class {
          get(kk, ek, Ck) {}
        };
        class hk {
          constructor(kk, ek) {
            this.innerContiguousArray = kk, this.generator = ek, this.outerSparseArray = new jk
          }
          static create(kk, ek, Ck, Xk) {
            const Sk = new ak(kk, ek, Ck);
            for (let Tk = ek[0]; Tk < ek[0] + kk; Tk++)
              for (let Ck = ek[1]; Ck < ek[1] + kk; Ck++) Xk.generateAndSet(Tk, Ck, Sk);
            return new hk(Sk, Xk)
          }
          static fromInner(kk, ek, Ck, Xk, Sk) {
            return new hk(new ak(ek, Ck, Xk, kk), Sk)
          }
          getOrGenerate(kk, ek, Ck) {
            if (this.innerContiguousArray.isInBounds(kk, ek)) return this.innerContiguousArray.get(kk, ek, Ck);
            {
              const Xk = this.outerSparseArray.get(kk, ek, Ck);
              if (void 0 !== Xk) return Xk
            }
            return this.generator.generateAndSet(kk, ek, this.outerSparseArray), this.outerSparseArray.get(kk, ek, Ck)
          }
          viewJustInnerChunk() {
            return new Lk(zk, this.innerContiguousArray)
          }
        }
        class Dk {
          constructor() {
            this.columns = new Mk
          }
          get(kk, ek, Ck, Xk) {
            var Sk, Tk;
            return null === (Sk = this.columns.get(kk, ek)) || void 0 === Sk || null === (Tk = Sk[Ck]) || void 0 === Tk ? void 0 : Tk[Xk]
          }
          set(kk, ek, Ck, Xk, Sk) {
            const Tk = this.columns.getOrCreate(kk, ek);
            Tk[Ck] || (Tk[Ck] = []), Tk[Ck][Xk] = Sk
          }
        }
        class Ek {
          constructor(kk, ek) {
            this.outerSparseArray = kk, this.innerContiguousArray = ek
          }
          get(kk, ek, Ck, Xk) {
            if (this.innerContiguousArray.isInBounds(kk, ek)) return this.innerContiguousArray.get(kk, ek, Ck, Xk);
            const Sk = this.outerSparseArray.get(kk, ek, Ck, Xk);
            if (void 0 === Sk) throw new Error(`Number not found for x=${kk}, z=${ek}, thirdIndex=${Ck}, fourthIndex=${Xk}`);
            return Sk
          }
          int16DataAt(kk, ek) {
            return this.innerContiguousArray.int16DataAt(kk, ek)
          }
        }
        const sk = new class {
          get(kk, ek, Ck, Xk) {}
        };
        class Ik {
          constructor(kk, ek) {
            this.innerContiguousArray = kk, this.generator = ek, this.outerSparseArray = new Dk
          }
          static create(kk, ek, Ck, Xk, Sk) {
            const Tk = new Zk(kk, ek, Ck, Xk);
            for (let wk = ek[0]; wk < ek[0] + kk; wk++)
              for (let Ck = ek[1]; Ck < ek[1] + kk; Ck++) Sk.generateAndSet(wk, Ck, Tk);
            return new Ik(Tk, Sk)
          }
          static fromInner(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = new Zk(ek, Ck, Xk, Sk, kk);
            return new Ik(wk, Tk)
          }
          getOrGenerate(kk, ek, Ck, Xk) {
            if (this.innerContiguousArray.isInBounds(kk, ek)) return this.innerContiguousArray.get(kk, ek, Ck, Xk);
            {
              const Sk = this.outerSparseArray.get(kk, ek, Ck, Xk);
              if (void 0 !== Sk) return Sk
            }
            return this.generator.generateAndSet(kk, ek, this.outerSparseArray), this.outerSparseArray.get(kk, ek, Ck, Xk)
          }
          viewJustInnerChunk() {
            return new Ek(sk, this.innerContiguousArray)
          }
        }
      },
      67023: (kk, ek, Ck) => {
        Ck.d(ek, {
          b: () => Gk,
          d: () => wk,
          g: () => Vk,
          k: () => Tk,
          l: () => ik,
          m: () => Sk,
          o: () => Xk
        });
        const Xk = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          Sk = -1e4,
          Tk = 1e4,
          wk = 15,
          ik = -1e4,
          Gk = -1e4,
          Vk = 2
      },
      67110: (kk, ek, Ck) => {
        Ck.d(ek, {
          e: () => Sk,
          h: () => Xk,
          k: () => Gk,
          m: () => ik,
          q: () => wk,
          s: () => Tk
        });
        let Xk = function(kk) {
            return kk[kk.GroundHeight = 0] = "GroundHeight", kk[kk.WaterHeight = 1] = "WaterHeight", kk[kk.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", kk[kk.IsLake = 3] = "IsLake", kk[kk.NumFields = 4] = "NumFields", kk
          }({}),
          Sk = function(kk) {
            return kk[kk.FloorY = 0] = "FloorY", kk[kk.CeilingY = 1] = "CeilingY", kk[kk.NumFields = 2] = "NumFields", kk
          }({});
        const Tk = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let wk = function(kk) {
            return kk[kk.SURFACE = 0] = "SURFACE", kk[kk.UNDERGROUND = 1] = "UNDERGROUND", kk
          }({}),
          ik = function(kk) {
            return kk[kk.HIGH = 0] = "HIGH", kk[kk.MEDIUM = 1] = "MEDIUM", kk[kk.VERY_HIGH = 2] = "VERY_HIGH", kk
          }({}),
          Gk = function(kk) {
            return kk[kk.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", kk[kk.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", kk[kk.NumFields = 2] = "NumFields", kk
          }({})
      },
      4174: (kk, ek, Ck) => {
        Ck.d(ek, {
          b: () => Gk,
          d: () => Tk,
          h: () => Xk,
          i: () => ik,
          m: () => wk,
          q: () => Sk
        });
        class Xk {
          constructor(kk) {
            this.a = void 0, this.reseed(kk)
          }
          reseed(kk) {
            let ek = 2166136261;
            for (let Ck = 0; Ck < kk.length; Ck++) ek = Math.imul(ek ^ kk.charCodeAt(Ck), 16777619);
            this.a = ek
          }
          next() {
            let kk = this.a += 1831565813;
            return kk = Math.imul(kk ^ kk >>> 15, 1 | kk), kk ^= kk + Math.imul(kk ^ kk >>> 7, 61 | kk), ((kk ^ kk >>> 14) >>> 0) / 4294967296
          }
        }

        function Sk(kk, ek) {
          for (let Ck = 0; Ck < kk.length; Ck++) {
            const Xk = Ck + Math.floor(ek.next() * (kk.length - Ck));
            [kk[Ck], kk[Xk]] = [kk[Xk], kk[Ck]]
          }
          return kk
        }
        class Tk {
          constructor(kk) {
            if (this.distribution = void 0, kk.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(kk)}`);
            const ek = new Set;
            let Ck = 0;
            for (const Sk of kk) {
              const Xk = Sk.value;
              if (ek.has(Xk)) throw new Error(`Values must be unique: ${JSON.stringify(kk)}`);
              ek.add(Xk);
              const Tk = Sk.weight;
              if (Tk <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(kk)}`);
              Ck += Tk
            }
            let Xk = 0;
            this.distribution = kk.map((kk => {
              let {
                weight: ek,
                value: Sk
              } = kk;
              return Xk += ek / Ck, {
                cumulativeProbability: Xk,
                value: Sk
              }
            }))
          }
          sample(kk) {
            const ek = kk.next();
            for (const Ck of this.distribution)
              if (ek < Ck.cumulativeProbability) return Ck.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class wk {
          constructor(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, kk > ek) throw new Error(`Min must be less than or equal to Max, but Min=${kk} and Max=${ek}`);
            Ck ? (this.multiplier = kk - ek, this.offset = ek) : (this.multiplier = ek - kk, this.offset = kk)
          }
          sample(kk) {
            return kk.next() * this.multiplier + this.offset
          }
        }
        class ik {
          constructor(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new wk(kk, ek, Ck), !Number.isInteger(kk) || !Number.isInteger(ek)) throw new Error(`Min and Max must be integers, but Min=${kk} and Max=${ek}`)
          }
          sample(kk) {
            const ek = this.uniformRealDistribution.sample(kk);
            return Math.floor(ek)
          }
        }
        class Gk {
          constructor(kk) {
            this.probability = kk
          }
          sample(kk) {
            return kk.next() < this.probability
          }
        }
      },
      435: (kk, ek, Ck) => {
        Ck.d(ek, {
          A: () => Yk,
          E: () => Qk,
          H: () => Jk,
          J: () => Gk,
          L: () => Vk,
          Q: () => uk,
          c: () => ik,
          g: () => wk,
          j: () => Sk,
          w: () => Tk,
          y: () => Kk
        });
        var Xk = Ck(438);
        const Sk = 36;
        let Tk = function(kk) {
            return kk[kk.Maple = 0] = "Maple", kk[kk.Pine = 1] = "Pine", kk[kk.Plum = 2] = "Plum", kk[kk.Cedar = 4] = "Cedar", kk[kk.Aspen = 5] = "Aspen", kk[kk.Jungle = 6] = "Jungle", kk[kk.Palm = 7] = "Palm", kk[kk.AutumnMaple = 8] = "AutumnMaple", kk[kk.Pear = 9] = "Pear", kk[kk.Cherry = 10] = "Cherry", kk[kk.Spectral = 11] = "Spectral", kk[kk.Mango = 12] = "Mango", kk[kk.AutumnAspen = 13] = "AutumnAspen", kk[kk.Dead = 14] = "Dead", kk[kk.FallenLog = 15] = "FallenLog", kk
          }({}),
          wk = function(kk) {
            return kk[kk.COMMON = 0] = "COMMON", kk[kk.UNCOMMON = 1] = "UNCOMMON", kk[kk.RARE = 2] = "RARE", kk[kk.EPIC = 3] = "EPIC", kk[kk.LEGENDARY = 4] = "LEGENDARY", kk
          }({}),
          ik = function(kk) {
            return kk[kk.PLAINS = 0] = "PLAINS", kk[kk.AUTUMN = 1] = "AUTUMN", kk[kk.OASIS = 2] = "OASIS", kk
          }({});

        function Gk(kk) {
          return Boolean(kk.treeMinDist && kk.treeMinDist <= 10 && !kk.spectralTreeChance && !kk.pineTreeChance && !kk.jungleTreeChance && !kk.autumnMapleTreeChance)
        }

        function Vk(kk) {
          return void 0 === kk || null === kk
        }
        const Yk = 32,
          dk = 0 | Math.log2(Yk);

        function uk(kk) {
          return kk >> dk
        }

        function Kk(kk) {
          return kk << dk
        }

        function Qk(kk) {
          return JSON.stringify(kk)
        }
        Qk(new Array(Sk).fill(null));
        Xk.b, Number(atob("NQ==")), Number(atob("MTM="));

        function Jk(kk, ek) {
          if ("Air" === kk) return 0;
          const Ck = ek[kk];
          return null === Ck || void 0 === Ck ? void 0 : Ck.id
        }
      },
      438: (kk, ek, Ck) => {
        Ck.d(ek, {
          b: () => Xk
        });
        const Xk = 899
      },
      2317: kk => {
        const ek = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Ck = () => ek.now(),
          Xk = kk => kk === 1 / 0 || (kk => kk && kk === Math.floor(kk) && kk > 0 && isFinite(kk))(kk);
        class Sk {
          constructor() {
            let {
              max: kk = 1 / 0,
              ttl: ek,
              updateAgeOnGet: Ck = !1,
              checkAgeOnGet: Sk = !1,
              noUpdateTTL: Tk = !1,
              dispose: wk,
              noDisposeOnSet: ik = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== ek && !Xk(ek)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!Xk(kk)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = ek, this.max = kk, this.updateAgeOnGet = !!Ck, this.checkAgeOnGet = !!Sk, this.noUpdateTTL = !!Tk, this.noDisposeOnSet = !!ik, void 0 !== wk) {
              if ("function" !== typeof wk) throw new TypeError("dispose must be function if set");
              this.dispose = wk
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(kk, ek) {
            if (this.timerExpiration < kk) return;
            this.timer && clearTimeout(this.timer);
            const Xk = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const kk in this.expirations) {
                this.setTimer(kk, Math.max(0, kk - Ck()));
                break
              }
            }), ek);
            Xk.unref && Xk.unref(), this.timerExpiration = kk, this.timer = Xk
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const kk = this.dispose !== Sk.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [ek, Ck] of kk) this.dispose(Ck, ek, "delete")
          }
          setTTL(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const Xk = this.expirationMap.get(kk);
            if (void 0 !== Xk) {
              const ek = this.expirations[Xk];
              !ek || ek.length <= 1 ? delete this.expirations[Xk] : this.expirations[Xk] = ek.filter((ek => ek !== kk))
            }
            if (ek !== 1 / 0) {
              const Xk = Math.floor(Ck() + ek);
              this.expirationMap.set(kk, Xk), this.expirations[Xk] || (this.expirations[Xk] = [], this.setTimer(Xk, ek)), this.expirations[Xk].push(kk)
            } else this.expirationMap.set(kk, 1 / 0)
          }
          set(kk, ek) {
            let {
              ttl: Ck = this.ttl,
              noUpdateTTL: Sk = this.noUpdateTTL,
              noDisposeOnSet: Tk = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!Xk(Ck)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(kk)) {
              Sk || this.setTTL(kk, Ck);
              const Xk = this.data.get(kk);
              Xk !== ek && (this.data.set(kk, ek), Tk || this.dispose(Xk, kk, "set"))
            } else this.setTTL(kk, Ck), this.data.set(kk, ek);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(kk) {
            return this.data.has(kk)
          }
          getRemainingTTL(kk) {
            const ek = this.expirationMap.get(kk);
            return ek === 1 / 0 ? ek : void 0 !== ek ? Math.max(0, Math.ceil(ek - Ck())) : 0
          }
          get(kk) {
            let {
              updateAgeOnGet: ek = this.updateAgeOnGet,
              ttl: Ck = this.ttl,
              checkAgeOnGet: Xk = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Sk = this.data.get(kk);
            if (!Xk || 0 !== this.getRemainingTTL(kk)) return ek && this.setTTL(kk, Ck), Sk;
            this.delete(kk)
          }
          dispose(kk, ek) {}
          delete(kk) {
            const ek = this.expirationMap.get(kk);
            if (void 0 !== ek) {
              const Ck = this.data.get(kk);
              this.data.delete(kk), this.expirationMap.delete(kk);
              const Xk = this.expirations[ek];
              return Xk && (Xk.length <= 1 ? delete this.expirations[ek] : this.expirations[ek] = Xk.filter((ek => ek !== kk))), this.dispose(Ck, kk, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const kk in this.expirations) {
              const ek = this.expirations[kk];
              if (!(this.size - ek.length >= this.max)) {
                const kk = this.size - this.max,
                  Ck = [];
                for (const Xk of ek.splice(0, kk)) Ck.push([Xk, this.data.get(Xk)]), this.data.delete(Xk), this.expirationMap.delete(Xk);
                for (const [ek, Xk] of Ck) this.dispose(Xk, ek, "evict");
                return
              } {
                delete this.expirations[kk];
                const Ck = [];
                for (const kk of ek) Ck.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
                for (const [kk, ek] of Ck) this.dispose(ek, kk, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const kk = Math.ceil(Ck());
            for (const ek in this.expirations) {
              if ("Infinity" === ek || ek > kk) return;
              const Ck = [...this.expirations[ek] || []],
                Xk = [];
              delete this.expirations[ek];
              for (const kk of Ck) Xk.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
              for (const [kk, ek] of Xk) this.dispose(ek, kk, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const kk in this.expirations)
              for (const ek of this.expirations[kk]) yield [ek, this.data.get(ek)]
          }* keys() {
            for (const kk in this.expirations)
              for (const ek of this.expirations[kk]) yield ek
          }* values() {
            for (const kk in this.expirations)
              for (const ek of this.expirations[kk]) yield this.data.get(ek)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        kk.exports = Sk
      },
      67009: kk => {
        kk.exports = function(kk) {
          for (var ek = new Array(kk), Ck = 0; Ck < kk; ++Ck) ek[Ck] = Ck;
          return ek
        }
      },
      67016: kk => {
        function ek(kk) {
          return !!kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
        }
        kk.exports = function(kk) {
          return null != kk && (ek(kk) || function(kk) {
            return "function" === typeof kk.readFloatLE && "function" === typeof kk.slice && ek(kk.slice(0, 0))
          }(kk) || !!kk._isBuffer)
        }
      },
      67083: kk => {
        kk.exports = function(kk, ek) {
          ek = ek || 2;
          for (var Ck = 2 * (kk = kk || 1) + 1, Xk = Math.pow(Ck, ek) - 1, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++)
            for (var wk = Sk[Tk] = new Array(ek), ik = Tk < Xk / 2 ? Tk : Tk + 1, Gk = 1; Gk <= ek; Gk++) {
              var Vk = ik % Math.pow(Ck, Gk);
              wk[Gk - 1] = Vk / Math.pow(Ck, Gk - 1) - kk, ik -= Vk
            }
          return Sk
        }
      },
      67001: (kk, ek, Ck) => {
        var Xk = Ck(67009),
          Sk = Ck(67016),
          Tk = "undefined" !== typeof Float64Array;

        function wk(kk, ek) {
          return kk[0] - ek[0]
        }

        function ik() {
          var kk, ek = this.stride,
            Ck = new Array(ek.length);
          for (kk = 0; kk < Ck.length; ++kk) Ck[kk] = [Math.abs(ek[kk]), kk];
          Ck.sort(wk);
          var Xk = new Array(Ck.length);
          for (kk = 0; kk < Xk.length; ++kk) Xk[kk] = Ck[kk][1];
          return Xk
        }

        function Gk(kk, ek) {
          var Ck = ["View", ek, "d", kk].join("");
          ek < 0 && (Ck = "View_Nil" + kk);
          var Sk = "generic" === kk;
          if (-1 === ek) {
            var Tk = "function " + Ck + "(a){this.data=a;};var proto=" + Ck + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Ck + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Ck + "(a){return new " + Ck + "(a);}";
            return new Function(Tk)()
          }
          if (0 === ek) {
            Tk = "function " + Ck + "(a,d) {this.data = a;this.offset = d};var proto=" + Ck + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Ck + "_copy() {return new " + Ck + "(this.data,this.offset)};proto.pick=function " + Ck + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Ck + "_get(){return " + (Sk ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Ck + "_set(v){return " + (Sk ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Ck + "(a,b,c,d){return new " + Ck + "(a,d)}";
            return new Function("TrivialArray", Tk)(Vk[kk][0])
          }
          Tk = ["'use strict'"];
          var wk = Xk(ek),
            Gk = wk.map((function(kk) {
              return "i" + kk
            })),
            Yk = "this.offset+" + wk.map((function(kk) {
              return "this.stride[" + kk + "]*i" + kk
            })).join("+"),
            dk = wk.map((function(kk) {
              return "b" + kk
            })).join(","),
            uk = wk.map((function(kk) {
              return "c" + kk
            })).join(",");
          Tk.push("function " + Ck + "(a," + dk + "," + uk + ",d){this.data=a", "this.shape=[" + dk + "]", "this.stride=[" + uk + "]", "this.offset=d|0}", "var proto=" + Ck + ".prototype", "proto.dtype='" + kk + "'", "proto.dimension=" + ek), Tk.push("Object.defineProperty(proto,'size',{get:function " + Ck + "_size(){return " + wk.map((function(kk) {
            return "this.shape[" + kk + "]"
          })).join("*"), "}})"), 1 === ek ? Tk.push("proto.order=[0]") : (Tk.push("Object.defineProperty(proto,'order',{get:"), ek < 4 ? (Tk.push("function " + Ck + "_order(){"), 2 === ek ? Tk.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === ek && Tk.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Tk.push("ORDER})")), Tk.push("proto.set=function " + Ck + "_set(" + Gk.join(",") + ",v){"), Sk ? Tk.push("return this.data.set(" + Yk + ",v)}") : Tk.push("return this.data[" + Yk + "]=v}"), Tk.push("proto.get=function " + Ck + "_get(" + Gk.join(",") + "){"), Sk ? Tk.push("return this.data.get(" + Yk + ")}") : Tk.push("return this.data[" + Yk + "]}"), Tk.push("proto.index=function " + Ck + "_index(", Gk.join(), "){return " + Yk + "}"), Tk.push("proto.hi=function " + Ck + "_hi(" + Gk.join(",") + "){return new " + Ck + "(this.data," + wk.map((function(kk) {
            return ["(typeof i", kk, "!=='number'||i", kk, "<0)?this.shape[", kk, "]:i", kk, "|0"].join("")
          })).join(",") + "," + wk.map((function(kk) {
            return "this.stride[" + kk + "]"
          })).join(",") + ",this.offset)}");
          var Kk = wk.map((function(kk) {
              return "a" + kk + "=this.shape[" + kk + "]"
            })),
            Qk = wk.map((function(kk) {
              return "c" + kk + "=this.stride[" + kk + "]"
            }));
          Tk.push("proto.lo=function " + Ck + "_lo(" + Gk.join(",") + "){var b=this.offset,d=0," + Kk.join(",") + "," + Qk.join(","));
          for (var Jk = 0; Jk < ek; ++Jk) Tk.push("if(typeof i" + Jk + "==='number'&&i" + Jk + ">=0){d=i" + Jk + "|0;b+=c" + Jk + "*d;a" + Jk + "-=d}");
          Tk.push("return new " + Ck + "(this.data," + wk.map((function(kk) {
            return "a" + kk
          })).join(",") + "," + wk.map((function(kk) {
            return "c" + kk
          })).join(",") + ",b)}"), Tk.push("proto.step=function " + Ck + "_step(" + Gk.join(",") + "){var " + wk.map((function(kk) {
            return "a" + kk + "=this.shape[" + kk + "]"
          })).join(",") + "," + wk.map((function(kk) {
            return "b" + kk + "=this.stride[" + kk + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Jk = 0; Jk < ek; ++Jk) Tk.push("if(typeof i" + Jk + "==='number'){d=i" + Jk + "|0;if(d<0){c+=b" + Jk + "*(a" + Jk + "-1);a" + Jk + "=ceil(-a" + Jk + "/d)}else{a" + Jk + "=ceil(a" + Jk + "/d)}b" + Jk + "*=d}");
          Tk.push("return new " + Ck + "(this.data," + wk.map((function(kk) {
            return "a" + kk
          })).join(",") + "," + wk.map((function(kk) {
            return "b" + kk
          })).join(",") + ",c)}");
          var Pk = new Array(ek),
            xk = new Array(ek);
          for (Jk = 0; Jk < ek; ++Jk) Pk[Jk] = "a[i" + Jk + "]", xk[Jk] = "b[i" + Jk + "]";
          Tk.push("proto.transpose=function " + Ck + "_transpose(" + Gk + "){" + Gk.map((function(kk, ek) {
            return kk + "=(" + kk + "===undefined?" + ek + ":" + kk + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Ck + "(this.data," + Pk.join(",") + "," + xk.join(",") + ",this.offset)}"), Tk.push("proto.pick=function " + Ck + "_pick(" + Gk + "){var a=[],b=[],c=this.offset");
          for (Jk = 0; Jk < ek; ++Jk) Tk.push("if(typeof i" + Jk + "==='number'&&i" + Jk + ">=0){c=(c+this.stride[" + Jk + "]*i" + Jk + ")|0}else{a.push(this.shape[" + Jk + "]);b.push(this.stride[" + Jk + "])}");
          return Tk.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Tk.push("return function construct_" + Ck + "(data,shape,stride,offset){return new " + Ck + "(data," + wk.map((function(kk) {
            return "shape[" + kk + "]"
          })).join(",") + "," + wk.map((function(kk) {
            return "stride[" + kk + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Tk.join("\n"))(Vk[kk], ik)
        }
        var Vk = {
          float32: [],
          float64: [],
          int8: [],
          int16: [],
          int32: [],
          uint8: [],
          uint16: [],
          uint32: [],
          array: [],
          uint8_clamped: [],
          bigint64: [],
          biguint64: [],
          buffer: [],
          generic: []
        };
        kk.exports = function(kk, ek, Ck, Xk) {
          if (void 0 === kk) return (0, Vk.array[0])([]);
          "number" === typeof kk && (kk = [kk]), void 0 === ek && (ek = [kk.length]);
          var wk = ek.length;
          if (void 0 === Ck) {
            Ck = new Array(wk);
            for (var ik = wk - 1, Yk = 1; ik >= 0; --ik) Ck[ik] = Yk, Yk *= ek[ik]
          }
          if (void 0 === Xk) {
            Xk = 0;
            for (ik = 0; ik < wk; ++ik) Ck[ik] < 0 && (Xk -= (ek[ik] - 1) * Ck[ik])
          }
          for (var dk = function(kk) {
              if (Sk(kk)) return "buffer";
              if (Tk) switch (Object.prototype.toString.call(kk)) {
                case "[object Float64Array]":
                  return "float64";
                case "[object Float32Array]":
                  return "float32";
                case "[object Int8Array]":
                  return "int8";
                case "[object Int16Array]":
                  return "int16";
                case "[object Int32Array]":
                  return "int32";
                case "[object Uint8Array]":
                  return "uint8";
                case "[object Uint16Array]":
                  return "uint16";
                case "[object Uint32Array]":
                  return "uint32";
                case "[object Uint8ClampedArray]":
                  return "uint8_clamped";
                case "[object BigInt64Array]":
                  return "bigint64";
                case "[object BigUint64Array]":
                  return "biguint64"
              }
              return Array.isArray(kk) ? "array" : "generic"
            }(kk), uk = Vk[dk]; uk.length <= wk + 1;) uk.push(Gk(dk, uk.length - 1));
          return (0, uk[wk + 1])(kk, ek, Ck, Xk)
        }
      },
      67054: (kk, ek, Ck) => {
        var Xk = Ck(67062).integer,
          Sk = Ck(67067),
          Tk = Ck(67076);

        function wk(kk, ek) {
          for (var Ck = 0, Xk = 0; Xk < kk.length; Xk++) Ck += Math.pow(kk[Xk] - ek[Xk], 2);
          return Ck
        }

        function ik(kk, ek) {
          if ("function" === typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.rng = ek || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = Tk(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Ck = 0; Ck < this.dimension; Ck++) this.gridShape.push(Math.ceil(this.shape[Ck] / this.cellSize));
          this.grid = Xk(this.gridShape)
        }
        ik.prototype.shape = null, ik.prototype.dimension = null, ik.prototype.minDistance = null, ik.prototype.maxDistance = null, ik.prototype.minDistancePlusEpsilon = null, ik.prototype.squaredMinDistance = null, ik.prototype.deltaDistance = null, ik.prototype.cellSize = null, ik.prototype.maxTries = null, ik.prototype.rng = null, ik.prototype.neighbourhood = null, ik.prototype.currentPoint = null, ik.prototype.processList = null, ik.prototype.samplePoints = null, ik.prototype.gridShape = null, ik.prototype.grid = null, ik.prototype.addRandomPoint = function() {
          for (var kk = new Array(this.dimension), ek = 0; ek < this.dimension; ek++) kk[ek] = this.rng() * this.shape[ek];
          return this.directAddPoint(kk)
        }, ik.prototype.addPoint = function(kk) {
          var ek, Ck = !0;
          if (kk.length === this.dimension)
            for (ek = 0; ek < this.dimension && Ck; ek++) Ck = kk[ek] >= 0 && kk[ek] <= this.shape[ek];
          else Ck = !1;
          return Ck ? this.directAddPoint(kk) : null
        }, ik.prototype.directAddPoint = function(kk) {
          var ek, Ck = 0,
            Xk = this.grid.stride;
          for (this.processList.push(kk), this.samplePoints.push(kk), ek = 0; ek < this.dimension; ek++) Ck += (kk[ek] / this.cellSize | 0) * Xk[ek];
          return this.grid.data[Ck] = this.samplePoints.length, kk
        }, ik.prototype.inNeighbourhood = function(kk) {
          var ek, Ck, Xk, Sk, Tk = this.dimension,
            ik = this.grid.stride;
          for (ek = 0; ek < this.neighbourhood.length; ek++) {
            for (Ck = 0, Xk = 0; Xk < Tk; Xk++) {
              if ((Sk = (kk[Xk] / this.cellSize | 0) + this.neighbourhood[ek][Xk]) < 0 || Sk >= this.gridShape[Xk]) {
                Ck = -1;
                break
              }
              Ck += Sk * ik[Xk]
            }
            if (-1 !== Ck && 0 !== this.grid.data[Ck] && wk(kk, this.samplePoints[this.grid.data[Ck] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, ik.prototype.next = function() {
          for (var kk, ek, Ck, Xk, Tk, wk, ik; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), Xk = this.currentPoint, kk = 0; kk < this.maxTries; kk++) {
              for (wk = !0, Ck = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (ek = this.rng() * Math.PI * 2, Tk = [Math.cos(ek), Math.sin(ek)]) : Tk = Sk(this.dimension, this.rng), ik = 0; wk && ik < this.dimension; ik++) Tk[ik] = Xk[ik] + Tk[ik] * Ck, wk = Tk[ik] >= 0 && Tk[ik] < this.shape[ik];
              if (wk && !this.inNeighbourhood(Tk)) return this.directAddPoint(Tk)
            }
            kk === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, ik.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, ik.prototype.getAllPoints = function() {
          return this.samplePoints
        }, ik.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, ik.prototype.reset = function() {
          var kk = this.grid.data,
            ek = 0;
          for (ek = 0; ek < kk.length; ek++) kk[ek] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, kk.exports = ik
      },
      67089: (kk, ek, Ck) => {
        var Xk = Ck(67062).array,
          Sk = Ck(67067),
          Tk = Ck(67076);

        function wk(kk, ek) {
          for (var Ck = 0, Xk = 0; Xk < kk.length; Xk++) Ck += Math.pow(kk[Xk] - ek[Xk], 2);
          return Math.sqrt(Ck)
        }

        function ik(kk, ek) {
          if ("function" !== typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.distanceFunction = kk.distanceFunction, this.bias = Math.max(0, Math.min(1, kk.bias || 0)), this.rng = ek || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = Tk(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Ck = 0; Ck < this.dimension; Ck++) this.gridShape.push(Math.ceil(this.shape[Ck] / this.cellSize));
          this.grid = Xk(this.gridShape)
        }
        ik.prototype.shape = null, ik.prototype.dimension = null, ik.prototype.minDistance = null, ik.prototype.maxDistance = null, ik.prototype.minDistancePlusEpsilon = null, ik.prototype.deltaDistance = null, ik.prototype.cellSize = null, ik.prototype.maxTries = null, ik.prototype.distanceFunction = null, ik.prototype.bias = null, ik.prototype.rng = null, ik.prototype.neighbourhood = null, ik.prototype.currentPoint = null, ik.prototype.currentDistance = null, ik.prototype.processList = null, ik.prototype.samplePoints = null, ik.prototype.sampleDistance = null, ik.prototype.gridShape = null, ik.prototype.grid = null, ik.prototype.addRandomPoint = function() {
          for (var kk = new Array(this.dimension), ek = 0; ek < this.dimension; ek++) kk[ek] = this.rng() * this.shape[ek];
          return this.directAddPoint(kk)
        }, ik.prototype.addPoint = function(kk) {
          var ek, Ck = !0;
          if (kk.length === this.dimension)
            for (ek = 0; ek < this.dimension && Ck; ek++) Ck = kk[ek] >= 0 && kk[ek] <= this.shape[ek];
          else Ck = !1;
          return Ck ? this.directAddPoint(kk) : null
        }, ik.prototype.directAddPoint = function(kk) {
          var ek, Ck = 0,
            Xk = this.grid.stride,
            Sk = this.samplePoints.length;
          for (this.processList.push(Sk), this.samplePoints.push(kk), this.sampleDistance.push(this.distanceFunction(kk)), ek = 0; ek < this.dimension; ek++) Ck += (kk[ek] / this.cellSize | 0) * Xk[ek];
          return this.grid.data[Ck].push(Sk), kk
        }, ik.prototype.inNeighbourhood = function(kk) {
          var ek, Ck, Xk, Sk, Tk, ik, Gk = this.dimension,
            Vk = this.grid.stride,
            Yk = this.distanceFunction(kk);
          for (ek = 0; ek < this.neighbourhood.length; ek++) {
            for (Ck = 0, Xk = 0; Xk < Gk; Xk++) {
              if ((Sk = (kk[Xk] / this.cellSize | 0) + this.neighbourhood[ek][Xk]) < 0 || Sk >= this.gridShape[Xk]) {
                Ck = -1;
                break
              }
              Ck += Sk * Vk[Xk]
            }
            if (-1 !== Ck && this.grid.data[Ck].length > 0)
              for (var dk = 0; dk < this.grid.data[Ck].length; dk++) {
                Tk = this.samplePoints[this.grid.data[Ck][dk]], ik = this.sampleDistance[this.grid.data[Ck][dk]];
                var uk = Math.min(ik, Yk),
                  Kk = uk + (Math.max(ik, Yk) - uk) * this.bias;
                if (wk(kk, Tk) < this.minDistance + this.deltaDistance * Kk) return !0
              }
          }
          return !1
        }, ik.prototype.next = function() {
          for (var kk, ek, Ck, Xk, Tk, wk, ik, Gk; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Vk = this.processList.shift();
              this.currentPoint = this.samplePoints[Vk], this.currentDistance = this.sampleDistance[Vk]
            }
            for (Xk = this.currentPoint, Tk = this.currentDistance, kk = 0; kk < this.maxTries; kk++) {
              for (ik = !0, Ck = this.minDistancePlusEpsilon + this.deltaDistance * (Tk + (1 - Tk) * this.bias), 2 === this.dimension ? (ek = this.rng() * Math.PI * 2, wk = [Math.cos(ek), Math.sin(ek)]) : wk = Sk(this.dimension, this.rng), Gk = 0; ik && Gk < this.dimension; Gk++) wk[Gk] = Xk[Gk] + wk[Gk] * Ck, ik = wk[Gk] >= 0 && wk[Gk] < this.shape[Gk];
              if (ik && !this.inNeighbourhood(wk)) return this.directAddPoint(wk)
            }
            kk === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, ik.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, ik.prototype.getAllPoints = function() {
          return this.samplePoints
        }, ik.prototype.getAllPointsWithDistance = function() {
          var kk, ek = new Array(this.samplePoints.length),
            Ck = 0,
            Xk = 0;
          for (Ck = 0; Ck < this.samplePoints.length; Ck++) {
            for (kk = new Array(this.dimension + 1), Xk = 0; Xk < this.dimension; Xk++) kk[Xk] = this.samplePoints[Ck][Xk];
            kk[this.dimension] = this.sampleDistance[Ck], ek[Ck] = kk
          }
          return ek
        }, ik.prototype.reset = function() {
          var kk = this.grid.data,
            ek = 0;
          for (ek = 0; ek < kk.length; ek++) kk[ek] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, kk.exports = ik
      },
      67076: (kk, ek, Ck) => {
        var Xk = Ck(67083);
        var Sk = {};
        kk.exports = function(kk) {
          return Sk[kk] || (Sk[kk] = function(kk) {
            var ek, Ck = Xk(2, kk),
              Sk = [];
            for (Ck = Ck.filter((function(ek) {
                for (var Ck = 0, Xk = 0; Xk < kk; Xk++) Ck += Math.pow(Math.max(0, Math.abs(ek[Xk]) - 1), 2);
                return Ck < kk
              })), ek = 0; ek < kk; ek++) Sk.push(0);
            return Ck.push(Sk), Ck.sort((function(ek, Ck) {
              var Xk, Sk = 0,
                Tk = 0;
              for (Xk = 0; Xk < kk; Xk++) Sk += Math.pow(ek[Xk], 2), Tk += Math.pow(Ck[Xk], 2);
              return Sk < Tk ? -1 : Sk > Tk ? 1 : 0
            })), Ck
          }(kk)), Sk[kk]
        }
      },
      67051: (kk, ek, Ck) => {
        var Xk = Ck(67054),
          Sk = Ck(67089);

        function Tk(kk, ek) {
          this.shape = kk.shape, "function" === typeof kk.distanceFunction ? this.implementation = new Sk(kk, ek) : this.implementation = new Xk(kk, ek)
        }
        Tk.prototype.implementation = null, Tk.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, Tk.prototype.addPoint = function(kk) {
          return this.implementation.addPoint(kk)
        }, Tk.prototype.next = function() {
          return this.implementation.next()
        }, Tk.prototype.fill = function() {
          return this.implementation.fill()
        }, Tk.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, Tk.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, Tk.prototype.reset = function() {
          this.implementation.reset()
        }, kk.exports = Tk
      },
      67067: kk => {
        kk.exports = function(kk, ek) {
          var Ck, Xk, Sk, Tk, wk, ik = new Array(kk),
            Gk = Math.floor(kk / 2) << 1,
            Vk = 0;
          for (wk = 0; wk < Gk; wk += 2) Ck = -2 * Math.log(ek()), Xk = Math.sqrt(Ck), Sk = 2 * Math.PI * ek(), Vk += Ck, ik[wk] = Xk * Math.cos(Sk), ik[wk + 1] = Xk * Math.sin(Sk);
          if (kk % 2) {
            var Yk = Math.sqrt(-2 * Math.log(ek())) * Math.cos(2 * Math.PI * ek());
            ik[kk - 1] = Yk, Vk += Math.pow(Yk, 2)
          }
          for (Tk = 1 / Math.sqrt(Vk), wk = 0; wk < kk; ++wk) ik[wk] *= Tk;
          return ik
        }
      },
      67062: kk => {
        kk.exports = {
          integer: function(kk) {
            var ek, Ck = kk.length,
              Xk = 1,
              Sk = new Array(Ck);
            for (ek = Ck; ek > 0; ek--) Sk[ek - 1] = Xk, Xk *= kk[ek - 1];
            return {
              stride: Sk,
              data: new Uint32Array(Xk)
            }
          },
          array: function(kk) {
            var ek, Ck, Xk = kk.length,
              Sk = 1,
              Tk = new Array(Xk),
              wk = [];
            for (ek = Xk; ek > 0; ek--) Tk[ek - 1] = Sk, Sk *= kk[ek - 1];
            for (Ck = 0; Ck < Sk; Ck++) wk.push([]);
            return {
              stride: Tk,
              data: wk
            }
          }
        }
      },
      43976: (kk, ek, Ck) => {
        var Xk = Ck(43978);

        function Sk(kk) {
          for (var ek, Ck, Sk = 0, Tk = kk.length, wk = 0; wk < kk.length;) {
            for (ek = kk[wk], Ck = 0; wk < Tk && kk[wk] === ek;) ++wk, ++Ck;
            Sk += Xk.log2(Ck) / 7 | 0, Sk += Xk.log2(ek >>> 0) / 7 | 0, Sk += 2
          }
          return Sk
        }
        ek.size = Sk, ek.encode = function(kk, ek) {
          ek || (ek = new Uint8Array(Sk(kk)));
          for (var Ck, Xk, Tk = 0, wk = ek.length, ik = 0; ik < kk.length;) {
            for (Ck = kk[ik], Xk = 0; ik < kk.length && kk[ik] === Ck;) ++ik, ++Xk;
            for (; Tk < wk && Xk >= 128;) ek[Tk++] = 128 + (127 & Xk), Xk >>>= 7;
            if (Tk >= wk) throw new Error("RLE buffer overflow");
            for (ek[Tk++] = Xk, Ck >>>= 0; Tk < wk && Ck >= 128;) ek[Tk++] = 128 + (127 & Ck), Ck >>>= 7;
            if (Tk >= wk) throw new Error("RLE buffer overflow");
            ek[Tk++] = Ck
          }
          return ek
        }, ek.decode = function(kk, ek) {
          for (var Ck, Xk, Sk, Tk, wk = ek.length, ik = kk.length, Gk = 0, Vk = 0; Vk < ik;) {
            for (Ck = 0, Xk = 0; Vk < ik && kk[Vk] >= 128;) Ck += (127 & kk[Vk++]) << Xk, Xk += 7;
            if (Ck += kk[Vk++] << Xk, Vk >= ik) throw new Error("RLE buffer underrun");
            if (Gk + Ck > wk) throw new Error("Chunk buffer overflow");
            for (Sk = 0, Xk = 0; Vk < ik && kk[Vk] >= 128;) Sk += (127 & kk[Vk++]) << Xk, Xk += 7;
            if (Vk >= ik) throw new Error("RLE buffer underrun");
            for (Sk += kk[Vk++] << Xk, Tk = 0; Tk < Ck; ++Tk) ek[Gk++] = Sk
          }
          return ek
        }
      },
      43978: (kk, ek) => {
        function Ck(kk) {
          var ek = 32;
          return (kk &= -kk) && ek--, 65535 & kk && (ek -= 16), 16711935 & kk && (ek -= 8), 252645135 & kk && (ek -= 4), 858993459 & kk && (ek -= 2), 1431655765 & kk && (ek -= 1), ek
        }
        ek.INT_BITS = 32, ek.INT_MAX = 2147483647, ek.INT_MIN = -1 << 31, ek.sign = function(kk) {
          return (kk > 0) - (kk < 0)
        }, ek.abs = function(kk) {
          var ek = kk >> 31;
          return (kk ^ ek) - ek
        }, ek.min = function(kk, ek) {
          return ek ^ (kk ^ ek) & -(kk < ek)
        }, ek.max = function(kk, ek) {
          return kk ^ (kk ^ ek) & -(kk < ek)
        }, ek.isPow2 = function(kk) {
          return !(kk & kk - 1) && !!kk
        }, ek.log2 = function(kk) {
          var ek, Ck;
          return ek = (kk > 65535) << 4, ek |= Ck = ((kk >>>= ek) > 255) << 3, ek |= Ck = ((kk >>>= Ck) > 15) << 2, (ek |= Ck = ((kk >>>= Ck) > 3) << 1) | (kk >>>= Ck) >> 1
        }, ek.log10 = function(kk) {
          return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
        }, ek.popCount = function(kk) {
          return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
        }, ek.countTrailingZeros = Ck, ek.nextPow2 = function(kk) {
          return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
        }, ek.prevPow2 = function(kk) {
          return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
        }, ek.parity = function(kk) {
          return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
        };
        var Xk = new Array(256);
        ! function(kk) {
          for (var ek = 0; ek < 256; ++ek) {
            var Ck = ek,
              Xk = ek,
              Sk = 7;
            for (Ck >>>= 1; Ck; Ck >>>= 1) Xk <<= 1, Xk |= 1 & Ck, --Sk;
            kk[ek] = Xk << Sk & 255
          }
        }(Xk), ek.reverse = function(kk) {
          return Xk[255 & kk] << 24 | Xk[kk >>> 8 & 255] << 16 | Xk[kk >>> 16 & 255] << 8 | Xk[kk >>> 24 & 255]
        }, ek.interleave2 = function(kk, ek) {
          return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (ek = 1431655765 & ((ek = 858993459 & ((ek = 252645135 & ((ek = 16711935 & ((ek &= 65535) | ek << 8)) | ek << 4)) | ek << 2)) | ek << 1)) << 1
        }, ek.deinterleave2 = function(kk, ek) {
          return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> ek & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
        }, ek.interleave3 = function(kk, ek, Ck) {
          return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (ek = 1227133513 & ((ek = 3272356035 & ((ek = 251719695 & ((ek = 4278190335 & ((ek &= 1023) | ek << 16)) | ek << 8)) | ek << 4)) | ek << 2)) << 1) | (Ck = 1227133513 & ((Ck = 3272356035 & ((Ck = 251719695 & ((Ck = 4278190335 & ((Ck &= 1023) | Ck << 16)) | Ck << 8)) | Ck << 4)) | Ck << 2)) << 2
        }, ek.deinterleave3 = function(kk, ek) {
          return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> ek & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
        }, ek.nextCombination = function(kk) {
          var ek = kk | kk - 1;
          return ek + 1 | (~ek & -~ek) - 1 >>> Ck(kk) + 1
        }
      },
      737: kk => {
        function ek(kk) {
          var ek = new Error("Cannot find module '" + kk + "'");
          throw ek.code = "MODULE_NOT_FOUND", ek
        }
        ek.keys = () => [], ek.resolve = ek, ek.id = 737, kk.exports = ek
      }
    },
    ek = {};

  function Ck(Xk) {
    var Sk = ek[Xk];
    if (void 0 !== Sk) return Sk.exports;
    var Tk = ek[Xk] = {
      exports: {}
    };
    return kk[Xk](Tk, Tk.exports, Ck), Tk.exports
  }
  Ck.m = kk, Ck.n = kk => {
    var ek = kk && kk.__esModule ? () => kk.default : () => kk;
    return Ck.d(ek, {
      a: ek
    }), ek
  }, Ck.d = (kk, ek) => {
    for (var Xk in ek) Ck.o(ek, Xk) && !Ck.o(kk, Xk) && Object.defineProperty(kk, Xk, {
      enumerable: !0,
      get: ek[Xk]
    })
  }, Ck.f = {}, Ck.e = kk => Promise.all(Object.keys(Ck.f).reduce(((ek, Xk) => (Ck.f[Xk](kk, ek), ek)), [])), Ck.u = kk => "static/js/gzjsf9." + (97 === kk ? "worldgenTables" : kk) + "." + {
    97: "d9d1c197",
    101: "792808f1",
    102: "2dca495f",
    103: "ec3ad069",
    104: "ce7d1dd5",
    105: "4138c920"
  } [kk] + ".chunk.js", Ck.miniCssF = kk => {}, Ck.o = (kk, ek) => Object.prototype.hasOwnProperty.call(kk, ek), Ck.r = kk => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(kk, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(kk, "__esModule", {
      value: !0
    })
  }, Ck.j = 98, Ck.p = "/", (() => {
    var kk = Ck.u,
      ek = Ck.e,
      Xk = {},
      Sk = {};
    Ck.u = function(ek) {
      return kk(ek) + (Xk.hasOwnProperty(ek) ? "?" + Xk[ek] : "")
    }, Ck.e = function(Tk) {
      return ek(Tk).catch((function(ek) {
        var wk = Sk.hasOwnProperty(Tk) ? Sk[Tk] : 4;
        if (wk < 1) {
          var ik = kk(Tk);
          if (ek.message = "Loading chunk " + Tk + " failed after 4 retries.\n(" + ik + ")", ek.request = ik, Xk[Tk] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete Sk[Tk]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === ek.code) {
            var Gk = Ck.miniCssF(Tk);
            ek.message = ek.message.replace("Loading chunk", "Loading CSS chunk").replace(ik, Gk), ek.request = Gk, "function" === typeof reportError ? reportError(ek) : console.error(ek);
            var Vk = [];
            return Ck.f.j(Tk, Vk), Promise.all(Vk)
          }
          throw ek
        }
        return new Promise((function(kk) {
          var ek = 4 - wk + 1;
          setTimeout((function() {
            var ek = "cache-bust=" + Date.now();
            Xk[Tk] = ek, Sk[Tk] = wk - 1, kk(Ck.e(Tk))
          }), function(kk) {
            return 500 * Math.pow(2, kk)
          }(ek))
        }))
      }))
    }
  })(), (() => {
    var kk = {
        98: 0
      },
      ek = ek => {
        var Xk, Sk, Tk = ek.ids,
          wk = ek.modules,
          ik = ek.runtime,
          Gk = 0;
        for (Xk in wk) Ck.o(wk, Xk) && (Ck.m[Xk] = wk[Xk]);
        for (ik && ik(Ck); Gk < Tk.length; Gk++) Sk = Tk[Gk], Ck.o(kk, Sk) && kk[Sk] && kk[Sk][0](), kk[Tk[Gk]] = 0
      };
    Ck.f.j = (Xk, Sk) => {
      var Tk = Ck.o(kk, Xk) ? kk[Xk] : void 0;
      if (0 !== Tk)
        if (Tk) Sk.push(Tk[1]);
        else {
          var wk = import("../../" + Ck.u(Xk)).then(ek, (ek => {
            throw 0 !== kk[Xk] && (kk[Xk] = void 0), ek
          }));
          wk = Promise.race([wk, new Promise((ek => Tk = kk[Xk] = [ek]))]);
          Sk.push(Tk[1] = wk)
        }
    }
  })();
  var Xk = {};

  function Sk(kk, ek, Ck) {
    ek in kk || Object.defineProperty(kk, ek, {
      value: Ck,
      writable: !0,
      configurable: !0
    })
  }

  function Tk(kk) {
    const ek = Math.trunc(kk) || 0,
      Ck = ek < 0 ? this.length + ek : ek;
    return Ck < 0 || Ck >= this.length ? void 0 : this[Ck]
  }

  function wk(kk, ek) {
    for (let Ck = this.length - 1; Ck >= 0; Ck--)
      if (kk.call(ek, this[Ck], Ck, this)) return Ck;
    return -1
  }

  function ik(kk, ek) {
    const Ck = wk.call(this, kk, ek);
    return -1 === Ck ? void 0 : this[Ck]
  }
  Ck.r(Xk), Ck.d(Xk, {
    Id: () => uk,
    td: () => Kk,
    Wd: () => Ne,
    le: () => Qk,
    default: () => ge,
    initSync: () => Oe,
    re: () => Jk,
    Hd: () => Pk,
    vd: () => xk,
    Od: () => ck,
    gd: () => Ak,
    Nd: () => yk,
    Bd: () => Uk,
    Fd: () => Rk,
    ku: () => lk,
    eu: () => pk,
    Cu: () => nk,
    Xu: () => fk,
    Su: () => Zk,
    ou: () => ak,
    Tu: () => qk,
    wu: () => bk,
    iu: () => rk,
    Gu: () => Mk,
    Vu: () => jk,
    Yu: () => Lk,
    du: () => zk,
    uu: () => hk,
    Ku: () => Dk,
    Qu: () => Ek,
    Ju: () => sk,
    Pu: () => Ik,
    xu: () => tk,
    cu: () => Wk,
    Au: () => Hk,
    yu: () => vk,
    Uu: () => mk,
    Ru: () => Ok,
    lu: () => gk,
    pu: () => Nk,
    nu: () => Bk,
    fu: () => Fk,
    Zu: () => ke,
    au: () => ee,
    qu: () => Ce,
    bu: () => Xe,
    ru: () => Se,
    Mu: () => oe,
    ju: () => Te,
    Lu: () => we,
    zu: () => ie,
    hu: () => Ge,
    Du: () => Ve,
    Eu: () => Ye,
    Iu: () => de,
    tu: () => ue
  }), Sk(Object, "hasOwn", ((kk, ek) => Object.prototype.hasOwnProperty.call(kk, ek)));
  const Gk = Object.getPrototypeOf(Uint8Array.prototype);
  for (const NX of [Array.prototype, Gk]) Sk(NX, "at", Tk), Sk(NX, "findLast", ik), Sk(NX, "findLastIndex", wk);
  Sk(String.prototype, "at", Tk), Sk(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Vk = Ck(67001),
    Yk = Ck.n(Vk);

  function dk(kk, ek, Ck) {
    const Xk = function(kk) {
      return kk instanceof WebAssembly.RuntimeError ? /unreachable/i.test(kk.message) ? "unreachable" : /out of bounds/i.test(kk.message) ? "out_of_bounds" : "runtime_error" : (kk instanceof RangeError || kk instanceof Error && "InternalError" === kk.name) && /call stack|recursion/i.test(kk.message) ? "stack_overflow" : "js_error"
    }(kk);
    if ("unreachable" !== Xk) return {
      kind: Xk,
      panic: null,
      refusedBytes: 0
    };
    const Sk = ek(),
      Tk = Ck();
    return {
      kind: Xk,
      panic: Tk > 0 ? null : Sk,
      refusedBytes: Tk
    }
  }
  class uk {
    __destroy_into_raw() {
      this.__wbg_generation !== Qe && Pe("Id");
      const kk = this.__wbg_ptr;
      return this.__wbg_ptr = 0, xe.unregister(this), kk
    }
    free() {
      if (this.__wbg_generation !== Qe) return void(this.__wbg_ptr = 0);
      const kk = this.__destroy_into_raw();
      He.RgbC(kk, 0)
    }
    encode(kk) {
      this.__wbg_generation !== Qe && Pe("Id");
      const ek = Le(kk, He.Xvqm, He.uHpl),
        Ck = ve;
      He.UFwx(this.__wbg_ptr, ek, Ck)
    }
    mu(kk) {
      this.__wbg_generation !== Qe && Pe("Id");
      const ek = Le(kk, He.Xvqm, He.uHpl),
        Ck = ve;
      He.HAky(this.__wbg_ptr, ek, Ck)
    }
    Ou() {
      this.__wbg_generation !== Qe && Pe("Id");
      return He.zIcQ(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const kk = He.aGrr();
      return this.__wbg_ptr = kk, this.__wbg_generation = Qe, xe.register(this, this.__wbg_ptr, this), this
    }
    gu() {
      this.__wbg_generation !== Qe && Pe("Id");
      return He.ooSi(this.__wbg_ptr) >>> 0
    }
    Nu() {
      this.__wbg_generation !== Qe && Pe("Id");
      return He.AsoN(this.__wbg_ptr) >>> 0
    }
    vu() {
      this.__wbg_generation !== Qe && Pe("Id");
      return He.TBFU(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (uk.prototype[Symbol.dispose] = uk.prototype.free);
  class Kk {
    __destroy_into_raw() {
      this.__wbg_generation !== Qe && Pe("td");
      const kk = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ce.unregister(this), kk
    }
    free() {
      if (this.__wbg_generation !== Qe) return void(this.__wbg_ptr = 0);
      const kk = this.__destroy_into_raw();
      He.gylY(kk, 0)
    }
    init(kk) {
      this.__wbg_generation !== Qe && Pe("td");
      return He.g1dq(this.__wbg_ptr, kk) >>> 0
    }
    Bu(kk) {
      this.__wbg_generation !== Qe && Pe("td");
      return He.hqBv(this.__wbg_ptr, kk) >>> 0
    }
    constructor(kk) {
      const ek = He.bzDy(void 0 === (Ck = kk) || null === Ck ? Number.MAX_SAFE_INTEGER : kk >>> 0);
      var Ck;
      return this.__wbg_ptr = ek, this.__wbg_generation = Qe, ce.register(this, this.__wbg_ptr, this), this
    }
    Fu() {
      this.__wbg_generation !== Qe && Pe("td");
      return He.TIW8(this.__wbg_ptr) >>> 0
    }
    kK() {
      this.__wbg_generation !== Qe && Pe("td");
      return He.XBLG(this.__wbg_ptr) >>> 0
    }
    run(kk) {
      this.__wbg_generation !== Qe && Pe("td");
      return He.QT2n(this.__wbg_ptr, kk) >>> 0
    }
  }

  function Qk(kk, ek) {
    const Ck = Le(kk, He.Xvqm, He.uHpl),
      Xk = ve,
      Sk = He.m5ip(Ck, Xk, ek);
    if (Sk[1]) throw he(Sk[0])
  }

  function Jk() {
    He.m2wq()
  }

  function Pk() {
    return He.Jf2z() >>> 0
  }

  function xk(kk) {
    return 0 !== He.G5Rt(kk)
  }

  function ck(kk) {
    return 0 !== He.bCEx(kk)
  }

  function Ak(kk) {
    He.LVOM(kk)
  }

  function yk() {
    return He.vTHa() >>> 0
  }

  function Uk() {
    return He.lFL1() >>> 0
  }

  function Rk() {
    return 0 !== He.whIn()
  }

  function lk() {
    return He.xTkk() >>> 0
  }

  function pk() {
    let kk, ek;
    try {
      const Ck = He.pkLW();
      return kk = Ck[0], ek = Ck[1], le(Ck[0], Ck[1])
    } finally {
      He.AAyX(kk, ek, 1)
    }
  }

  function nk(kk) {
    He.UyxR(Ae(kk))
  }

  function fk(kk) {
    const ek = re(kk, He.Xvqm),
      Ck = ve;
    return He.iOwg(ek, Ck) >>> 0
  }

  function Zk(kk, ek, Ck) {
    return He.lwOi(kk, ek, Ck) >>> 0
  }

  function ak() {
    return He.jSLe() >>> 0
  }

  function qk(kk, ek, Ck, Xk, Sk) {
    return He.sohv(kk, ek, Ck, Xk, Sk) >>> 0
  }

  function bk() {
    return He.fqjX() >>> 0
  }

  function rk() {
    return He.Qjks() >>> 0
  }

  function Mk(kk, ek, Ck, Xk, Sk) {
    const Tk = Me(Sk, He.Xvqm),
      wk = ve;
    return He.FwVL(kk, ek, Ck, Xk, Tk, wk) >>> 0
  }

  function jk(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
    return He.ay4P(kk, ek, Ck, Xk, Sk, Tk, wk, ik) >>> 0
  }

  function Lk() {
    return He.tGwb() >>> 0
  }

  function zk() {
    return He.IoYV() >>> 0
  }

  function hk(kk, ek) {
    const Ck = je(kk, He.Xvqm),
      Xk = ve,
      Sk = re(ek, He.Xvqm),
      Tk = ve;
    return He.KQPM(Ck, Xk, Sk, Tk) >>> 0
  }

  function Dk() {
    return He.qi9m() >>> 0
  }

  function Ek(kk, ek, Ck, Xk, Sk, Tk) {
    return He.mXcj(kk, ek, Ck, Xk, Sk, Tk) >>> 0
  }

  function sk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk) {
    const Uk = re(Xk, He.Xvqm),
      Rk = ve,
      lk = re(Sk, He.Xvqm),
      pk = ve,
      nk = re(Tk, He.Xvqm),
      fk = ve,
      Zk = re(wk, He.Xvqm),
      ak = ve,
      qk = Me(ik, He.Xvqm),
      bk = ve,
      rk = je(Gk, He.Xvqm),
      Mk = ve,
      jk = Me(Vk, He.Xvqm),
      Lk = ve,
      zk = Me(Yk, He.Xvqm),
      hk = ve,
      Dk = Me(dk, He.Xvqm),
      Ek = ve,
      sk = Me(uk, He.Xvqm),
      Ik = ve,
      tk = Me(Kk, He.Xvqm),
      Wk = ve,
      Hk = Me(Jk, He.Xvqm),
      vk = ve;
    return He.uRz3(kk, ek, Ck, Uk, Rk, lk, pk, nk, fk, Zk, ak, qk, bk, rk, Mk, jk, Lk, zk, hk, Dk, Ek, sk, Ik, tk, Wk, Qk, Hk, vk, Pk, xk, ck, Ak, yk) >>> 0
  }

  function Ik(kk, ek, Ck) {
    const Xk = re(ek, He.Xvqm),
      Sk = ve,
      Tk = re(Ck, He.Xvqm),
      wk = ve;
    return He.n9hD(kk, Xk, Sk, Tk, wk)
  }

  function tk() {
    return He.EJXB() >>> 0
  }

  function Wk(kk, ek, Ck, Xk, Sk) {
    const Tk = function(kk, ek) {
        const Ck = ek(1 * kk.length, 1) >>> 0;
        return Ze().set(kk, Ck / 1), ve = kk.length, Ck
      }(Xk, He.Xvqm),
      wk = ve,
      ik = Me(Sk, He.Xvqm),
      Gk = ve;
    return He.y5MT(kk, ek, Ck, Tk, wk, ik, Gk)
  }

  function Hk(kk, ek, Ck, Xk, Sk) {
    const Tk = Me(kk, He.Xvqm),
      wk = ve,
      ik = Me(ek, He.Xvqm),
      Gk = ve,
      Vk = Me(Ck, He.Xvqm),
      Yk = ve,
      dk = Me(Xk, He.Xvqm),
      uk = ve,
      Kk = Me(Sk, He.Xvqm),
      Qk = ve;
    He.yD2e(Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk)
  }

  function vk(kk, ek, Ck, Xk) {
    He.HjxE(kk, ek, Ck, Xk)
  }

  function mk(kk, ek) {
    const Ck = je(kk, He.Xvqm),
      Xk = ve,
      Sk = re(ek, He.Xvqm),
      Tk = ve;
    return He.dvWm(Ck, Xk, Sk, Tk) >>> 0
  }

  function Ok(kk, ek, Ck, Xk, Sk) {
    return He.rpnF(kk, ek, Ck, Xk, Sk) >>> 0
  }

  function gk() {
    return He.tHf6() >>> 0
  }

  function Nk(kk, ek, Ck, Xk) {
    const Sk = re(kk, He.Xvqm),
      Tk = ve,
      wk = Me(ek, He.Xvqm),
      ik = ve,
      Gk = je(Ck, He.Xvqm),
      Vk = ve,
      Yk = je(Xk, He.Xvqm),
      dk = ve;
    return He.DRWQ(Sk, Tk, wk, ik, Gk, Vk, Yk, dk) >>> 0
  }

  function Bk(kk, ek, Ck, Xk, Sk, Tk, wk) {
    const ik = re(kk, He.Xvqm),
      Gk = ve,
      Vk = Me(ek, He.Xvqm),
      Yk = ve,
      dk = je(Ck, He.Xvqm),
      uk = ve,
      Kk = je(Xk, He.Xvqm),
      Qk = ve,
      Jk = je(Sk, He.Xvqm),
      Pk = ve;
    return He.UGrO(ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, Tk, wk) >>> 0
  }

  function Fk(kk, ek, Ck) {
    return He.F768(kk, ek, Ck)
  }

  function ke() {
    He.xp2G()
  }

  function ee(kk, ek, Ck, Xk, Sk) {
    const Tk = re(kk, He.Xvqm),
      wk = ve,
      ik = He.q9Cq(Tk, wk, ek, Ck, Xk, Sk);
    let Gk;
    return 0 !== ik[0] && (Gk = ye(ik[0], ik[1]).slice(), He.AAyX(ik[0], 8 * ik[1], 8)), Gk
  }

  function Ce(kk, ek, Ck, Xk, Sk, Tk, wk) {
    try {
      const ik = re(kk, He.Xvqm),
        Gk = ve,
        Vk = He.MMnA(ik, Gk, ek, Ck, Xk, Sk, Tk, function(kk) {
          if (1 == ze) throw new Error("out of js stack");
          return qe[--ze] = kk, ze
        }(wk));
      let Yk;
      return 0 !== Vk[0] && (Yk = ye(Vk[0], Vk[1]).slice(), He.AAyX(Vk[0], 8 * Vk[1], 8)), Yk
    } finally {
      qe[ze++] = void 0
    }
  }

  function Xe(kk, ek, Ck, Xk, Sk, Tk, wk) {
    const ik = je(kk, He.Xvqm),
      Gk = ve,
      Vk = re(ek, He.Xvqm),
      Yk = ve,
      dk = je(Xk, He.Xvqm),
      uk = ve,
      Kk = re(Sk, He.Xvqm),
      Qk = ve,
      Jk = je(Tk, He.Xvqm),
      Pk = ve,
      xk = re(wk, He.Xvqm),
      ck = ve;
    return He.pfm4(ik, Gk, Vk, Yk, Ck, dk, uk, Kk, Qk, Jk, Pk, xk, ck) >>> 0
  }

  function Se() {
    return He.t1Ud() >>> 0
  }

  function oe() {
    return He.BbAe() >>> 0
  }

  function Te(kk, ek, Ck, Xk, Sk, Tk) {
    return He.m0oj(kk, ek, Ck, Xk, Sk, Tk) >>> 0
  }

  function we(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
    return He.H4XU(kk, ek, Ck, Xk, Sk, Tk, wk, ik) >>> 0
  }

  function ie() {
    return He.Qgue() >>> 0
  }

  function Ge() {
    return He.GeZ4() >>> 0
  }

  function Ve() {
    return He.BaU6() >>> 0
  }

  function Ye() {
    return He.fMzg() >>> 0
  }

  function de(kk, ek, Ck, Xk) {
    return He.PDnW(kk, ek, Ck, Xk) >>> 0
  }

  function ue() {
    return He.osNW() >>> 0
  }

  function Ke() {
    return {
      __proto__: null,
      cM4M: {
        __proto__: null,
        Zd09: function(kk, ek) {
          return Ae(Error(le(kk, ek)))
        },
        MDaI: function(kk, ek) {
          throw new Error(le(kk, ek))
        },
        VjeW: function(kk, ek, Ck, Xk) {
          return ae(kk).call(ae(ek), Ck, Xk)
        },
        RdnC: function(kk) {
          ae(kk).call()
        },
        XWRd: function(kk, ek) {
          console.error(le(kk, ek))
        },
        i16I: function(kk) {
          he(kk)
        }
      }
    }
  }
  Symbol.dispose && (Kk.prototype[Symbol.dispose] = Kk.prototype.free);
  let Qe = 0;

  function Je(kk) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const ek = Qe;
    return new FinalizationRegistry((Ck => {
      ek === Qe && void 0 !== He && kk(Ck)
    }))
  }

  function Pe(kk) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${kk} was used after its instance was recycled (__wbg_reset)`)
  }
  let xe = Je((kk => He.RgbC(kk, 1))),
    ce = Je((kk => He.gylY(kk, 1)));

  function Ae(kk) {
    be === qe.length && qe.push(qe.length + 1);
    const ek = be;
    return be = qe[ek], qe[ek] = kk, ek
  }

  function ye(kk, ek) {
    return kk >>>= 0, Re().subarray(kk / 8, kk / 8 + ek)
  }
  let Ue = null;

  function Re() {
    return null !== Ue && 0 !== Ue.byteLength || (Ue = new Float64Array(He.memory.buffer)), Ue
  }

  function le(kk, ek) {
    return function(kk, ek) {
      se += ek, se >= Ee && (De = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), De.decode(), se = ek);
      return De.decode(Ze().subarray(kk, kk + ek))
    }(kk >>> 0, ek)
  }
  let pe = null;
  let ne = null;
  let fe = null;

  function Ze() {
    return null !== fe && 0 !== fe.byteLength || (fe = new Uint8Array(He.memory.buffer)), fe
  }

  function ae(kk) {
    return qe[kk]
  }
  let qe = new Array(1024).fill(void 0);
  qe.push(void 0, null, !0, !1);
  let be = qe.length;

  function re(kk, ek) {
    const Ck = ek(2 * kk.length, 2) >>> 0;
    return (null !== pe && 0 !== pe.byteLength || (pe = new Uint16Array(He.memory.buffer)), pe).set(kk, Ck / 2), ve = kk.length, Ck
  }

  function Me(kk, ek) {
    const Ck = ek(4 * kk.length, 4) >>> 0;
    return (null !== ne && 0 !== ne.byteLength || (ne = new Uint32Array(He.memory.buffer)), ne).set(kk, Ck / 4), ve = kk.length, Ck
  }

  function je(kk, ek) {
    const Ck = ek(8 * kk.length, 8) >>> 0;
    return Re().set(kk, Ck / 8), ve = kk.length, Ck
  }

  function Le(kk, ek, Ck) {
    if (void 0 === Ck) {
      const Ck = Ie.encode(kk),
        Xk = ek(Ck.length, 1) >>> 0;
      return Ze().subarray(Xk, Xk + Ck.length).set(Ck), ve = Ck.length, Xk
    }
    let Xk = kk.length,
      Sk = ek(Xk, 1) >>> 0;
    const Tk = Ze();
    let wk = 0;
    for (; wk < Xk; wk++) {
      const ek = kk.charCodeAt(wk);
      if (ek > 127) break;
      Tk[Sk + wk] = ek
    }
    if (wk !== Xk) {
      0 !== wk && (kk = kk.slice(wk)), Sk = Ck(Sk, Xk, Xk = wk + 3 * kk.length, 1) >>> 0;
      const ek = Ze().subarray(Sk + wk, Sk + Xk);
      wk += Ie.encodeInto(kk, ek).written, Sk = Ck(Sk, Xk, wk, 1) >>> 0
    }
    return ve = wk, Sk
  }
  let ze = 1024;

  function he(kk) {
    const ek = ae(kk);
    return function(kk) {
      kk < 1028 || (qe[kk] = be, be = kk)
    }(kk), ek
  }
  let De = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  De.decode();
  const Ee = 2146435072;
  let se = 0;
  const Ie = new TextEncoder;
  "encodeInto" in Ie || (Ie.encodeInto = function(kk, ek) {
    const Ck = Ie.encode(kk);
    return ek.set(Ck), {
      read: kk.length,
      written: Ck.length
    }
  });
  let te, We, He, ve = 0;

  function me(kk, ek) {
    return We = kk, He = kk.exports, te = ek, Ue = null, pe = null, ne = null, fe = null, He.vju5(), He
  }

  function Oe(kk) {
    if (void 0 !== He) return He;
    void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
      module: kk
    } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const ek = Ke();
    kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
    return me(new WebAssembly.Instance(kk, ek), kk)
  }
  async function ge(kk) {
    if (void 0 !== He) return He;
    void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
      module_or_path: kk
    } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const ek = Ke();
    ("string" === typeof kk || "function" === typeof Request && kk instanceof Request || "function" === typeof URL && kk instanceof URL) && (kk = fetch(kk));
    const {
      instance: Ck,
      module: Xk
    } = await async function(kk, ek) {
      if ("function" === typeof Response && kk instanceof Response) {
        if (!kk.ok) throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching '${kk.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(kk, ek)
        } catch (Ck) {
          if (! function(kk) {
              switch (kk) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(kk.type) || "application/wasm" === kk.headers.get("Content-Type")) throw Ck;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ck)
        }
        const Xk = await kk.arrayBuffer();
        return await WebAssembly.instantiate(Xk, ek)
      } {
        const Ck = await WebAssembly.instantiate(kk, ek);
        return Ck instanceof WebAssembly.Instance ? {
          instance: Ck,
          module: kk
        } : Ck
      }
    }(await kk, ek);
    return me(Ck, Xk)
  }

  function Ne() {
    He = void 0, We = void 0, Ue = null, pe = null, ne = null, fe = null, qe = new Array(1024).fill(void 0), qe.push(void 0, null, !0, !1), be = qe.length, Qe++, xe = Je((kk => He.RgbC(kk, 1))), ce = Je((kk => He.gylY(kk, 1)))
  }
  class Be extends Error {
    retryable;
    constructor(kk, ek, Ck) {
      super(kk, Ck), this.retryable = ek
    }
  }
  class Fe extends Be {
    linkAlive;
    constructor(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(kk, ek), this.linkAlive = Ck
    }
  }
  class kC extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((kk, ek) => ek.toString(16).padStart(2, "0"))), new Set;
  let eC = "unloaded",
    CC = null,
    XC = null,
    SC = !1,
    oC = null,
    TC = null;
  const wC = new Set;
  new Set;
  let iC = null,
    GC = null,
    VC = null,
    YC = !1,
    dC = 0;

  function uC() {
    return "ready" === eC
  }

  function KC() {
    return eC
  }

  function QC() {
    return null === CC ? "not failed" : `${CC}: ${(kk=XC)instanceof Error?`${kk.name}: ${kk.message}`:String(kk)}`;
    var kk
  }

  function JC() {
    if (!uC()) throw new Error(`Bloxd wasm is not ready (${KC()}): check isBloxdWasmReady() first`);
    return iC
  }

  function PC() {
    return VC
  }

  function xC() {
    if (!TC || 0 === dC) return 0;
    const kk = new Uint32Array(TC.buffer, dC, 1),
      ek = kk[0] ?? 0;
    return kk[0] = 0, ek
  }

  function cC() {
    if (!TC) throw new Error("Bloxd wasm has not been instantiated");
    return TC
  }

  function AC(kk, ek) {
    let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (yC()) {
      let Sk;
      try {
        Sk = kk()
      } catch (Xk) {
        return RC(Xk, function(kk) {
          return kk instanceof kC ? "integrity" : kk instanceof Fe ? "timeout" : kk instanceof Be ? "fetch" : "compile"
        }(Xk)), !1
      }
      try {
        UC(Ck, ek, Sk, ek.initSync({
          module: Sk
        }))
      } catch (Xk) {
        RC(Xk, "instantiate")
      }
    }
    return uC()
  }

  function yC() {
    return "unloaded" === eC && (eC = "loading", !0)
  }

  function UC(kk, ek, Ck, Xk) {
    GC = kk, iC = ek, oC = Ck, TC = Xk.memory;
    const {
      ku: Sk
    } = ek;
    dC = "function" === typeof Sk ? Sk() : 0, eC = "ready",
      function() {
        if (YC) return;
        YC = !0;
        const kk = console.error;
        console.error = function() {
          for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
          const [Sk] = Ck;
          "string" === typeof Sk && Sk.startsWith("panicked at") && (VC = Sk, xC()), kk.apply(console, Ck)
        }
      }()
  }

  function RC(kk, ek) {
    eC = "failed", CC = ek, XC = kk, SC = !1, console.error(`Bloxd wasm failed (${ek}):`, kk);
    const Ck = [...wC];
    wC.clear();
    for (const Xk of Ck) lC(Xk)
  }

  function lC(kk) {
    try {
      kk()
    } catch (ek) {
      console.error("A Bloxd wasm failure listener threw:", ek)
    }
  }

  function pC() {
    return function(kk, ek) {
      if (!uC()) throw new Error(`Bloxd wasm is not ready (${KC()}): check isBloxdWasmReady() first`);
      if (iC !== kk) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${ek}`)
    }(Xk, "the workers' module's exports"), Xk
  }
  const nC = ["none", "idle", "now"];

  function fC() {
    const kk = () => JC();
    return {
      memoryBytes: () => cC().buffer.byteLength,
      reserveUpFront: ek => kk().Od(ek),
      reserveAhead: ek => kk().vd(ek),
      setCeiling: ek => {
        kk().gd(ek)
      },
      lowWater: () => nC[kk().Hd()] ?? "none",
      stats: () => function(kk) {
        const ek = new Uint32Array(cC().buffer, kk, 17),
          Ck = kk => ek[kk] ?? 0,
          Xk = kk => ({
            upFront: Ck(kk),
            ahead: Ck(kk + 1),
            onDemandInFrame: Ck(kk + 2),
            onDemand: Ck(kk + 3)
          });
        return {
          memoryBytes: Ck(0),
          initialBytes: Ck(1),
          liveBytes: Ck(2),
          peakLiveBytes: Ck(3),
          headroomBytes: Ck(4),
          unusedBytes: Ck(5),
          ceilingBytes: Ck(6),
          reservesRefused: Ck(7),
          grows: Xk(8),
          grownBytes: Xk(12),
          allocationsRefused: Ck(16)
        }
      }(kk().Nd()),
      takeBallast: () => kk().Bd(),
      takePressure: () => kk().Fd()
    }
  }

  function ZC(kk, ek, Ck) {
    return new kk(cC().buffer, ek, Ck)
  }
  class aC {
    type;
    ptr;
    length;
    currentView;
    constructor(kk, ek, Ck) {
      this.type = kk, this.ptr = ek, this.length = Ck, this.currentView = ZC(kk, ek, Ck)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = ZC(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var qC = Ck(67049),
    bC = Ck(435);
  const rC = {
      searchRadius: 150,
      sampleStep: 4,
      minForestDist: 8,
      maxForestDist: 16,
      surroundingsRadius: 60,
      minForestShare: .4,
      minOpenShare: .4,
      buildRadius: 28,
      minBuildShare: .45,
      maxGroundChecks: 12,
      groundCheckSpacing: 16
    },
    MC = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var jC = function(kk) {
    return kk[kk.Other = 0] = "Other", kk[kk.Forest = 1] = "Forest", kk[kk.Open = 2] = "Open", kk
  }(jC || {});

  function LC(kk) {
    return (0, bC.J)(kk) ? jC.Forest : MC.has(kk.key) ? jC.Open : jC.Other
  }
  const zC = Math.ceil((rC.searchRadius + rC.surroundingsRadius) / rC.sampleStep),
    hC = 2 * zC + 1;

  function DC(kk) {
    const ek = Math.floor(kk / rC.sampleStep),
      Ck = [];
    for (let Xk = -ek; Xk <= ek; Xk++)
      for (let Sk = -ek; Sk <= ek; Sk++) {
        const ek = Math.hypot(Xk, Sk) * rC.sampleStep;
        ek <= kk && Ck.push({
          i: Xk,
          k: Sk,
          ki: ek
        })
      }
    return Ck.sort(((kk, ek) => kk.ki - ek.ki))
  }

  function EC(kk) {
    return Int32Array.from(kk, (kk => {
      let {
        i: ek,
        k: Ck
      } = kk;
      return ek * hC + Ck
    }))
  }
  let sC = null;

  function IC() {
    return sC ??= function() {
      const kk = DC(rC.maxForestDist);
      return {
        search: DC(rC.searchRadius),
        surroundings: EC(DC(rC.surroundingsRadius)),
        build: EC(DC(rC.buildRadius)),
        nearForest: EC(kk),
        firstFarEnough: kk.findIndex((kk => {
          let {
            ki: ek
          } = kk;
          return ek >= rC.minForestDist
        }))
      }
    }(), sC
  }
  class tC {
    constructor(kk, ek, Ck) {
      this.biomeAt = kk, this.pointX = ek, this.pointZ = Ck, this.lands = new Uint8Array(hC * hC).fill(255), this.offsets = IC()
    }
    isOpenBesideForest(kk, ek) {
      const Ck = WC(kk, ek);
      if (this.landAt(Ck) !== jC.Open) return !1;
      const {
        nearForest: Xk,
        firstFarEnough: Sk
      } = this.offsets;
      for (let Tk = 0; Tk < Xk.length; Tk++)
        if (this.landAt(Ck + Xk[Tk]) === jC.Forest) return Tk >= Sk;
      return !1
    }* hasEnoughOfBothSteps(kk, ek) {
      const Ck = WC(kk, ek),
        {
          surroundings: Xk
        } = this.offsets;
      let Sk = 0,
        Tk = 0;
      for (let wk = 0; wk < Xk.length; wk++) {
        wk % 64 === 0 && (yield);
        const kk = this.landAt(Ck + Xk[wk]);
        kk === jC.Forest ? Sk++ : kk === jC.Open && Tk++
      }
      return Sk / Xk.length >= rC.minForestShare && Tk / Xk.length >= rC.minOpenShare
    }* hasRoomToBuildSteps(kk, ek, Ck) {
      const Xk = WC(kk, ek),
        {
          build: Sk
        } = this.offsets;
      let Tk = 0;
      for (let wk = 0; wk < Sk.length; wk++) this.landAt(Xk + Sk[wk]) === jC.Open && (yield, Ck(this.worldX(Xk + Sk[wk]), this.worldZ(Xk + Sk[wk])) && Tk++);
      return Tk / Sk.length >= rC.minBuildShare
    }
    landAt(kk) {
      return 255 === this.lands[kk] && (this.lands[kk] = LC(this.biomeAt(this.worldX(kk), this.worldZ(kk)))), this.lands[kk]
    }
    worldX(kk) {
      return this.pointX + (Math.floor(kk / hC) - zC) * rC.sampleStep
    }
    worldZ(kk) {
      return this.pointZ + (kk % hC - zC) * rC.sampleStep
    }
  }

  function WC(kk, ek) {
    return (kk + zC) * hC + ek + zC
  }

  function* HC(kk, ek, Ck) {
    if (!(yield* function*(kk, ek, Ck) {
        const Xk = rC.searchRadius + rC.surroundingsRadius;
        let Sk = !1,
          Tk = !1;
        for (let wk = -Xk; wk <= Xk; wk += 30) {
          yield;
          for (let ik = -Xk; ik <= Xk; ik += 30) {
            const Xk = LC(kk(ek + wk, Ck + ik));
            if (Sk ||= Xk === jC.Forest, Tk ||= Xk === jC.Open, Sk && Tk) return !0
          }
        }
        return !1
      }(kk, ek, Ck))) return null;
    const Xk = new tC(kk, ek, Ck);
    return yield* function*(kk, ek) {
      const {
        sampleStep: Ck,
        groundCheckSpacing: Xk,
        maxGroundChecks: Sk
      } = rC, {
        search: Tk
      } = IC(), wk = [];
      for (let ik = 0; ik < Tk.length; ik++) {
        ik % 8 === 0 && (yield);
        const Gk = Tk[ik];
        if (kk.isOpenBesideForest(Gk.i, Gk.k) && (yield* kk.hasEnoughOfBothSteps(Gk.i, Gk.k)) && !wk.some((kk => {
            let {
              i: ek,
              k: Sk
            } = kk;
            return Math.hypot(Gk.i - ek, Gk.k - Sk) * Ck < Xk
          }))) {
          if (yield* ek(Gk.i, Gk.k)) return [kk.pointX + Gk.i * Ck, kk.pointZ + Gk.k * Ck];
          if (wk.push(Gk), wk.length >= Sk) return null
        }
      }
      return null
    }(Xk, ((kk, ek) => Xk.hasRoomToBuildSteps(kk, ek, (() => !0))))
  }
  var vC = function(kk) {
    return kk[kk.Water = 1] = "Water", kk[kk.CaveOpening = 2] = "CaveOpening", kk[kk.Occupied = 4] = "Occupied", kk
  }(vC || {});
  class mC {
    constructor(kk, ek, Xk, Sk, Tk, wk, ik, Gk, Vk) {
      var Yk, dk, uk;
      let Kk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        CC: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        CC: Qk
      } = Kk, Jk = null !== (Yk = null === ik || void 0 === ik ? void 0 : ik.kC) && void 0 !== Yk ? Yk : null, {
        WorldGenerator: Pk
      } = Ck(67155), xk = function(kk, ek, Ck) {
        if (null === kk) return null;
        for (const ik of kk.Fe) kX(ik, Ck);
        const Xk = kk.terrain;
        if (null === Xk) return {
          Fe: kk.Fe,
          buildBiomes: null
        };
        const Sk = Object.hasOwn(ek, Xk.name) ? ek[Xk.name] : void 0;
        if (void 0 === Sk) {
          const kk = Object.keys(ek);
          throw new Error(`Custom world-gen terrain "${Xk.name}" is not in this generator's catalogue (${kk.length>0?kk.join(", "):"empty"})`)
        }
        const Tk = Sk(),
          wk = function(kk, ek) {
            if (!ek.parseOptions) {
              if (null !== kk.Be) throw new Error(`Custom world-gen terrain "${kk.name}" takes no options`);
              return null
            }
            let Ck = null;
            if (null !== kk.Be) try {
              Ck = JSON.parse(kk.Be)
            } catch (Xk) {
              throw new Error(`Custom world-gen terrain "${kk.name}" has invalid optionsJson: ${String(Xk)}`, {
                cause: Xk
              })
            }
            return ek.parseOptions(Ck)
          }(Xk, Tk);
        return {
          Fe: kk.Fe,
          buildBiomes: kk => Tk.buildBiomes(kk, wk)
        }
      }(null !== (dk = null === ik || void 0 === ik ? void 0 : ik.Oe) && void 0 !== dk ? dk : null, Gk, ek);
      this.defaultGenerator = new Pk(kk, ek, Xk, Sk, Tk, wk, null, xk, Vk, Qk, Jk);
      const ck = null !== (uk = null === ik || void 0 === ik ? void 0 : ik.layers) && void 0 !== uk ? uk : [];
      ! function(kk, ek) {
        for (const Xk of kk) OC(Xk, ek);
        const Ck = [...kk].sort(((kk, ek) => kk.Ye - ek.Ye));
        for (let Xk = 1; Xk < Ck.length; Xk++)
          if (Ck[Xk].Ye < Ck[Xk - 1].de) throw new Error(`Custom world-gen layers overlap: [${Ck[Xk-1].Ye}, ${Ck[Xk-1].de}) and [${Ck[Xk].Ye}, ${Ck[Xk].de})`)
      }(ck, ek), this.layerEntries = ck.map((Ck => ({
        layer: Ck,
        generator: new Pk(kk, ek, Xk, Sk, Tk, wk, Ck, null, Vk, Qk, Jk)
      })))
    }
    getChunk(kk, ek, Ck, Xk) {
      for (const {
          layer: Sk,
          generator: Tk
        }
        of this.layerEntries)
        if (Ck >= Sk.Ye && Ck < Sk.de) return Tk.getChunk(kk, ek, Ck - Sk.ue, Xk);
      return this.defaultGenerator.getChunk(kk, ek, Ck, Xk)
    }
    setCaveFreeStarts(kk) {
      this.defaultGenerator.setCaveFreeStarts(kk);
      for (const {
          generator: ek
        }
        of this.layerEntries) ek.setCaveFreeStarts(kk)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(kk, ek, Ck, Xk, Sk) {
      return this.defaultGenerator.getPrefabLootChests(kk, ek, Ck, Xk, Sk)
    }
    getGroundColumn(kk, ek) {
      return this.defaultGenerator.getGroundColumn(kk, ek)
    }
    getGroundColumns(kk, ek) {
      return function(kk) {
        const ek = new Int16Array(bC.A * bC.A * 2);
        let Ck = 0;
        for (let Xk = 0; Xk < bC.A; Xk++)
          for (let Sk = 0; Sk < bC.A; Sk++) {
            const {
              ue: Tk,
              hasWater: wk,
              hasCaveOpening: ik,
              isOccupied: Gk
            } = kk(Xk, Sk);
            ek[Ck++] = Tk, ek[Ck++] = (wk ? vC.Water : 0) | (ik ? vC.CaveOpening : 0) | (Gk ? vC.Occupied : 0)
          }
        return ek
      }(((Ck, Xk) => this.getGroundColumn(kk + Ck, ek + Xk)))
    }
    getBiomeForestEdge(kk, ek) {
      const Ck = HC(((kk, ek) => this.getBiomeSelector().getBiome(kk, ek).biome), kk, ek);
      for (;;) {
        const kk = Ck.next();
        if (!0 === kk.done) return kk.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(kk, ek) {
      return this.defaultGenerator.getOresForChunkColumn(kk, ek)
    }
  }

  function OC(kk, ek) {
    if (kk.Ye >= kk.de) throw new Error(`Custom world-gen layer has minY (${kk.Ye}) >= maxY (${kk.de})`);
    if (kk.Ye % bC.A !== 0 || kk.de % bC.A !== 0 || kk.ue % bC.A !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${bC.A}); got minY=${kk.Ye}, maxY=${kk.de}, groundY=${kk.ue}`);
    if (function(kk, ek) {
        if (void 0 === (0, bC.H)(kk.Pe, ek)) throw new Error(`Custom world-gen caves lavaPitBlock "${kk.Pe}" not found in blockMetadata`);
        if (kk.xe)
          for (const Ck of kk.xe) gC(Ck, ek)
      }(kk.Qe, ek), 0 === kk.je.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Ck = 0;
    for (const Xk of kk.je) FC(Xk, ek), Ck += Xk.frequency;
    if (Ck <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const Xk of kk.se) kX(Xk, ek)
  }

  function gC(kk, ek) {
    const {
      blockName: Ck,
      Ae: Xk,
      ye: Sk,
      Ue: Tk
    } = kk;
    if (void 0 === (0, bC.H)(Ck, ek)) throw new Error(`Custom world-gen cave decoration blockName "${Ck}" not found in blockMetadata`);
    if (!Xk && !Sk && !Tk) throw new Error(`Custom world-gen cave decoration "${Ck}" must allow at least one of floor/walls/ceiling anchoring`);
    if (Sk)
      for (const wk of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) NC(Ck, wk, ek);
    if (Tk && NC(Ck, "meta|rot1|top", ek), BC(kk.Re, Ck, "Re"), BC(kk.pe, Ck, "pe"), !Number.isInteger(kk.ne) || kk.ne < 0) throw new Error(`Custom world-gen cave decoration "${Ck}" minPlacements must be a non-negative integer, got ${kk.ne}`);
    if (!(0, bC.L)(kk.fe) && (BC(kk.fe.ae, Ck, "depthRamp.deepClusterChance"), kk.fe.qe <= kk.fe.Me)) throw new Error(`Custom world-gen cave decoration "${Ck}" deepY must be strictly smaller than shallowY, but ${kk.fe.qe} <= ${kk.fe.Me} `)
  }

  function NC(kk, ek, Ck) {
    const Xk = `${kk}|${ek}`;
    if (void 0 === (0, bC.H)(Xk, Ck)) throw new Error(`Custom world-gen cave decoration "${kk}" is missing directional variant "${Xk}" required for wall/ceiling anchoring`)
  }

  function BC(kk, ek, Ck) {
    if (kk < 0 || kk > 1) throw new Error(`Custom world-gen cave decoration "${ek}" ${Ck} must be in [0, 1], got ${kk}`)
  }

  function FC(kk, ek) {
    if (kk.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${kk.frequency}`);
    if (void 0 === (0, bC.H)(kk.ze, ek)) throw new Error(`Custom world-gen biome topsoilBlock "${kk.ze}" not found in blockMetadata`);
    if (void 0 === (0, bC.H)(kk.he, ek)) throw new Error(`Custom world-gen biome lowsoilBlock "${kk.he}" not found in blockMetadata`);
    if (0 === kk.De.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Ck of kk.De) {
      if (Ck.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Ck.frequency}`);
      if (void 0 === (0, bC.H)(Ck.blockName, ek)) throw new Error(`Custom world-gen biome stoneType blockName "${Ck.blockName}" not found in blockMetadata`)
    }
  }

  function kX(kk, ek) {
    if (void 0 === (0, bC.H)(kk.blockName, ek)) throw new Error(`Custom world-gen ore blockName "${kk.blockName}" not found in blockMetadata`);
    if (kk.radius < 0) throw new Error(`Custom world-gen ore "${kk.blockName}" radius must be >= 0, got ${kk.radius}`);
    if (kk.te <= 0) throw new Error(`Custom world-gen ore "${kk.blockName}" minDistBetweenDeposits must be > 0, got ${kk.te}`);
    if (kk.Ye > kk.de) throw new Error(`Custom world-gen ore "${kk.blockName}" minY (${kk.Ye}) must be <= maxY (${kk.de})`);
    if (kk.He < 0 || kk.He > 1) throw new Error(`Custom world-gen ore "${kk.blockName}" spawnChance must be in [0, 1], got ${kk.He}`)
  }
  class eX {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
      for (const Xk of ek) this.numbers.push(Xk)
    }
    bool(kk) {
      this.numbers.push(kk ? 1 : 0)
    }
    opt(kk) {
      this.bool(null !== kk), null !== kk && this.f(kk)
    }
    str(kk) {
      this.numbers.push(kk.length);
      for (let ek = 0; ek < kk.length; ek++) this.units.push(kk.charCodeAt(ek))
    }
    octaves(kk) {
      this.numbers.push(kk.seeds.length), kk.seeds.forEach(((ek, Ck) => {
        this.str(ek), this.f(kk.amplitudes[Ck], kk.frequencies[Ck])
      }))
    }
    points(kk) {
      this.str(kk.seed), this.f(kk.gridSize, kk.minDistance, kk.shapeSize)
    }
    jitter(kk) {
      this.str(kk.seed), this.f(kk.gridSize, kk.minDistance)
    }
    ki(kk) {
      this.f(kk.cumulative.length, ...kk.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const CX = new Int32Array(0);

  function XX(kk, ek) {
    const Ck = new Error(ek);
    throw kk(Ck), Ck
  }

  function SX(kk) {
    return ek => {
      try {
        return ek()
      } catch (Ck) {
        throw kk(Ck), Ck
      }
    }
  }

  function oX(kk, ek, Ck) {
    let {
      wasmView: Xk,
      WasmBufferView: Sk
    } = ek;
    const Tk = kk.Qu;
    let wk = null;
    const ik = kk => XX(Ck, `world-gen fill has no fill ${kk}`),
      Gk = SX(Ck);
    return {
      addFill: ek => {
        const [Ck, Xk] = function(kk) {
          const ek = new eX;
          ek.f(kk.je.length);
          for (const Ck of kk.je) "wasteland" in Ck ? ek.f(2) : "snow" in Ck ? ek.f(1, Ck.snow, Ck.stone, Ck.grass, Ck.rockyDirt, Ck.dirt) : ek.f(0, Ck.topsoil, Ck.lowsoil);
          ek.f(kk.Qe.length);
          for (const Ck of kk.Qe) "ki" in Ck ? (ek.bool(!0), ek.ki(Ck.ki), ek.f(...Ck.values)) : (ek.bool(!1), ek.f(Ck.block));
          return ek.f(kk.priority.length, ...kk.priority), ek.f(kk.bedrock, kk.dirt, kk.grass), ek.bool(null !== kk.overlays), null !== kk.overlays && function(kk, ek) {
            const {
              trees: Ck
            } = ek;
            kk.f(Ck.maxHeight, Ck.types.length);
            for (const Xk of Ck.types) kk.bool(null !== Xk), null !== Xk && (kk.f(Xk.trunk, Xk.trunkBase, Xk.leaves), kk.bool(null !== Xk.leavesWithDrop), null !== Xk.leavesWithDrop && kk.f(Xk.leavesWithDrop), kk.f(Xk.canopy));
            for (const {
                bottomOffset: Xk,
                topOffset: Sk,
                radius: Tk,
                levels: wk
              }
              of Ck.canopies) {
              kk.f(Xk, Sk, Tk);
              for (const ek of wk) kk.bool(null !== ek), null !== ek && kk.f(ek.length, ...ek)
            }
            kk.f(Ck.dead, Ck.fallenLog, Ck.deadWoods.length, ...Ck.deadWoods, ...Ck.vines), kk.str(ek.seed), kk.jitter(ek.riverbed), kk.f(ek.spanWater, ek.stillWater, ek.sand, ek.clay, ek.chalk)
          }(ek, kk.overlays), ek.encoded()
        }(ek);
        return Gk((() => kk.uu(Ck, Xk)))
      },
      addSchematic: (ek, Ck, Xk, Sk, Tk) => Gk((() => kk.cu(ek, Ck, Xk, Sk, Tk))),
      addLook: (ek, Ck, Xk) => Gk((() => kk.Pu(ek, Ck, Xk))),
      fillColumn: (ek, Ck, Xk, Sk, Tk) => {
        const wk = Gk((() => {
          var wk, ik, Gk;
          return kk.Ju(ek, Ck, Xk, Tk.heightmap, Tk.biomeIds, Tk.stoneIds, Tk.Qe, Tk.se, Tk.xe, Tk.banks, Tk.flora, Tk.trees, Tk.water, Tk.lilyPads, Tk.hasWater, null !== (wk = Tk.prefabs) && void 0 !== wk ? wk : CX, null !== Tk.prefabs, Tk.minTerrainHeight, Tk.maxTerrainHeight, null !== (ik = null === Sk || void 0 === Sk ? void 0 : Sk.x) && void 0 !== ik ? ik : NaN, null !== (Gk = null === Sk || void 0 === Sk ? void 0 : Sk.z) && void 0 !== Gk ? Gk : NaN)
        }));
        return 3 === wk && ik(ek), wk === qC.u
      },
      fillChunk: (kk, ek, Xk, Sk, wk) => {
        let Gk;
        try {
          var Vk, Yk;
          Gk = Tk(kk, ek, Xk, Sk, null !== (Vk = null === wk || void 0 === wk ? void 0 : wk.x) && void 0 !== Vk ? Vk : NaN, null !== (Yk = null === wk || void 0 === wk ? void 0 : wk.z) && void 0 !== Yk ? Yk : NaN)
        } catch (dk) {
          throw Ck(dk), dk
        }
        return 3 === Gk ? ik(kk) : Gk
      },
      fillOut: () => Gk((() => (wk ??= new Sk(Uint16Array, kk.xu(), 32768), wk.view()))),
      fillChests: ek => Gk((() => Xk(Int32Array, kk.Ku(), 4 * ek)))
    }
  }

  function TX(kk, ek, Ck, Xk) {
    let {
      wasmView: Sk
    } = ek;
    const Tk = SX(Ck),
      wk = (kk, ek) => 3 === kk ? XX(Ck, `world-gen has no ${ek}`) : kk;
    return {
      makeChunk: (ek, Ck, Sk, ik, Gk, Vk, Yk) => {
        const dk = Tk((() => {
          var Tk, wk;
          return 0 !== Vk.length && Xk(Vk), kk.Vu(ek, Ck, Sk, ik, Gk, Vk.length, null !== (Tk = null === Yk || void 0 === Yk ? void 0 : Yk.x) && void 0 !== Tk ? Tk : NaN, null !== (wk = null === Yk || void 0 === Yk ? void 0 : Yk.z) && void 0 !== wk ? wk : NaN)
        }));
        return wk(dk, `terrain ${ek} or fill ${Ck}`)
      },
      chunkPrefabs: () => Tk((() => Sk(Float64Array, kk.du(), kk.Yu()).slice())),
      finishChunk: (ek, Ck, Xk, Sk, ik) => {
        const Gk = Tk((() => kk.Gu(ek, Ck, Xk, Sk, ik)));
        return wk(Gk, `fill ${ek}`)
      }
    }
  }

  function wX(kk, ek) {
    kk.f(ek.multiplier, ek.offset)
  }

  function iX(kk) {
    const ek = new eX;
    return ek.str(kk.seed),
      function(kk, ek) {
        kk.f(ek.slots, ek.qualities.length);
        for (const Ck of ek.qualities) {
          kk.f(Ck.categories.length);
          for (const ek of Ck.categories) {
            wX(kk, ek.numItems), kk.ki(ek.ki), kk.f(ek.items.length);
            for (const Ck of ek.items) {
              kk.str(Ck.name), kk.bool(null !== Ck.amount), null !== Ck.amount && wX(kk, Ck.amount), kk.bool(null !== Ck.mob), null !== Ck.mob && kk.str(Ck.mob), kk.f(Ck.perks.length);
              for (const ek of Ck.perks) kk.str(ek)
            }
          }
          kk.f(Ck.enchantProbability), kk.str(Ck.tier), kk.f(Ck.enchantments)
        }
        kk.ki(ek.adjectives), kk.f(ek.adjectiveNames.length);
        for (const Ck of ek.adjectiveNames) kk.str(Ck);
        kk.str(ek.alphabet)
      }(ek, kk), ek.encoded()
  }
  const GX = new Float64Array(0),
    VX = new Uint16Array(0);
  const YX = new WeakMap;

  function dX(kk, ek, Ck) {
    var Xk;
    const {
      wasmView: Sk,
      WasmBufferView: Tk
    } = ek, wk = kk.fu, ik = kk.Tu;
    let Gk = null;
    const Vk = () => (Gk ??= {
        heights: new Tk(Float64Array, kk.iu(), 2048),
        chunk: new Tk(Int16Array, kk.ou(), 32768),
        column: new Tk(Float64Array, kk.wu(), 32)
      }, Gk),
      Yk = (kk, ek) => 1 === kk || 0 !== kk && XX(Ck, `world-gen caves has no generator ${ek}`);
    let dk = null;
    const uk = () => (dk ??= {
        fixed: new Tk(Float64Array, kk.hu(), 5 * qC.y),
        heightmap: new Tk(Int16Array, kk.Du(), 4096),
        biomeIds: new Tk(Int16Array, kk.ru(), 1024),
        stoneIds: new Tk(Int16Array, kk.Eu(), 1024),
        Qe: new Tk(Int16Array, kk.Mu(), 32768),
        column: new Tk(Float64Array, kk.zu(), 6)
      }, dk),
      Kk = (kk, ek) => {
        if (0 === ek.length) return;
        const Ck = kk.fixed.view();
        ek.forEach(((kk, ek) => {
          const Xk = 5 * ek;
          Ck[Xk] = kk.bottomLeftX, Ck[Xk + 1] = kk.bottomLeftZ, Ck[Xk + 2] = kk.topRightX, Ck[Xk + 3] = kk.topRightZ, Ck[Xk + 4] = kk.floorY
        }))
      },
      Qk = kk => XX(Ck, `world-gen terrain has no generator ${kk}`),
      Jk = (kk, ek) => 1 === kk || 3 === kk || 0 === kk ? kk : Qk(ek),
      Pk = kk.Lu,
      xk = kk.Iu;
    let ck = null,
      Ak = null;
    const yk = new TextDecoder,
      Uk = SX(Ck),
      Rk = kk.Zu,
      lk = null !== (Xk = YX.get(Rk)) && void 0 !== Xk ? Xk : {
        value: 0
      };
    return YX.set(Rk, lk), {
      fill: oX(kk, ek, Ck),
      chunk: TX(kk, ek, Ck, (kk => {
        Kk(uk(), kk)
      })),
      generation: lk,
      reset: () => {
        lk.value++, Uk((() => {
          Rk()
        }))
      },
      addOctaves: (ek, Ck, Xk) => {
        const [Sk, Tk] = KX(ek);
        return Uk((() => kk.pu(Sk, Tk, Float64Array.from(Ck), Float64Array.from(Xk))))
      },
      addThreshold: (ek, Ck, Xk, Sk, Tk, wk) => {
        const [ik, Gk] = KX(ek);
        return Uk((() => kk.nu(ik, Gk, Float64Array.from(Ck), Float64Array.from(Xk), Float64Array.from(Sk), Tk, wk)))
      },
      octaves: (kk, ek, Xk) => {
        let Sk;
        try {
          Sk = wk(kk, ek, Xk)
        } catch (Tk) {
          throw Ck(Tk), Tk
        }
        return Sk !== Sk && ek - ek === 0 && Xk - Xk === 0 ? XX(Ck, `world-gen noise has no octaves ${kk}`) : Sk
      },
      poissonCell: (ek, Ck, Xk, Sk, Tk) => {
        var wk;
        const ik = uX(ek);
        return null !== (wk = Uk((() => kk.au(ik, Ck, Xk, Sk, Tk)))) && void 0 !== wk ? wk : null
      },
      poissonCellVariable: (ek, Ck, Xk, Sk, Tk, wk, ik) => {
        const Gk = uX(ek),
          Vk = {
            threw: !1,
            error: void 0
          },
          Yk = (kk, ek) => {
            try {
              return ik(kk, ek)
            } catch (Ck) {
              return Vk.threw = !0, Vk.error = Ck, NaN
            }
          },
          dk = Uk((() => kk.qu(Gk, Ck, Xk, Sk, Tk, wk, Yk)));
        if (Vk.threw) throw Vk.error;
        return null !== dk && void 0 !== dk ? dk : null
      },
      addCaves: ek => {
        const Ck = uX(ek);
        return Uk((() => kk.Xu(Ck)))
      },
      cavesChunk: (ek, Ck, Xk, Sk) => {
        const Tk = Uk((() => (Vk().heights.view().set(Sk), kk.Su(ek, Ck, Xk))));
        return Yk(Tk, ek) ? Vk().chunk.view().slice() : null
      },
      cavesColumn: (kk, ek, Xk, Sk, Tk) => {
        let wk, Gk;
        try {
          Gk = Vk().column, wk = ik(kk, ek, Xk, Sk, Tk)
        } catch (dk) {
          throw Ck(dk), dk
        }
        return Yk(wk, kk) ? Gk.view() : null
      },
      addTerrain: (ek, Ck, Xk, Sk) => {
        const [Tk, wk] = function(kk) {
          const ek = new eX;
          ek.str(kk.seed), ek.f(kk.je.length);
          for (const Tk of kk.je) {
            const {
              height: kk
            } = Tk;
            if ("octaves" === kk.kind) ek.f(0), ek.octaves(kk.octaves);
            else if ("wasteland" === kk.kind) {
              const {
                tables: Ck
              } = kk;
              ek.f(2, Ck.look, Ck.heights.length);
              for (const kk of Ck.heights) ek.octaves(kk);
              ek.f(Ck.canyonCut, Ck.outcropChance, Ck.lowsoil, Ck.strataDepth)
            } else ek.f(1, kk.ridgedAmplitude), ek.octaves(kk.ridged1), ek.octaves(kk.ridged2), ek.octaves(kk.nonRidged);
            ek.f(Tk.offsettedHeight), ek.bool(Tk.hasScatteredLakes), ek.f(Tk.minDistanceFromOrigin, Tk.waterKept)
          }
          ek.f(kk.entries.length);
          for (const Tk of kk.entries) ek.f(Tk.biome, Tk.frequency, Tk.altEntry, Tk.stoneIds.length, ...Tk.stoneIds, ...Tk.stoneFrequencies, Tk.stonesTotalFrequency);
          ek.f(kk.biomesTotalFrequency), ek.points(kk.biomePoints), ek.octaves(kk.biomeOffset), ek.f(kk.biomeOffsetBound), ek.octaves(kk.globalOffset), ek.octaves(kk.perturb), ek.bool(kk.Ke);
          const {
            water: Ck
          } = kk;
          ek.str(Ck.seed), ek.f(Ck.gridSize, Ck.cellCenterMaxOffset, Ck.riverMaxWidth, Ck.riverMaxWidthAtFlux, Ck.lakeMinRadius, Ck.lakeMaxRadius, Ck.lakeMaxRadiusAtFlux, Ck.noLakeFluxCutoff, Ck.widthOffset, Ck.needOutsideWaterDist), ek.octaves(Ck.lakeRadiusNoise), ek.f(Ck.lakeRadiusNoiseAmplitude);
          const Xk = kk.scatteredLakes;
          ek.str(Xk.seed), ek.points(Xk.points), ek.f(Xk.minRadius, Xk.maxRadius, Xk.minGapFromHydrologyWater, Xk.needOutsideWaterDist), ek.octaves(Xk.lakeRadiusNoise), ek.f(Xk.lakeRadiusNoiseAmplitude);
          const {
            wasteland: Sk
          } = kk;
          if (ek.bool(null !== Sk), null !== Sk) {
            ek.f(Sk.salt);
            for (const kk of [Sk.globalHeight, Sk.canyon, Sk.canyonWarp, Sk.canyonMask, Sk.patch, Sk.fine]) ek.octaves(kk);
            ek.f(...Sk.blocks)
          }
          return ek.encoded()
        }(ek), [ik, Gk] = null === Xk ? [GX, VX] : function(kk) {
          const ek = new eX;
          ek.str(kk.seed), ek.f(kk.se.length);
          for (const Xk of kk.se) ek.f(Xk.Ei, Xk.radius, Xk.Ye, Xk.de, Xk.He), ek.jitter(Xk.points);
          const {
            xe: Ck
          } = kk;
          ek.jitter(Ck.points), ek.f(Ck.configs.length);
          for (const Xk of Ck.configs) {
            ek.f(Xk.anchors.length);
            for (const kk of Xk.anchors) ek.f(...kk.offset, kk.Ei), ek.bool(kk.below);
            ek.f(Xk.clusterBoxSize, Xk.pe, Xk.ne, Xk.Re), ek.bool(null !== Xk.ramp), null !== Xk.ramp && ek.f(...Xk.ramp)
          }
          ek.f(Ck.maxHalfBox, Ck.air.length);
          for (const Xk of Ck.air) ek.bool(Xk);
          ek.f(kk.floras.length);
          for (const Xk of kk.floras) {
            ek.str(Xk.seed), ek.f(...Xk.chances, ...Xk.ids, Xk.cactusChance, Xk.maxCactusHeight);
            const {
              flowers: kk
            } = Xk;
            if (ek.bool(null !== kk), null !== kk) {
              ek.points(kk.points), ek.f(kk.flowers.length);
              for (const Ck of kk.flowers) ek.f(Ck.patchChance, Ck.insidePatchSpawnChance, Ck.patchRadius, Ck.Ei);
              ek.f(kk.maxPatchRadius, kk.totalPatchChance)
            }
          }
          ek.f(kk.je.length);
          for (const Xk of kk.je) {
            ek.f(Xk.topwaterBlock), ek.bool(Xk.hasScatteredLakes), ek.f(Xk.maxFloraHeight);
            const {
              flora: kk
            } = Xk;
            ek.bool("number" !== typeof kk), "number" === typeof kk ? ek.f(kk) : ek.f(kk.salt, ...kk.chances, kk.outcropChance)
          }
          return ek.f(kk.baseFlora, kk.lilyPadId), ek.encoded()
        }(Xk), [Vk, Yk] = null === Sk ? [GX, VX] : function(kk) {
          const ek = new eX;
          ek.str(kk.seed), ek.f(kk.prefabRadius, kk.dL.length);
          for (const Ck of kk.dL) ek.f(Ck.prefabType, Ck.density), ek.jitter(Ck.points);
          ek.ki(kk.rotation), ek.ki(kk.mirror), ek.f(kk.rotationValues.length, ...kk.rotationValues), ek.f(kk.mirrorValues.length);
          for (const Ck of kk.mirrorValues) ek.bool(Ck);
          ek.f(kk.prefabs.length);
          for (const Ck of kk.prefabs) {
            ek.f(...Ck.dims), ek.bool(Ck.centreGrounding), ek.f(Ck.groundingPoints.length);
            for (const kk of Ck.groundingPoints) ek.f(...kk);
            ek.f(Ck.groundingRadius), ek.bool(null !== Ck.underground), null !== Ck.underground && ek.f(...Ck.underground), ek.f(Ck.yOffset), ek.bool(Ck.transformations), ek.f(Ck.clearingRadiusSq);
            for (const kk of [Ck.chests, Ck.spawners]) {
              ek.f(kk.length);
              for (const Ck of kk) ek.f(...Ck.local), ek.ki(Ck.ki)
            }
          }
          ek.f(kk.je.length);
          for (const Ck of kk.je) {
            for (const kk of Ck.tables) ek.bool(null !== kk), null !== kk && (ek.f(kk.density), ek.ki(kk.ki), ek.f(kk.prefabs.length, ...kk.prefabs));
            ek.opt(Ck.lakeEdgeMax), ek.opt(Ck.maxRelief), ek.bool(Ck.clearsSinkholes), ek.opt(Ck.treeMinDist), ek.f(Ck.densityDist, Ck.treeChances.length);
            for (const kk of Ck.treeChances) ek.f(...kk);
            ek.f(Ck.totalTreeChance)
          }
          ek.points(kk.treePoints), ek.f(kk.treeMin, kk.treeMax, kk.maxTreeRadius, kk.treeInfos.length);
          for (const Ck of kk.treeInfos) ek.f(Ck.minHeight, Ck.maxHeight, Ck.vineProbability);
          return ek.f(kk.fallenLogType), ek.encoded()
        }(Sk);
        return Uk((() => kk.bu(Tk, wk, null !== Ck && void 0 !== Ck ? Ck : 4294967295, ik, Gk, Vk, Yk)))
      },
      terrainChunk: (ek, Ck, Xk, Sk, Tk) => {
        const wk = Uk(uk),
          ik = Uk((() => {
            var ik, Gk;
            return Kk(wk, Sk), kk.ju(ek, Ck, Xk, Sk.length, null !== (ik = null === Tk || void 0 === Tk ? void 0 : Tk.x) && void 0 !== ik ? ik : NaN, null !== (Gk = null === Tk || void 0 === Tk ? void 0 : Tk.z) && void 0 !== Gk ? Gk : NaN)
          }));
        return 0 === Jk(ik, ek) ? null : {
          heightmap: wk.heightmap.view(),
          biomeIds: wk.biomeIds.view(),
          stoneIds: wk.stoneIds.view(),
          Qe: 1 === ik ? wk.Qe.view() : null
        }
      },
      terrainColumn: (kk, ek, Xk, Sk, Tk, wk, ik) => {
        let Gk, Vk;
        try {
          var Yk, dk;
          const Ck = uk();
          Vk = Ck.column, Kk(Ck, wk), Gk = Pk(kk, ek, Xk, Sk, Tk, wk.length, null !== (Yk = null === ik || void 0 === ik ? void 0 : ik.x) && void 0 !== Yk ? Yk : NaN, null !== (dk = null === ik || void 0 === ik ? void 0 : ik.z) && void 0 !== dk ? dk : NaN)
        } catch (Qk) {
          throw Ck(Qk), Qk
        }
        return 1 === Jk(Gk, kk) ? Vk.view() : null
      },
      terrainSurface: (ek, Ck, Xk, wk) => 1 !== ((kk, ek) => 1 === kk || 0 === kk ? kk : Qk(ek))(Uk((() => xk(ek, Ck, Xk, wk))), ek) ? null : Uk((() => (ck ??= new Tk(Float64Array, kk.tu(), 15), function(kk, ek, Ck) {
        const [Xk, Sk, Tk, wk, ik, Gk, Vk, Yk] = ek, dk = ek[8], uk = ek[9], Kk = 1 === ek[10], Qk = kk(Int32Array, Xk, Tk + wk + ik + Gk + Vk);
        let Jk = 0;
        const Pk = kk => {
            const ek = Qk.slice(Jk, Jk + kk);
            return Jk += kk, ek
          },
          xk = Pk(Tk),
          ck = Pk(wk),
          Ak = Pk(ik),
          yk = Pk(Gk),
          Uk = Pk(Vk);
        let Rk = null;
        if (Ck & qC.P) {
          const ek = kk(Float64Array, Sk, Yk);
          Rk = [];
          for (let kk = 0; kk + 3 < ek.length; kk += 4) Rk.push({
            x: ek[kk],
            y: ek[kk + 1],
            z: ek[kk + 2],
            Ei: ek[kk + 3]
          })
        }
        const [lk, pk, nk, fk] = ek.subarray(11, 15), Zk = 0 === fk ? null : kk(Float64Array, lk, pk + nk);
        return {
          se: Ck & qC.T ? xk : null,
          xe: Rk,
          surface: Ck & qC.W ? {
            minTerrainHeight: dk,
            maxTerrainHeight: uk,
            hasWater: Kk,
            water: ck,
            banks: Ak,
            flora: yk,
            lilyPads: Uk
          } : null,
          prefabs: null !== Zk && fk & qC.J ? Zk.slice(0, pk) : null,
          trees: null !== Zk && fk & qC.M ? Zk.slice(pk, pk + nk) : null
        }
      }(Sk, ck.view(), wk)))),
      addLoot: ek => {
        const [Ck, Xk] = iX(ek);
        return Uk((() => kk.Uu(Ck, Xk)))
      },
      lootChest: (ek, Xk, wk, ik, Gk) => {
        let Vk, Yk = null;
        try {
          if (Vk = kk.Ru(ek, Xk, wk, ik, Gk), 1 === Vk) {
            Ak ??= new Tk(Float64Array, kk.lu(), 2);
            const [ek, Ck] = Ak.view();
            Yk = yk.decode(Sk(Uint8Array, ek, Ck))
          }
        } catch (dk) {
          throw Ck(dk), dk
        }
        return 1 === Vk || 0 === Vk ? Yk : XX(Ck, `world-gen loot has no generator ${ek}`)
      }
    }
  }

  function uX(kk) {
    const ek = new Uint16Array(kk.length);
    return QX(kk, ek, 0), ek
  }

  function KX(kk) {
    let ek = 0;
    for (const Tk of kk) ek += Tk.length;
    const Ck = new Uint16Array(ek),
      Xk = new Uint32Array(kk.length);
    let Sk = 0;
    return kk.forEach(((kk, ek) => {
      Sk = QX(kk, Ck, Sk), Xk[ek] = kk.length
    })), [Ck, Xk]
  }

  function QX(kk, ek, Ck) {
    for (let Xk = 0; Xk < kk.length; Xk++) ek[Ck + Xk] = kk.charCodeAt(Xk);
    return Ck + kk.length
  }
  const JX = "buildAFactory2/wasteland",
    PX = {
      blockName: "Uranium Ore",
      radius: 2,
      te: 10,
      Ye: -98,
      de: -78,
      He: .4
    },
    xX = [{
      blockName: "Copper Ore",
      radius: 2,
      te: 6,
      Ye: -40,
      de: 20,
      He: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      te: 10,
      Ye: -75,
      de: -55,
      He: .4
    }],
    cX = {
      name: JX,
      Be: null
    };
  const AX = {
    [JX]: () => Ck(67020).d
  };
  Math.round(29.999999999999996);
  const yX = 0,
    UX = 1,
    RX = 2,
    lX = 32;
  const pX = "1336701983750492191";

  function nX() {
    {
      if ("undefined" === typeof window) return !1;
      const kk = window.location.hostname;
      return kk.includes("preprod") || kk.includes(pX)
    }
  }
  const fX = [8, 11, 15, 16, 17, 18, 19],
    ZX = [];
  for (let NX = 0; NX <= 30; NX++) fX.includes(NX) || ZX.push(10 * NX);
  const aX = ZX;
  aX.filter((kk => 0 !== kk));
  const qX = function(kk) {
      if (void 0 === kk || "" === kk) return 0;
      const ek = Number(kk);
      if (!aX.includes(ek)) throw new Error(`Invalid port offset "${kk}". Must be one of: ${aX.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return ek
    }("0"),
    bX = 4500;

  function rX(kk, ek) {
    const Ck = {};
    for (const Xk of Object.keys(kk)) Ck[Xk] = kk[Xk] + ek;
    return Ck
  }
  const MX = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    jX = {
      1: 6585,
      2: 6586,
      3: 6587,
      4: 6588,
      5: 6589,
      6: 6590,
      7: 6591,
      8: 6592,
      9: 6593,
      10: 6594,
      11: 6595,
      12: 6596,
      13: 6597,
      14: 6598,
      15: 6599,
      16: 6600,
      17: 6601,
      18: 6602,
      19: 6603,
      20: 6604,
      21: 6605,
      22: 6606,
      23: 6607,
      24: 6608,
      25: 6609,
      26: 6610,
      27: 6611,
      28: 6612,
      29: 6613
    },
    LX = {
      1: 5585,
      2: 5586,
      3: 5587,
      4: 5588,
      5: 5589,
      6: 5590,
      7: 5591,
      8: 5592,
      9: 5593,
      10: 5594,
      11: 5595,
      12: 5596,
      13: 5597,
      14: 5598,
      15: 5599,
      16: 5600,
      17: 5601,
      18: 5602,
      19: 5603,
      20: 5604,
      21: 5605,
      22: 5606,
      23: 5607,
      24: 5608,
      25: 5609,
      26: 5610,
      27: 5611,
      28: 5612,
      29: 5613
    };
  ! function(kk) {
    const ek = nX() ? MX : jX;
    rX(ek, kk), rX(LX, kk)
  }(qX);
  const zX = {
    localGameName: null,
    devOnlyGameNames: ["testGym", "schematicTester"],
    allowDuplicateIds: !1,
    useLocalDatabase: !1,
    useBillingSandbox: !1,
    useBillingTestProjects: !1,
    useFakeAppStores: !1,
    greenlightChecksEnabled: !0,
    offlineMode: !1,
    useYoutubeApi: !1,
    localDomain: "localhost",
    useAdsInDev: !1,
    sessionReplayEnabled: !1,
    msnDevPublicKey: null,
    msnDevSignatureMaxAgeSeconds: null,
    seasonPassStartedInDev: !0,
    localXpBoost: void 0,
    localCountry: null,
    teamRaceInDev: null,
    devlinkRoute: !0
  };
  !0 === zX.offlineMode && (console.log("Booting in offline mode..."), !1 === zX.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), zX.useLocalDatabase = !0, !0 === zX.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), zX.greenlightChecksEnabled = !1, zX.useBillingSandbox = !0);
  const hX = 10,
    DX = 3,
    EX = (zX.greenlightChecksEnabled, zX.greenlightChecksEnabled, {
      serverDisconnected: {
        code: 4e3,
        text: "The server is restarting or there are problems with your internet.",
        canReconnect: !0
      },
      inactivity: {
        code: 4001,
        text: "Kicked for inactivity.",
        canReconnect: !0
      },
      invalidOnjoinArgs: {
        code: 4002,
        text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      outdatedVersion: {
        code: 4004,
        text: "Running outdated client version\nRefresh your page",
        canReconnect: !1
      },
      wrongLobbyGame: {
        code: 4005,
        text: "Invalid lobby game. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      lobbyDoesntExist: {
        code: 4006,
        text: "Invalid lobby. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      invalidOnJoinArgs3: {
        code: 4007,
        text: "Broken lobby? This is a bug, pls report on discord.",
        canReconnect: !1
      },
      gameOrPluginKick: {
        code: 4008,
        text: "",
        canReconnect: !1
      },
      invalidOnJoinArgs7: {
        code: 4009,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
        canReconnect: !1
      },
      loadDbValsError: {
        code: 4010,
        text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      noNameError: {
        code: 4011,
        text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
        canReconnect: !0
      },
      roomDisposedEarlyError: {
        code: 4012,
        text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      duplicateLobbyNameError: {
        code: 4013,
        text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      idBanned: {
        code: 4014,
        text: "",
        canReconnect: !1
      },
      onJoinError: {
        code: 4015,
        text: "Error during onJoin. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      serverShuttingDownError: {
        code: 4016,
        text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
        canReconnect: !1
      },
      invalidOnjoinArgs4: {
        code: 4017,
        text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      clientLeftDuringAuth: {
        code: 4018,
        text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
        canReconnect: !0
      },
      invalidOnJoinArgs5: {
        code: 4019,
        text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
        canReconnect: !1
      },
      VpnIp: {
        code: 4020,
        text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
        canReconnect: !1
      },
      cannotJoinTwice: {
        code: 4022,
        text: "Your account is already playing.",
        canReconnect: !1
      },
      banned: {
        code: 4023,
        text: "",
        canReconnect: !1
      },
      wrongLobbyVariation: {
        code: 4024,
        text: "Invalid lobby variation. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      loadProxyTypeError: {
        code: 4025,
        text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      loadRecaptchaError: {
        code: 4026,
        text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinError: {
        code: 4027,
        text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinFail: {
        code: 4028,
        text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      roomDisposedLateError: {
        code: 4029,
        text: "Error: Room was disposed at end of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      failedConnectionArgs: {
        code: 4030,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      failedConnectionArgs2: {
        code: 4031,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      invalidOnJoinArgs6: {
        code: 4032,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs8: {
        code: 4033,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs9: {
        code: 4034,
        text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
        canReconnect: !1
      },
      kickedDuringOnAuth: {
        code: 4035,
        text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      tooManyRoomsInCreation: {
        code: 4036,
        text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      pluginOnPlayerAuthFailed: {
        code: 4037,
        text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      gameOnPlayerAuthFailed: {
        code: 4038,
        text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      onCreateDbPromisesFail: {
        code: 4039,
        text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      onAuthDbPromisesFail: {
        code: 4040,
        text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      unknownOnCreateError: {
        code: 4041,
        text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
        canReconnect: !0
      },
      errorGettingGame: {
        code: 4042,
        text: "Error getting game.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      malformedPacket: {
        code: 4043,
        text: "Malformed packet.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      failedConnectionArgs3: {
        code: 4044,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      invalidOnJoinArgs10: {
        code: 4045,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs11: {
        code: 4046,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs12: {
        code: 4047,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
        canReconnect: !1
      },
      failedConnectionArgs4: {
        code: 4048,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      failedConnectionArgs5: {
        code: 4049,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      gameOrPluginOnPlayerAuthRejected: {
        code: 4050,
        text: "",
        canReconnect: !1
      },
      failedDownloadPlayerSchematic: {
        code: 4052,
        text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      schematicNotPublished: {
        code: 4053,
        text: "The game you're trying to join isn't available to play.",
        canReconnect: !1
      },
      invalidCustomGame: {
        code: 4054,
        text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      lobbyIsFull: {
        code: 4055,
        text: "Lobby is full",
        canReconnect: !1
      },
      customGameUpdated: {
        code: 4056,
        text: "This custom game has been updated.",
        canReconnect: !0
      },
      customGameNoLongerPlayable: {
        code: 4057,
        text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      tooManyRequests: {
        code: 4058,
        text: "We have received too many requests.\nPlease try rejoining.",
        canReconnect: !0
      },
      lobbyCantBeCreated: {
        code: 4059,
        text: "Lobby cannot be created. This is a bug, please report it on discord.",
        canReconnect: !0
      },
      inactivityCode2: {
        code: 4060,
        text: "Kicked for inactivity. Code 2",
        canReconnect: !1
      },
      inactivityCode3: {
        code: 4061,
        text: "Kicked for inactivity. Code 3",
        canReconnect: !1
      },
      missingIp: {
        code: 4062,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      schematicBanned: {
        code: 4063,
        text: "The game you're trying to join has been banned.",
        canReconnect: !1
      },
      adminClosedLobby: {
        code: 4064,
        text: "Lobby has been closed by Bloxd admin.",
        canReconnect: !1
      },
      unknownOnAuthError: {
        code: 4065,
        text: "Unknown error during onAuth. This is a bug, please report on discord.",
        canReconnect: !0
      },
      invalidOnJoinArgs2: {
        code: 4066,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
        canReconnect: !1
      },
      roomOutOfMemory: {
        code: 4067,
        text: "Lobby has run out of memory.",
        canReconnect: !0
      },
      webSocketRateLimit: {
        code: 4068,
        text: "We have received too many requests.\nPlease try rejoining."
      },
      kickedBeforeJoinFinished: {
        code: 4069,
        text: "You were kicked from the game.",
        canReconnect: !1
      },
      worldCodeTimeout: {
        code: 4070,
        text: "This world's custom code has an error and stopped responding.",
        canReconnect: !0
      },
      roomWorkerCrashed: {
        code: 4071,
        text: "This lobby stopped unexpectedly.",
        canReconnect: !0
      },
      serverRoomLimitReached: {
        code: 4072,
        text: "This server has no space for a new lobby. Please try rejoining.",
        canReconnect: !0
      },
      serverUpdating: {
        code: 4073,
        text: "Bloxd is updating.",
        canReconnect: !0
      },
      wasmClientNotAllowed: {
        code: 4074,
        text: "This server can't run this version of Bloxd yet. Please try again later.",
        canReconnect: !1
      },
      missingLobbyVariation: {
        code: 4075,
        text: "Pick a mode first, e.g. /play/bedwars_solo",
        canReconnect: !1
      },
      customGameTakenDown: {
        code: 4076,
        text: "This game was removed by moderators.",
        canReconnect: !1
      },
      accountPendingDeletion: {
        code: 4077,
        text: "This account is being deleted.\nRefresh the page to restore it.",
        canReconnect: !1
      },
      reviewLobbyEmpty: {
        code: 4078,
        text: "No one is in this lobby to review.",
        canReconnect: !1
      },
      discordActivityGuestUnconfirmed: {
        code: 4079,
        text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
        canReconnect: !1
      },
      socialUnreachable: {
        code: 4080,
        text: "Couldn't reach our servers.\nPlease try again.",
        canReconnect: !0
      }
    });
  atob("I0lW");
  const sX = new Set;
  for (const NX in EX) {
    const kk = EX[NX].code;
    if (sX.has(kk)) throw new Error(`Duplicate leave code: ${kk}`);
    sX.add(kk)
  }! function() {
    const kk = tX(hX + 1, DX + 1);
    let ek = kk;
    for (; IX(ek) < kk;) ek++
  }();

  function IX(kk) {
    return kk - Math.floor(kk / 6)
  }

  function tX(kk, ek) {
    const Ck = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ek >= 2 && kk >= 2.5,
      Xk = Math.max(kk, ek);
    let Sk = 0;
    for (let Tk = -Xk; Tk <= Xk; Tk++)
      for (let wk = -Xk; wk <= Xk; wk++)
        for (let ik = -Xk; ik <= Xk; ik++) WX(kk, ek, Tk, Ck && 1 === Math.abs(wk) ? 0 : wk, ik) && Sk++;
    return Sk
  }

  function WX(kk, ek, Ck, Xk, Sk) {
    const Tk = Ck * Ck + Sk * Sk;
    return kk === ek ? Tk + Xk * Xk <= kk * kk : kk > ek ? Math.abs(Xk) <= ek && Tk + Xk * Xk <= kk * kk : Tk <= kk * kk && Tk + Xk * Xk <= ek * ek
  }
  const HX = 65536;
  ! function(kk) {
    const ek = 6815744 + (Ck = kk, Math.floor(33554432 * Ck / 6144)) + 135680 * kk;
    var Ck;
    Math.ceil((85983232 + ek) / HX)
  }(6144);
  const vX = 67108864;
  const mX = "the block and item tables did not load";

  function OX(kk) {
    return function(kk) {
      return AC((() => kk), Xk)
    }(kk)
  }
  const gX = globalThis.WorkerGlobalScope;
  if (void 0 !== gX && globalThis instanceof gX) {
    const kk = Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(97)]).then((() => Ck(68952))).then((kk => {
      let {
        worldGenMetadata: ek
      } = kk;
      return ek
    }));
    kk.catch((() => {})),
      function(kk, ek) {
        let {
          initWasm: Ck = OX,
          terrains: Xk,
          loadTables: Sk,
          now: Tk,
          loadNoise: wk = pC
        } = ek, ik = 0, Gk = null, Vk = null, uk = null, Kk = null, Qk = new Uint16Array(0), Jk = !1, Pk = null;
        const xk = kk => (Pk ??= function(kk) {
            return {
              ...dk(kk, PC, xC),
              memoryBytes: cC().buffer.byteLength
            }
          }(kk), Pk),
          ck = function(kk, ek, Ck) {
            let Xk = 0,
              Sk = -1,
              Tk = !1;
            const wk = () => {
              if (Tk) return;
              let wk;
              Xk = 0;
              try {
                wk = kk.stats()
              } catch (ik) {
                return Tk = !0, void Ck(ik)
              }
              Sk = wk.memoryBytes, ek(wk)
            };
            return {
              now: wk,
              afterJob: () => {
                Xk++, (Xk >= 64 || kk.memoryBytes() !== Sk) && wk()
              }
            }
          }(fC(), (ek => {
            kk.postMessage({
              type: "memory",
              stats: ek
            })
          }), (ek => {
            Vk = null, kk.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(ek)})`,
              trap: xk(ek)
            })
          })),
          Ak = (kk, ek) => {
            if (!Vk) throw new Error("no encoder");
            try {
              var Ck, Xk;
              if (kk !== Qk && kk === (null === (Ck = uk) || void 0 === Ck || null === (Xk = Ck.fill) || void 0 === Xk ? void 0 : Xk.fillOut())) Vk.mu(ek);
              else {
                const Ck = Vk.vu();
                new Uint16Array(cC().buffer, Ck, kk.length).set(kk), Vk.encode(ek)
              }
              const Sk = function(kk) {
                return String.fromCharCode(...new Uint8Array(cC().buffer, kk.Ou(), 32))
              }(Vk);
              return Jk = !0, Sk
            } catch (Sk) {
              throw xk(Sk), Sk
            }
          };
        kk.onmessage = ek => {
          let {
            data: dk
          } = ek;
          switch (dk.type) {
            case "start":
              ik = dk.Jd, Qk = new Uint16Array(ik * ik * ik),
                function(ek) {
                  if (32 === ik)
                    if (Ck(ek)) {
                      try {
                        fC().setCeiling(vX)
                      } catch (Xk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(Xk)})`
                        })
                      }
                      try {
                        uk = dX(wk(), {
                          wasmView: ZC,
                          WasmBufferView: aC
                        }, xk)
                      } catch (Xk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(Xk)})`
                        })
                      }
                      try {
                        Vk = new(pC().Id)
                      } catch (Xk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(Xk)})`
                        })
                      }
                      Sk().then((ek => {
                        Gk = ek, kk.postMessage({
                          type: "started"
                        }), ck.now()
                      }), (ek => {
                        kk.postMessage({
                          type: "lost",
                          reason: `${mX} (${String(ek)})`
                        })
                      }))
                    } else kk.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${QC()})`
                    });
                  else kk.postMessage({
                    type: "lost",
                    reason: `chunk size ${ik} is not the encoder's 32`
                  })
                }(dk.module);
              break;
            case "seed": {
              const {
                settings: kk
              } = dk;
              if (Kk = null, null === kk) break;
              if (null === Gk || null === uk) throw new Error("a map's seed before the worker started");
              try {
                uk.reset();
                const ek = Gk;
                Kk = (0, qC.ib)(uk, (() => new mC(ik, ek.blockMetadata, ek.itemMetadata, kk.Se, !1, kk.oe, kk.ie, Xk, Ak, {
                  CC: kk.CC
                })))
              } catch (yk) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", yk)
              }
              break
            }
            case "generate":
              ! function(ek, Ck, Xk, Sk, wk) {
                var Gk;
                if (null !== Pk || !Vk) return void kk.postMessage({
                  type: "result",
                  ticket: ek,
                  status: RX,
                  workerUs: 0,
                  bytes: wk,
                  len: 0,
                  trap: null !== (Gk = Pk) && void 0 !== Gk ? Gk : xk(new Error("no encoder"))
                }, [wk]);
                Jk = !1;
                const dk = Tk();
                let Ak = !1;
                if (Kk && uk) {
                  Qk.fill(0);
                  const kk = Kk;
                  Ak = void 0 !== (0, qC.ib)(uk, (() => kk.getChunk(Yk()(Qk, [ik, ik, ik]), Ck, Xk, Sk)))
                }
                const Uk = (Rk = dk, lk = Tk(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (lk - Rk)))));
                var Rk, lk;
                let pk = null;
                if (null === Pk && Ak && Jk) try {
                  pk = function(kk, ek) {
                    const Ck = kk.gu(),
                      Xk = lX + Ck,
                      Sk = ek.byteLength >= Xk ? ek : new ArrayBuffer(Xk),
                      Tk = cC().buffer,
                      wk = new Uint8Array(Sk, 0, Xk);
                    return wk.set(new Uint8Array(Tk, kk.Ou(), lX)), wk.set(new Uint8Array(Tk, kk.Nu(), Ck), lX), {
                      bytes: Sk,
                      len: Xk
                    }
                  }(Vk, wk)
                } catch (yk) {
                  xk(yk)
                }
                null !== Pk ? (Vk = null, kk.postMessage({
                  type: "result",
                  ticket: ek,
                  status: RX,
                  workerUs: Uk,
                  bytes: wk,
                  len: 0,
                  trap: Pk
                }, [wk])) : null === pk ? kk.postMessage({
                  type: "result",
                  ticket: ek,
                  status: UX,
                  workerUs: Uk,
                  bytes: wk,
                  len: 0
                }, [wk]) : pk.bytes === wk ? kk.postMessage({
                  type: "result",
                  ticket: ek,
                  status: yX,
                  workerUs: Uk,
                  bytes: wk,
                  len: pk.len
                }, [wk]) : kk.postMessage({
                  type: "result",
                  ticket: ek,
                  status: yX,
                  workerUs: Uk,
                  bytes: pk.bytes,
                  len: pk.len,
                  spare: wk
                }, [pk.bytes, wk]), null === Pk && ck.afterJob()
              }(dk.ticket, dk.x, dk.y, dk.z, dk.bytes)
          }
        }
      }(globalThis, {
        terrains: AX,
        loadTables: () => kk,
        now: () => performance.now()
      })
  }
})();