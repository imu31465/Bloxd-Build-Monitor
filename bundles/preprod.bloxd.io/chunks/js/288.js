export const id = 288;
export const ids = [288];
export const modules = {
  41450: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(41454);
    const pV = [0, 0, 0];
    class fV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
        this.pool = VV, this.origin = XV, this.count = 0, this.free = []
      }
      take() {
        var VV;
        const XV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
        return XV >= this.pool.yc && this.pool.grow(Math.max(2 * this.pool.yc, XV + 1)), this.hide(XV), XV
      }
      release(VV) {
        this.hide(VV), this.free.push(VV)
      }
      write(VV, XV, PV, pV) {
        const {
          records: fV
        } = this.pool, {
          origin: IV
        } = this, SV = VV * tV.e;
        fV[SV] = XV - IV[0], fV[SV + 1] = PV - IV[1], fV[SV + 2] = pV - IV[2], fV[SV + tV.i] = 0, this.pool.markDirty(VV)
      }
      hide(VV) {
        this.pool.records[VV * tV.e + tV.i] = 1, this.pool.markDirty(VV)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class IV {
      constructor(VV, XV, PV) {
        this.api = VV, this.model = XV, this.initialCapacity = PV, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(VV) {
        let XV = this.kinds.get(VV);
        if (void 0 === XV) {
          const PV = this.api.createInstancePool({
            ...this.model,
            item: VV
          }, this.initialCapacity);
          null === PV || void 0 === PV || PV.setOrigin(this.origin[0], this.origin[1], this.origin[2]), XV = PV && new fV(PV, this.origin), this.kinds.set(VV, XV)
        }
        return XV
      }
      follow(VV) {
        const {
          origin: XV
        } = this;
        if (Math.abs(VV[0] - XV[0]) <= 512 && Math.abs(VV[1] - XV[1]) <= 512 && Math.abs(VV[2] - XV[2]) <= 512) return !1;
        XV[0] = Math.floor(VV[0]), XV[1] = Math.floor(VV[1]), XV[2] = Math.floor(VV[2]);
        for (const PV of this.kinds.values()) null === PV || void 0 === PV || PV.pool.setOrigin(XV[0], XV[1], XV[2]);
        return !0
      }
      commit() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.commit()
      }
      dispose() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.dispose();
        this.kinds.clear()
      }
    }
  },
  41461: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => SV,
      h: () => gV
    });
    const tV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      pV = [0, 1, 2, 0, 2, 3],
      fV = [4, 5];

    function IV(VV, XV, PV, tV, pV) {
      for (let IV = 0; IV < 6; IV++) fV.includes(IV) === pV && jV(VV, XV, PV, tV, IV)
    }

    function SV(VV, XV, PV, tV) {
      for (let pV = 0; pV < 6; pV++) jV(VV, XV, PV, tV, pV)
    }

    function gV(VV, XV, PV, fV, IV) {
      for (let SV = 0; SV < 6; SV++)
        for (const gV of [0, 1]) {
          const [jV, ZV, cV] = [gV + 2, gV + 1, (gV + 3) % 4], bV = VV.length / 3;
          for (const [XV, pV] of [
              [gV, ZV],
              [jV, ZV],
              [jV, cV],
              [gV, cV]
            ])
            for (let gV = 0; gV < 3; gV++) {
              const jV = tV[3 * (4 * SV + XV) + gV],
                ZV = tV[3 * (4 * SV + pV) + gV];
              VV.push((jV + (ZV - jV) * IV) * fV / 2 + PV[gV])
            }
          for (const VV of pV) XV.push(bV + VV)
        }
    }

    function jV(VV, XV, PV, fV, IV) {
      let [SV, gV, jV] = PV, [ZV, cV, bV] = fV;
      const kV = VV.length / 3;
      for (let pV = 4 * IV; pV < 4 * IV + 4; pV++) VV.push(tV[3 * pV] * ZV / 2 + SV, tV[3 * pV + 1] * cV / 2 + gV, tV[3 * pV + 2] * bV / 2 + jV);
      for (const tV of pV) XV.push(kV + tV)
    }
  },
  41416: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => Rn
    });
    var tV = PV(70);
    const pV = [{
        nameKey: "tierBurner",
        cost: [],
        islandRadius: 11.5,
        machineAllowance: 16,
        beltAllowance: 64,
        newDeposits: [],
        unlocks: [],
        reward: null
      }, {
        nameKey: "tierCurrent",
        cost: [{
          item: "Iron Bar",
          amount: 40
        }, {
          item: "Glass",
          amount: 12
        }, {
          item: "Copper Bar",
          amount: 10
        }],
        islandRadius: 17,
        machineAllowance: 40,
        beltAllowance: 256,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [-14, 0, 4]
        }],
        unlocks: ["Parts Bench", "Generator", "Wire Mill", "Press", "Motor", "Splitter", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Iron Hammer"],
        reward: null
      }, {
        nameKey: "tierPrecision",
        cost: [{
          item: "Motor",
          amount: 8
        }, {
          item: "Copper Wire",
          amount: 32
        }, {
          item: "Iron Plate",
          amount: 32
        }, {
          item: "Gold Bar",
          amount: 4
        }, {
          item: "Relay Coil",
          amount: 2
        }],
        islandRadius: 24,
        machineAllowance: 80,
        beltAllowance: 384,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [16, 0, -14]
        }, {
          block: "Coal Deposit",
          offset: [-20, 0, 10]
        }],
        unlocks: ["Alloy Kiln", "Electric Drill", "Assembler", "Power Coupler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Logic Board", "Machine Hull", "Ore Lens", "Vein Breaker", "Arc Caster"],
        reward: null
      }, {
        nameKey: "tierVoltaic",
        cost: [{
          item: "Logic Board",
          amount: 12
        }, {
          item: "Steel Bar",
          amount: 48
        }, {
          item: "Motor",
          amount: 16
        }, {
          item: "Raw Voltite",
          amount: 8
        }, {
          item: "Diamond",
          amount: 2
        }],
        islandRadius: 32,
        machineAllowance: 140,
        beltAllowance: 512,
        newDeposits: [{
          block: "Iron Deposit",
          offset: [-22, 0, -20]
        }, {
          block: "Voltite Deposit",
          offset: [26, 0, 12]
        }],
        unlocks: ["Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Voltite Cell", "Sky Pack", "Charge Vault", "Homing Beacon", "Pull Charm"],
        reward: null
      }, {
        nameKey: "tierStarforge",
        cost: [{
          item: "Voltite Cell",
          amount: 12
        }, {
          item: "Logic Board",
          amount: 16
        }, {
          item: "Machine Hull",
          amount: 8
        }, {
          item: "Steel Bar",
          amount: 128
        }, {
          item: "Moonstone",
          amount: 4
        }, {
          item: "Diamond",
          amount: 4
        }],
        islandRadius: 42,
        machineAllowance: 220,
        beltAllowance: 768,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [30, 0, 22]
        }, {
          block: "Stone Deposit",
          offset: [-36, 0, 8]
        }],
        unlocks: ["Crystal Vat", "Star Alloy", "Comet Core", "Starbore Drill", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"],
        reward: null
      }, {
        nameKey: "tierStage1",
        stage: 1,
        cost: [{
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 46,
        machineAllowance: 248,
        beltAllowance: 912,
        newDeposits: [],
        unlocks: ["Belt Tunnel"],
        reward: null
      }, {
        nameKey: "tierStage2",
        stage: 2,
        cost: [{
          item: "Star Alloy",
          amount: 12
        }, {
          item: "Diamond",
          amount: 6
        }, {
          item: "Voltite Cell",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Iron Plate",
            amount: 60
          }, {
            item: "Copper Wire",
            amount: 120
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 50,
        machineAllowance: 280,
        beltAllowance: 1072,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [-8, 0, 46]
        }],
        unlocks: [],
        reward: "Iron Trophy"
      }, {
        nameKey: "tierStage3",
        stage: 3,
        cost: [{
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Logic Board",
          amount: 48
        }, {
          item: "Motor",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Logic Board",
            amount: 20
          }],
          powerPerS: 0,
          seconds: 120
        },
        islandRadius: 54,
        machineAllowance: 316,
        beltAllowance: 1248,
        newDeposits: [],
        unlocks: [],
        reward: "Gold Trophy"
      }, {
        nameKey: "tierStage4",
        stage: 4,
        cost: [{
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Diamond",
          amount: 12
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Voltite Cell",
            amount: 20
          }],
          powerPerS: 200,
          seconds: 120
        },
        islandRadius: 58,
        machineAllowance: 356,
        beltAllowance: 1440,
        newDeposits: [],
        unlocks: [],
        reward: "Diamond Trophy"
      }, {
        nameKey: "tierStage5",
        stage: 5,
        cost: [{
          item: "Star Alloy",
          amount: 32
        }, {
          item: "Voltite Cell",
          amount: 64
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Star Alloy",
            amount: 10
          }, {
            item: "Voltite Cell",
            amount: 10
          }, {
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 62,
        machineAllowance: 400,
        beltAllowance: 1648,
        newDeposits: [],
        unlocks: ["Forge Hopper", "Starframe"],
        reward: "Moonstone Trophy"
      }, {
        nameKey: "tierIsotope",
        reactorTier: 1,
        cost: [{
          item: "Uranium Grit",
          amount: 256
        }, {
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 3
        }, {
          item: "Glass",
          amount: 16
        }],
        charge: {
          items: [{
            item: "Uranium Grit",
            amount: 24
          }, {
            item: "Star Alloy",
            amount: 4
          }],
          powerPerS: 200,
          seconds: 180
        },
        islandRadius: 66,
        machineAllowance: 448,
        beltAllowance: 1872,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [45, 0, 44]
        }, {
          block: "Uranium Deposit",
          offset: [-44, 0, -45]
        }],
        unlocks: ["Atomic Bench", "Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Heat Exchanger", "Synthesizer", "Containment Plate", "Battery Cell"],
        reward: null
      }, {
        nameKey: "tierFission",
        reactorTier: 2,
        cost: [{
          item: "Uranium Pellet",
          amount: 16
        }, {
          item: "Heat Exchanger",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 6
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 70,
        machineAllowance: 500,
        beltAllowance: 2112,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [0, 0, 67]
        }],
        unlocks: ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Jet Chestplate", "Mob Farm", "Mob Cage"],
        reward: null
      }, {
        nameKey: "tierCritical",
        reactorTier: 3,
        cost: [{
          item: "Uranium Pellet",
          amount: 24
        }, {
          item: "Spent Pellet",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 4
          }],
          powerPerS: 2e3,
          seconds: 120
        },
        islandRadius: 74,
        machineAllowance: 556,
        beltAllowance: 2368,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [71, 0, 0]
        }],
        unlocks: ["Express Belt", "Fast Loader", "Advanced Coupler", "Dense Silo", "Uranium Glass", "Glow Lamp", "Reactor Blueprint", "Coolant Mixer"],
        reward: null
      }, {
        nameKey: "tierCollider",
        reactorTier: 4,
        cost: [{
          item: "Plutonium Pellet",
          amount: 2
        }, {
          item: "Battery Cell",
          amount: 4
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Glow Dust",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Glow Dust",
            amount: 4
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 78,
        machineAllowance: 616,
        beltAllowance: 2640,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [53, 0, -53]
        }],
        unlocks: ["Collider", "Laser", "Focus Lens", "Wireless Terminal", "Comet Beacon"],
        reward: null
      }, {
        nameKey: "tierNovaCore",
        reactorTier: 5,
        cost: [{
          item: "Nova Matter",
          amount: 8
        }, {
          item: "Uranium Pellet",
          amount: 32
        }, {
          item: "Plutonium Pellet",
          amount: 6
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Spent Pellet",
            amount: 4
          }, {
            item: "Plutonium Pellet",
            amount: 1
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 80,
        machineAllowance: 680,
        beltAllowance: 2928,
        newDeposits: [],
        unlocks: ["Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool", "Nova Coupler", "Pocket Terminal", "Atomic Bomb", "Nova Wrench", "Nova Bomb"],
        reward: "Deposit Seed (Uranium)"
      }],
      fV = 10;
    let IV = !0;

    function SV() {
      return IV
    }

    function gV(VV) {
      IV = VV
    }
    const jV = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function ZV() {
      return IV ? pV.length : fV
    }

    function cV(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = pV[VV - 1]) || void 0 === PV ? void 0 : PV.reactorTier) && void 0 !== XV ? XV : 0
    }

    function bV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cV(VV) > 0;
      return PV && !IV ? "hidden" : VV <= XV ? "open" : PV ? XV < 5 ? "hidden" : XV < fV ? "teaser" : "locked" : "locked"
    }

    function kV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: tV,
        n: pV
      } = wV(VV);
      return {
        key: XV[tV],
        params: {
          [tV]: PV ? String(pV) : pV
        }
      }
    }
    const LV = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function TV(VV, XV) {
      return cV(VV) > 0 && XV < fV
    }

    function wV(VV) {
      const XV = cV(VV);
      if (XV > 0) return {
        kind: "atomic",
        n: XV,
        short: `A${XV}`
      };
      const PV = function(VV) {
        return VV >= 6 && VV <= 10 ? VV - 6 + 1 : 0
      }(VV);
      return PV > 0 ? {
        kind: "stage",
        n: PV,
        short: `S${PV}`
      } : {
        kind: "tier",
        n: VV,
        short: String(VV)
      }
    }

    function nV(VV) {
      return pV[Math.max(1, Math.min(VV, pV.length)) - 1]
    }

    function eV(VV, XV) {
      return VV < XV ? function(VV) {
        var XV;
        return null !== (XV = pV[VV]) && void 0 !== XV ? XV : null
      }(VV) : null
    }
    const sV = "baf2CoreRequest";

    function YV(VV) {
      var XV;
      return null !== (XV = VV.baf2CoreOpen) && void 0 !== XV ? XV : fV
    }
    const UV = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function CV(VV) {
      return UV.includes(VV)
    }
    const lV = (VV, XV) => XV.map((XV => [XV, [VV]])),
      EV = Object.fromEntries([...lV("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...lV("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...lV("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...lV("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...lV("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...lV("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...lV("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...lV("Parts Bench", ["Focus Lens"]), ...lV("Machine Bench", ["Laser", "Collider"]), ...lV("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...lV("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...lV("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...lV("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...lV("Tool Bench", ["Mob Cage"]), ...lV("Tool Bench", ["Pocket Terminal"]), ...lV("Tool Bench", ["Comet Beacon"]), ...lV("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function OV(VV) {
      var XV;
      return null !== (XV = EV[VV]) && void 0 !== XV ? XV : ["Workbench"]
    }

    function FV(VV) {
      return OV(VV)[0]
    }
    pV.slice(1).map(((VV, XV) => `Core Tier ${XV+2}`));
    var KV = PV(11060);
    const rV = ["on", "hud", "off"];

    function WV(VV) {
      return "on" === VV
    }
    const dV = "baf2RxRequest";

    function aV(VV, XV) {
      for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
      return {
        baf2RxAt: [VV[0], VV[1], VV[2]],
        baf2RxVerb: XV,
        baf2RxArgs: tV
      }
    }
    const iV = 2,
      zV = 4,
      uV = 8,
      vV = 16,
      DV = 32,
      BV = 64,
      QV = 128,
      oV = 256,
      hV = 512;
    var qV = PV(411);
    const GV = "Mob Farm",
      JV = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      NV = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      RV = {
        1: 20,
        2: 60,
        3: 120
      },
      MV = "Caged ",
      AV = " Spawner Block";

    function yV(VV) {
      return `lifeform:${(0,qV.We)(VV)}`
    }

    function xV(VV) {
      if (!VV) return null;
      if (VV.startsWith(MV)) {
        const XV = VV.slice(6);
        return NV.includes(XV) ? XV : null
      }
      if (VV.endsWith(AV)) {
        const XV = VV.slice(0, -14);
        return void 0 !== JV[XV] ? XV : null
      }
      return null
    }

    function HV(VV) {
      return !0 === VV.mobFarm
    }

    function mV(VV, XV) {
      return RV[JV[XV]] * VV.opMs / 1e3
    }
    const VX = new Map;
    const XX = "baf2IslandsRequest",
      PX = "baf2CoopRequest";

    function tX(VV) {
      const XV = pV.findIndex((XV => XV.unlocks.includes(VV)));
      return XV < 0 ? 1 : XV + 1
    }

    function pX(VV) {
      return Math.floor(VV).toLocaleString("en-US")
    }
    var fX = PV(41347);
    const IX = "baf2TerminalRequest";

    function SX(VV, XV) {
      const PV = "number" === typeof VV ? VV : "one" === VV ? 1 : "stack" === VV ? 99 : XV;
      return Math.min(XV, PV)
    }
    const gX = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function jX(VV) {
      return [0, 1, 2, 3].map((XV => 0 !== (VV & 1 << XV)))
    }

    function ZX(VV) {
      const XV = [];
      for (let PV = 8; PV + 2 < VV.length; PV += 3) XV.push([VV[PV], VV[PV + 1], VV[PV + 2]]);
      return {
        focus: [VV[0], VV[1], VV[2]],
        lasers: jX(VV[3]),
        open: jX(VV[4]),
        live: jX(VV[5]),
        on: 1 === VV[6],
        state: gX[VV[7]],
        blockers: XV
      }
    }
    const cX = "baf2ColRequest",
      bX = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      kX = [{
        item: "Raw Voltite",
        chance: .545
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }, {
        item: "Comet Shard",
        chance: .0025
      }, {
        item: "Dusk Moss",
        chance: .0025
      }];
    const LX = "Biomass",
      TX = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function wX(VV) {
      return {
        input: LX,
        inputAmount: 1,
        output: VV,
        outputAmount: 1
      }
    }
    const nX = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      eX = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      sX = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      YX = function(VV, XV) {
        return {
          input: VV,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: XV,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      UX = function(VV, XV) {
        return {
          ...YX(VV, XV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      CX = eX.map((VV => UX(VV, "Biomass", 2))),
      lX = {
        "Burner Drill": {
          kind: "Burner Drill",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: []
        },
        Crusher: {
          kind: "Crusher",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [YX("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), YX("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), YX("Raw Gold", "Gold Grit", 2), YX("Messy Stone", "Sand"), YX("Gravel", "Sand"), YX("Raw Voltite", "Voltite Dust", 2), YX("Moonstone", "Moonstone Dust", 4), YX("Wheat Seeds", "Fertiliser"), YX("Raw Uranium", "Uranium Grit", 2), UX("Mossy Messy Stone", "Sand"), ...CX],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [YX("Iron Grit", "Iron Bar"), YX("Copper Grit", "Copper Bar"), YX("Gold Grit", "Gold Bar"), YX("Raw Iron", "Iron Bar"), YX("Raw Copper", "Copper Bar"), YX("Raw Gold", "Gold Bar"), YX("Sand", "Glass"), YX("Messy Stone", "Stone"), ...qV.gd.map((VV => YX(VV, "Charcoal", 1, 4))), YX("Wheat", "Bread", 1, 2), ...eX.map(((VV, XV) => UX(VV, sX[XV])))],
          couplable: !0
        },
        Generator: {
          kind: "Generator",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Coal", "Charcoal"],
          powerMade: 80
        },
        Press: {
          kind: "Press",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [YX("Iron Bar", "Iron Plate"), YX("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [YX("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [YX("Iron Grit", "Steel Bar", 1, 2)],
          fuels: ["Coal", "Charcoal"],
          couplable: !0
        },
        "Electric Drill": {
          kind: "Electric Drill",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 16
        },
        Assembler: {
          kind: "Assembler",
          opMs: 6e3,
          inputSlot: null,
          inputSlots: [0, 1, 2, 3],
          fuelSlot: null,
          outputSlots: [4, 5, 6],
          recipes: [],
          powerPerOp: 48,
          bench: null
        },
        "Tree Cutter": {
          kind: "Tree Cutter",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: [],
          treeCutter: !0
        },
        "Volt Engine": {
          kind: "Volt Engine",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Voltite Cell"],
          powerMade: 400
        },
        "Deep Drill": {
          kind: "Deep Drill",
          opMs: 1e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 24
        },
        "Shatter Mill": {
          kind: "Shatter Mill",
          opMs: 1e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [YX("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), YX("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), YX("Raw Gold", "Gold Grit", 3), YX("Raw Voltite", "Voltite Dust", 3), YX("Messy Stone", "Sand", 2), YX("Gravel", "Sand", 2), YX("Moonstone", "Moonstone Dust", 6), YX("Raw Uranium", "Uranium Grit", 3), UX("Mossy Messy Stone", "Sand", 2), ...CX],
          powerPerOp: 24
        },
        "Sky Tap": {
          kind: "Sky Tap",
          opMs: 12e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 72,
          table: bX
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [YX("Coal", "Diamond", 1, 24), YX("Voltite Dust", "Moonstone", 1, 12)],
          powerPerOp: 1200
        },
        Recycler: {
          kind: "Recycler",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 48,
          recycles: !0
        },
        "Crop Harvester": {
          kind: "Crop Harvester",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 16,
          field: !0
        },
        "Mob Farm": {
          kind: "Mob Farm",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3, 4, 5, 6],
          recipes: [],
          powerPerOp: 240,
          mobFarm: !0
        },
        ...fX.g
      },
      EX = {
        Crusher: [YX("Spent Pellet", "Glow Dust"), YX("Wheat Seeds", "Biomass"), YX("Wheat", "Biomass"), YX("Dead Bush", "Biomass"), YX("Dusk Moss", "Biomass"), YX("Rotten Flesh", "Biomass"), YX("Bone", "Biomass", 2)],
        "Shatter Mill": [YX("Spent Pellet", "Glow Dust"), YX("Wheat Seeds", "Biomass"), YX("Wheat", "Biomass"), YX("Dead Bush", "Biomass"), YX("Dusk Moss", "Biomass"), YX("Rotten Flesh", "Biomass"), YX("Bone", "Biomass", 2), ...qV.gd.map((VV => YX(VV, "Biomass")))],
        Smelter: [YX("Biomass", "Fertiliser", 2)],
        Press: [YX("Coal", "Graphite", 1, 4)]
      },
      OX = "Power Coupler",
      FX = "Advanced Coupler",
      KX = "Nova Coupler",
      rX = [{
        item: OX,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: FX,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: KX,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const WX = new Map;

    function dX(VV) {
      var XV, PV;
      return null !== (XV = null !== (PV = VV.fuelSlot) && void 0 !== PV ? PV : VV.couplerSlot) && void 0 !== XV ? XV : null
    }

    function aX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!VV.couplable) throw new Error(`${VV.kind} takes no Power Coupler`);
      let PV = WX.get(VV);
      PV || (PV = [], WX.set(VV, PV));
      let tV = PV[XV];
      if (!tV) {
        var pV;
        const {
          divisor: fV,
          powerPerS: IV
        } = rX[XV - 1], SV = VV.opMs / fV, gV = void 0 !== VV.fluidMade || void 0 !== VV.cryoMade ? VV.powerPerOp : IV * SV / 1e3;
        tV = {
          ...VV,
          fuelSlot: null,
          couplerSlot: null !== (pV = dX(VV)) && void 0 !== pV ? pV : void 0,
          opMs: SV,
          powerPerOp: gV,
          coupled: !0
        }, XV > 1 && (tV = {
          ...tV,
          couplerLevel: XV
        }), PV[XV] = tV
      }
      return tV
    }
    const iX = new Map;
    const zX = new Map;

    function uX(VV, XV) {
      if (null === XV || (PV = XV, !TX.includes(PV))) return VV;
      var PV;
      let tV = zX.get(XV);
      return tV || (tV = {
        ...VV,
        recipes: [wX(XV)]
      }, zX.set(XV, tV)), tV
    }

    function vX(VV) {
      return !0 === VV.synth
    }
    const DX = (VV, XV, PV, tV) => ({
        output: VV,
        outputAmount: XV,
        tier: PV,
        inputs: tV.map((VV => {
          let [XV, PV] = VV;
          return {
            item: XV,
            amount: PV
          }
        }))
      }),
      BX = Object.fromEntries([DX("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), DX("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), DX("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), DX("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), DX("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), DX("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), DX("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), DX("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), DX("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), DX("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), DX("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), DX("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), DX("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), DX("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), DX("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), DX("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), DX("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), DX("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), DX("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), DX("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), DX("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), DX("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), DX("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), DX("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), DX("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), DX("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), DX("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), DX("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), DX("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), DX("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((VV => [VV.output, VV]))),
      QX = new Map;

    function oX(VV, XV) {
      let PV = lX[VV];
      if (XV.atomic && (PV = function(VV) {
          const XV = EX[VV.kind];
          if (!XV) return VV;
          let PV = iX.get(VV.kind);
          if (!PV) {
            const tV = new Set(XV.map((VV => VV.input))),
              pV = VV.recipes.filter((VV => !tV.has(VV.input)));
            PV = {
              ...VV,
              recipes: [...pV, ...XV]
            }, iX.set(VV.kind, PV)
          }
          return PV
        }(PV)), PV.synth) return uX(PV, XV.taught);
      if (XV.coupled && PV.couplable) return aX(PV, XV.level);
      const tV = PV.inputSlots && null !== XV.taught ? BX[XV.taught] : void 0;
      if (!tV) return PV;
      const pV = `${VV}|${tV.output}`;
      let fV = QX.get(pV);
      return fV || (fV = {
        ...PV,
        bench: tV
      }, QX.set(pV, fV)), fV
    }
    const hX = ["Diamond", "Moonstone"];

    function qX(VV) {
      return new Set(VV.flatMap((VV => VV.bonus ? [VV.output, VV.bonus.item] : [VV.output])).filter((VV => !hX.includes(VV))))
    }
    const GX = Object.values(lX).flatMap((VV => VV.recipes));
    qX(GX.filter((VV => !0 !== VV.nuclear))), qX([...GX.filter((VV => !0 === VV.nuclear)), ...Object.values(EX).flat()]);

    function JX(VV) {
      return null === VV.inputSlot && void 0 === VV.inputSlots && void 0 === VV.powerMade && void 0 === VV.fluidMade && !VV.treeCutter && void 0 === VV.table
    }

    function NX(VV) {
      return !0 === VV.treeCutter
    }
    const RX = ["Voltite Cell"];

    function MX(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = VV.fuels) || void 0 === PV ? void 0 : PV.some((VV => RX.includes(VV)))) && void 0 !== XV && XV
    }
    const AX = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(qV.gd.map((VV => [VV, 8e3]))),
        ...Object.fromEntries(qV.Rd.map((VV => [VV, 2e3]))),
        "Voltite Cell": 12e4
      },
      yX = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      xX = {
        "Uranium Deposit": 4e3
      };

    function HX(VV) {
      var XV;
      return null !== (XV = Object.keys(yX).find((XV => yX[XV] === VV))) && void 0 !== XV ? XV : null
    }

    function mX(VV) {
      return nX.includes(VV)
    }

    function VP(VV) {
      return !0 !== VV.nuclear || SV()
    }
    var XP = PV(396);
    var PP = PV(11119),
      tP = PV(11069),
      pP = PV(11123),
      fP = PV(11117);
    const IP = "Reactor Controller",
      SP = "Reactor Port",
      gP = "Battery Cell",
      jP = ["fuel", "water", "waste"],
      ZP = {
        fuel: SP,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      cP = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      bP = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      kP = "Reactor Frame",
      LP = "Reactor Glass",
      TP = {
        edge: [kP],
        cap: [LP, SP],
        wall: [LP, SP],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [IP]
      },
      wP = {
        edge: [gP],
        cap: [gP],
        wall: [gP],
        inside: [gP],
        ctrl: [gP]
      },
      nP = ["edge", "cap", "wall", "inside"],
      eP = ["Reactor Slag"];

    function sP(VV) {
      return eP.includes(YP(VV))
    }

    function YP(VV) {
      const XV = VV.indexOf("|");
      return XV < 0 ? VV : VV.slice(0, XV)
    }

    function UP(VV) {
      return YP(VV) === IP ? "reactor" : null
    }

    function CP(VV) {
      return YP(VV) !== SP ? null : VV.endsWith("|Water") ? "water" : VV.endsWith("|Waste") ? "waste" : "fuel"
    }

    function lP(VV) {
      const XV = CP(VV);
      return null === XV ? null : FP(ZP[jP[(jP.indexOf(XV) + 1) % jP.length]], function(VV) {
        return VV.includes(EP)
      }(VV))
    }
    const EP = "|meta|rot1|Formed",
      OP = new Set([kP, LP, SP]);

    function FP(VV, XV) {
      var PV;
      const tV = YP(VV);
      if (!OP.has(tV)) return VV;
      if (tV !== SP) return XV ? tV + EP : tV;
      const pV = null !== (PV = CP(VV)) && void 0 !== PV ? PV : "fuel";
      return XV ? "fuel" === pV ? tV + EP : `${tV}${EP}|${"water"===pV?"Water":"Waste"}` : ZP[pV]
    }

    function KP(VV, XV) {
      const PV = RP(VV, XV);
      if ("Air" === PV) return !1;
      const tV = "reactor" === VV ? TP : wP;
      return nP.some((VV => tV[VV].includes(PV))) || "reactor" === VV && eP.includes(PV)
    }

    function rP(VV) {
      return bP[VV]
    }

    function WP(VV) {
      var XV;
      return null !== (XV = cP[VV]) && void 0 !== XV ? XV : cP[1]
    }

    function dP(VV) {
      const [XV, , PV] = WP(VV);
      return [PV, 0, -XV]
    }

    function aP(VV, XV, PV, tV, pV, fV) {
      return {
        ctrl: [VV[0], VV[1], VV[2]],
        rot: cP[XV] ? XV : 1,
        w: PV,
        h: tV,
        d: pV,
        cu: fV[0],
        cv: fV[1]
      }
    }

    function iP(VV, XV) {
      return "reactor" === VV ? [Math.floor((XV - 1) / 2), 0] : [0, 0]
    }

    function zP(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.rot;
      if (PV === VV.w && tV === VV.h && pV === VV.d && fV === VV.rot) return VV;
      const [IV] = iP(XV, VV.w);
      if (VV.cu === IV && VV.cv <= 1) return aP(VV.ctrl, fV, PV, tV, pV, iP(XV, PV));
      const SV = (VV, XV) => Math.max(1, Math.min(XV, VV));
      return aP(VV.ctrl, fV, PV, tV, pV, [SV(VV.cu, PV - 2), 0 === VV.cv ? 0 : SV(VV.cv, tV - 2)])
    }
    const uP = 11,
      vP = 2 * uP + 1;
    new Uint8Array(vP * vP * vP);

    function DP(VV) {
      return VV.w * VV.h * VV.d
    }

    function BP(VV) {
      const XV = dP(VV.rot);
      return [VV.ctrl[0] - XV[0] * VV.cu, VV.ctrl[1] - VV.cv, VV.ctrl[2] - XV[2] * VV.cu]
    }

    function QP(VV) {
      return VV.cv * VV.d * VV.w + VV.cu
    }

    function oP(VV, XV) {
      const PV = XV % VV.w,
        tV = Math.floor(XV / VV.w) % VV.d;
      return [PV, Math.floor(XV / (VV.w * VV.d)), tV]
    }

    function hP(VV, XV) {
      const [PV, tV, pV] = oP(VV, XV), fV = BP(VV), IV = WP(VV.rot), SV = dP(VV.rot);
      return [fV[0] + SV[0] * PV - IV[0] * pV, fV[1] + tV, fV[2] + SV[2] * PV - IV[2] * pV]
    }

    function qP(VV, XV) {
      const PV = BP(VV),
        tV = WP(VV.rot),
        pV = dP(VV.rot),
        fV = XV[0] - PV[0],
        IV = XV[2] - PV[2],
        SV = fV * pV[0] + IV * pV[2],
        gV = -(fV * tV[0] + IV * tV[2]),
        jV = XV[1] - PV[1];
      return SV < 0 || SV >= VV.w || jV < 0 || jV >= VV.h || gV < 0 || gV >= VV.d ? -1 : (jV * VV.d + gV) * VV.w + SV
    }

    function GP(VV, XV) {
      if (XV === QP(VV)) return "ctrl";
      const [PV, tV, pV] = oP(VV, XV), fV = 0 === tV || tV === VV.h - 1, IV = Number(0 === PV || PV === VV.w - 1) + Number(fV) + Number(0 === pV || pV === VV.d - 1);
      return IV >= 2 ? "edge" : 1 === IV ? fV ? "cap" : "wall" : "inside"
    }

    function JP(VV, XV) {
      const [PV, tV, pV] = oP(VV, XV);
      return 0 === PV || PV === VV.w - 1 || 0 === tV || tV === VV.h - 1 || 0 === pV || pV === VV.d - 1 ? -1 : ((tV - 1) * (VV.d - 2) + (pV - 1)) * (VV.w - 2) + (PV - 1)
    }

    function NP(VV, XV) {
      const PV = VV.w - 2,
        tV = VV.d - 2,
        pV = XV % PV + 1,
        fV = Math.floor(XV / PV) % tV + 1;
      return ((Math.floor(XV / (PV * tV)) + 1) * VV.d + fV) * VV.w + pV
    }

    function RP(VV, XV) {
      const PV = YP(XV);
      return "reactor" === VV && PV === IP ? kP : PV
    }

    function MP(VV, XV, PV) {
      const tV = "ctrl" === XV ? YP(PV) : RP(VV, PV);
      return ("reactor" === VV ? TP : wP)[XV].includes(tV) ? "ok" : "Air" === tV ? "missing" : KP(VV, PV) ? "wrong" : "blocked"
    }

    function AP(VV, XV) {
      return "battery" === VV ? gP : "inside" === XV ? null : function(VV, XV) {
        if ("inside" === XV || "ctrl" === XV || "battery" === VV) return null;
        return "edge" === XV ? kP : LP
      }(VV, XV)
    }
    const yP = {
        LASER_DRAW: 5e3,
        FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
        NOVA_FOCUS: 48e4,
        NOVA_SA: 16,
        NOVA_GD: 4,
        SA_CAP: 128,
        GD_CAP: 32,
        OUT_CAP: 16,
        MIN_SPOTS: 2,
        LASER_D: 3,
        RESERVE_MIN: 8e3,
        RESERVE_CAP_SHARE: .5,
        SHORT_BACKOFF_MS: 5e3,
        BEAM_OFF_MS: 7e3,
        HIT_MS: 250,
        HIT_HP: 10,
        WARN_CLEAR_MS: 1e4,
        GHOST_REACH: 12,
        MAX_PER_ISLAND: 8
      },
      xP = "Collider",
      HP = "Laser",
      mP = "Star Alloy",
      Vt = "Glow Dust",
      Xt = [xP, "_Collider Focus"];

    function Pt(VV) {
      return Xt.indexOf(YP(VV))
    }

    function tt(VV) {
      return YP(VV) === HP
    }

    function pt(VV) {
      return [
        [VV[0], VV[1], VV[2]],
        [VV[0], VV[1] + 1, VV[2]]
      ]
    }
    const ft = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function It(VV, XV, PV) {
      const tV = ft[XV];
      return [VV[0] + tV[0] * PV, VV[1], VV[2] + tV[2] * PV]
    }

    function St(VV, XV) {
      if (XV[1] !== VV[1]) return null;
      const PV = XV[0] - VV[0],
        tV = XV[2] - VV[2];
      if (0 !== PV === (0 !== tV)) return null;
      const pV = Math.abs(PV + tV);
      if (pV > yP.LASER_D) return null;
      return {
        dir: tV < 0 ? 0 : PV > 0 ? 1 : tV > 0 ? 2 : 3,
        FI: pV
      }
    }

    function gt(VV, XV, PV) {
      const tV = XV => Math.abs(VV[0] - XV[0]) <= 1 && Math.abs(VV[1] - XV[1]) <= 1;
      return tV(XV) || tV(PV)
    }

    function jt(VV, XV) {
      return function(VV, XV, PV, tV) {
        return [0, 1, 2, 3].map((pV => {
          for (let fV = 1; fV <= yP.LASER_D; fV++) {
            const IV = It(VV, pV, fV);
            if (gt([IV[0], IV[2]], XV, PV) || !tV(IV)) return !1
          }
          return !0
        }))
      }(pt(VV)[1], XV.spawnXZ, XV.coreXZ, (VV => VV[1] >= PP.x && VV[1] < PP.x + PP.A && VV[0] >= XV.minXZ[0] && VV[0] <= XV.maxXZ[0] && VV[2] >= XV.minXZ[1] && VV[2] <= XV.maxXZ[1]))
    }
    const Zt = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function ct(VV) {
      return Math.max(48 + 16 * VV, nV(VV).machineAllowance)
    }
    const bt = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function kt(VV) {
      const XV = VV.split("|")[0];
      return bt.includes(XV) ? "Solar Panel" : XV === pP.d ? "Fluid Pipe" : Pt(XV) >= 0 ? "Collider" : (PV = XV, Zt.includes(PV) ? XV : null);
      var PV
    }
    const Lt = "buildAFactory2Game:solarPanelDescription";
    const Tt = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function wt(VV, XV) {
      var PV;
      return null !== (PV = Tt.find((PV => {
        var tV;
        return (null !== (tV = VV.level(PV)) && void 0 !== tV ? tV : 0) >= XV
      }))) && void 0 !== PV ? PV : null
    }
    const nt = "buildAFactory2Game:";
    let et = null;
    const st = {
        Workbench: "lookWorkbench",
        Furnace: "lookFurnace",
        Chest: "lookChest",
        Stone: "lookStone",
        "Messy Stone": "lookMessyStone",
        Gravel: "lookGravel",
        Sand: "lookSand",
        "Tilled Soil": "lookTilledSoil",
        "Fertilised Soil": "lookFertilisedSoil",
        "Wheat Seeds": "lookWheatGrowing",
        Wheat: "lookWheatRipe",
        "Loot Chest": "lookRuinChest"
      },
      Yt = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Ut = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Ct = {
        "Loot Chest": `${nt}lookRuinChestName`
      };

    function lt(VV, XV) {
      var PV, tV, pV;
      let fV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV;
      if ("Solar Panel" === kt(XV)) return {
        name: (0, qV.ef)(VV.displayName("Solar Panel")),
        detail: Lt,
        detailItem: null
      };
      const IV = XV.endsWith(" Ore"),
        gV = (et ??= new Set([...Object.keys((0, tP.f)()), ...Object.keys((0, pP.x)())].map((VV => VV.split("|")[0]))), et).has(XV),
        jV = IV || gV ? null : function(VV) {
          var XV;
          return VV.endsWith(" Log") && !VV.startsWith("Barkless ") ? "lookLog" : VV.endsWith(" Sapling") ? "lookSapling" : VV.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (XV = st[VV]) && void 0 !== XV ? XV : null
        }(XV);
      if (!VV.isBlock(XV) || !IV && !gV && null === jV) return null;
      const ZV = null !== (PV = Ct[XV]) && void 0 !== PV ? PV : (0, qV.fc)(XV, null !== (tV = VV.displayName(fV)) && void 0 !== tV ? tV : VV.displayName(XV));
      if (null !== jV) return {
        name: ZV,
        detail: `${nt}${jV}`,
        detailItem: null
      };
      const cV = null !== (pV = Yt[XV]) && void 0 !== pV ? pV : SV() ? Ut[XV] : void 0;
      if (gV && void 0 !== cV) return {
        name: ZV,
        detail: `${nt}${cV}`,
        detailItem: null
      };
      const bV = yX[XV];
      if (void 0 !== bV) return {
        name: ZV,
        detail: `${nt}lookDeposit`,
        detailItem: (0, qV.fc)(bV, VV.displayName(bV))
      };
      const kV = VV.harvestLevel(XV);
      if (IV && "rock" === VV.harvestType(XV) && 0 !== kV) {
        const XV = wt(VV, null !== kV && void 0 !== kV ? kV : 0);
        if (XV === Tt[0]) return {
          name: ZV,
          detail: `${nt}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== XV) return {
          name: ZV,
          detail: `${nt}lookPickaxe`,
          detailItem: (0, qV.fc)(XV, VV.displayName(XV))
        }
      }
      return {
        name: ZV,
        detail: (0, qV.ef)(VV.description(XV)),
        detailItem: null
      }
    }

    function Et(VV) {
      return VV < PP.x - 24
    }
    const Ot = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ft = "Wrench",
      Kt = "Nova Wrench";

    function rt(VV) {
      return VV === Ft || VV === Kt
    }
    const Wt = [...PP.T, "Belt Lift", "Belt Drop"];
    const dt = ["Belt Lift", "Belt Drop"],
      it = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function zt(VV) {
      return VV.split("|")[0]
    }

    function ut(VV) {
      const XV = /\|rot(\d)/.exec(VV);
      return XV ? Number(XV[1]) : 1
    }

    function vt(VV) {
      return VV % 4 + 1
    }

    function Dt(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === XV && "" === PV ? VV : `${VV}|meta|rot${XV}${PV}`
    }

    function Bt(VV) {
      return zt(VV) === PP.I ? (0, PP.cb)(VV) ? "gateRight" : "gateLeft" : (0, PP.jb)(VV)
    }

    function Qt(VV) {
      const XV = zt(VV),
        PV = ut(VV);
      if (PP.T.includes(XV)) return (0, PP.X)(XV, vt(PV), null);
      if (XV === PP.m) return (0, PP.qb)(vt(PV), (0, PP.fb)(VV));
      if (XV === PP.J) {
        const tV = it[(0, PP.jb)(VV)];
        return null === tV ? Dt(XV, vt(PV)) : Dt(XV, PV, PP.N[tV])
      }
      return XV === PP.I ? (0, PP.cb)(VV) ? Dt(XV, vt(PV)) : Dt(XV, PV, PP.u) : fP.e.includes(XV) && !dt.includes(XV) || mX(XV) ? Dt(XV, vt(PV)) : null
    }

    function ot(VV) {
      return fP.e.includes(VV) || mX(VV) || null !== kt(VV)
    }

    function ht(VV) {
      return "Solar Panel" === kt(VV)
    }
    const qt = "buildAFactory2Game:",
      Gt = {
        leftFront: `${qt}lookSplitDetail_leftFront`,
        frontRight: `${qt}lookSplitDetail_frontRight`,
        gateRight: `${qt}lookGateDetail_gateRight`
      };

    function Jt(VV, XV) {
      var PV;
      let tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pV = Bt(VV),
        fV = null === pV ? null : `${qt}${pV.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${pV}`,
        IV = null === pV ? null : null !== (PV = Gt[pV]) && void 0 !== PV ? PV : null;
      if (rt(XV) && tV) {
        const PV = zt(VV);
        return XV === Kt && SV() && function(VV) {
          return Wt.includes(zt(VV))
        }(VV) ? {
          mode: fV,
          detail: IV,
          next: `${qt}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: fV,
          detail: IV,
          next: ot(PV) && !ht(PV) ? `${qt}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const gV = rt(XV) ? Qt(VV) : null;
      if (null === gV) return {
        mode: fV,
        detail: IV,
        next: null,
        nextState: null
      };
      const jV = Bt(gV);
      return null === jV || ut(gV) !== ut(VV) ? {
        mode: fV,
        detail: IV,
        next: `${qt}lookWrenchTurn`,
        nextState: null
      } : {
        mode: fV,
        detail: IV,
        next: `${qt}lookWrenchNext`,
        nextState: `${qt}lookWrenchState_${jV}`
      }
    }
    const Nt = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Rt = "Arc Caster",
      Mt = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      At = (Object.values(Mt), "Jet Chestplate"),
      yt = "Nova Jet Chestplate",
      xt = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ht = Object.values(xt);

    function mt(VV, XV, PV) {
      return Math.min(function(VV) {
        return SV() && cV(VV) >= 5 ? 20 : 10
      }(PV), Math.floor(function(VV, XV) {
        return Math.max(0, VV) + (SV() ? Math.max(0, XV) : 0)
      }(VV, XV) / 5))
    }

    function Vp(VV, XV, PV) {
      const tV = mt(XV, PV, VV),
        pV = cV(VV),
        fV = (pV >= 3 ? 55 : pV >= 1 ? 50 : VV >= 8 ? 45 : 30) + tV,
        IV = Math.max(100 + tV, 2 * fV);
      return {
        arcDamage: fV,
        arcPierce: VV >= 7 ? 2 : 1,
        arcChain: VV >= 10,
        barrierMax: (pV >= 4 ? 100 : pV >= 2 ? 90 : VV >= 9 ? 80 : VV >= 6 ? 60 : 40) + 5 * tV,
        barrierRegenPerS: pV >= 5 ? 20 : VV >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * tV,
        novaShieldRegenPerS: 32,
        bladeDamage: IV,
        bladePunch: Math.round(.5 * IV),
        forgeRank: tV
      }
    }
    const Xp = {
      6: "gearPerkStage1",
      7: "gearPerkStage2",
      8: "gearPerkStage3",
      9: "gearPerkStage4",
      10: "gearPerkStage5",
      11: "gearPerkAtomic1",
      12: "gearPerkAtomic2",
      13: "gearPerkAtomic3",
      14: "gearPerkAtomic4",
      15: "gearPerkAtomic5"
    };
    var Pp = PV(39691),
      tp = PV(3759),
      pp = PV(3750),
      fp = PV(24),
      Ip = PV(1949),
      Sp = PV(1250),
      gp = PV.n(Sp);

    function jp(VV) {
      return !0 === VV.field
    }
    const Zp = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function cp(VV) {
      return Zp.has(VV) ? `buildAFactory2Game:itemPlural_${(0,qV.We)(VV)}` : null
    }
    var bp = PV(1338),
      kp = PV(1596),
      Lp = PV(2288),
      Tp = PV(2271),
      wp = PV(1675),
      np = PV(39687),
      ep = PV(32),
      sp = PV(39682),
      Yp = PV(41418);
    const Up = "baf2QuestView",
      Cp = "baf2PlayerY",
      lp = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Ep {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = VV, this.view = {
          name: null,
          rows: [],
          reward: null,
          goal: null,
          pulse: 0,
          itemNames: {},
          side: null,
          sideCameUpAt: 0,
          tier: null,
          core: null,
          chapters: null,
          also: [],
          depth: null,
          tutorial: "on",
          tutorialKnown: !1
        }, this.pickedTutorial = null, this.pickSeq = 0, this.serverTutorial = "on", this.pickTimer = null, this.clearTimer = null, this.sidesSeen = new Set, this.playerY = null
      }
      get() {
        return this.view
      }
      set(VV, XV) {
        var PV, tV, pV, fV, IV, SV, gV, jV;
        const ZV = JSON.stringify(VV.baf2QuestName) === JSON.stringify(this.view.name),
          cV = new Set(this.view.rows.filter((VV => VV.done)).map((VV => VV.id))),
          bV = new Set(this.view.rows.filter((VV => VV.justFinished)).map((VV => VV.id))),
          kV = VV.baf2QuestSide,
          LV = null !== kV && !0 === VV.baf2QuestSideFocus;
        let TV = !1,
          wV = 0;
        const nV = VV.baf2QuestSteps.map((VV => {
            const XV = ip(VV, lp.has(VV[0]) ? VV[0] : "" + wV++),
              PV = ZV && XV.done && !cV.has(XV.id);
            return XV.justFinished = PV || ZV && XV.done && bV.has(XV.id), TV ||= PV, XV
          })),
          eV = ap(nV);
        eV >= 0 && !LV && (nV[eV].current = !0);
        const sV = !ZV && null !== VV.baf2QuestName,
          YV = JSON.stringify(kV && [kV[0], kV[1]]),
          UV = YV === JSON.stringify(null !== (PV = null === (tV = this.view.side) || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null),
          CV = null !== kV && !this.sidesSeen.has(YV);
        CV && this.sidesSeen.add(YV), this.serverTutorial = null !== (pV = VV.baf2QuestTutorial) && void 0 !== pV ? pV : "on", (null !== (fV = VV.baf2QuestTutorialSeq) && void 0 !== fV ? fV : 0) >= this.pickSeq && this.endPick();
        const lV = !ZV || !UV || VV.baf2QuestTier !== this.view.tier;
        this.view = {
          name: VV.baf2QuestName,
          rows: nV,
          reward: VV.baf2QuestReward,
          goal: VV.baf2QuestGoal,
          pulse: this.view.pulse + (TV || sV ? 1 : 0),
          itemNames: XV,
          side: kV && {
            name: [kV[0], kV[1]],
            row: {
              ...ip(kV[2], "side"),
              current: LV
            },
            goal: null !== (IV = kV[3]) && void 0 !== IV ? IV : null
          },
          sideCameUpAt: CV ? Date.now() : this.view.sideCameUpAt,
          tier: VV.baf2QuestTier,
          core: VV.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (SV = VV.baf2QuestAlso) && void 0 !== SV ? SV : [],
          depth: null !== (gV = VV.baf2QuestDepth) && void 0 !== gV ? gV : null,
          tutorial: null !== (jV = this.pickedTutorial) && void 0 !== jV ? jV : this.serverTutorial,
          tutorialKnown: !0
        }, this.mZ(), TV && this.scheduleClear(), lV && this.requestBook()
      }
      setTutorial(VV) {
        return this.endPick(), this.pickedTutorial = VV, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.mZ()
        }), Yp.b), this.view = {
          ...this.view,
          tutorial: VV
        }, this.mZ(), this.pickSeq
      }
      onPlayerY(VV) {
        const XV = Math.floor(VV);
        XV !== this.playerY && (this.playerY = XV, this.view.depth && ep.j.mZ(Cp, XV))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(VV) {
        this.view = {
          ...this.view,
          chapters: VV.baf2BookChapters
        }, this.mZ()
      }
      dispose() {
        this.stopClear(), this.endPick()
      }
      endPick() {
        this.pickedTutorial = null, null !== this.pickTimer && (clearTimeout(this.pickTimer), this.pickTimer = null)
      }
      stopClear() {
        null !== this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null)
      }
      scheduleClear() {
        this.stopClear(), this.clearTimer = setTimeout((() => {
          this.clearTimer = null, this.view = {
            ...this.view,
            rows: this.view.rows.map((VV => VV.justFinished ? {
              ...VV,
              justFinished: !1
            } : VV))
          }, this.mZ()
        }), 2400)
      }
      mZ() {
        ep.j.mZ(Up, this.view, !0)
      }
    }

    function Op(VV, XV) {
      return VV.sideCameUpAt > 0 && XV - VV.sideCameUpAt < 2400
    }

    function Fp(VV) {
      return (null === VV.name || Kp(VV)) && null === VV.side && null !== VV.chapters
    }

    function Kp(VV) {
      var XV;
      return "quest_forgeOngoing" === (null === (XV = VV.name) || void 0 === XV ? void 0 : XV[0])
    }

    function rp(VV) {
      return VV.filter((VV => !lp.has(VV.key)))
    }

    function Wp(VV) {
      return VV.key.startsWith("stepCraft")
    }

    function dp(VV, XV) {
      const PV = new Set,
        tV = VV.side ? [...VV.rows, VV.side.row] : VV.rows;
      for (const fV of tV)
        if (!fV.done) {
          !fV.item || XV && !Wp(fV) || PV.add(fV.item);
          for (const [VV, XV, tV] of null !== (pV = fV.chips) && void 0 !== pV ? pV : []) {
            var pV;
            XV < tV && PV.add(VV)
          }
        } return PV
    }

    function ap(VV) {
      const XV = VV.findIndex((VV => !VV.done && !VV.away));
      return XV >= 0 ? XV : VV.findIndex((VV => !VV.done))
    }

    function ip(VV, XV) {
      let [PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV] = VV;
      return {
        id: XV,
        key: PV,
        params: tV,
        item: pV,
        amount: fV,
        total: IV,
        done: SV,
        chips: null !== gV && void 0 !== gV ? gV : null,
        current: !1,
        away: !0 === jV,
        madeFor: null !== ZV && void 0 !== ZV ? ZV : [],
        also: null !== cV && void 0 !== cV ? cV : [],
        justFinished: !1
      }
    }
    const zp = "baf2QuestItems",
      vp = new Set;
    let Dp = new Set,
      Bp = null;

    function Qp(VV) {
      const XV = WV(VV.tutorial),
        PV = XV ? dp(VV, !0) : vp;
      "inventory" === fp.b.get("openInGameMenuName") ? (Bp = null, (0, sp.x)(PV)) : Bp = PV;
      const tV = XV ? dp(VV, !1) : vp;
      (0, np.b)(tV, Dp) || (Dp = tV, ep.j.mZ(zp, Dp))
    }

    function op() {
      return (0, wp.e)(zp, (() => Dp))
    }
    var hp = PV(41423);
    const qp = [{
      item: "Relay Coil",
      amount: 1,
      weight: 25,
      fromTier: 1,
      untilTier: 2,
      prize: !0
    }, {
      item: "Iron Bar",
      amount: 4,
      weight: 12,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Bar",
      amount: 4,
      weight: 14,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Wire",
      amount: 6,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Iron Plate",
      amount: 3,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Gold Bar",
      amount: 2,
      weight: 10,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Motor",
      amount: 1,
      weight: 8,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Deposit Seed (Copper)",
      amount: 1,
      weight: 4,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 6
      },
      prize: !0
    }, {
      item: "Steel Bar",
      amount: 2,
      weight: 2,
      fromTier: 3
    }, {
      item: "Logic Board",
      amount: 1,
      weight: 6,
      fromTier: 3
    }, {
      item: "Raw Voltite",
      amount: 2,
      weight: 10,
      fromTier: 3,
      later: {
        tier: 4,
        weight: 3
      }
    }, {
      item: "Machine Hull",
      amount: 1,
      weight: 4,
      fromTier: 3
    }, {
      item: "Diamond",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Gold)",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Voltite)",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Voltite Cell",
      amount: 1,
      weight: 4,
      fromTier: 4
    }, {
      item: "Dusk Moss",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Moonstone",
      amount: 1,
      weight: 12,
      fromTier: 4,
      later: {
        tier: 5,
        weight: 6
      },
      prize: !0
    }, {
      item: "Comet Shard",
      amount: 2,
      weight: 12,
      fromTier: 5,
      prize: !0
    }];

    function Gp(VV, XV) {
      return [`Deposit Seed (${VV})`, {
        item: yX[`${VV} Deposit`],
        amount: XV
      }]
    }
    const Jp = Object.fromEntries([Gp("Coal", 8), Gp("Iron", 8), Gp("Copper", 8), Gp("Gold", 6), Gp("Voltite", 4), Gp("Uranium", 4)]),
      Np = "Relay Coil",
      Rp = new Map;

    function Mp(VV) {
      let XV = Rp.get(VV);
      if (!XV) {
        const PV = Math.max(1, VV);
        XV = qp.filter((VV => {
          var XV;
          return PV >= VV.fromTier && PV <= (null !== (XV = VV.untilTier) && void 0 !== XV ? XV : 1 / 0)
        })).map((VV => VV.later && PV >= VV.later.tier ? {
          ...VV,
          weight: VV.later.weight
        } : VV)), Rp.set(VV, XV)
      }
      return XV
    }

    function Ap(VV) {
      return Mp(VV).some((VV => {
        let {
          item: XV
        } = VV;
        return XV === Np
      }))
    }

    function yp(VV) {
      return VV.startsWith("Deposit Seed (")
    }

    function xp(VV, XV) {
      const PV = Mp(VV);
      return XV ? PV.filter((VV => XV(VV.item))) : PV
    }

    function Hp(VV) {
      return VV.reduce(((VV, XV) => VV + XV.weight), 0)
    }

    function mp(VV, XV) {
      const PV = xp(VV, XV),
        tV = Hp(PV);
      return PV.map((VV => ({
        find: VV,
        chance: VV.weight / tV
      })))
    }
    const Vf = 6e4,
      Xf = new Intl.NumberFormat("en-US");

    function Pf(VV, XV) {
      const PV = VV >= 10 ? Math.round(VV) : Math.round(10 * VV) / 10;
      return 0 === PV ? "0" : `${XV}${Xf.format(PV)}`
    }

    function tf(VV) {
      return VV < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Xf.format(VV) : VV < 1e6 ? `${VV<1e5?Math.floor(VV/100)/10:Math.floor(VV/1e3)}k` : Math.floor(VV / 1e5) / 10 + "M"
    }

    function pf(VV) {
      return VV < 0 ? "\u2212" + -VV : String(VV)
    }

    function ff(VV, XV) {
      const PV = Math.max(1, Math.round(XV));
      if (PV < 60) return VV("buildAFactory2Game:durationSeconds", {
        seconds: String(PV)
      });
      const tV = Math.round(PV / 60);
      if (tV < 60) return VV("buildAFactory2Game:durationMinutes", {
        minutes: String(tV)
      });
      const pV = String(Math.floor(tV / 60));
      return tV % 60 === 0 ? VV("buildAFactory2Game:durationWholeHours", {
        hours: pV
      }) : VV("buildAFactory2Game:durationHours", {
        hours: pV,
        minutes: String(tV % 60)
      })
    }
    var If = PV(41432),
      Sf = PV(1452);

    function gf(VV, XV) {
      return null !== VV && VV > XV + 1
    }

    function jf(VV) {
      const XV = 100 * VV;
      return String(XV <= 0 || XV >= 1 ? Math.round(XV) : Math.max(.1, Math.round(10 * XV) / 10))
    }

    function Zf(VV) {
      let {
        item: XV,
        amount: PV
      } = VV;
      return (0, Sf.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), PV > 1 && (0, Sf.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", PV]
        })]
      })
    }

    function bf(VV) {
      let {
        label: XV,
        names: PV
      } = VV;
      const [pV, fV] = (0, tV.useState)(!1), IV = PV.join(" / ");
      return (0, Sf.jsxs)(Sf.Fragment, {
        children: [(0, Sf.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: IV,
          "aria-expanded": pV,
          onClick: () => {
            fV(!pV)
          },
          children: XV
        }), pV && (0, Sf.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: IV
        })]
      })
    }

    function kf(VV) {
      let {
        tier: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), {
        key: tV,
        params: pV
      } = kV(XV, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), fV = PV(`buildAFactory2Game:${tV}`, pV);
      return (0, Sf.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Sf.jsx)(kp.e, {
          name: "lock"
        }), fV]
      })
    }
    const Lf = (0, tV.createContext)(null);

    function Tf() {
      const {
        t: VV
      } = (0, bp.F)(), XV = (0, tV.useContext)(Lf);
      return (0, tV.useEffect)((() => null === XV || void 0 === XV ? void 0 : XV()), [XV]), (0, Sf.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: VV("buildAFactory2Game:recipeForQuest"),
        "aria-label": VV("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function wf(VV) {
      let {
        title: XV,
        count: PV,
        children: pV,
        startOpen: fV = !0
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), [SV, gV] = (0, tV.useState)((() => fV && !(0, If.d)())), [jV, ZV] = (0, tV.useState)(0), cV = (0, tV.useCallback)((() => (ZV((VV => VV + 1)), () => {
        ZV((VV => VV - 1))
      })), []);
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2Recipes", {
          Open: SV
        }),
        children: [(0, Sf.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            gV(!SV)
          },
          "aria-expanded": SV,
          children: [IV("buildAFactory2Game:recipesToggle", {
            title: XV,
            count: String(PV)
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: SV ? "\u25be" : "\u25b8"
          })]
        }), SV && (0, Sf.jsxs)(Lf.Provider, {
          value: cV,
          children: [(0, Sf.jsx)("ul", {
            className: "Baf2RecipeList",
            children: pV
          }), jV > 0 && (0, Sf.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Sf.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), IV("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const nf = "buildAFactory2Game:",
      ef = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const sf = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Yf = {
        "Uranium Grit": fV,
        "Raw Uranium": fV
      };

    function Uf(VV) {
      var XV;
      return null !== (XV = Yf[VV]) && void 0 !== XV ? XV : Math.max(tX(VV), sf[VV] ? tX(sf[VV]) : 1, function(VV) {
        const XV = pV.findIndex((XV => XV.cost.some((XV => XV.item === VV))));
        return XV > fV ? XV : 1
      }(VV))
    }

    function Cf(VV, XV) {
      return lf(XV) ? Uf(XV) : function(VV) {
        if (ef.has(VV)) return 1;
        const XV = pV.findIndex((XV => XV.newDeposits.some((XV => {
          let {
            block: PV
          } = XV;
          return PV === VV
        }))));
        return XV < 0 ? 1 : XV + 1
      }(VV)
    }

    function lf(VV) {
      return VV in Yf || cV(Uf(VV)) > 0
    }

    function Ef(VV, XV) {
      return oX(VV, {
        coupled: !1,
        taught: null,
        atomic: SV() && XV >= 11
      }).recipes
    }

    function Of(VV, XV) {
      const PV = bV(VV, XV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cV(VV) > 0);
      return "open" === PV || "locked" === PV
    }

    function Ff(VV, XV) {
      return VV.map(((VV, PV) => ({
        value: VV,
        idx: PV,
        tier: XV(VV)
      }))).sort(((VV, XV) => VV.tier - XV.tier || VV.idx - XV.idx)).map((VV => {
        let {
          value: XV
        } = VV;
        return XV
      }))
    }

    function Kf(VV, XV, PV) {
      const tV = bV(VV, XV);
      if ("hidden" === tV || "open" === tV) return null;
      if ("teaser" === tV) return {
        tag: {
          translationKey: `${nf}${PV?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${nf}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const pV = kV(VV, {
          tier: PV ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        fV = kV(VV, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${nf}${pV.key}`,
          params: pV.params
        },
        reason: {
          translationKey: `${nf}${fV.key}`,
          params: fV.params
        }
      }
    }

    function rf(VV) {
      return !yp(VV)
    }

    function Wf(VV) {
      let {
        seconds: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)();
      return (0, Sf.jsx)(wf, {
        title: PV("buildAFactory2Game:recipesCuts", {
          seconds: XV
        }),
        count: 1,
        children: (0, Sf.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Sf.jsx)(Zf, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Sf.jsx)(Zf, {
            item: "Maple Log",
            amount: 1
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipeName",
            children: PV("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function df(VV) {
      let {
        fertilised: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)();
      return (0, Sf.jsxs)(wf, {
        title: PV("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Sf.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Sf.jsx)(Zf, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Sf.jsx)(Zf, {
            item: "Wheat",
            amount: 1
          }), (0, Sf.jsx)(Zf, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipeName",
            children: PV("buildAFactory2Game:recipeField")
          })]
        }), (0, Sf.jsxs)("li", {
          className: gp()("Baf2Recipe", {
            InUse: XV
          }),
          children: [(0, Sf.jsx)(Zf, {
            item: "Fertiliser",
            amount: 1
          }), (0, Sf.jsx)("span", {
            className: "Baf2RecipeName",
            children: PV("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function af(VV) {
      let {
        tier: XV,
        seconds: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = function(VV) {
        return VV >= 5 ? kX : bX
      }(XV);
      return (0, Sf.jsx)(wf, {
        title: tV("buildAFactory2Game:recipesBringsUp", {
          seconds: PV
        }),
        count: pV.length,
        children: pV.map((VV => {
          let {
            item: XV,
            chance: PV
          } = VV;
          return (0, Sf.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Sf.jsx)(Zf, {
              item: XV,
              amount: 1
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(tV, XV)
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: tV("buildAFactory2Game:recipeChance", {
                percent: jf(PV)
              })
            })]
          }, XV)
        }))
      })
    }

    function zf(VV) {
      let {
        tier: XV,
        seconds: PV,
        noSeeds: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), fV = op(), IV = mp(XV, tV ? rf : void 0), SV = tV && mp(XV).length > IV.length, gV = Ap(XV);
      return (0, Sf.jsxs)(wf, {
        title: pV("buildAFactory2Game:recipesRecycles", {
          seconds: PV
        }),
        count: IV.length,
        children: [IV.map((VV => {
          let {
            find: XV,
            chance: PV
          } = VV;
          return (0, Sf.jsxs)("li", {
            className: "Baf2Recipe",
            children: [fV.has(XV.item) && (0, Sf.jsx)(Tf, {}), (0, Sf.jsx)(Zf, {
              item: XV.item,
              amount: XV.amount
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(pV, XV.item)
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: pV("buildAFactory2Game:recipeChance", {
                percent: jf(PV)
              })
            })]
          }, XV.item)
        })), SV && (0, Sf.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Sf.jsx)("span", {
            className: "Baf2RecipeName",
            children: pV("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), gV && (0, Sf.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Sf.jsx)("span", {
            className: "Baf2RecipeName",
            children: pV("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function uf(VV) {
      let {
        tier: XV,
        seconds: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = Object.entries(Jp).filter((VV => {
        let [, {
          item: PV
        }] = VV;
        return Of(Uf(PV), XV, lf(PV))
      }));
      return (0, Sf.jsx)(wf, {
        title: tV("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: PV
        }),
        count: pV.length,
        children: pV.map((VV => {
          let [XV, {
            item: PV,
            amount: pV
          }] = VV;
          return (0, Sf.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Sf.jsx)(Zf, {
              item: XV,
              amount: 1
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Sf.jsx)(Zf, {
              item: PV,
              amount: pV
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(tV, PV)
            })]
          }, XV)
        }))
      })
    }

    function vf(VV) {
      let {
        tier: XV,
        seconds: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = op(), fV = Ff(Object.entries(yX).filter((VV => {
        let [PV, tV] = VV;
        return Of(Cf(PV, tV), XV, lf(tV))
      })), (VV => {
        let [XV, PV] = VV;
        return Cf(XV, PV)
      }));
      return (0, Sf.jsx)(wf, {
        title: tV("buildAFactory2Game:recipesDigs", {
          seconds: PV
        }),
        count: fV.length,
        children: fV.map((VV => {
          let [PV, fV] = VV;
          const IV = Cf(PV, fV),
            SV = IV > XV ? IV : null,
            gV = xX[PV],
            jV = null === SV && pV.has(fV);
          return (0, Sf.jsxs)("li", {
            className: gp()("Baf2Recipe", {
              Locked: null !== SV,
              Far: gf(SV, XV)
            }),
            children: [jV && (0, Sf.jsx)(Tf, {}), (0, Sf.jsx)(Zf, {
              item: PV,
              amount: 1
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Sf.jsx)(Zf, {
              item: fV,
              amount: 1
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(tV, fV)
            }), void 0 !== gV && (0, Sf.jsx)("span", {
              className: "Baf2RecipeMore",
              children: tV("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / gV)
              })
            }), null !== SV && (0, Sf.jsx)(kf, {
              tier: SV
            })]
          }, PV)
        }))
      })
    }

    function Df(VV) {
      var XV;
      let {
        def: PV,
        seconds: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)();
      return (0, Sf.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Sf.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (XV = PV.fuels) && void 0 !== XV ? XV : []).map((VV => (0, Sf.jsx)(Zf, {
            item: VV,
            amount: 1
          }, VV))), (0, Sf.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Sf.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Sf.jsx)(kp.e, {
              name: "bolt"
            }), pV("buildAFactory2Game:recipePower", {
              power: pX(PV.powerMade),
              seconds: tV
            })]
          })]
        })
      })
    }

    function Bf(VV) {
      let {
        def: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)();
      return (0, Sf.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Sf.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Sf.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Sf.jsx)(kp.e, {
              name: "bolt"
            }), PV("buildAFactory2Game:recipeMixer", {
              cryo: Pf((0, fX.A)(XV, XV.cryoMade), "")
            })]
          })
        })
      })
    }

    function Qf(VV) {
      let {
        def: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)();
      return (0, Sf.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Sf.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Sf.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Sf.jsx)(kp.e, {
              name: "bolt"
            }), PV("buildAFactory2Game:recipeCondenser", {
              power: Pf((0, fX.A)(XV, XV.powerPerOp), ""),
              water: Pf((0, fX.A)(XV, XV.fluidMade), "")
            })]
          })
        })
      })
    }

    function of(VV) {
      let {
        kind: XV,
        def: PV,
        input: tV,
        tier: pV,
        noSeeds: fV = !1
      } = VV;
      const IV = String(PV.opMs / 1e3);
      return NX(PV) ? (0, Sf.jsx)(Wf, {
        seconds: IV
      }) : PV.field ? (0, Sf.jsx)(df, {
        fertilised: null !== tV
      }) : PV.table ? (0, Sf.jsx)(af, {
        tier: pV,
        seconds: IV
      }) : PV.recycles ? (0, Sf.jsxs)(Sf.Fragment, {
        children: [(0, Sf.jsx)(zf, {
          tier: pV,
          seconds: IV,
          noSeeds: fV
        }), (0, Sf.jsx)(uf, {
          tier: pV,
          seconds: IV
        })]
      }) : JX(PV) ? (0, Sf.jsx)(vf, {
        tier: pV,
        seconds: IV
      }) : void 0 !== PV.fluidMade ? (0, Sf.jsx)(Qf, {
        def: PV
      }) : void 0 !== PV.cryoMade ? (0, Sf.jsx)(Bf, {
        def: PV
      }) : void 0 !== PV.powerMade ? (0, Sf.jsx)(Df, {
        def: PV,
        seconds: IV
      }) : (0, Sf.jsx)(hf, {
        kind: XV,
        input: tV,
        tier: pV,
        seconds: IV
      })
    }

    function hf(VV) {
      let {
        kind: XV,
        input: PV,
        tier: tV,
        seconds: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), IV = op(), SV = Ff(function(VV) {
        const XV = new Map;
        for (const pV of VV) {
          var PV, tV;
          const VV = [pV.output, pV.outputAmount, pV.inputAmount, null === (PV = pV.bonus) || void 0 === PV ? void 0 : PV.item, null === (tV = pV.bonus) || void 0 === tV ? void 0 : tV.chance].join("|"),
            fV = XV.get(VV);
          fV ? fV.inputs.push(pV.input) : XV.set(VV, {
            inputs: [pV.input],
            inputAmount: pV.inputAmount,
            output: pV.output,
            outputAmount: pV.outputAmount,
            bonus: pV.bonus
          })
        }
        return [...XV.values()]
      }(Ef(XV, tV).filter(VP)), (VV => Uf(VV.output))).filter((VV => Of(Uf(VV.output), tV, lf(VV.output))));
      return (0, Sf.jsx)(wf, {
        title: fV("buildAFactory2Game:recipesEach", {
          seconds: pV
        }),
        count: SV.length,
        children: SV.map((VV => {
          const XV = null !== PV && VV.inputs.includes(PV),
            pV = VV.inputs.length > 3 ? [XV ? PV : VV.inputs[0]] : VV.inputs,
            SV = Uf(VV.output) > tV ? Uf(VV.output) : null,
            gV = null === SV && IV.has(VV.output);
          return (0, Sf.jsxs)("li", {
            className: gp()("Baf2Recipe", {
              InUse: XV,
              Locked: null !== SV,
              Far: gf(SV, tV)
            }),
            children: [gV && (0, Sf.jsx)(Tf, {}), pV.map(((XV, PV) => (0, Sf.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [PV > 0 && (0, Sf.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Sf.jsx)(Zf, {
                item: XV,
                amount: VV.inputAmount
              })]
            }, XV))), pV.length < VV.inputs.length && (0, Sf.jsx)(bf, {
              label: fV("buildAFactory2Game:recipeMore", {
                count: String(VV.inputs.length - pV.length)
              }),
              names: VV.inputs.filter((VV => !pV.includes(VV))).map((VV => (0, hp.f)(fV, VV)))
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Sf.jsx)(Zf, {
              item: VV.output,
              amount: VV.outputAmount
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(fV, VV.output)
            }), VV.bonus && (0, Sf.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [fV("buildAFactory2Game:recipeBonus", {
                percent: jf(VV.bonus.chance)
              }), (0, Sf.jsx)(Zf, {
                item: VV.bonus.item,
                amount: 1
              })]
            }), null !== SV && (0, Sf.jsx)(kf, {
              tier: SV
            })]
          }, `${VV.output}|${VV.inputs[0]}`)
        }))
      })
    }

    function qf(VV) {
      let {
        taught: XV,
        tier: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = op(), fV = Ff(Object.values(BX), (VV => VV.tier)).filter((VV => Of(VV.tier, PV)));
      return (0, Sf.jsx)(wf, {
        title: tV("buildAFactory2Game:benchCanMake"),
        count: fV.length,
        startOpen: !1,
        children: fV.map((VV => {
          const fV = VV.tier > PV,
            IV = !fV && pV.has(VV.output);
          return (0, Sf.jsxs)("li", {
            className: gp()("Baf2Recipe", {
              InUse: VV.output === XV,
              Locked: fV,
              Far: gf(fV ? VV.tier : null, PV)
            }),
            children: [IV && (0, Sf.jsx)(Tf, {}), (0, Sf.jsx)(Zf, {
              item: VV.output,
              amount: VV.outputAmount
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(tV, VV.output)
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), VV.inputs.map((VV => (0, Sf.jsx)(Zf, {
              item: VV.item,
              amount: VV.amount
            }, VV.item))), fV && (0, Sf.jsx)(kf, {
              tier: VV.tier
            })]
          }, VV.output)
        }))
      })
    }
    var Gf, Jf, Nf, Rf, Mf;
    const Af = lX.Generator,
      yf = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      xf = 1e3 * (null !== (Gf = Af.powerMade) && void 0 !== Gf ? Gf : 0) / Af.opMs,
      Hf = Math.min(...(null !== (Jf = Af.fuels) && void 0 !== Jf ? Jf : []).map((VV => AX[VV]))) / 1e3,
      mf = lX["Volt Engine"],
      VI = 1e3 * (null !== (Nf = mf.powerMade) && void 0 !== Nf ? Nf : 0) / mf.opMs,
      XI = AX[null !== (Rf = null === (Mf = mf.fuels) || void 0 === Mf ? void 0 : Mf[0]) && void 0 !== Rf ? Rf : ""] / 1e3;

    function PI(VV) {
      let {
        item: XV,
        label: PV,
        value: tV,
        note: pV,
        dim: fV
      } = VV;
      return (0, Sf.jsxs)("li", {
        className: gp()("Baf2PowerRow", {
          Dim: fV
        }),
        children: [(0, Sf.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, Sf.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Sf.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: PV
          }), pV && (0, Sf.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: pV
          })]
        }), (0, Sf.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: tV
        })]
      })
    }

    function tI(VV, XV, PV, tV) {
      var pV;
      const fV = void 0 === tV ? lX[VV] : function(VV, XV) {
          if (null === XV) return VV;
          let PV = VX.get(XV);
          return PV || (PV = {
            ...VV,
            powerPerOp: mV(VV, XV),
            farmMob: XV
          }, VX.set(XV, PV)), PV
        }(lX[VV], tV),
        IV = XV && fV.couplable ? aX(fV, PV) : fV;
      return 1e3 * (null !== (pV = IV.powerPerOp) && void 0 !== pV ? pV : 0) / IV.opMs
    }

    function pI(VV) {
      var XV, PV, tV, pV, fV, IV, SV, gV;
      let {
        message: jV
      } = VV;
      const {
        t: ZV
      } = (0, bp.F)(), cV = (VV, XV) => ZV("buildAFactory2Game:powerPerSecond", {
        rate: Pf(VV, XV)
      }), [bV, kV] = jV.baf2PowerGenerators, LV = jV.baf2PowerGeneratorFuel, TV = jV.baf2PowerSunPanels, wV = null !== (XV = jV.baf2PowerSunShare) && void 0 !== XV ? XV : 1, nV = jV.baf2PowerVaults, eV = jV.baf2PowerUsers, [sV, YV] = null !== (PV = jV.baf2PowerEngines) && void 0 !== PV ? PV : [0, 0], UV = null !== (tV = jV.baf2PowerEngineCells) && void 0 !== tV ? tV : 0, CV = null !== (pV = jV.baf2PowerPads) && void 0 !== pV ? pV : 0, lV = null !== (fV = jV.baf2PowerCharge) && void 0 !== fV ? fV : 0, [EV, OV] = null !== (IV = jV.baf2PowerReactors) && void 0 !== IV ? IV : [0, 0], [FV, KV] = null !== (SV = jV.baf2PowerBatteries) && void 0 !== SV ? SV : [0, 0];
      let rV = ZV("buildAFactory2Game:powerEngineCells", {
        amount: String(UV)
      });
      UV > 0 && YV > 0 && (rV = ZV("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(UV),
        time: ff(ZV, UV * XI / YV)
      }));
      let WV = ZV("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(LV)
      });
      LV > 0 && kV > 0 && (WV = ZV("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(LV),
        time: ff(ZV, LV * Hf / kV)
      }));
      const dV = bV + sV + TV + EV;
      return (0, Sf.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Sf.jsxs)("section", {
          children: [(0, Sf.jsxs)("h3", {
            children: [ZV("buildAFactory2Game:powerMaking"), (0, Sf.jsx)("span", {
              children: cV(jV.baf2PowerMadePerS, "+")
            })]
          }), (0, Sf.jsxs)("ul", {
            children: [0 === dV && (0, Sf.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ZV("buildAFactory2Game:powerNoMakers")
            }), bV > 0 && (0, Sf.jsx)(PI, {
              item: "Generator",
              label: `${(0,hp.f)(ZV,"Generator")} \xd7${bV}`,
              note: `${ZV("buildAFactory2Game:powerRunning",{amount:String(kV)})} \xb7 ${WV}`,
              value: cV(kV * xf, "+"),
              dim: 0 === kV
            }), sV > 0 && (0, Sf.jsx)(PI, {
              item: "Volt Engine",
              label: `${(0,hp.f)(ZV,"Volt Engine")} \xd7${sV}`,
              note: `${ZV("buildAFactory2Game:powerRunning",{amount:String(YV)})} \xb7 ${rV}`,
              value: cV(YV * VI, "+"),
              dim: 0 === YV
            }), TV > 0 && (0, Sf.jsx)(PI, {
              item: "Solar Panel",
              label: `${(0,hp.f)(ZV,"Solar Panel")} \xd7${TV}`,
              note: ZV(wV < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: cV(4 * TV * wV, "+")
            }), EV > 0 && (0, Sf.jsx)(PI, {
              item: "Reactor Frame",
              label: `${ZV("buildAFactory2Game:powerReactors")} \xd7${EV}`,
              note: ZV("buildAFactory2Game:powerRunning", {
                amount: String(OV)
              }),
              value: cV(null !== (gV = jV.baf2PowerReactorPerS) && void 0 !== gV ? gV : 0, "+"),
              dim: 0 === OV
            })]
          })]
        }), (0, Sf.jsxs)("section", {
          children: [(0, Sf.jsxs)("h3", {
            children: [ZV("buildAFactory2Game:powerStorage"), (0, Sf.jsx)("span", {
              children: pX(jV.baf2PowerCap)
            })]
          }), (nV > 0 || FV > 0) && (0, Sf.jsxs)("ul", {
            children: [nV > 0 && (0, Sf.jsx)(PI, {
              item: "Charge Vault",
              label: `${(0,hp.f)(ZV,"Charge Vault")} \xd7${nV}`,
              value: `+${pX(8e3*nV)}`
            }), FV > 0 && (0, Sf.jsx)(PI, {
              item: "Battery Cell",
              label: `${ZV("buildAFactory2Game:powerBatteries")} \xd7${FV}`,
              value: `+${pX(KV)}`
            })]
          })]
        }), (0, Sf.jsxs)("section", {
          children: [(0, Sf.jsxs)("h3", {
            children: [ZV("buildAFactory2Game:powerUsing"), (0, Sf.jsx)("span", {
              children: cV(jV.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Sf.jsxs)("ul", {
            children: [0 === eV.length && 0 === CV && 0 === lV && (0, Sf.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ZV("buildAFactory2Game:powerNoUsers")
            }), eV.map((VV => {
              let [XV, PV, tV, pV, fV = 1, IV] = VV, SV = PV ? ZV(yf[fV - 1], {
                name: (0, hp.f)(ZV, XV)
              }) : (0, hp.f)(ZV, XV);
              return void 0 !== IV && (SV = ZV("buildAFactory2Game:powerFarmName", {
                name: SV,
                mob: ZV(yV(IV))
              })), (0, Sf.jsx)(PI, {
                item: XV,
                label: `${SV} \xd7${tV}`,
                note: ZV("buildAFactory2Game:powerRunning", {
                  amount: String(pV)
                }),
                value: pV > 0 ? cV(pV * tI(XV, PV, fV, IV), "\u2212") : ZV("buildAFactory2Game:powerIdle"),
                dim: 0 === pV
              }, `${XV}|${PV}|${fV}|${IV}`)
            })), CV > 0 && (0, Sf.jsx)(PI, {
              item: "Charging Pad",
              label: `${(0,hp.f)(ZV,"Charging Pad")} \xd7${CV}`,
              value: ZV("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), lV > 0 && (0, Sf.jsx)(PI, {
              item: "Homestead Core",
              label: ZV("buildAFactory2Game:powerCharge"),
              value: cV(lV, "\u2212")
            }), jV.baf2PowerStarved > 0 && (0, Sf.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Sf.jsx)(kp.e, {
                name: "triangle-exclamation"
              }), ZV("buildAFactory2Game:powerStarved", {
                amount: String(jV.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var fI = PV(5843),
      II = PV(1736);
    class SI {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(VV) {
        this.message = VV;
        for (const XV of this.listeners) XV()
      }
      get() {
        return this.message
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }
    class gI extends SI {}

    function jI(VV, XV) {
      const PV = () => {
          const PV = VV.get();
          if (!PV || !XV) return PV;
          const [tV, pV, fV] = PV.baf2PowerAt;
          return tV === XV[0] && pV === XV[1] && fV === XV[2] ? PV : null
        },
        [pV, fV] = (0, tV.useState)(PV);
      return (0, tV.useEffect)((() => (fV(PV()), VV.subscribe((() => {
        fV(PV())
      })))), [VV, ...null !== XV && void 0 !== XV ? XV : []]), pV
    }

    function ZI(VV) {
      return {
        stored: VV.baf2PowerStored,
        cap: VV.baf2PowerCap,
        madePerS: VV.baf2PowerMadePerS,
        usedPerS: VV.baf2PowerUsedPerS
      }
    }

    function cI(VV) {
      let {
        stored: XV,
        cap: PV
      } = VV;
      return (0, Sf.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Sf.jsx)("div", {
          style: {
            width: `${Math.min(100,100*XV/Math.max(1,PV))}%`
          }
        })
      })
    }

    function bI(VV) {
      let {
        figures: XV,
        labelled: PV = !1
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = XV.madePerS - XV.usedPerS, {
        text: fV,
        draining: IV
      } = function(VV, XV) {
        let {
          stored: PV,
          cap: tV,
          madePerS: pV,
          usedPerS: fV
        } = XV;
        const IV = pV - fV;
        return PV >= tV ? {
          text: VV("buildAFactory2Game:powerFull"),
          draining: !1
        } : IV > .05 ? {
          text: VV("buildAFactory2Game:powerFullIn", {
            time: ff(VV, (tV - PV) / IV)
          }),
          draining: !1
        } : IV < -.05 ? {
          text: VV("buildAFactory2Game:powerEmptyIn", {
            time: ff(VV, PV / -IV)
          }),
          draining: !0
        } : {
          text: VV("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(tV, XV);
      return (0, Sf.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Sf.jsx)(cI, {
          stored: XV.stored,
          cap: XV.cap
        }), (0, Sf.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Sf.jsx)("span", {
            children: tV(PV ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: pX(XV.stored),
              cap: pX(XV.cap)
            })
          }), (0, Sf.jsxs)("span", {
            className: gp()("Baf2PowerNet", {
              Draining: IV
            }),
            children: [tV("buildAFactory2Game:powerPerSecond", {
              rate: Pf(Math.abs(pV), pV < 0 ? "\u2212" : "+")
            }), " \xb7 ", fV]
          })]
        })]
      })
    }

    function kI(VV) {
      let {
        stored: XV,
        cap: PV,
        rates: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)();
      return tV ? (0, Sf.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Sf.jsx)(bI, {
          figures: {
            stored: XV,
            cap: PV,
            madePerS: tV[0],
            usedPerS: tV[1]
          },
          labelled: !0
        })
      }) : (0, Sf.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Sf.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Sf.jsx)(cI, {
            stored: XV,
            cap: PV
          }), (0, Sf.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Sf.jsx)("span", {
              children: pV("buildAFactory2Game:powerStoredLabelled", {
                stored: pX(XV),
                cap: pX(PV)
              })
            })
          })]
        })
      })
    }

    function LI(VV) {
      let {
        store: XV,
        close: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = jI(XV);
      return (0, Sf.jsx)(fI.c, {
        close: PV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2PowerTitle",
                children: tV("buildAFactory2Game:powerTitle")
              }), (0, Sf.jsx)("p", {
                children: tV("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Sf.jsx)(II.g, {
              onClick: PV
            })]
          }), pV && (0, Sf.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Sf.jsx)(bI, {
              figures: ZI(pV)
            }), (0, Sf.jsx)(pI, {
              message: pV
            })]
          })]
        })
      })
    }

    function TI(VV) {
      var XV;
      let {
        kind: PV,
        def: pV,
        Rt: fV,
        power: IV,
        stored: SV,
        cap: gV
      } = VV;
      const {
        t: jV
      } = (0, bp.F)(), ZV = jI(IV, fV), [cV, bV] = (0, tV.useState)(!1);
      return (0, Sf.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Sf.jsx)(of, {
          kind: PV,
          def: pV,
          input: null,
          tier: null !== (XV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2PowerTier) && void 0 !== XV ? XV : 1
        }), (0, Sf.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: jV("buildAFactory2Game:powerTitle")
        }), ZV && (0, Sf.jsx)(bI, {
          figures: ZI(ZV)
        }), !ZV && (0, Sf.jsx)(kI, {
          stored: SV,
          cap: gV,
          rates: null
        }), ZV && (0, Sf.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            bV(!cV)
          },
          "aria-expanded": cV,
          children: jV(cV ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), ZV && cV && (0, Sf.jsx)(pI, {
          message: ZV
        })]
      })
    }
    class wI {
      constructor(VV) {
        this.sendMessageToServer = VV, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(VV, XV) {
        this.sendMessageToServer(VV, XV)
      }
      sendIslandEdit(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = PV, this.send(VV, XV), this.islandEdits.count
      }
      syncIslandEdits(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: PV
        } = this, tV = XV - PV.lastAtMs < Yp.b;
        PV.count = tV ? Math.max(PV.count, VV) : VV
      }
    }
    const nI = (0, tV.createContext)(null);

    function eI() {
      const VV = (0, tV.useContext)(nI);
      if (!VV) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return VV
    }

    function sI(VV, XV) {
      return null !== XV && void 0 !== XV ? XV : 1 === VV
    }

    function YI(VV, XV) {
      return VV.every((VV => {
        var PV;
        let [tV, , pV] = VV;
        return !sI(pV, null === (PV = XV.get(tV)) || void 0 === PV ? void 0 : PV.Pc)
      }))
    }

    function UI(VV, XV, PV) {
      if (0 === VV.size) return VV;
      const tV = new Map(VV);
      for (const [pV, fV] of VV) {
        const VV = XV.find((VV => {
          let [XV] = VV;
          return XV === pV
        }));
        (!VV || fV.Pc === (1 === VV[2]) || fV.atMs < PV) && tV.delete(pV)
      }
      return tV
    }

    function CI(VV) {
      var XV;
      let {
        Rt: PV,
        input: pV,
        drops: fV,
        seconds: IV
      } = VV;
      const {
        t: SV
      } = (0, bp.F)(), gV = eI(), [jV, ZV] = (0, tV.useState)(new Map);
      (0, tV.useEffect)((() => {
        fV && ZV((VV => UI(VV, fV, Date.now() - Yp.b)))
      }), [fV]), (0, tV.useEffect)((() => {
        const VV = function(VV, XV) {
          let PV = null;
          for (const {
              atMs: tV
            }
            of VV.values()) PV = null === PV ? tV : Math.min(PV, tV);
          return null === PV ? null : PV + XV
        }(jV, Yp.b);
        if (null === VV || !fV) return;
        const XV = setTimeout((() => {
          ZV((VV => UI(VV, fV, Date.now() - Yp.b)))
        }), Math.max(0, VV - Date.now()) + 1);
        return () => {
          clearTimeout(XV)
        }
      }), [jV, fV]);
      const cV = xV(pV),
        bV = null !== cV && null !== fV && YI(fV, jV),
        kV = function(VV, XV, PV) {
          return null === VV || null === XV || YI(XV, PV) ? 0 : RV[JV[VV]]
        }(cV, fV, jV);
      return (0, Sf.jsxs)(wf, {
        title: SV("buildAFactory2Game:farmDropsTitle", {
          seconds: IV
        }),
        count: null !== (XV = null === fV || void 0 === fV ? void 0 : fV.length) && void 0 !== XV ? XV : 0,
        children: [kV > 0 && (0, Sf.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: SV("buildAFactory2Game:farmDropsPower", {
            power: String(kV)
          })
        }), (null === cV || !fV) && (0, Sf.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: SV("buildAFactory2Game:farmDropsEmpty")
        }), bV && (0, Sf.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: SV("buildAFactory2Game:farmDropsAllVoided")
        }), null !== cV && (null === fV || void 0 === fV ? void 0 : fV.map((VV => {
          var XV;
          let [tV, pV, fV] = VV;
          const IV = pV < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            cV = sI(fV, null === (XV = jV.get(tV)) || void 0 === XV ? void 0 : XV.Pc);
          return (0, Sf.jsxs)("li", {
            className: gp()("Baf2Recipe Baf2FarmDrop", {
              Voided: !cV
            }),
            children: [(0, Sf.jsx)(Zf, {
              item: tV,
              amount: 1
            }), (0, Sf.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, hp.f)(SV, tV)
            }), (0, Sf.jsx)("span", {
              className: "Baf2FarmRate",
              children: SV(IV, {
                amount: String(pV)
              })
            }), (0, Sf.jsx)("button", {
              type: "button",
              className: gp()("Baf2FarmToggle SmallTextBold", {
                Kept: cV
              }),
              "aria-pressed": cV,
              onClick: () => {
                ZV(new Map(jV).set(tV, {
                  Pc: !cV,
                  atMs: Date.now()
                })), gV.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [PV[0], PV[1], PV[2]],
                  baf2FarmVoidItem: tV
                })
              },
              children: SV(cV ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, tV)
        })))]
      })
    }
    var lI;
    const EI = String(null !== (lI = lX.Synthesizer.waterPerOp) && void 0 !== lI ? lI : 0);

    function OI(VV) {
      let {
        Rt: XV,
        taught: PV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), fV = eI(), [IV, SV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        null !== IV && PV === IV && SV(null)
      }), [IV, PV]);
      const gV = null !== IV && void 0 !== IV ? IV : PV;
      let jV = pV("buildAFactory2Game:synthPick");
      return null !== gV && (jV = pV("buildAFactory2Game:synthGrows", {
        name: (0, hp.f)(pV, gV),
        input: (0, hp.f)(pV, LX),
        water: EI
      })), (0, Sf.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Sf.jsx)("div", {
          className: gp()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === gV
          }),
          children: jV
        }), (0, Sf.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: TX.map(((VV, PV) => {
            const tV = (0, hp.f)(pV, VV),
              IV = VV === gV;
            return (0, Sf.jsx)("li", {
              children: (0, Sf.jsx)("button", {
                type: "button",
                className: gp()("Baf2SynthTile", {
                  Selected: IV
                }),
                title: tV,
                "aria-label": tV,
                "aria-pressed": IV,
                onClick: () => {
                  IV || (SV(VV), fV.send("baf2Synth", {
                    baf2SynthAt: [XV[0], XV[1], XV[2]],
                    baf2SynthChoice: PV
                  }))
                },
                children: (0, Sf.jsx)(Lp.e, {
                  itemName: VV,
                  amount: 0
                })
              })
            }, VV)
          }))
        })]
      })
    }
    const FI = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function KI(VV) {
      let {
        kind: XV,
        tier: PV,
        coupled: tV,
        level: pV,
        slot: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), gV = tX(OX);
      if (!tV && null !== PV && PV < gV) return (0, Sf.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Sf.jsx)(kp.e, {
            name: "lock"
          })
        }), (0, Sf.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: IV("buildAFactory2Game:upgradeLocked")
        }), (0, Sf.jsx)("span", {
          className: "Baf2TierTag",
          children: IV("buildAFactory2Game:tierTag", {
            tier: String(gV)
          })
        })]
      });
      const jV = function(VV, XV) {
          if (SV() && "Crusher" !== VV && null !== XV) {
            if (rI(KX, XV)) return {
              item: KX,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (rI(FX, XV)) return {
              item: FX,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: OX,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(XV, PV),
        ZV = IV(tV ? FI[pV - 1] : jV.emptyKey),
        cV = null !== PV ? function(VV, XV, PV, tV) {
          if (!SV() || !PV || "Crusher" === VV || XV < 10) return null;
          const pV = tX(KX);
          if (tV < 3 && pV > 1 && (2 === tV || XV >= pV)) return {
            tier: pV,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const fV = tX(FX);
          if (1 === tV && fV > 1) return {
            tier: fV,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(XV, PV, tV, pV) : null;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2UpgradeSocket", {
          Fitted: tV
        }),
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [tV && fV, !tV && (0, Sf.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Sf.jsx)(Lp.e, {
              itemName: jV.item,
              amount: 0
            })
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Sf.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: IV("buildAFactory2Game:upgradeTitle")
          }), (0, Sf.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: ZV
          }), tV && pV >= 2 && "Crusher" === XV && (0, Sf.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: IV("buildAFactory2Game:couplerCrusherHint")
          }), cV && null !== PV && PV < cV.tier && (0, Sf.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Sf.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Sf.jsx)(kp.e, {
                name: "lock"
              })
            }), IV(cV.lockedKey), (0, Sf.jsx)("span", {
              className: "Baf2TierTag",
              children: IV("buildAFactory2Game:tierTag", {
                tier: String(cV.tier)
              })
            })]
          }), cV && null !== PV && PV >= cV.tier && (0, Sf.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: IV(cV.nextKey)
          })]
        })]
      })
    }

    function rI(VV, XV) {
      const PV = tX(VV);
      return PV > 1 && XV >= PV
    }
    var WI = PV(39921);
    const dI = (0, fX.A)(lX.Condenser, lX.Condenser.fluidMade),
      aI = .05;
    class iI extends SI {}

    function zI(VV) {
      return Pf(VV, "")
    }

    function uI(VV, XV, PV) {
      return VV(XV ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: PV
      })
    }

    function vI(VV, XV, PV, tV) {
      return PV <= aI && tV <= aI ? null : tV <= aI || PV <= aI ? uI(VV, XV, tV <= aI ? Pf(PV, "+") : Pf(tV, "\u2212")) : VV(XV ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: zI(PV),
        used: zI(tV)
      })
    }

    function DI(VV, XV) {
      return Math.min(100, 100 * VV / Math.max(1, XV))
    }

    function BI(VV) {
      let {
        stored: XV,
        cap: PV,
        netPerS: tV,
        rates: pV,
        cryo: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), SV = function(VV, XV, PV, tV) {
        return PV <= 0 ? VV("buildAFactory2Game:waterNoStorage") : XV >= PV ? VV("buildAFactory2Game:powerFull") : tV > aI ? VV("buildAFactory2Game:powerFullIn", {
          time: ff(VV, (PV - XV) / tV)
        }) : tV < -.05 ? XV <= 0 ? VV("buildAFactory2Game:waterEmpty") : VV("buildAFactory2Game:powerEmptyIn", {
          time: ff(VV, XV / -tV)
        }) : VV("buildAFactory2Game:powerSteady")
      }(IV, XV, PV, tV), gV = PV > 0 && XV < PV && Math.abs(tV) <= aI, jV = IV(fV ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), ZV = null !== pV ? `${pV} \xb7 ${SV}` : gV ? jV : `${jV} \xb7 ${SV}`;
      return (0, Sf.jsxs)(Sf.Fragment, {
        children: [(0, Sf.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Sf.jsx)("div", {
            style: {
              width: `${DI(XV,PV)}%`
            }
          })
        }), (0, Sf.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Sf.jsx)("span", {
            children: PV > 0 && IV("buildAFactory2Game:powerStored", {
              stored: (0, fX.J)(XV),
              cap: (0, fX.J)(PV)
            })
          }), (0, Sf.jsx)("span", {
            className: gp()("Baf2WaterNet", {
              Draining: tV < -.05
            }),
            children: ZV
          })]
        })]
      })
    }

    function QI(VV) {
      let {
        water: XV,
        at: PV,
        side: tV = null
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), fV = eI(), [IV, SV, gV] = XV;
      return (0, Sf.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Sf.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: pV(null === tV ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${tV}`)
          }), (0, Sf.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              fV.send(fX.w, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [PV[0], PV[1], PV[2]],
                baf2WaterOpenCryo: "cryoOut" === tV
              })
            },
            children: pV("buildAFactory2Game:waterDetails")
          })]
        }), (0, Sf.jsx)(BI, {
          stored: IV,
          cap: SV,
          netPerS: gV,
          rates: uI(pV, "cryoOut" === tV, Pf(Math.abs(gV), gV < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === tV
        })]
      })
    }

    function oI(VV, XV) {
      var PV, tV, pV;
      const fV = !0 === XV.baf2WaterCryo,
        IV = null !== (PV = null === (tV = XV.baf2WaterMakers.find((VV => VV[0] === (fV ? fX.e : "Condenser")))) || void 0 === tV ? void 0 : tV[1]) && void 0 !== PV ? PV : 0,
        SV = [],
        gV = (XV, PV, tV) => {
          XV > 0 && SV.push(VV(1 === XV ? PV : tV, {
            count: String(XV)
          }))
        };
      return fV ? gV(IV, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : gV(IV, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), gV(null !== (pV = XV.baf2WaterPipes) && void 0 !== pV ? pV : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), gV(XV.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), SV.join(" \xb7 ")
    }

    function hI(VV, XV) {
      if (!0 === XV.baf2WaterCryo) return function(VV, XV) {
        const PV = lX[fX.e];
        switch (XV.baf2WaterThis) {
          case "pipe":
            return {
              text: VV("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var tV;
            const [pV, fV] = null !== (tV = XV.baf2WaterThisRates) && void 0 !== tV ? tV : [(0, fX.A)(PV, PV.cryoMade), (0, fX.A)(PV, PV.powerPerOp)];
            return !0 === XV.baf2WaterDriven ? {
              text: VV("buildAFactory2Game:cryoThisMixerDriven", {
                rate: zI(pV)
              }),
              bad: !1
            } : {
              text: VV("buildAFactory2Game:cryoThisMixer", {
                rate: zI(pV),
                power: zI(fV)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: VV("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(VV, XV);
      const PV = !0 === XV.baf2WaterDriven,
        tV = lX.Condenser;
      switch (XV.baf2WaterThis) {
        case "pipe":
          return {
            text: VV("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: VV("buildAFactory2Game:waterThisTank", {
              tank: (0, fX.J)(fX.r),
              cap: (0, fX.J)(XV.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var pV;
          const [fV, IV] = null !== (pV = XV.baf2WaterThisRates) && void 0 !== pV ? pV : [dI, (0, fX.A)(tV, tV.powerPerOp)];
          return PV ? {
            text: VV("buildAFactory2Game:waterThisCondenserDriven", {
              rate: zI(fV)
            }),
            bad: !1
          } : {
            text: VV("buildAFactory2Game:waterThisCondenser", {
              rate: zI(fV),
              power: zI(IV)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: VV("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function qI(VV, XV) {
      const PV = XV.baf2WaterMakers.some((VV => !0 === VV[5]));
      if (!0 === XV.baf2WaterCryo) {
        const tV = XV.baf2WaterUsedPerS - XV.baf2WaterMadePerS,
          pV = PV || tV <= aI ? 0 : (0, fX.y)(tV);
        return 0 === pV ? null : pV > 1 ? VV("buildAFactory2Game:cryoNextMixers", {
          mixers: String(pV)
        }) : VV("buildAFactory2Game:cryoNextOne")
      }
      const tV = PV ? null : function(VV, XV) {
        const PV = XV - VV;
        return PV <= aI ? null : Math.ceil(PV / dI)
      }(XV.baf2WaterMadePerS, XV.baf2WaterUsedPerS);
      return null === tV ? null : tV > 1 ? VV("buildAFactory2Game:waterNextCondensers", {
        condensers: String(tV)
      }) : VV("buildAFactory2Game:waterNextOne")
    }

    function GI(VV) {
      let {
        item: XV,
        label: PV,
        note: tV,
        value: pV,
        dim: fV,
        bad: IV
      } = VV;
      return (0, Sf.jsxs)("li", {
        className: gp()("Baf2WaterRow", {
          Dim: fV,
          Bad: IV
        }),
        children: [(0, Sf.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, Sf.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Sf.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: PV
          }), tV && (0, Sf.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: tV
          })]
        }), (0, Sf.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: pV
        })]
      })
    }

    function JI(VV) {
      return WI.q[VV] ? VV : "Reactor Port"
    }

    function NI(VV) {
      let {
        message: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), tV = !0 === XV.baf2WaterCryo, pV = (VV, XV) => uI(PV, tV, Pf(VV, XV));
      return (0, Sf.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Sf.jsxs)("section", {
          children: [(0, Sf.jsxs)("h3", {
            children: [PV("buildAFactory2Game:waterMakes"), (0, Sf.jsx)("span", {
              children: pV(XV.baf2WaterMadePerS, "+")
            })]
          }), (0, Sf.jsxs)("ul", {
            children: [0 === XV.baf2WaterMakers.length && (0, Sf.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: PV(tV ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), XV.baf2WaterMakers.map((VV => {
              let [XV, tV, fV, IV, SV, gV] = VV;
              const jV = PV("buildAFactory2Game:powerRunning", {
                amount: String(fV)
              });
              let ZV = SV > 0 ? PV("buildAFactory2Game:waterMakerPower", {
                running: jV,
                power: zI(SV)
              }) : jV;
              return gV && (ZV = PV(0 === fV && IV <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Sf.jsx)(GI, {
                item: XV,
                label: `${(0,hp.f)(PV,XV)} \xd7${tV}`,
                note: ZV,
                value: fV > 0 || gV && IV > 0 ? pV(IV, "+") : PV("buildAFactory2Game:powerIdle"),
                dim: 0 === fV && !gV,
                bad: gV
              }, XV)
            }))]
          })]
        }), (0, Sf.jsxs)("section", {
          children: [(0, Sf.jsxs)("h3", {
            children: [PV("buildAFactory2Game:waterUses"), (0, Sf.jsx)("span", {
              children: pV(XV.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Sf.jsxs)("ul", {
            children: [0 === XV.baf2WaterUsers.length && (0, Sf.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: PV(tV ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), XV.baf2WaterUsers.map((VV => {
              let [XV, tV, fV, IV] = VV;
              const SV = WI.q[XV] ? (0, hp.f)(PV, XV) : XV;
              return (0, Sf.jsx)(GI, {
                item: JI(XV),
                label: tV > 1 ? `${SV} \xd7${tV}` : SV,
                note: IV ? PV("buildAFactory2Game:waterPortFirst") : void 0,
                value: fV > 0 ? pV(fV, "\u2212") : PV("buildAFactory2Game:powerIdle"),
                dim: 0 === fV
              }, XV)
            }))]
          })]
        })]
      })
    }

    function RI(VV) {
      var XV, PV, pV, fV, IV;
      let {
        store: SV,
        close: gV
      } = VV;
      const {
        t: jV
      } = (0, bp.F)(), ZV = function(VV) {
        const [XV, PV] = (0, tV.useState)((() => VV.get()));
        return (0, tV.useEffect)((() => (PV(VV.get()), VV.subscribe((() => {
          PV(VV.get())
        })))), [VV]), XV
      }(SV), cV = null !== (XV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterStored) && void 0 !== XV ? XV : 0, bV = null !== (PV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterCap) && void 0 !== PV ? PV : 0, kV = null !== (pV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterMadePerS) && void 0 !== pV ? pV : 0, LV = null !== (fV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterUsedPerS) && void 0 !== fV ? fV : 0, TV = null !== (IV = null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterNetPerS) && void 0 !== IV ? IV : kV - LV, wV = ZV && hI(jV, ZV), nV = ZV && qI(jV, ZV), eV = !0 === (null === ZV || void 0 === ZV ? void 0 : ZV.baf2WaterCryo);
      return (0, Sf.jsx)(fI.c, {
        close: gV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== ZV && bV <= 0 ? (0, Sf.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Sf.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Sf.jsx)(Lp.e, {
                  itemName: eV ? pP.h : fX.j,
                  amount: 0
                })
              }), (0, Sf.jsxs)("div", {
                children: [(0, Sf.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: jV(eV ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), ZV && (0, Sf.jsx)("p", {
                  children: oI(jV, ZV)
                })]
              })]
            }), (0, Sf.jsx)(II.g, {
              onClick: gV
            })]
          }), ZV && wV && (0, Sf.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Sf.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Sf.jsx)(BI, {
                stored: cV,
                cap: bV,
                netPerS: TV,
                cryo: eV,
                rates: vI(jV, eV, kV, LV)
              })
            }), (0, Sf.jsx)("div", {
              className: gp()("Baf2WaterThis", {
                Bad: wV.bad
              }),
              children: wV.text
            }), ZV.baf2WaterDriven && (0, Sf.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Sf.jsx)(kp.e, {
                name: "bolt"
              }), jV(eV ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), nV && (0, Sf.jsx)("p", {
              className: "Baf2WaterNext",
              children: nV
            }), (0, Sf.jsx)(NI, {
              message: ZV
            })]
          })]
        })
      })
    }

    function MI(VV) {
      let {
        requests: XV,
        children: PV
      } = VV;
      return (0, Sf.jsx)(nI.Provider, {
        value: XV,
        children: (0, Sf.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: VV => {
            VV.repeat && "Enter" === VV.key && (VV.preventDefault(), VV.stopPropagation())
          },
          children: PV
        })
      })
    }
    class AI {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(VV, XV) {
        const PV = this.get(VV);
        PV && null === XV.opLeftMs && null === XV.fuelLeftMs && XV.status === PV.status ? XV = {
          ...XV,
          opLeftMs: PV.opLeftMs,
          fuelLeftMs: PV.fuelLeftMs,
          burning: PV.burning
        } : this.updates++, this.pos = VV, this.view = XV;
        for (const tV of this.listeners) tV()
      }
      get(VV) {
        return null !== this.pos && this.pos[0] === VV[0] && this.pos[1] === VV[1] && this.pos[2] === VV[2] ? this.view : null
      }
      forget(VV) {
        null !== this.get(VV) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }

    function yI(VV, XV, PV, tV) {
      return "noFuel" === XV && tV && !MX(lX[VV]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === XV && !0 === (null === PV || void 0 === PV ? void 0 : PV.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === XV && !0 === (null === PV || void 0 === PV ? void 0 : PV.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === XV && !0 === (null === PV || void 0 === PV ? void 0 : PV.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === XV && !0 === (null === PV || void 0 === PV ? void 0 : PV.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : xI(XV, PV) ? "buildAFactory2Game:machineStatus_noInputShort" : function(VV, XV) {
        const PV = lX[VV];
        if ("noFuel" === XV && void 0 !== PV.fuels) return MX(PV) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (PV.mobFarm && ("noInput" === XV || "badInput" === XV)) return `buildAFactory2Game:machineStatus_${XV}MobFarm`;
        if ("outputFull" === XV && (void 0 !== PV.table || PV.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === XV && vX(PV)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== PV.cryoMade && ("noInput" === XV || "noOutlet" === XV || "fluidFull" === XV)) return `buildAFactory2Game:machineStatus_${XV}Mixer`;
        return `buildAFactory2Game:machineStatus_${XV}`
      }(VV, XV)
    }

    function xI(VV, XV) {
      return "noInput" === VV && null !== XV && void 0 !== XV && XV.input && XV.inputShort ? {
        input: XV.input,
        short: XV.inputShort
      } : null
    }

    function HI(VV) {
      return jp(VV) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== VV.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function mI(VV) {
      const XV = (0, qV.We)(VV);
      return `Baf2Pane Baf2Pane${XV.charAt(0).toUpperCase()}${XV.slice(1)}`
    }

    function VS(VV, XV) {
      const [PV, pV] = (0, tV.useState)((() => VV.get(XV)));
      return (0, tV.useEffect)((() => {
        pV(VV.get(XV));
        const PV = VV.subscribe((() => {
          pV(VV.get(XV))
        }));
        return () => {
          PV(), VV.forget(XV)
        }
      }), [VV, ...XV]), PV
    }

    function XS(VV, XV, PV, tV) {
      const pV = lX[VV],
        fV = XV && pV.couplable ? aX(pV, PV) : pV,
        IV = null !== tV && JX(fV) ? function(VV, XV) {
          var PV;
          return null !== (PV = null !== XV && JX(VV) ? xX[XV] : void 0) && void 0 !== PV ? PV : VV.opMs
        }(fV, HX(tV)) : fV.opMs;
      return IV === fV.opMs ? fV : {
        ...fV,
        opMs: IV
      }
    }

    function PS(VV) {
      let {
        running: XV,
        opMs: PV,
        opLeftMs: tV,
        updateCount: pV
      } = VV;
      return (0, Sf.jsx)("div", {
        className: gp()("Baf2MachineProgress", {
          Running: XV
        }),
        children: (0, Sf.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: PV / 1e3 + "s",
            animationDelay: null === tV ? void 0 : (tV - PV) / 1e3 + "s"
          }
        }, pV)
      })
    }

    function tS(VV) {
      let {
        running: XV,
        leftMs: PV,
        periodMs: tV,
        updateCount: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), IV = Math.min(Math.max(null !== PV && void 0 !== PV ? PV : 0, 0), tV), SV = XV && IV > 0, gV = fV("buildAFactory2Game:machineBarFuel");
      return (0, Sf.jsx)("div", {
        className: gp()("Baf2FuelBurn", {
          Draining: SV
        }),
        role: "img",
        title: gV,
        "aria-label": gV,
        children: (0, Sf.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: SV ? {
            animationDuration: tV / 1e3 + "s",
            animationDelay: (IV - tV) / 1e3 + "s"
          } : {
            transform: `scaleY(${IV/tV})`
          }
        }, pV)
      })
    }

    function pS(VV, XV, PV) {
      let [tV, pV] = PV;
      const fV = 1 !== tV ? cp(XV) : null;
      return {
        amount: tV,
        have: pV,
        item: VV(fV || (0, hp.c)(XV))
      }
    }

    function fS(VV) {
      return JX(VV) ? "buildAFactory2Game:machineBarMining" : NX(VV) ? "buildAFactory2Game:machineBarCutting" : void 0 !== VV.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function IS(VV) {
      var XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV;
      let {
        kind: YV,
        Rt: UV,
        store: CV,
        power: lV,
        renderSlot: EV
      } = VV;
      const {
        t: OV
      } = (0, bp.F)(), FV = VS(CV, UV), KV = lX[YV], rV = null !== (XV = null === FV || void 0 === FV ? void 0 : FV.coupled) && void 0 !== XV && XV, WV = null !== (PV = null === FV || void 0 === FV ? void 0 : FV.couplerLevel) && void 0 !== PV ? PV : 1, dV = XS(YV, rV, WV, null !== (tV = null === FV || void 0 === FV || null === (pV = FV.dug) || void 0 === pV ? void 0 : pV.item) && void 0 !== tV ? tV : null), aV = null !== (fV = null === FV || void 0 === FV ? void 0 : FV.status) && void 0 !== fV ? fV : null, iV = null !== (IV = null === FV || void 0 === FV ? void 0 : FV.power) && void 0 !== IV ? IV : null, zV = null !== (SV = null === FV || void 0 === FV ? void 0 : FV.opLeftMs) && void 0 !== SV ? SV : null, uV = null !== (gV = null === FV || void 0 === FV ? void 0 : FV.dug) && void 0 !== gV ? gV : null, vV = null !== uV && JX(KV) ? xX[null !== (jV = HX(uV.item)) && void 0 !== jV ? jV : ""] : void 0, DV = void 0 === vV ? null : 6e4 / vV, BV = null !== (ZV = null === FV || void 0 === FV ? void 0 : FV.powerCap) && void 0 !== ZV ? ZV : 4e3, QV = null !== (cV = null === FV || void 0 === FV ? void 0 : FV.tier) && void 0 !== cV ? cV : null, oV = void 0 !== dV.powerMade, hV = null !== KV.fuelSlot ? EV(KV.fuelSlot) : null, qV = dX(KV), GV = !rV && !0 === (null === FV || void 0 === FV ? void 0 : FV.fuelFed), JV = !rV && !0 === (null === FV || void 0 === FV ? void 0 : FV.fuelFeeds), NV = null !== KV.fuelSlot && !rV, RV = null !== (bV = null === FV || void 0 === FV ? void 0 : FV.fuelLeftMs) && void 0 !== bV ? bV : null, MV = function(VV, XV, PV) {
        var tV;
        const pV = null === XV ? void 0 : AX[XV];
        return Math.max(null !== (tV = null !== pV && void 0 !== pV ? pV : PV) && void 0 !== tV ? tV : 0, VV.opMs)
      }(dV, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.burning) && void 0 !== kV ? kV : null, RV), AV = null !== (LV = null === FV || void 0 === FV ? void 0 : FV.fuelKeep) && void 0 !== LV ? LV : null, yV = null === aV ? null : yI(YV, aV, FV, GV), xV = null === aV ? null : xI(aV, FV);
      return (0, Sf.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Sf.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: OV((0, hp.c)(YV))
          }), uV && (0, Sf.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [OV("Tree Cutter" === YV ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Sf.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Sf.jsx)(Lp.e, {
                itemName: uV.item,
                amount: 0
              })
            }), (0, Sf.jsx)(Tp.b, {
              text: uV.name
            })]
          }), null !== DV && (0, Sf.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: OV("buildAFactory2Game:machineDigsFixed", {
              perMin: String(DV)
            })
          }), (null === FV || void 0 === FV ? void 0 : FV.field) && (0, Sf.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Sf.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Sf.jsx)(Lp.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), OV("buildAFactory2Game:machineField", {
              planted: String(FV.field[0]),
              ripe: String(FV.field[1])
            })]
          }), (0, Sf.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Sf.jsxs)("div", {
              className: gp()("Baf2MachineColumn", {
                Baf2Burns: NV
              }),
              children: [null !== dV.inputSlot && (0, Sf.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Sf.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: OV(HI(dV))
                }), EV(dV.inputSlot)]
              }), null !== KV.fuelSlot && !rV && (0, Sf.jsxs)("div", {
                className: gp()("Baf2MachineSlot", {
                  Baf2FuelFed: GV
                }),
                children: [(0, Sf.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [GV && (0, Sf.jsx)(kp.e, {
                    name: "fire"
                  }), OV("buildAFactory2Game:machineFuel")]
                }), (0, Sf.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Sf.jsx)(tS, {
                    running: "running" === aV,
                    leftMs: RV,
                    periodMs: MV,
                    updateCount: CV.updateCount
                  }), hV]
                })]
              }), null !== KV.fuelSlot && rV && (0, Sf.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Sf.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: OV("buildAFactory2Game:machineFuel")
                }), (0, Sf.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: OV("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": OV("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Sf.jsx)(kp.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Sf.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Sf.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: OV(fS(dV))
              }), (0, Sf.jsx)(PS, {
                running: "running" === aV,
                opMs: dV.opMs,
                opLeftMs: zV,
                updateCount: CV.updateCount
              })]
            }), dV.outputSlots.length > 0 && (0, Sf.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Sf.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: OV("buildAFactory2Game:machineOutput")
              }), (0, Sf.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: dV.outputSlots.map((VV => (0, Sf.jsx)("div", {
                  children: EV(VV)
                }, VV)))
              })]
            }), null !== iV && oV && (0, Sf.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Sf.jsx)("div", {
                style: {
                  height: 100 * iV / BV + "%"
                }
              })
            })]
          }), NV && null !== AV && (0, Sf.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Sf.jsx)(kp.e, {
              name: "arrows-rotate"
            }), OV(NX(dV) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(AV)
            })]
          }), (GV || JV) && (0, Sf.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Sf.jsx)(kp.e, {
              name: "fire"
            }), OV(GV ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), KV.couplable && (0, Sf.jsx)(KI, {
            kind: YV,
            tier: QV,
            coupled: rV,
            level: WV,
            slot: qV === KV.fuelSlot ? hV : null !== qV ? EV(qV) : null
          }), null !== iV && !oV && !0 === (null === FV || void 0 === FV ? void 0 : FV.reactorPowered) && (0, Sf.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: OV("buildAFactory2Game:machineReactorPowered")
          }), null !== iV && !oV && !0 !== (null === FV || void 0 === FV ? void 0 : FV.reactorPowered) && (0, Sf.jsx)(kI, {
            stored: iV,
            cap: BV,
            rates: null !== (TV = null === FV || void 0 === FV ? void 0 : FV.powerRates) && void 0 !== TV ? TV : null
          }), (null === FV || void 0 === FV ? void 0 : FV.water) && (0, Sf.jsx)(QI, {
            water: FV.water,
            at: UV,
            side: FV.cryo ? "waterIn" : null
          }), (null === FV || void 0 === FV ? void 0 : FV.cryo) && (0, Sf.jsx)(QI, {
            water: FV.cryo,
            at: UV,
            side: "cryoOut"
          }), null !== FV && void 0 !== FV && FV.inertCoupler ? (0, Sf.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: OV("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, hp.f)(OV, FV.inertCoupler)
            })
          }) : null !== yV && (0, Sf.jsx)("div", {
            className: gp()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== aV
            }),
            children: OV(yV, xV ? pS(OV, xV.input, xV.short) : void 0)
          })]
        }), (0, Sf.jsxs)("div", {
          className: gp()("Baf2MachineSide", {
            Baf2SynthSide: vX(KV)
          }),
          children: [vX(KV) && (0, Sf.jsx)(OI, {
            Rt: UV,
            taught: null !== (wV = null === FV || void 0 === FV ? void 0 : FV.taught) && void 0 !== wV ? wV : null
          }, UV.join(",")), oV && (0, Sf.jsx)(TI, {
            kind: YV,
            def: dV,
            Rt: UV,
            power: lV,
            stored: null !== iV && void 0 !== iV ? iV : 0,
            cap: BV
          }), HV(KV) && (0, Sf.jsx)(CI, {
            Rt: UV,
            input: null !== (nV = null === FV || void 0 === FV ? void 0 : FV.input) && void 0 !== nV ? nV : null,
            drops: null !== (eV = null === FV || void 0 === FV ? void 0 : FV.farm) && void 0 !== eV ? eV : null,
            seconds: String(dV.opMs / 1e3)
          }), !oV && !HV(KV) && !vX(KV) && (0, Sf.jsx)(of, {
            kind: YV,
            def: dV,
            input: null !== (sV = null === FV || void 0 === FV ? void 0 : FV.input) && void 0 !== sV ? sV : null,
            tier: null !== QV && void 0 !== QV ? QV : 1,
            noSeeds: !0 === (null === FV || void 0 === FV ? void 0 : FV.noSeeds)
          })]
        })]
      })
    }

    function SS(VV, XV, PV, tV) {
      var pV;
      const fV = lX[VV],
        IV = [fV.inputSlot, fV.fuelSlot, ...null !== (pV = fV.inputSlots) && void 0 !== pV ? pV : []].filter((VV => null !== VV));
      return {
        render: pV => {
          let {
            Rt: fV,
            renderSlot: IV
          } = pV;
          return (0, Sf.jsx)(MI, {
            requests: tV,
            children: (0, Sf.jsx)(IS, {
              kind: VV,
              Rt: fV,
              store: XV,
              power: PV,
              renderSlot: IV
            })
          })
        },
        quickMoveRange: IV.length > 0 ? [Math.min(...IV), Math.max(...IV) + 1] : [0, 0],
        className: mI(VV)
      }
    }
    const gS = "Assembler";

    function jS(VV) {
      var XV, PV, tV, pV, fV, IV, SV, gV, jV;
      let {
        Rt: ZV,
        store: cV,
        renderSlot: bV
      } = VV;
      const {
        t: kV
      } = (0, bp.F)(), LV = VS(cV, ZV), TV = null !== (XV = null === LV || void 0 === LV ? void 0 : LV.tier) && void 0 !== XV ? XV : 1, wV = null !== (PV = null === LV || void 0 === LV ? void 0 : LV.taught) && void 0 !== PV ? PV : null, nV = oX(gS, {
        coupled: !1,
        taught: wV
      }), eV = null !== (tV = nV.bench) && void 0 !== tV ? tV : null, sV = null !== (pV = null === LV || void 0 === LV ? void 0 : LV.status) && void 0 !== pV ? pV : null, YV = null !== (fV = null === LV || void 0 === LV ? void 0 : LV.power) && void 0 !== fV ? fV : null, UV = null !== (IV = null === LV || void 0 === LV ? void 0 : LV.powerCap) && void 0 !== IV ? IV : 4e3;
      return (0, Sf.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Sf.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: kV((0, hp.c)(gS))
          }), eV && (0, Sf.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [kV("buildAFactory2Game:benchMakes"), (0, Sf.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Sf.jsx)(Lp.e, {
                itemName: eV.output,
                amount: 0
              })
            }), (null === LV || void 0 === LV ? void 0 : LV.taughtName) && (0, Sf.jsx)(Tp.b, {
              text: LV.taughtName
            }), eV.outputAmount > 1 && (0, Sf.jsxs)("span", {
              children: ["\xd7", eV.outputAmount]
            })]
          }), !eV && (0, Sf.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: kV("buildAFactory2Game:benchTeachHint")
          }), (0, Sf.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Sf.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (SV = nV.inputSlots) && void 0 !== SV ? SV : []).map(((VV, XV) => {
                const PV = null === eV || void 0 === eV ? void 0 : eV.inputs[XV];
                return (0, Sf.jsxs)("div", {
                  className: gp()("Baf2BenchInput", {
                    Spare: !PV
                  }),
                  children: [(0, Sf.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [bV(VV), PV && (0, Sf.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Sf.jsx)(Lp.e, {
                        itemName: PV.item,
                        amount: 0
                      })
                    })]
                  }), (0, Sf.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: PV ? `\xd7${PV.amount}` : "\xa0"
                  })]
                }, VV)
              }))
            }), (0, Sf.jsx)(PS, {
              running: "running" === sV,
              opMs: nV.opMs,
              opLeftMs: null !== (gV = null === LV || void 0 === LV ? void 0 : LV.opLeftMs) && void 0 !== gV ? gV : null,
              updateCount: cV.updateCount
            }), (0, Sf.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Sf.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: kV("buildAFactory2Game:machineOutput")
              }), (0, Sf.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: nV.outputSlots.map((VV => (0, Sf.jsx)("div", {
                  children: bV(VV)
                }, VV)))
              })]
            })]
          }), null !== YV && (0, Sf.jsx)(kI, {
            stored: YV,
            cap: UV,
            rates: null !== (jV = null === LV || void 0 === LV ? void 0 : LV.powerRates) && void 0 !== jV ? jV : null
          }), null !== sV && (0, Sf.jsx)("div", {
            className: gp()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== sV
            }),
            children: kV(yI(gS, sV, LV, !1))
          }), eV && eV.inputs.length > 1 && (0, Sf.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: kV("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Sf.jsx)(qf, {
            taught: wV,
            tier: TV
          }), eV && (0, Sf.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: kV("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function ZS(VV) {
      var XV;
      const PV = null !== (XV = lX[gS].inputSlots) && void 0 !== XV ? XV : [];
      return {
        render: XV => {
          let {
            Rt: PV,
            renderSlot: tV
          } = XV;
          return (0, Sf.jsx)(jS, {
            Rt: PV,
            store: VV,
            renderSlot: tV
          })
        },
        quickMoveRange: [Math.min(...PV), Math.max(...PV) + 1],
        className: mI(gS)
      }
    }
    var cS = PV(112),
      bS = PV(1270),
      kS = PV(3333);
    const LS = 600,
      TS = .5,
      wS = 4,
      nS = 1200,
      eS = 140,
      sS = 100,
      YS = 32,
      US = 16,
      CS = 100.5,
      lS = 90,
      ES = 1.5,
      OS = 50;

    function FS(VV) {
      switch (YP(VV)) {
        case "Fuel Rod":
          return 1;
        case "Graphite Block":
          return 2;
        case "Coolant Channel":
          return 3;
        default:
          return 0
      }
    }
    const KS = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function rS(VV) {
      const XV = Math.ceil(60 * VV / sS);
      return {
        fuel: Math.max(YS, XV),
        waste: Math.max(US, XV)
      }
    }

    function WS(VV, XV, PV) {
      const [tV, pV, fV] = [VV - 2, XV - 2, PV - 2];
      return 2 * (tV * pV + pV * fV + fV * tV) * eS
    }

    function dS(VV, XV, PV) {
      return Math.max(0, VV - 2) * Math.max(0, XV - 2) * Math.max(0, PV - 2)
    }

    function aS(VV, XV) {
      const [PV, tV, pV] = VV, fV = PV * tV * pV, IV = new Float32Array(fV);
      let SV = 0,
        gV = 0,
        jV = 0,
        ZV = 0,
        cV = 0;
      const bV = (VV, fV, IV) => VV < 0 || VV >= PV || fV < 0 || fV >= tV || IV < 0 || IV >= pV ? 0 : XV[(fV * pV + IV) * PV + VV];
      for (let wV = 0; wV < tV; wV++)
        for (let VV = 0; VV < pV; VV++)
          for (let tV = 0; tV < PV; tV++) {
            const fV = (wV * pV + VV) * PV + tV,
              kV = XV[fV];
            if (1 === kV) {
              SV++;
              let XV = 0;
              for (const [PV, pV, fV] of KS) {
                const IV = bV(tV + PV, wV + pV, VV + fV);
                1 !== IV && 2 !== IV || XV++
              }
              IV[fV] = LS * (1 + TS * Math.min(XV, wS)), ZV += IV[fV]
            } else if (2 === kV) gV++;
            else if (3 === kV) {
              jV++;
              KS.some((XV => {
                let [PV, pV, fV] = XV;
                return 1 === bV(tV + PV, wV + pV, VV + fV)
              })) && (cV += nS)
            }
          }
      const kV = WS(PV + 2, tV + 2, pV + 2),
        LV = Math.min(ZV, cV, kV),
        TV = SV > 0 ? ZV * sS / SV : 0;
      return {
        rods: SV,
        graphite: gV,
        channels: jV,
        fuelHeat: ZV,
        cooling: cV,
        size: kV,
        max: LV,
        vol: fV,
        powerPerUnit: TV,
        pelletsPerMin: TV > 0 ? LV / TV * 60 : 0,
        waterPerS: LV * fX.p,
        rodHeat: IV
      }
    }
    const iS = 0,
      zS = 1,
      uS = 6,
      vS = 7,
      DS = 8;

    function BS(VV, XV) {
      const [PV, tV, pV] = VV, fV = new Uint8Array(PV * tV * pV), IV = (VV, fV, IV) => VV < 0 || VV >= PV || fV < 0 || fV >= tV || IV < 0 || IV >= pV ? 0 : XV[(fV * pV + IV) * PV + VV];
      for (let SV = 0; SV < tV; SV++)
        for (let VV = 0; VV < pV; VV++)
          for (let tV = 0; tV < PV; tV++) {
            const gV = (SV * pV + VV) * PV + tV,
              jV = XV[gV];
            if (1 === jV) {
              let XV = 0;
              for (const [PV, pV, fV] of KS) {
                const gV = IV(tV + PV, SV + pV, VV + fV);
                XV += 1 === gV || 2 === gV ? 1 : 0
              }
              fV[gV] = zS + Math.min(XV, wS)
            } else if (3 === jV) {
              const XV = KS.some((XV => {
                let [PV, pV, fV] = XV;
                return 1 === IV(tV + PV, SV + pV, VV + fV)
              }));
              fV[gV] = XV ? uS : vS
            } else 2 === jV && (fV[gV] = DS)
          }
      return fV
    }

    function QS(VV) {
      return VV.fuelHeat <= VV.cooling && VV.fuelHeat <= VV.size ? "fuel" : VV.cooling <= VV.size ? "cooling" : "size"
    }
    const oS = lS;

    function hS(VV, XV, PV) {
      return Math.round(VV * XV * PV * 25e3 * (1 + .25 * (Math.min(VV, XV, PV) - 2)))
    }

    function qS(VV) {
      return Math.max(0, Math.min(fX.f, VV))
    }

    function GS(VV, XV, PV) {
      const tV = XV * qS(PV);
      return VV <= 0 ? 0 : tV > 0 ? Math.min(200, 100 * VV / tV) : 200
    }

    function JS(VV, XV) {
      const PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? ES : 1;
      return Math.min(VV.fuelHeat * PV, VV.cooling * qS(XV), VV.size * PV)
    }

    function NS(VV) {
      return 2 + VV / 10
    }
    const RS = "buildAFactory2Game:";

    function MS(VV) {
      var XV;
      return null !== (XV = VV.baf2RxMood) && void 0 !== XV ? XV : function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const PV = [
          ["calm", 50],
          ["warm", oS],
          ["hot", CS]
        ];
        for (const [tV, pV] of PV)
          if (VV < pV + (tV === XV ? 3 : 0)) return tV;
        return "alarm"
      }(VV.baf2RxHeat)
    }
    const AS = 120;

    function yS(VV) {
      const XV = VV.baf2RxState;
      if ("running" === XV && VV.baf2RxHeat > CS) return {
        label: `${RS}rxState_tooHot`,
        tone: "bad",
        fix: `${RS}rxFix_tooHot`
      };
      switch (XV) {
        case "running":
          return {
            label: `${RS}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${RS}rxState_idle`, tone: "off", fix: `${RS}rxFix_idle`
          };
        case "scram":
          return {
            label: `${RS}rxState_scram`, tone: "off", fix: VV.baf2RxHeat < OS ? `${RS}rxFix_scramCool` : `${RS}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${RS}rxState_${XV}`, tone: "off", fix: `${RS}rxFix_${XV}`
          };
        case "melted":
          return {
            label: `${RS}rxState_melted`, tone: "bad", fix: `${RS}rxFix_melted`
          };
        default:
          return {
            label: `${RS}rxState_${XV}`, tone: "warn", fix: `${RS}rxFix_${XV}`
          }
      }
    }

    function xS(VV) {
      const [XV, PV, tV] = VV.baf2RxStats;
      return {
        fuelHeat: XV,
        cooling: PV * (VV.baf2RxCryo ? Math.max(1, qS(VV.baf2RxWater / 100)) : 1),
        size: tV
      }
    }

    function HS(VV) {
      var XV;
      const PV = "idle" === VV.baf2RxState || "running" === VV.baf2RxState && VV.baf2RxHeat <= CS || "scram" === VV.baf2RxState && VV.baf2RxHeat < OS;
      if (0 === (VV.baf2RxFlags & hV) || !VV.baf2RxFormed || !PV) return null;
      const {
        fuelHeat: tV,
        cooling: pV,
        size: fV
      } = xS(VV), IV = Math.min(tV, pV, fV), SV = QS({
        fuelHeat: tV,
        cooling: pV,
        size: fV
      }), gV = "cooling" === SV && !0 === VV.baf2RxCryoOpen && !VV.baf2RxCryo, jV = null !== (XV = VV.baf2RxCells) && void 0 !== XV ? XV : "", ZV = ("fuel" === SV || "cooling" === SV && !0 === VV.baf2RxCryo) && jV.length > 0 && !jV.includes(String(0)), cV = gV ? "Cryo" : "scram" === VV.baf2RxState ? "Off" : "";
      return IV < 12e3 ? {
        key: `${RS}rxGrow_${ZV?"full":SV}${cV}`,
        amount: IV
      } : null
    }

    function mS(VV, XV) {
      return VV[0] === XV[0] && VV[1] === XV[1] && VV[2] === XV[2]
    }

    function Vg(VV) {
      return [...VV].sort(((VV, XV) => Number(XV[2] < XV[1]) - Number(VV[2] < VV[1])))
    }

    function Xg(VV, XV) {
      return XV.some((XV => {
        let [PV, tV] = XV;
        return !(tV <= 0) && ["edge", "cap", "wall", "inside"].some((XV => PV === AP(VV, XV)))
      }))
    }

    function Pg(VV, XV, PV) {
      const tV = VV.baf2RxFuel - VV.baf2RxPu > 0 ? PV : 0;
      return {
        full: VV.baf2RxWaste > XV - 3,
        fullInS: tV > 0 ? Math.max(0, XV - VV.baf2RxWaste) / tV : null
      }
    }
    const tg = {
      frame: {
        size: .4,
        colour: [.2, .24, .32],
        alpha: .55
      },
      casing: {
        size: .4,
        colour: [.9, .94, 1],
        alpha: .55
      },
      cell: {
        size: .35,
        colour: [1, .82, .3],
        alpha: .55
      },
      rod: {
        size: .3,
        colour: [.71, 1, .23],
        alpha: .55
      },
      channel: {
        size: .3,
        colour: [.25, .82, .94],
        alpha: .55
      },
      graphite: {
        size: .3,
        colour: [.12, .12, .14],
        alpha: .6
      },
      wrong: {
        size: 1.04,
        colour: [1, .22, .18],
        alpha: .35
      }
    };

    function pg(VV) {
      return fg[VV]
    }
    const fg = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Ig(VV) {
      let [XV, PV, tV] = VV;
      return Math.ceil(WS(XV, PV, tV) * fX.p)
    }

    function Sg(VV, XV) {
      return "battery" === VV ? XV[0] * XV[1] * XV[2] : function(VV) {
        let [XV, PV, tV] = VV;
        return XV * PV * tV - Math.max(0, XV - 2) * Math.max(0, PV - 2) * Math.max(0, tV - 2)
      }(XV) - 1
    }

    function gg(VV) {
      const XV = Math.max(0, VV);
      if (XV < 10) return String(Math.round(10 * XV) / 10);
      if (XV < 1e4) return Math.round(XV).toLocaleString("en-US");
      if (XV < 1e6) return `${XV<1e5?(Math.floor(XV/100)/10).toFixed(1):Math.floor(XV/1e3)}k`;
      const PV = XV / 1e6;
      return `${PV<10?(Math.floor(100*PV)/100).toFixed(2):PV<100?(Math.floor(10*PV)/10).toFixed(1):Math.floor(PV)}M`
    }

    function jg(VV) {
      return VV <= 0 ? "0" : VV >= 10 ? String(Math.round(VV)) : VV.toFixed(VV >= 1 ? 1 : 2)
    }

    function Zg(VV) {
      const XV = hP(VV, 0),
        PV = hP(VV, DP(VV) - 1);
      return {
        lo: [Math.min(XV[0], PV[0]), Math.min(XV[1], PV[1]), Math.min(XV[2], PV[2])],
        hi: [Math.max(XV[0], PV[0]) + 1, Math.max(XV[1], PV[1]) + 1, Math.max(XV[2], PV[2]) + 1]
      }
    }

    function cg(VV, XV, PV) {
      const tV = [XV[0] - VV[0], XV[1] - VV[1], XV[2] - VV[2]],
        pV = [(VV[0] + XV[0]) / 2, (VV[1] + XV[1]) / 2, (VV[2] + XV[2]) / 2],
        fV = [];
      for (let IV = 0; IV < 3; IV++) {
        const SV = (IV + 1) % 3,
          gV = (IV + 2) % 3;
        for (const jV of [VV[SV], XV[SV]])
          for (const ZV of [VV[gV], XV[gV]]) {
            const VV = [0, 0, 0],
              XV = [PV, PV, PV];
            VV[IV] = pV[IV], XV[IV] = tV[IV] + PV, VV[SV] = jV, VV[gV] = ZV, fV.push([VV, XV])
          }
      }
      return fV
    }
    const bg = "buildAFactory2Game:",
      kg = [`${bg}colNorth`, `${bg}colEast`, `${bg}colSouth`, `${bg}colWest`];

    function Lg(VV) {
      return function(VV) {
        if (!Number.isFinite(VV)) return "";
        const XV = Math.max(1, Math.round(VV));
        if (XV < 60) return `${XV}s`;
        const PV = XV % 60;
        return 0 === PV ? XV / 60 + "m" : `${Math.floor(XV/60)}m ${PV}s`
      }(function(VV) {
        const XV = yP.FOCUS_BY_LASERS[Math.max(0, Math.min(4, VV))];
        return XV > 0 ? yP.NOVA_FOCUS / XV : 1 / 0
      }(VV))
    }

    function Tg(VV) {
      const XV = Math.abs(Math.round(VV));
      return XV < 1e3 ? Math.round(VV).toLocaleString("en-US") : XV < 1e6 ? `${XV<1e5?(VV/1e3).toFixed(1).replace(/\.0$/,""):Math.round(VV/1e3)}k` : `${(VV/1e6).toFixed(XV<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function wg(VV, XV, PV) {
      if (Pt(XV) >= 0) {
        const XV = function(VV, XV) {
          return VV.find((VV => {
            let {
              focus: PV
            } = VV;
            return PV[0] === XV[0] && PV[2] === XV[2] && (XV[1] === PV[1] || XV[1] === PV[1] - 1)
          }))
        }(VV, PV);
        if (!XV) return null;
        const pV = function(VV) {
          let XV = 0,
            PV = 0;
          for (let tV = 0; tV < 4; tV++) XV += VV.laser[tV] ? 1 : 0, PV += VV.live[tV] ? 1 : 0;
          return {
            lasers: XV,
            live: PV,
            focusPerS: yP.FOCUS_BY_LASERS[PV],
            drawPerS: yP.LASER_DRAW * PV
          }
        }({
          laser: XV.lasers,
          live: XV.live
        });
        if (0 === pV.lasers || "noLasers" === XV.state) return {
          key: `${bg}lookColNoLasers`
        };
        if (0 === pV.live) return {
          key: `${bg}lookColOff_blocked`
        };
        if (!(XV.on && pV.live > 0) && ("running" !== (tV = XV.state) && "slowed" !== tV)) return {
          key: `${bg}lookColOff_${XV.state}`
        };
        if (pV.live < pV.lasers) return {
          key: `${bg}lookColLasersSome`,
          params: {
            lasers: String(pV.lasers),
            live: String(pV.live)
          }
        };
        const fV = XV.open.filter(Boolean).length;
        return fV < 4 ? {
          key: `${bg}lookColLasersSpots`,
          params: {
            live: String(pV.live),
            spots: String(fV),
            time: Lg(pV.live)
          }
        } : {
          key: `${bg}lookColLasers`,
          params: {
            live: String(pV.live),
            time: Lg(pV.live)
          }
        }
      }
      var tV;
      if (!tt(XV)) return null;
      const pV = function(VV, XV) {
        for (const PV of VV) {
          const VV = St(PV.focus, [XV[0], XV[1], XV[2]]);
          if (VV && VV.FI === yP.LASER_D && PV.lasers[VV.dir]) return {
            entry: PV,
            dir: VV.dir
          }
        }
        return null
      }(VV, PV);
      if (!pV) return {
        key: `${bg}lookLaserNoCollider`
      };
      const {
        entry: fV,
        dir: IV
      } = pV;
      return fV.open[IV] ? fV.live[IV] ? {
        key: fV.on ? `${bg}lookLaserFiring` : `${bg}lookLaserReady`
      } : {
        key: `${bg}lookLaserBlocked`
      } : {
        key: `${bg}lookLaserClosed`
      }
    }

    function ng(VV, XV) {
      const PV = [];
      for (let tV = 1; tV < yP.LASER_D; tV++) VV & 1 << XV * (yP.LASER_D - 1) + tV - 1 && PV.push(tV);
      return PV
    }
    const eg = {
      firing: `${bg}colSlotFiring`,
      ready: `${bg}colSlotReady`,
      blocked: `${bg}colSlotBlocked`,
      empty: `${bg}colSlotEmpty`,
      closed: `${bg}colSlotClosed`
    };

    function sg(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const fV = jX(VV),
        IV = jX(XV),
        SV = jX(PV),
        gV = SV.filter(Boolean).length,
        jV = fV.filter(Boolean).length,
        ZV = [0, 1, 2, 3].map((VV => IV[VV] ? fV[VV] ? SV[VV] ? tV ? "firing" : "ready" : "blocked" : (VV => ng(pV, VV).length > 0)(VV) ? "blocked" : "empty" : "closed")),
        cV = ZV.indexOf("blocked"),
        bV = cV < 0 && jV > 0 ? ZV.indexOf("empty") : -1;
      return ZV.map(((VV, XV) => {
        const PV = XV === cV ? {
          key: `${bg}colSlotClear`
        } : XV === bV ? {
          key: `${bg}colSlotAdd`,
          params: {
            time: Lg(Math.min(4, gV + 1))
          }
        } : null;
        return {
          dir: XV,
          tone: VV,
          title: {
            key: "blocked" !== VV || fV[XV] ? eg[VV] : `${bg}colSlotGap`,
            keys: {
              dir: kg[XV]
            }
          },
          hint: PV
        }
      }))
    }

    function Yg(VV) {
      var XV;
      return "noPower" === VV.baf2ColState && VV.baf2ColRxState ? yS({
        baf2RxState: VV.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (XV = VV.baf2ColRxHeat) && void 0 !== XV ? XV : 0
      }) : null
    }

    function Ug(VV) {
      const XV = jX(VV.baf2ColSpots).filter(Boolean).length,
        PV = jX(VV.baf2ColLive);
      let tV = 0,
        pV = 0;
      return jX(VV.baf2ColLasers).forEach(((VV, XV) => {
        VV && (tV++, pV += PV[XV] ? 0 : 1)
      })), pV > 0 ? {
        key: `${bg}colSubSome`,
        params: {
          blocked: String(pV),
          lasers: String(tV)
        }
      } : XV < 4 ? {
        key: `${bg}colSubSpots`,
        params: {
          lasers: String(tV),
          spots: String(XV)
        }
      } : {
        key: `${bg}colSub`,
        params: {
          lasers: String(tV)
        }
      }
    }

    function Cg(VV) {
      const XV = Yg(VV);
      if ("idle" === VV.baf2ColRxState && XV) return {
        key: `${bg}colState_noPowerIdle`
      };
      if (XV) return {
        key: `${bg}colState_noPowerReactor`,
        keys: {
          state: XV.label
        }
      };
      if ("noInput" !== VV.baf2ColState) return {
        key: `${bg}colState_${VV.baf2ColState}`
      };
      const PV = String(Math.max(0, yP.NOVA_SA - VV.baf2ColSa)),
        tV = String(Math.max(0, yP.NOVA_GD - VV.baf2ColGd));
      return "0" !== PV && "0" !== tV ? {
        key: `${bg}colState_noInput`,
        params: {
          sa: PV,
          gd: tV
        }
      } : "0" !== PV ? {
        key: `${bg}colState_noStarAlloy`,
        params: {
          sa: PV
        }
      } : "0" !== tV ? {
        key: `${bg}colState_noGlowDust`,
        params: {
          gd: tV
        }
      } : {
        key: `${bg}colState_running`
      }
    }

    function lg(VV) {
      return VV.baf2ColP < 0 ? `${bg}colNext` : function(VV) {
        const XV = VV.baf2ColState;
        return VV.baf2ColP >= 0 && ("blocked" === XV || "noLasers" === XV || "noPower" === XV)
      }(VV) ? `${bg}colStalled` : null === Eg(VV) ? `${bg}colMaking` : `${bg}colNovaIn`
    }

    function Eg(VV) {
      if (VV.baf2ColP < 0 || VV.baf2ColWant <= 0) return null;
      const XV = VV.baf2ColFocusPerS * Math.min(1, VV.baf2ColDraw / VV.baf2ColWant);
      return XV > 0 ? Math.max(0, yP.NOVA_FOCUS - VV.baf2ColP) / XV : null
    }

    function Og(VV, XV) {
      const PV = [];
      for (let tV = 1; tV <= 3; tV++) {
        const pV = [VV[0], VV[1] - tV, VV[2]];
        if (!XV(pV)) return PV;
        PV.push(pV)
      }
      return []
    }

    function Fg(VV, XV) {
      const PV = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let tV = 0; tV < 4; tV++) {
        const pV = tV,
          fV = It(VV.focus, pV, yP.LASER_D);
        if (VV.lasers[tV] || !VV.open[tV] || !XV(fV)) continue;
        const IV = [];
        for (let PV = 1; PV < yP.LASER_D; PV++) {
          const tV = It(VV.focus, pV, PV);
          XV(tV) || IV.push(tV)
        }
        PV.supports.push(...Og(fV, XV)), 0 === IV.length ? PV.free.push(fV) : (PV.blocked.push(fV), PV.gaps.push(...IV))
      }
      return PV
    }
    const Kg = yP.LASER_D - .25,
      rg = 4,
      Wg = 2,
      dg = 16;
    const ag = {
        colours: [
          [90, 255, 60],
          [30, 200, 40]
        ],
        alpha: .9,
        size: [.07, .14],
        life: [.8, 1.4],
        power: [.2, .45],
        lift: .5,
        spread: .35,
        count: 2,
        blendMode: kS.g.Standard,
        soft: !0
      },
      ig = {
        green: ag,
        pink: {
          ...ag,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function zg(VV, XV) {
      const PV = {
        ...XV.params
      };
      for (const [pV, fV] of Object.entries(null !== (tV = XV.keys) && void 0 !== tV ? tV : {})) {
        var tV;
        PV[pV] = VV(fV)
      }
      return PV
    }
    const ug = "buildAFactory2Game:",
      vg = 2 * yP.LASER_D + 1,
      Dg = yP.LASER_D;

    function Bg(VV) {
      return VV(`${ug}colFocusTip`, {
        need: Tg(yP.NOVA_FOCUS)
      })
    }

    function Qg(VV, XV) {
      return VV(XV.key, zg(VV, XV))
    }

    function og(VV) {
      const XV = VV.getStatus();
      return {
        status: XV,
        entry: XV ? VV.entryAtRoot(XV.baf2ColAt) : void 0
      }
    }

    function hg(VV, XV) {
      return {
        left: 100 * (Dg + VV) / vg + "%",
        top: 100 * (Dg + XV) / vg + "%"
      }
    }

    function qg(VV) {
      let {
        status: XV,
        entry: PV
      } = VV;
      const tV = jX(XV.baf2ColLasers),
        pV = jX(XV.baf2ColSpots),
        fV = jX(XV.baf2ColLive),
        IV = !0 === (null === PV || void 0 === PV ? void 0 : PV.on),
        SV = yP.LASER_D,
        gV = [];
      for (let kV = 0; kV < 4; kV++) {
        const [VV, , XV] = ft[kV];
        if (fV[kV]) {
          const PV = 100 * (SV - 1) / vg,
            tV = VV + XV > 0 ? 100 * (Dg + 1) / vg : 100 * (Dg - (SV - 1)) / vg,
            pV = 100 * (Dg + .35) / vg,
            fV = 30 / vg,
            jV = 0 !== VV ? {
              left: `${tV}%`,
              width: `${PV}%`,
              top: `${pV}%`,
              height: `${fV}%`
            } : {
              top: `${tV}%`,
              height: `${PV}%`,
              left: `${pV}%`,
              width: `${fV}%`
            };
          gV.push((0, Sf.jsx)("i", {
            className: gp()("Baf2ColDiagramBeam", {
              Off: !IV
            }),
            style: jV
          }, `beam${kV}`))
        }
        const PV = tV[kV] ? "Baf2ColDiagramLaser" : pV[kV] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        gV.push((0, Sf.jsx)("i", {
          className: PV,
          style: hg(VV * SV, XV * SV)
        }, `spot${kV}`))
      }
      for (let kV = 0; kV < 4; kV++) {
        if (tV[kV] || !pV[kV]) continue;
        const [VV, , PV] = ft[kV];
        for (const tV of ng(null !== (jV = XV.baf2ColGaps) && void 0 !== jV ? jV : 0, kV)) {
          var jV;
          gV.push((0, Sf.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: hg(VV * tV, PV * tV)
          }, `gap${kV},${tV}`))
        }
      }
      for (const [kV, , LV] of null !== (ZV = null === PV || void 0 === PV ? void 0 : PV.blockers) && void 0 !== ZV ? ZV : []) {
        var ZV, cV, bV;
        const VV = kV - (null !== (cV = null === PV || void 0 === PV ? void 0 : PV.focus[0]) && void 0 !== cV ? cV : 0),
          XV = LV - (null !== (bV = null === PV || void 0 === PV ? void 0 : PV.focus[2]) && void 0 !== bV ? bV : 0);
        gV.push((0, Sf.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: hg(VV, XV)
        }, `block${VV},${XV}`))
      }
      return (0, Sf.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [gV, (0, Sf.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Gg(VV) {
      let {
        status: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), tV = jX(XV.baf2ColLive).filter(Boolean).length;
      return (0, Sf.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Bg(PV),
          children: PV(`${ug}colLadder`)
        }), (0, Sf.jsx)("ul", {
          children: [1, 2, 3, 4].map((VV => (0, Sf.jsx)("li", {
            className: gp()({
              On: VV === tV
            }),
            children: PV(`${ug}colLadderChip`, {
              lasers: String(VV),
              time: Lg(VV)
            })
          }, VV)))
        })]
      })
    }

    function Jg(VV) {
      let {
        item: XV,
        Zg: PV,
        need: tV,
        cap: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), IV = Math.min(PV, tV);
      return (0, Sf.jsxs)("li", {
        className: gp()("Baf2ColTile", {
          Short: PV < tV
        }),
        children: [(0, Sf.jsx)(Ng, {
          item: XV
        }), (0, Sf.jsx)("b", {
          className: "Baf2ColTileValue",
          children: fV(`${ug}colOutOf`, {
            amount: String(IV),
            cap: String(tV)
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Sf.jsx)("i", {
            style: {
              width: 100 * IV / tV + "%"
            }
          })
        }), PV > tV && (0, Sf.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: fV(`${ug}colIntakeHeld`, {
            amount: String(PV),
            cap: String(pV)
          })
        })]
      })
    }

    function Ng(VV) {
      let {
        item: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)();
      return (0, Sf.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, hp.f)(PV, XV)
        })]
      })
    }

    function Rg(VV) {
      switch (VV.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Mg(VV) {
      var XV, PV, pV;
      let {
        store: fV,
        close: IV
      } = VV;
      const {
        t: SV
      } = (0, bp.F)(), gV = eI(), {
        status: jV,
        entry: ZV
      } = function(VV) {
        const [XV, PV] = (0, tV.useState)((() => og(VV)));
        return (0, tV.useEffect)((() => (PV(og(VV)), VV.subscribe((() => {
          PV(og(VV))
        })))), [VV]), XV
      }(fV), [cV, bV] = (0, tV.useState)(null), kV = null === jV || void 0 === jV ? void 0 : jV.baf2ColHold;
      (0, tV.useEffect)((() => {
        bV(null)
      }), [kV]);
      const LV = (0, tV.useRef)({
          p: -1,
          n: 0
        }),
        TV = null !== (XV = null === jV || void 0 === jV ? void 0 : jV.baf2ColP) && void 0 !== XV ? XV : -1;
      TV < LV.current.p && LV.current.n++, LV.current.p = TV;
      const wV = (0, tV.useRef)(null),
        [nV] = (0, tV.useState)((() => {
          return (VV = fV.heldAtOpen()) === mP || VV === Vt ? {
            key: `${bg}colBeltItIn`,
            item: VV
          } : null;
          var VV
        }));
      if (!jV) return null;
      const eV = jV.baf2ColMember,
        sV = jV.baf2ColP >= 0,
        YV = function(VV, XV) {
          if (VV.baf2ColP >= 0 && VV.baf2ColDraw > 0) {
            const XV = VV.baf2ColWant > 0 ? Math.min(1, VV.baf2ColDraw / VV.baf2ColWant) : 0;
            return {
              focus: VV.baf2ColFocusPerS * XV,
              draw: VV.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === VV.baf2ColState && XV && XV.draw > 0 ? {
            ...XV,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(jV, wV.current);
      wV.current = YV.draw > 0 ? YV : null;
      const UV = "slowed" === jV.baf2ColState || "noPower" === jV.baf2ColState,
        CV = Eg(jV),
        lV = null !== cV && void 0 !== cV ? cV : jV.baf2ColHold,
        EV = function(VV) {
          var XV, PV;
          return "idle" === VV.baf2ColRxState ? null : null !== (XV = null === (PV = Yg(VV)) || void 0 === PV ? void 0 : PV.fix) && void 0 !== XV ? XV : null
        }(jV),
        OV = null === EV && null === nV ? function(VV) {
          var XV;
          const PV = VV.baf2ColSentTo;
          if (!PV) return null;
          const tV = null !== (XV = VV.baf2ColSentHeld) && void 0 !== XV ? XV : null;
          return {
            key: null === tV ? `${bg}colNovaSentToMachine` : `${bg}colNovaSentTo`,
            target: PV,
            Zg: tV
          }
        }(jV) : null,
        FV = sV ? SV(`${ug}colFocusOf`, {
          focus: Tg(jV.baf2ColP),
          need: Tg(yP.NOVA_FOCUS)
        }) : null;
      return (0, Sf.jsx)(fI.c, {
        close: IV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Sf.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Sf.jsx)(Lp.e, {
                  itemName: xP,
                  amount: 0
                })
              }), (0, Sf.jsxs)("div", {
                children: [(0, Sf.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, hp.f)(SV, xP)
                }), (0, Sf.jsx)("p", {
                  children: Qg(SV, Ug(jV))
                })]
              })]
            }), (0, Sf.jsx)(II.g, {
              onClick: IV
            })]
          }), (0, Sf.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Sf.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Sf.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Sf.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: SV(lg(jV), {
                    time: null === CV ? "" : ff(SV, CV)
                  })
                }), (0, Sf.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Sf.jsx)("i", {
                    style: {
                      width: (sV ? 100 * jV.baf2ColP / yP.NOVA_FOCUS : 0) + "%"
                    }
                  }, LV.current.n)
                }), (0, Sf.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Sf.jsxs)("span", {
                    title: Bg(SV),
                    children: [(0, Sf.jsx)("b", {
                      children: Tg(YV.focus)
                    }), " ", SV(`${ug}colFocusPerS`)]
                  }), (0, Sf.jsxs)("span", {
                    className: gp()("Baf2ColDraw", {
                      Short: UV
                    }),
                    children: [(0, Sf.jsx)(kp.e, {
                      name: "bolt"
                    }), UV ? SV(`${ug}colDrawOf`, {
                      draw: Tg(jV.baf2ColDraw),
                      want: Tg(jV.baf2ColWant)
                    }) : SV(`${ug}colPowerPerS`, {
                      rate: Tg(YV.draw)
                    })]
                  }), null !== FV && (0, Sf.jsx)("span", {
                    className: "Soft",
                    children: FV
                  })]
                })]
              }), (0, Sf.jsx)("p", {
                className: gp()("Baf2ColState", Rg(jV)),
                children: Qg(SV, Cg(jV))
              }), null !== EV && (0, Sf.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SV(EV)
              }), null === EV && null !== nV && (0, Sf.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SV(nV.key, {
                  item: (0, hp.f)(SV, nV.item)
                })
              }), OV && (0, Sf.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SV(OV.key, {
                  target: (0, hp.f)(SV, OV.target),
                  amount: String(null !== (PV = OV.Zg) && void 0 !== PV ? PV : 0)
                })
              }), (0, Sf.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Sf.jsx)(Jg, {
                  item: mP,
                  Zg: jV.baf2ColSa,
                  need: yP.NOVA_SA,
                  cap: yP.SA_CAP
                }), (0, Sf.jsx)(Jg, {
                  item: Vt,
                  Zg: jV.baf2ColGd,
                  need: yP.NOVA_GD,
                  cap: yP.GD_CAP
                }), (0, Sf.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Sf.jsx)(Ng, {
                    item: "Nova Matter"
                  }), (0, Sf.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: SV(`${ug}colNovaHeld`, {
                      amount: String(jV.baf2ColOut),
                      cap: String(yP.OUT_CAP)
                    })
                  }), eV && (0, Sf.jsx)(II.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === jV.baf2ColOut,
                    onClick: () => {
                      gV.send(cX, {
                        baf2ColAt: jV.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: SV(`${ug}colTake`)
                  })]
                })]
              }), eV && (0, Sf.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": lV,
                className: gp()("Baf2ColHold", {
                  On: lV
                }),
                onClick: VV => {
                  VV.detail > 0 && VV.currentTarget.blur(), bV(!lV), gV.send(cX, {
                    baf2ColAt: jV.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !lV
                  })
                },
                children: [(0, Sf.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Sf.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Sf.jsx)("b", {
                    children: SV(`${ug}colHold`)
                  }), (0, Sf.jsx)("span", {
                    children: SV(`${ug}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Sf.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Sf.jsx)(qg, {
                status: jV,
                entry: ZV
              }), (0, Sf.jsx)("ul", {
                className: "Baf2ColSlots",
                children: sg(jV.baf2ColLasers, jV.baf2ColSpots, jV.baf2ColLive, YV.beamsOn, null !== (pV = jV.baf2ColGaps) && void 0 !== pV ? pV : 0).map((VV => (0, Sf.jsxs)("li", {
                  className: VV.tone,
                  children: [(0, Sf.jsx)("b", {
                    children: Qg(SV, VV.title)
                  }), null !== VV.hint && (0, Sf.jsx)("span", {
                    children: Qg(SV, VV.hint)
                  })]
                }, VV.dir)))
              }), (0, Sf.jsx)(Gg, {
                status: jV
              })]
            })]
          })]
        })
      })
    }
    const Ag = "buildAFactory2Game:",
      yg = 36e5,
      xg = 864e5;

    function Hg(VV, XV, PV) {
      return Math.max(0, Math.ceil((VV + XV - Math.max(PV, VV)) / 1e3))
    }

    function mg(VV) {
      return VV.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Vj(VV) {
      return "Homestead" === VV
    }

    function Xj(VV) {
      return function(VV) {
        let XV = 0;
        for (const PV of VV) {
          const VV = /^Island ([1-9]\d{0,5})$/.exec(PV);
          VV && (XV = Math.max(XV, Number(VV[1])))
        }
        return `Island ${XV+1}`
      }(VV.map((VV => VV.baf2IslandName)))
    }

    function Pj(VV, XV) {
      return function(VV) {
        return `${Ag}islandsBlocked${VV[0].toUpperCase()}${VV.slice(1)}`
      }("degraded" === VV && 0 === XV ? "stuck" : VV)
    }

    function tj(VV) {
      return VV.filter((VV => {
        var XV;
        return !VV.baf2IslandActive && void 0 === VV.baf2IslandUnreadable && void 0 === (null === (XV = VV.baf2IslandCoop) || void 0 === XV ? void 0 : XV.baf2CoopState)
      })).length
    }

    function pj(VV) {
      return "coopMoving" === VV || "coopUnreachable" === VV
    }

    function fj(VV, XV) {
      const PV = XV > 0;
      return {
        change: null === VV && !PV,
        switch: (null === VV || "degraded" === VV || pj(VV)) && !PV,
        rename: "loading" !== VV && "degraded" !== VV && "stuck" !== VV
      }
    }

    function Ij(VV, XV) {
      return void 0 === VV || "corrupt" === VV && XV
    }
    const Sj = Yp.b + 15e3;

    function gj(VV, XV, PV) {
      if (null !== VV && void 0 !== VV && VV.untilGone) {
        var tV;
        return !("dismiss" === VV.untilGone && void 0 === (null === (tV = XV.baf2IslandCoop) || void 0 === tV ? void 0 : tV.baf2CoopState)) && PV - VV.atMs < Sj
      }
      return void 0 !== VV && PV - VV.atMs < Yp.b && XV.baf2IslandName === VV.from
    }

    function jj(VV) {
      return "core" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.core : "islands" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.backToCore : void 0
    }

    function Zj(VV) {
      return `\0${VV}\0`
    }

    function cj(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tV = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const fV of Object.keys(PV)) tV[fV] = Zj(fV);
      let pV = Object.keys(tV).length > 0 ? VV(XV, tV) : VV(XV);
      for (const [fV, IV] of Object.entries(PV)) pV = pV.split(Zj(fV)).join(IV);
      return pV
    }

    function bj(VV, XV) {
      return VV ? XV ? "enabled" : "disabled" : "hidden"
    }
    const kj = {
      removed: `${Ag}islandsCoopRemoved`,
      deleted: `${Ag}islandsCoopDeleted`,
      notReady: `${Ag}islandsCoopNotReady`,
      gone: `${Ag}islandsCoopGone`
    };

    function Lj(VV) {
      var XV;
      return "member" !== (null === (XV = VV.baf2IslandCoop) || void 0 === XV ? void 0 : XV.baf2CoopRole) && "newer" !== VV.baf2IslandUnreadable
    }

    function Tj(VV, XV, PV, tV, pV, fV) {
      const IV = VV.baf2IslandActive,
        SV = VV.baf2IslandUnreadable,
        gV = VV.baf2IslandCoop,
        jV = function(VV, XV, PV) {
          return {
            switch: VV.switch && void 0 === XV,
            delete: VV.change && Ij(XV, PV)
          }
        }(XV, SV, tV),
        ZV = IV && void 0 !== gV && void 0 === gV.baf2CoopState && "coopUnreachable" === fV,
        cV = {
          switch: bj((!IV || ZV) && void 0 === SV, ZV || jV.switch),
          switchLabel: ZV ? "tryAgain" : "switch",
          rename: bj(!0, XV.rename),
          delete: bj(!IV, jV.delete),
          deleteWaits: !IV && Ij(SV, tV),
          people: bj(void 0 !== VV.baf2IslandInvitable || pV && IV && void 0 === SV && void 0 === gV, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        bV = !IV && jV.delete;
      if (void 0 === gV) return PV ? {
        ...cV,
        delete: bj(!IV, !1),
        deleteWaits: !1,
        note: bV ? {
          key: `${Ag}islandsCoopKeepOwn`
        } : null
      } : cV;
      const kV = gV.baf2CoopState,
        LV = gV.baf2CoopMembers.length > 1,
        TV = {
          ...cV,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== kV && "member" === gV.baf2CoopRole) return {
        ...TV,
        dismiss: bj(!0, XV.rename),
        note: {
          key: kj[kV],
          names: {
            owner: gV.baf2CoopOwner
          }
        }
      };
      if (void 0 !== kV) {
        let VV = {
          key: `${Ag}islandsCoopOwnLost`
        };
        return bV && LV ? VV = {
          key: `${Ag}islandsCoopDeleteMembers`
        } : bV && PV && (VV = {
          key: `${Ag}islandsCoopKeepOwn`
        }), {
          ...TV,
          delete: bj(!IV, jV.delete && !LV && !PV),
          deleteWaits: cV.deleteWaits && !LV && !PV,
          note: VV
        }
      }
      if ("member" === gV.baf2CoopRole) return {
        ...cV,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: bj(!0, IV ? XV.switch : XV.rename)
      };
      const wV = gV.baf2CoopManageHere;
      let nV = null;
      var eV;
      wV || IV ? bV && LV ? nV = {
        key: `${Ag}islandsCoopDeleteMembers`
      } : bV && PV && (nV = {
        key: `${Ag}islandsCoopKeepOwn`
      }) : nV = {
        key: null !== (eV = gV.baf2CoopLeft) && void 0 !== eV && eV.length ? `${Ag}islandsCoopManageThereClaim` : `${Ag}islandsCoopManageThere`
      };
      return {
        ...cV,
        rename: bj(!0, XV.rename && wV),
        delete: bj(!IV, jV.delete && !LV && !PV),
        deleteWaits: cV.deleteWaits && !LV && !PV,
        people: "enabled",
        peopleLabel: "players",
        unshare: bj(wV && IV && !LV, XV.change),
        remove: wV,
        note: nV
      }
    }

    function wj(VV) {
      var XV;
      const PV = VV.baf2IslandCoop;
      if ("owner" !== (null === PV || void 0 === PV ? void 0 : PV.baf2CoopRole) || void 0 !== PV.baf2CoopState || null === (XV = PV.baf2CoopLeft) || void 0 === XV || !XV.length) return null;
      const tV = VV.baf2IslandActive && PV.baf2CoopManageHere;
      return {
        left: PV.baf2CoopLeft,
        claim: tV,
        goThere: !tV && PV.baf2CoopManageHere
      }
    }

    function nj(VV) {
      return VV.baf2CoopMembers.length >= VV.baf2CoopMax
    }

    function ej(VV, XV, PV) {
      return void 0 !== VV && XV < VV.answer && PV - VV.atMs < Yp.b
    }
    const sj = "buildAFactory2Game:";

    function Yj(VV, XV) {
      return {
        onKeyDown: PV => {
          PV.stopPropagation(), PV.nativeEvent.isComposing || 229 === PV.nativeEvent.keyCode || ("Enter" === PV.key ? (PV.preventDefault(), VV()) : "Escape" === PV.key && (PV.preventDefault(), XV()))
        }
      }
    }

    function Uj(VV) {
      return {
        onKeyDown: XV => {
          "Escape" !== XV.key || XV.nativeEvent.isComposing || (XV.preventDefault(), XV.stopPropagation(), VV())
        }
      }
    }

    function Cj(VV) {
      VV.currentTarget.select()
    }

    function lj(VV, XV) {
      (0, tV.useEffect)((() => {
        var PV;
        VV && (null === (PV = XV.current) || void 0 === PV || PV.scrollIntoView({
          block: "nearest"
        }))
      }), [VV, XV])
    }

    function Ej(VV) {
      const [XV, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        const XV = document.querySelector(".UiRequests"),
          tV = VV.current;
        if (!XV || !tV || "undefined" === typeof ResizeObserver) return;
        const pV = () => {
          const VV = XV.getBoundingClientRect(),
            pV = tV.getBoundingClientRect(),
            fV = tV.parentElement,
            IV = fV && parseFloat(getComputedStyle(fV).paddingTop) || 0,
            SV = function(VV, XV, PV, tV) {
              if (!VV || VV.height <= 0 || VV.right <= XV.left || VV.left >= XV.right) return null;
              const pV = Math.max(tV, VV.bottom + 8);
              return {
                marginTop: Math.round(pV - tV),
                maxHeight: Math.max(0, Math.floor(PV - pV - tV))
              }
            }(VV, pV, window.innerHeight, IV);
          PV((VV => (null === VV || void 0 === VV ? void 0 : VV.marginTop) === (null === SV || void 0 === SV ? void 0 : SV.marginTop) && (null === VV || void 0 === VV ? void 0 : VV.maxHeight) === (null === SV || void 0 === SV ? void 0 : SV.maxHeight) ? VV : SV))
        };
        pV();
        const fV = new ResizeObserver(pV);
        return fV.observe(XV), window.addEventListener("resize", pV), () => {
          fV.disconnect(), window.removeEventListener("resize", pV)
        }
      }), [VV]), XV
    }

    function Oj() {
      (0, tV.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Fj(VV) {
      (0, tV.useEffect)((() => {
        var XV;
        null === (XV = VV.current) || void 0 === XV || XV.focus()
      }), [VV])
    }

    function Kj(VV) {
      const [XV, PV] = (0, tV.useState)(Date.now);
      return (0, tV.useEffect)((() => {
        const XV = window.setInterval((() => {
          PV(Date.now())
        }), VV);
        return () => {
          window.clearInterval(XV)
        }
      }), [VV]), XV
    }

    function rj(VV) {
      let {
        tier: XV,
        t: PV
      } = VV;
      const {
        kind: tV,
        short: pV
      } = wV(XV), fV = kV(XV, LV), IV = PV(`${sj}${fV.key}`, {
        ...fV.params,
        name: PV(`${sj}${nV(XV).nameKey}`)
      });
      return (0, Sf.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Sf.jsx)("span", {
          className: gp()("Baf2IslandTierPip", {
            Stage: "tier" !== tV
          }),
          "aria-hidden": "true",
          children: pV
        }), IV]
      })
    }

    function Wj(VV) {
      let {
        note: XV,
        className: PV,
        t: tV
      } = VV;
      return (0, Sf.jsx)("p", {
        className: gp()("Baf2IslandNote", PV),
        children: cj(tV, XV.key, XV.names, XV.params)
      })
    }
    const dj = "buildAFactory2Game:";

    function aj(VV) {
      let {
        message: XV,
        arrivedAtMs: PV,
        close: pV,
        leave: fV
      } = VV;
      const IV = eI(),
        {
          t: SV
        } = (0, bp.F)(),
        gV = Kj(1e3),
        jV = (0, tV.useRef)(null);
      Oj(), (0, tV.useEffect)((() => {
        var VV;
        null === (VV = jV.current) || void 0 === VV || VV.focus()
      }), []);
      const ZV = Hg(PV, XV.baf2TransferInMs, gV),
        cV = PV + XV.baf2TransferInMs - 1e3,
        [bV, kV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        const VV = window.setTimeout((() => {
          kV(cV)
        }), Math.max(0, cV - Date.now()));
        return () => {
          window.clearTimeout(VV)
        }
      }), [cV]);
      const LV = bV === cV || gV >= cV,
        TV = XV.baf2TransferIsland,
        wV = XV.baf2TransferOwner;
      return (0, Sf.jsx)(fI.c, {
        close: pV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Sf.jsxs)("section", {
          ref: jV,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === wV ? cj(SV, `${dj}islandsTransferOwn`, {
                  island: TV
                }) : cj(SV, `${dj}islandsTransfer`, {
                  island: TV,
                  owner: wV
                })
              }), (0, Sf.jsx)("p", {
                children: LV ? SV(`${dj}islandsTransferNow`) : SV(`${dj}islandsTransferIn`, {
                  time: ff(SV, ZV)
                })
              })]
            }), (0, Sf.jsx)(II.g, {
              ariaLabel: SV(`${dj}islandsClose`),
              onClick: pV
            })]
          }), !LV && (0, Sf.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Sf.jsx)("p", {
              className: "Baf2TransferNote",
              children: SV(`${dj}islandsTransferNote`)
            }), (0, Sf.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Sf.jsx)(II.d, {
                onClick: () => {
                  IV.send(PX, {
                    baf2CoopAction: "stay"
                  }), fV()
                },
                children: SV(`${dj}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var ij = PV(1728),
      zj = PV(1274),
      uj = PV.n(zj);
    const vj = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Dj = "buildAFactory2Game:",
      Bj = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Qj(VV, XV, PV) {
      return void 0 === XV ? PV : "string" === typeof XV ? XV : Array.isArray(XV) ? XV.map((XV => "string" === typeof XV ? XV : "translationKey" in XV ? VV(XV.translationKey) : "")).join("") : VV(XV.translationKey)
    }

    function oj(VV) {
      const XV = {};
      for (const [PV, tV] of Object.entries(null !== VV && void 0 !== VV ? VV : {})) XV[PV] = tV < 0 ? pf(tV) : tV.toLocaleString("en-US");
      return XV
    }

    function hj(VV, XV) {
      const PV = XV ? "touch" : "mouse";
      return {
        use: VV(`${Dj}lookUse_${PV}`),
        Use: VV(`${Dj}lookUseStart_${PV}`)
      }
    }
    const qj = (0, tV.memo)((function(VV) {
      let {
        item: XV
      } = VV;
      return (0, Sf.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Sf.jsx)(Lp.e, {
          itemName: XV,
          amount: 0
        })
      })
    }));

    function Gj(VV) {
      let {
        label: XV,
        percent: PV,
        progress: tV
      } = VV;
      return (0, Sf.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${XV}: ${tV}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": PV,
          children: (0, Sf.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${PV}%`
            }
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: tV
        })]
      })
    }

    function Jj(VV) {
      let {
        chips: XV
      } = VV;
      return (0, Sf.jsx)("span", {
        className: "Baf2QuestChips",
        children: XV.map((VV => {
          let [XV, PV, tV] = VV;
          const pV = PV >= tV;
          return (0, Sf.jsxs)("span", {
            className: gp()("Baf2QuestChip", {
              Met: pV
            }),
            children: [(0, Sf.jsx)(qj, {
              item: XV
            }), (0, Sf.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: pV ? `\u2713${tV}` : `${PV}/${tV}`
            })]
          }, XV)
        }))
      })
    }

    function Nj(VV, XV) {
      const {
        key: PV,
        params: tV
      } = kV(XV, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return VV(`${Dj}${PV}`, {
        ...tV,
        name: VV(`${Dj}${nV(XV).nameKey}`)
      })
    }

    function Rj(VV) {
      let {
        core: XV,
        t: PV
      } = VV;
      const [tV, pV] = XV, fV = pV > 0 ? Math.floor(100 * tV / pV) : 100;
      return (0, Sf.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": PV(`${Dj}questCoreLabel`, {
          have: String(tV),
          need: String(pV)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": fV,
        children: [(0, Sf.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: PV(`${Dj}questCore`, {
            percent: String(fV)
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Sf.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${fV}%`
            }
          })
        })]
      })
    }

    function Mj(VV) {
      let {
        rows: XV,
        t: PV
      } = VV;
      const tV = XV.filter((VV => VV.done)).length;
      return (0, Sf.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": PV(`${Dj}questStepsProgress`, {
          done: String(tV),
          total: String(XV.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": XV.length,
        "aria-valuenow": tV,
        children: XV.map((VV => (0, Sf.jsx)("span", {
          className: gp()("Baf2QuestSegment", {
            Done: VV.done,
            Current: VV.current
          })
        }, VV.id)))
      })
    }
    const Aj = (0, tV.memo)(xj, yj);

    function yj(VV, XV) {
      const PV = PV => VV.view.itemNames[PV] === XV.view.itemNames[PV];
      return VV.t === XV.t && VV.extra === XV.extra && (null === VV.row.item || PV(VV.row.item)) && VV.row.madeFor.every(PV) && VV.row.also.every(PV) && uj()(VV.row, XV.row)
    }

    function xj(VV) {
      let {
        row: XV,
        view: PV,
        t: tV,
        extra: pV
      } = VV;
      const {
        isTouchScreen: fV
      } = (0, fp.k)(["isTouchScreen"]), IV = XV.item ? function(VV, XV, PV) {
        return 1 !== PV && vj.has(VV) ? cp(XV) : null
      }(XV.key, XV.item, XV.total) : null, SV = IV ? tV(IV) : XV.item ? Qj(tV, PV.itemNames[XV.item], XV.item) : "", gV = XV.also.map((VV => Qj(tV, PV.itemNames[VV], VV))), jV = gV.join(", "), ZV = function(VV, XV) {
        var PV;
        return XV.length < 2 ? null !== (PV = XV[0]) && void 0 !== PV ? PV : "" : VV(`${Dj}listAnd`, {
          rest: XV.slice(0, -1).join(VV(`${Dj}listComma`)),
          last: XV[XV.length - 1]
        })
      }(tV, [SV, ...gV]), cV = tV(`${Dj}${XV.key}`, {
        ...hj(tV, fV),
        ...oj(XV.params),
        item: SV,
        also: jV,
        itemList: ZV,
        total: String(XV.total)
      }), [bV, ...kV] = cV.split("\n"), LV = XV.total > 1 && !XV.done && !XV.away;
      return (0, Sf.jsxs)("li", {
        className: gp()("Baf2QuestStep", {
          Done: XV.done,
          Current: XV.current,
          JustFinished: XV.justFinished,
          Away: XV.away
        }),
        children: [!XV.done && null !== XV.item && (0, Sf.jsx)(qj, {
          item: XV.item
        }), (XV.done || null === XV.item) && (0, Sf.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: XV.done ? "\u2713" : "\u25cb"
        }), (0, Sf.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Sf.jsx)("strong", {
            children: bV
          }), kV.length > 0 && (0, Sf.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kV.join(" ")
          }), !XV.done && XV.madeFor.length > 0 && (0, Sf.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: tV("buildAFactory2Game:questRowFor", {
              items: XV.madeFor.map((VV => Qj(tV, PV.itemNames[VV], VV))).join(" \u2192 ")
            })
          }), LV && (0, Sf.jsx)(Gj, {
            label: bV,
            percent: Math.round(100 * XV.amount / XV.total),
            progress: `${XV.amount.toLocaleString("en-US")}/${XV.total.toLocaleString("en-US")}`
          }), !XV.done && !XV.away && XV.chips && XV.chips.length > 0 && (0, Sf.jsx)(Jj, {
            chips: XV.chips
          }), pV]
        })]
      })
    }
    const Hj = "buildAFactory2Game:",
      mj = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      VZ = {
        on: `${Hj}tutorialButtonOn`,
        hud: `${Hj}tutorialButtonHud`,
        off: `${Hj}tutorialButtonOff`
      },
      XZ = {
        on: `${Hj}tutorialPickedOn`,
        hud: `${Hj}tutorialPickedHud`,
        off: `${Hj}tutorialPickedOff`
      };
    class PZ {
      constructor(VV, XV, PV) {
        this.requests = VV, this.quests = XV, this.toasts = PV
      }
      next() {
        const VV = function(VV) {
            return rV[(rV.indexOf(VV) + 1) % rV.length]
          }(this.quests.get().tutorial),
          XV = this.quests.setTutorial(VV);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: VV,
          baf2TutorialSeq: XV
        }), this.toasts.show({
          baf2ToastText: [(0, qV.qe)({
            translationKey: XZ[VV]
          }, qV.L.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function tZ(VV, XV) {
      let [PV, tV] = XV;
      return VV(`${Dj}${PV}`, oj(tV))
    }

    function pZ(VV) {
      let [XV, PV] = VV;
      return XV + JSON.stringify(PV)
    }

    function fZ(VV) {
      let {
        goal: XV,
        t: PV
      } = VV;
      return XV ? (0, Sf.jsx)("span", {
        className: "Baf2BookGoal",
        children: PV(`${Dj}${XV}`)
      }) : null
    }

    function IZ(VV) {
      let {
        view: XV,
        t: PV
      } = VV;
      if (!XV.name) return null;
      const tV = rp(XV.rows);
      return (0, Sf.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: PV(`${Dj}currentQuest`)
        }), (0, Sf.jsx)("strong", {
          className: "Baf2BookTitle",
          children: tZ(PV, XV.name)
        }), (0, Sf.jsx)(fZ, {
          goal: XV.goal,
          t: PV
        }), tV.length > 1 && (0, Sf.jsx)(Mj, {
          rows: tV,
          t: PV
        }), (0, Sf.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: XV.rows.map((VV => (0, Sf.jsx)(Aj, {
            row: VV,
            view: XV,
            t: PV
          }, VV.id)))
        }), XV.reward && (0, Sf.jsxs)("span", {
          className: "Baf2BookReward",
          children: [PV(`${Dj}questReward`), (0, Sf.jsx)(qj, {
            item: XV.reward
          }), Qj(PV, XV.itemNames[XV.reward], XV.reward)]
        })]
      })
    }

    function SZ(VV) {
      let {
        quest: XV,
        upcoming: PV,
        t: tV
      } = VV;
      return (0, Sf.jsxs)("li", {
        className: gp()("Baf2BookQuest", {
          Done: XV[3],
          Upcoming: PV
        }),
        children: [(0, Sf.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: XV[3] ? "\u2713" : "\u25cb"
        }), (0, Sf.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Sf.jsx)("strong", {
            className: "Baf2BookTitle",
            children: tZ(tV, XV)
          }), (0, Sf.jsx)(fZ, {
            goal: XV[2],
            t: tV
          })]
        })]
      })
    }

    function gZ(VV) {
      let {
        done: XV,
        total: PV,
        t: tV
      } = VV;
      const pV = PV > 0 ? Math.round(100 * XV / PV) : 0,
        fV = tV(`${Dj}questBookChapterProgress`, {
          done: String(XV),
          total: String(PV)
        });
      return (0, Sf.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": fV,
          "aria-valuemin": 0,
          "aria-valuemax": PV,
          "aria-valuenow": XV,
          children: (0, Sf.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${pV}%`
            }
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2BookProgressText",
          children: fV
        })]
      })
    }

    function jZ(VV) {
      let {
        view: XV,
        tier: PV,
        quests: tV,
        t: pV
      } = VV;
      const fV = PV === XV.tier,
        IV = (null !== tV && void 0 !== tV ? tV : []).filter((VV => !VV[4])),
        SV = (null !== tV && void 0 !== tV ? tV : []).filter((VV => VV[4])),
        gV = IV.filter((VV => VV[3])).length,
        jV = fV && XV.name ? pZ(XV.name) : null,
        ZV = IV.findIndex((VV => !VV[3] && pZ(VV) === jV));
      return (0, Sf.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Sf.jsx)("h3", {
            children: Nj(pV, PV)
          }), IV.length > 0 && (0, Sf.jsx)(gZ, {
            done: gV,
            total: IV.length,
            t: pV
          }), fV && XV.core && (0, Sf.jsx)(Rj, {
            core: XV.core,
            t: pV
          })]
        }), (0, Sf.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === tV && fV && (0, Sf.jsx)(IZ, {
            view: XV,
            t: pV
          }), IV.map(((VV, PV) => PV === ZV ? (0, Sf.jsx)(IZ, {
            view: XV,
            t: pV
          }, pZ(VV)) : (0, Sf.jsx)(SZ, {
            quest: VV,
            upcoming: !VV[3],
            t: pV
          }, pZ(VV))))]
        }), fV && XV.side && (0, Sf.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Sf.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: pV(`${Dj}questSide`)
          }), (0, Sf.jsx)("strong", {
            className: "Baf2BookTitle",
            children: tZ(pV, XV.side.name)
          }), (0, Sf.jsx)(fZ, {
            goal: XV.side.goal,
            t: pV
          }), (0, Sf.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Sf.jsx)(Aj, {
              row: XV.side.row,
              view: XV,
              t: pV
            })
          })]
        }), SV.length > 0 && (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: pV(`${Dj}questBookSidesDone`)
          }), (0, Sf.jsx)("ol", {
            className: "Baf2BookQuests",
            children: SV.map((VV => (0, Sf.jsx)(SZ, {
              quest: VV,
              upcoming: !1,
              t: pV
            }, pZ(VV))))
          })]
        })]
      })
    }

    function ZZ(VV) {
      var XV, PV, fV;
      let {
        store: IV,
        tutorial: SV,
        close: gV
      } = VV;
      const {
        t: jV
      } = (0, bp.F)(), cV = (0, ij.j)(Up, IV.get()), bV = null !== (XV = cV.tier) && void 0 !== XV ? XV : 1, [kV, LV] = (0, tV.useState)(null), nV = (null === kV || void 0 === kV ? void 0 : kV.at) === bV ? kV.tier : bV, eV = (0, tV.useRef)(null), sV = null !== cV.chapters;
      (0, tV.useEffect)((() => {
        var VV;
        eV.current && (eV.current.scrollTop = 0);
        const XV = null === (VV = eV.current) || void 0 === VV ? void 0 : VV.querySelector(".Baf2BookQuest.Current");
        if (eV.current && XV) {
          const VV = XV.getBoundingClientRect().bottom - eV.current.getBoundingClientRect().bottom;
          VV > 0 && (eV.current.scrollTop += Math.min(VV, XV.getBoundingClientRect().top - eV.current.getBoundingClientRect().top))
        }
      }), [nV, sV]);
      const YV = null === (PV = cV.chapters) || void 0 === PV ? void 0 : PV.find((VV => {
        let [XV] = VV;
        return XV === nV
      }));
      return (0, Sf.jsx)(fI.c, {
        close: gV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Bj,
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: jV(`${Dj}questBookTitle`)
            }), (0, Sf.jsx)(II.k, {
              className: "Baf2BookTutorialButton",
              disabled: !cV.tutorialKnown,
              ariaLabel: jV(VZ[cV.tutorial]),
              title: jV(VZ[cV.tutorial]),
              onClick: () => {
                SV.next()
              },
              children: (0, Sf.jsx)(kp.e, {
                name: mj[cV.tutorial]
              })
            }), (0, Sf.jsx)(II.g, {
              onClick: gV
            })]
          }), (0, Sf.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": jV(`${Dj}questBookChapters`),
            "data-pad-initial-area": !0,
            children: pV.slice(0, ZV()).map(((VV, XV) => {
              const PV = XV + 1,
                {
                  kind: tV,
                  short: pV
                } = wV(PV),
                fV = TV(PV, bV),
                IV = fV ? jV(`${Dj}coreAtomicHidden`) : Nj(jV, PV);
              return (0, Sf.jsx)("li", {
                children: (0, Sf.jsx)("button", {
                  type: "button",
                  className: gp()({
                    Stage: "tier" !== tV,
                    Atomic: "atomic" === tV,
                    Current: PV === bV,
                    Selected: PV === nV
                  }),
                  disabled: PV > bV,
                  "aria-pressed": PV === nV,
                  "aria-label": IV,
                  title: fV ? void 0 : IV,
                  onClick: () => {
                    LV({
                      tier: PV,
                      at: bV
                    })
                  },
                  children: fV ? "?" : pV
                })
              }, VV.nameKey)
            }))
          }), (0, Sf.jsxs)("div", {
            ref: eV,
            className: "Baf2BookBody",
            children: [Fp(cV) && nV === bV && (0, Sf.jsx)("p", {
              className: "Baf2BookEmpty",
              children: jV(`${Dj}questBookAllDone`)
            }), (0, Sf.jsx)(jZ, {
              view: cV,
              tier: nV,
              quests: null !== (fV = null === YV || void 0 === YV ? void 0 : YV[1]) && void 0 !== fV ? fV : null,
              t: jV
            })]
          })]
        })
      })
    }
    const cZ = "buildAFactory2Game:";

    function bZ(VV) {
      let {
        tiers: XV,
        from: PV,
        tier: tV,
        shown: pV,
        sk: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), SV = XV.map(((VV, XV) => {
        const SV = PV + XV,
          {
            kind: gV,
            short: jV
          } = wV(SV),
          ZV = TV(SV, tV);
        return (0, Sf.jsx)("li", {
          children: (0, Sf.jsx)("button", {
            type: "button",
            className: gp()({
              Stage: "tier" !== gV,
              Silhouette: ZV,
              Reached: SV <= tV,
              Current: SV === tV,
              Next: SV === tV + 1,
              Selected: SV === pV
            }),
            disabled: ZV,
            "aria-pressed": SV === pV,
            "aria-label": ZV ? IV(`${cZ}coreAtomicHidden`) : void 0,
            title: ZV ? void 0 : IV(`${cZ}${VV.nameKey}`),
            onClick: () => {
              fV(SV)
            },
            children: ZV ? "?" : jV
          })
        }, VV.nameKey)
      }));
      return (0, Sf.jsx)(Sf.Fragment, {
        children: SV
      })
    }

    function kZ(VV) {
      let {
        id: XV,
        label: PV,
        tiers: tV,
        from: pV,
        ...fV
      } = VV;
      return (0, Sf.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Sf.jsx)("span", {
          id: XV,
          className: "Baf2CoreLadderLabel",
          children: PV
        }), (0, Sf.jsx)("ol", {
          "aria-labelledby": XV,
          children: (0, Sf.jsx)(bZ, {
            ...fV,
            tiers: tV,
            from: pV
          })
        })]
      })
    }

    function LZ(VV) {
      const {
        t: XV
      } = (0, bp.F)(), PV = pV.findIndex((VV => void 0 !== VV.stage)), tV = pV.findIndex((VV => void 0 !== VV.reactorTier)), fV = PV < 0 ? pV : pV.slice(0, PV), IV = PV < 0 ? [] : pV.slice(PV, tV < 0 ? void 0 : tV), gV = tV < 0 || !SV() ? [] : pV.slice(tV);
      return (0, Sf.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Sf.jsx)(kZ, {
          ...VV,
          id: "baf2CoreTiersLabel",
          label: XV(`${cZ}coreTiersLabel`),
          tiers: fV,
          from: 1
        }), IV.length > 0 && (0, Sf.jsx)(kZ, {
          ...VV,
          id: "baf2CoreStagesLabel",
          label: XV(`${cZ}coreStagesLabel`),
          tiers: IV,
          from: PV + 1
        }), gV.length > 0 && (0, Sf.jsx)(kZ, {
          ...VV,
          id: "baf2CoreAtomicLabel",
          label: XV(`${cZ}coreAtomicLabel`),
          tiers: gV,
          from: tV + 1
        })]
      })
    }
    const TZ = "buildAFactory2Game:";

    function wZ(VV) {
      let {
        item: XV,
        itemNames: PV,
        children: tV
      } = VV;
      return (0, Sf.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, Sf.jsx)(Tp.b, {
          text: PV[XV]
        }), tV]
      })
    }

    function nZ(VV) {
      const XV = new Map;
      for (const {
          block: tV
        }
        of VV.newDeposits) {
        var PV;
        XV.set(tV, (null !== (PV = XV.get(tV)) && void 0 !== PV ? PV : 0) + 1)
      }
      return [...XV]
    }

    function eZ(VV) {
      let {
        value: XV,
        label: PV,
        more: tV
      } = VV;
      return (0, Sf.jsxs)("li", {
        children: [(0, Sf.jsx)("strong", {
          children: XV
        }), (0, Sf.jsx)("span", {
          children: PV
        }), tV > 0 && (0, Sf.jsxs)("em", {
          children: ["+", tV]
        })]
      })
    }

    function sZ(VV) {
      let {
        items: XV,
        itemNames: PV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), [fV, IV] = (0, tV.useState)(null), SV = null !== fV && XV.includes(fV) ? fV : null;
      return (0, Sf.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Sf.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: pV(`${TZ}coreRewardUnlocks`)
        }), (0, Sf.jsx)("ul", {
          children: XV.map((VV => (0, Sf.jsx)("li", {
            children: (0, Sf.jsx)("button", {
              type: "button",
              className: gp()("Baf2PanelIcon", {
                Picked: VV === SV
              }),
              title: (0, hp.f)(pV, VV),
              "aria-label": (0, hp.f)(pV, VV),
              "aria-pressed": VV === SV,
              onClick: () => {
                IV(VV === SV ? null : VV)
              },
              children: (0, Sf.jsx)(Lp.e, {
                itemName: VV,
                amount: 0
              })
            })
          }, VV)))
        }), (0, Sf.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== SV && (0, Sf.jsxs)(Sf.Fragment, {
            children: [(0, Sf.jsx)(Tp.b, {
              text: PV[SV]
            }), " \xb7 ", (0, Sf.jsx)(Tp.b, {
              text: PV[FV(SV)]
            })]
          }), null === SV && pV(`${TZ}coreRecipeTap`)]
        })]
      })
    }

    function YZ(VV) {
      var XV, PV;
      let {
        def: tV,
        tier: pV,
        itemNames: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), SV = pV > 1 ? nV(pV - 1) : void 0, gV = Math.round(2 * tV.islandRadius), jV = SV ? Math.round(2 * SV.islandRadius) : gV, ZV = pV >= 3 ? ct(pV) : null;
      return (0, Sf.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Sf.jsxs)("ul", {
          className: gp()("Baf2CoreStats", {
            Four: null !== ZV
          }),
          children: [(0, Sf.jsx)(eZ, {
            value: `${gV}\xd7${gV}`,
            label: IV(`${TZ}coreStatIsland`),
            more: gV - jV
          }), (0, Sf.jsx)(eZ, {
            value: String(tV.machineAllowance),
            label: IV(`${TZ}coreStatMachines`),
            more: tV.machineAllowance - (null !== (XV = null === SV || void 0 === SV ? void 0 : SV.machineAllowance) && void 0 !== XV ? XV : tV.machineAllowance)
          }), (0, Sf.jsx)(eZ, {
            value: String(tV.beltAllowance),
            label: IV(`${TZ}coreStatBelts`),
            more: tV.beltAllowance - (null !== (PV = null === SV || void 0 === SV ? void 0 : SV.beltAllowance) && void 0 !== PV ? PV : tV.beltAllowance)
          }), null !== ZV && (0, Sf.jsx)(eZ, {
            value: String(ZV),
            label: IV(`${TZ}coreStatStorage`),
            more: ZV - (SV ? ct(pV - 1) : ZV)
          })]
        }), tV.reward && (0, Sf.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Sf.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: IV(`${TZ}coreRewardItem`)
          }), (0, Sf.jsx)(wZ, {
            item: tV.reward,
            itemNames: fV
          })]
        }), tV.newDeposits.length > 0 && (0, Sf.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Sf.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: IV(tV.newDeposits.length > 1 ? `${TZ}coreRewardDeposits` : `${TZ}coreRewardDeposit`)
          }), nZ(tV).map((VV => {
            let [XV, PV] = VV;
            return (0, Sf.jsx)(wZ, {
              item: XV,
              itemNames: fV,
              children: PV > 1 && ` \xd7${PV}`
            }, XV)
          }))]
        }), tV.unlocks.length > 0 && (0, Sf.jsx)(sZ, {
          items: tV.unlocks,
          itemNames: fV
        }), (0, Sf.jsx)(UZ, {
          tier: pV
        })]
      })
    }

    function UZ(VV) {
      let {
        tier: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), tV = Xp[XV];
      if (!tV) return null;
      const pV = Vp(XV, 0, 0).barrierMax !== Vp(XV - 1, 0, 0).barrierMax;
      return (0, Sf.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: pV ? Mt.Chestplate : Rt,
            amount: 0
          })
        }), PV(`${TZ}gearPerkLine`, {
          perk: PV(`${TZ}${tV}`)
        })]
      })
    }

    function CZ(VV, XV) {
      return null === VV ? XV : VV.value
    }

    function lZ(VV, XV, PV, tV) {
      return null === VV || PV - VV.atMs >= tV ? null : Object.is(VV.value, XV) ? VV.armed ? null : VV : VV.armed ? VV : {
        ...VV,
        armed: !0
      }
    }

    function EZ(VV, XV) {
      const PV = XV.filter((XV => {
        var PV;
        return !1 !== (null === (PV = VV.get(XV)) || void 0 === PV ? void 0 : PV.value)
      }));
      for (const [tV, pV] of VV) pV.value && !XV.includes(tV) && PV.push(tV);
      return PV
    }

    function OZ(VV, XV) {
      const [PV, pV] = (0, tV.useState)((() => new Map)), fV = () => {
        pV((XV => function(VV, XV, PV, tV) {
          var pV;
          let fV = null;
          for (const [IV, SV] of VV) {
            const pV = lZ(SV, XV(IV), PV, tV);
            pV !== SV && (fV ??= new Map(VV), null === pV ? fV.delete(IV) : fV.set(IV, pV))
          }
          return null !== (pV = fV) && void 0 !== pV ? pV : VV
        }(XV, VV, Date.now(), Yp.b)))
      };
      (0, tV.useEffect)((() => {
        fV()
      }), [XV]), (0, tV.useEffect)((() => {
        if (0 === PV.size) return;
        const VV = Math.min(...[...PV.values()].map((VV => VV.atMs))),
          XV = setTimeout(fV, Math.max(0, VV + Yp.b - Date.now()) + 1);
        return () => {
          clearTimeout(XV)
        }
      }), [PV, XV]);
      return [PV, (XV, PV) => {
        pV((tV => {
          const pV = new Map(tV);
          return pV.set(XV, function(VV, XV, PV) {
            return {
              value: VV,
              atMs: PV,
              armed: !Object.is(VV, XV)
            }
          }(PV, VV(XV), Date.now())), pV
        }))
      }]
    }
    const FZ = "buildAFactory2Game:";

    function KZ(VV) {
      let {
        message: XV,
        itemNames: PV
      } = VV;
      const pV = eI(),
        {
          t: fV
        } = (0, bp.F)(),
        [IV, SV] = (0, tV.useState)(!1),
        [gV, jV] = function(VV) {
          const [XV, PV] = OZ((XV => VV.includes(XV)), VV);
          return [EZ(XV, VV), PV]
        }(XV.baf2CoreBankPaused),
        ZV = new Set(gV),
        cV = [...XV.baf2CoreBanked];
      for (const tV of ZV) cV.some((VV => {
        let [XV] = VV;
        return XV === tV
      })) || cV.push([tV, 0]);
      return 0 === cV.length ? null : (0, Sf.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Sf.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": IV,
          onClick: () => {
            SV(!IV)
          },
          children: [(0, Sf.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: fV(`${FZ}coreBankedLater`)
          }), (0, Sf.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: cV.map((VV => {
              let [XV, PV] = VV;
              const tV = ZV.has(XV);
              return (0, Sf.jsxs)("span", {
                className: gp()({
                  Paused: tV
                }),
                title: tV ? fV(`${FZ}coreBankPausedTag`) : void 0,
                children: [(0, Sf.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Sf.jsx)(Lp.e, {
                    itemName: XV,
                    amount: 0
                  })
                }), PV, tV && (0, Sf.jsx)(kp.e, {
                  name: "pause"
                })]
              }, XV)
            }))
          }), (0, Sf.jsx)(kp.e, {
            name: IV ? "angle-up" : "angle-down"
          })]
        }), IV && (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)("ul", {
            children: cV.map((VV => {
              let [XV, tV] = VV;
              const IV = ZV.has(XV);
              return (0, Sf.jsxs)("li", {
                children: [(0, Sf.jsxs)(wZ, {
                  item: XV,
                  itemNames: PV,
                  children: [(0, Sf.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: tV
                  }), IV && (0, Sf.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: fV(`${FZ}coreBankPausedTag`)
                  })]
                }), (0, Sf.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Sf.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === tV,
                    onClick: () => {
                      pV.send(sV, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: XV,
                        baf2CoreAmount: tV
                      })
                    },
                    children: fV(`${FZ}coreTake`)
                  }), (0, Sf.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      pV.send(sV, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: XV
                      }), jV(XV, !IV)
                    },
                    children: fV(IV ? `${FZ}coreBankResume` : `${FZ}coreBankStop`)
                  })]
                })]
              }, XV)
            }))
          }), (0, Sf.jsx)("p", {
            className: "Baf2CoreHint",
            children: fV(`${FZ}coreBankNote`)
          })]
        })]
      })
    }
    const rZ = "buildAFactory2Game:";

    function WZ(VV) {
      const XV = Math.max(0, Math.floor(VV));
      return `${Math.floor(XV/60)}:${String(XV%60).padStart(2,"0")}`
    }

    function dZ(VV) {
      let {
        item: XV
      } = VV;
      return (0, Sf.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Sf.jsx)(Lp.e, {
          itemName: XV,
          amount: 0
        })
      })
    }

    function aZ() {
      return (0, Sf.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Sf.jsx)(kp.e, {
          name: "bolt"
        })
      })
    }

    function iZ(VV) {
      let {
        charge: XV,
        hint: PV,
        itemNames: tV
      } = VV;
      const pV = eI(),
        {
          t: fV
        } = (0, bp.F)(),
        [IV, SV, gV, jV, ZV, cV, bV] = XV,
        [kV, LV] = function(VV) {
          var XV;
          const [PV, tV] = OZ((() => VV), VV);
          return [CZ(null !== (XV = PV.get("")) && void 0 !== XV ? XV : null, VV), VV => {
            tV("", VV)
          }]
        }(bV),
        TV = kV === bV ? cV : !kV,
        wV = jV >= ZV,
        nV = IV.find((VV => {
          let [, XV, PV] = VV;
          return PV < .9 * XV
        }));
      let eV = `${rZ}coreChargeWaiting`,
        YV = {};
      return wV ? eV = `${rZ}coreChargeDone` : kV ? eV = `${rZ}coreChargeStopped` : TV && PV ? (eV = `${rZ}${PV[0]}`, YV = {
        item: (0, hp.f)(fV, PV[1])
      }) : TV && nV ? (eV = `${rZ}coreChargeShort`, YV = {
        item: (0, hp.f)(fV, nV[0])
      }) : TV && SV > 0 && !gV ? eV = `${rZ}coreChargePower` : TV && (eV = `${rZ}coreChargeRunning`), (0, Sf.jsxs)("div", {
        className: gp()("Baf2CoreCharge", {
          Waiting: !TV && !wV,
          Done: wV
        }),
        children: [(0, Sf.jsxs)("h4", {
          children: [fV(`${rZ}coreChargeTitle`), (0, Sf.jsx)("span", {
            children: fV(`${rZ}coreChargeProgress`, {
              done: WZ(jV),
              need: WZ(ZV)
            })
          })]
        }), (0, Sf.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Sf.jsx)("div", {
            style: {
              width: 100 * Math.min(jV, ZV) / ZV + "%"
            }
          })
        }), (0, Sf.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [IV.map((VV => {
            var XV;
            let [PV, pV, IV] = VV;
            const SV = IV >= .9 * pV;
            return (0, Sf.jsxs)("li", {
              className: gp()({
                Done: SV,
                Short: TV && !SV
              }),
              children: [(0, Sf.jsx)(dZ, {
                item: PV
              }), (0, Sf.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Sf.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Sf.jsx)(Tp.b, {
                    text: null !== (XV = tV[PV]) && void 0 !== XV ? XV : PV
                  }), (0, Sf.jsx)("span", {
                    children: fV(`${rZ}coreChargeItem`, {
                      now: String(IV),
                      need: String(pV)
                    })
                  })]
                }), (0, Sf.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Sf.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*IV/pV)}%`
                    }
                  })
                })]
              })]
            }, PV)
          })), SV > 0 && (0, Sf.jsxs)("li", {
            className: gp()("Baf2CoreChargePower", {
              Short: TV && !gV
            }),
            children: [(0, Sf.jsx)(aZ, {}), (0, Sf.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Sf.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Sf.jsx)("span", {
                  children: fV(`${rZ}coreChargePowerRow`, {
                    power: pX(SV)
                  })
                })
              })
            })]
          })]
        }), (0, Sf.jsx)("p", {
          className: "Baf2CoreHint",
          children: fV(eV, YV)
        }), !wV && (TV || kV) && (0, Sf.jsx)("button", {
          type: "button",
          className: gp()("Baf2CoreChargeToggle", {
            Stopped: kV
          }),
          onClick: () => {
            pV.send(sV, {
              baf2CoreAction: "chargePause"
            }), LV(!kV)
          },
          children: fV(kV ? `${rZ}coreChargeRestart` : `${rZ}coreChargeStop`)
        })]
      })
    }

    function zZ(VV) {
      let {
        charge: XV,
        reached: PV,
        itemNames: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)();
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2CoreCharge", {
          Done: PV
        }),
        children: [(0, Sf.jsxs)("h4", {
          children: [pV(`${rZ}coreChargeTitle`), (0, Sf.jsx)("span", {
            children: pV(`${rZ}coreChargeSpecTime`, {
              time: WZ(XV.seconds)
            })
          })]
        }), (0, Sf.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [XV.items.map((VV => {
            var XV;
            let {
              item: fV,
              amount: IV
            } = VV;
            return (0, Sf.jsxs)("li", {
              className: gp()({
                Done: PV
              }),
              children: [(0, Sf.jsx)(dZ, {
                item: fV
              }), (0, Sf.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Sf.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Sf.jsx)(Tp.b, {
                    text: null !== (XV = tV[fV]) && void 0 !== XV ? XV : fV
                  }), (0, Sf.jsx)("span", {
                    children: pV(`${rZ}coreChargeSpecItem`, {
                      need: String(IV)
                    })
                  })]
                })
              })]
            }, fV)
          })), XV.powerPerS > 0 && (0, Sf.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Sf.jsx)(aZ, {}), (0, Sf.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Sf.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Sf.jsx)("span", {
                  children: pV(`${rZ}coreChargePowerRow`, {
                    power: pX(XV.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const uZ = "buildAFactory2Game:";

    function vZ(VV) {
      let {
        def: XV,
        reached: PV,
        banked: tV,
        itemNames: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)();
      return (0, Sf.jsx)("ul", {
        className: "Baf2CoreCost",
        children: XV.cost.map((VV => {
          let {
            item: XV,
            amount: IV
          } = VV;
          const SV = PV ? 0 : tV(XV);
          return (0, Sf.jsx)("li", {
            children: (0, Sf.jsx)(wZ, {
              item: XV,
              itemNames: pV,
              children: (0, Sf.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: SV > 0 ? fV(`${uZ}coreBankedFor`, {
                  amount: String(SV),
                  total: String(IV)
                }) : `\xd7${IV}`
              })
            })
          }, XV)
        }))
      })
    }

    function DZ(VV, XV) {
      if (XV >= ZV()) return VV(`${uZ}coreMaxTier`);
      const PV = jV[XV + 1];
      return PV && !PV.startsWith("upgradeCore") ? VV(`${uZ}coreGateQuest`, {
        quest: VV(`${uZ}quest_${PV}`)
      }) : VV(`${uZ}coreGateClosed`)
    }

    function BZ() {
      const {
        t: VV
      } = (0, bp.F)(), XV = eI(), PV = (0, tV.useRef)(null), pV = (0, tV.useRef)(Date.now());
      return lj(!0, PV), (0, Sf.jsx)("div", {
        ref: PV,
        className: "Baf2CoreGrow",
        children: (0, Sf.jsx)(II.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - pV.current >= 600 && XV.send(sV, {
              baf2CoreAction: "submit"
            })
          },
          children: VV(`${uZ}coreGrow`)
        })
      })
    }

    function QZ(VV) {
      let {
        message: XV,
        itemNames: PV,
        next: tV
      } = VV;
      const pV = eI(),
        {
          t: fV
        } = (0, bp.F)(),
        IV = XV.baf2CoreTier,
        SV = XV.baf2CoreReady,
        gV = XV.baf2CoreNeeds.filter((VV => {
          let [, XV, PV, tV] = VV;
          return tV > 0 && XV < PV
        })),
        jV = XV.baf2CoreNeeds.every((VV => {
          let [, XV, PV] = VV;
          return XV >= PV
        })),
        ZV = XV.baf2CoreKeep;
      return (0, Sf.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [SV && (0, Sf.jsx)(BZ, {}), (0, Sf.jsx)("h3", {
            children: fV(`${uZ}coreBring`)
          }), (0, Sf.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: XV.baf2CoreNeeds.map((VV => {
              let [XV, tV, IV, SV] = VV;
              return (0, Sf.jsxs)("li", {
                className: gp()({
                  Done: tV >= IV
                }),
                children: [(0, Sf.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Sf.jsx)(Lp.e, {
                    itemName: XV,
                    amount: 0
                  })
                }), (0, Sf.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Sf.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Sf.jsx)(Tp.b, {
                      text: PV[XV]
                    }), (0, Sf.jsxs)("span", {
                      children: [tV, "/", IV]
                    })]
                  }), (0, Sf.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Sf.jsx)("div", {
                      style: {
                        width: 100 * tV / IV + "%"
                      }
                    }), SV > 0 && (0, Sf.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * SV / IV + "%"
                      }
                    })]
                  })]
                }), SV > 0 && tV < IV && (0, Sf.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    pV.send(sV, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: XV
                    })
                  },
                  children: fV(`${uZ}coreDeposit`, {
                    amount: String(SV)
                  })
                })]
              }, XV)
            }))
          }), XV.baf2CoreCharge && (0, Sf.jsx)(iZ, {
            charge: XV.baf2CoreCharge,
            hint: XV.baf2CoreChargeHint,
            itemNames: PV
          }), !SV && gV.length > 1 && (0, Sf.jsx)(II.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              pV.send(sV, {
                baf2CoreAction: "submit"
              })
            },
            children: fV(`${uZ}coreHandOver`)
          }), !SV && void 0 !== ZV && (0, Sf.jsx)("p", {
            className: "Baf2CoreHint",
            children: fV(`${uZ}coreKeepRest`, {
              item: (0, hp.f)(fV, ZV)
            })
          }), !SV && !jV && 0 === gV.length && void 0 === ZV && (0, Sf.jsx)("p", {
            className: "Baf2CoreHint",
            children: fV(`${uZ}coreNothingHeld`)
          }), (0, Sf.jsx)(KZ, {
            message: XV,
            itemNames: PV
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Sf.jsx)("h3", {
            children: fV(`${uZ}coreRewards`)
          }), (0, Sf.jsx)(YZ, {
            def: tV,
            tier: IV + 1,
            itemNames: PV
          })]
        })]
      })
    }

    function oZ(VV) {
      let {
        message: XV,
        itemNames: PV,
        shown: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), fV = XV.baf2CoreTier, IV = nV(tV), SV = tV <= fV, gV = new Map(XV.baf2CoreBanked), jV = !eV(fV, YV(XV)) && tV === fV;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2CoreBody", {
          Locked: !SV
        }),
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Sf.jsx)("h3", {
            children: pV(SV ? `${uZ}coreItTook` : `${uZ}coreItNeeds`)
          }), 0 === IV.cost.length && (0, Sf.jsx)("p", {
            className: "Baf2CoreHint",
            children: pV(`${uZ}coreTierStart`)
          }), IV.cost.length > 0 && (0, Sf.jsx)(vZ, {
            def: IV,
            reached: SV,
            banked: VV => {
              var XV;
              return function(VV, XV, PV, tV) {
                let pV = VV;
                for (let IV = XV + 2; IV <= PV; IV++) {
                  var fV;
                  const VV = nV(IV).cost.find((VV => VV.item === tV)),
                    XV = Math.min(pV, null !== (fV = null === VV || void 0 === VV ? void 0 : VV.amount) && void 0 !== fV ? fV : 0);
                  if (IV === PV) return XV;
                  pV -= XV
                }
                return 0
              }(null !== (XV = gV.get(VV)) && void 0 !== XV ? XV : 0, fV, tV, VV)
            },
            itemNames: PV
          }), IV.charge && (0, Sf.jsx)(zZ, {
            charge: IV.charge,
            reached: SV,
            itemNames: PV
          }), jV && (0, Sf.jsxs)(Sf.Fragment, {
            children: [(0, Sf.jsx)("p", {
              className: "Baf2CoreHint",
              children: DZ(pV, fV)
            }), (0, Sf.jsx)(KZ, {
              message: XV,
              itemNames: PV
            })]
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Sf.jsx)("h3", {
            children: pV(SV ? `${uZ}coreGave` : `${uZ}coreLockedRewards`)
          }), (0, Sf.jsx)(YZ, {
            def: IV,
            tier: tV,
            itemNames: PV
          })]
        })]
      })
    }

    function hZ(VV, XV) {
      const {
        key: PV,
        params: tV
      } = kV(XV - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return VV(`${uZ}${PV}`, tV)
    }
    const qZ = "buildAFactory2Game:",
      GZ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      JZ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function NZ(VV) {
      let {
        view: XV,
        close: PV,
        askIslands: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), [IV, SV] = (0, tV.useState)(!1);
      (0, tV.useEffect)((() => {
        if (!IV) return;
        const VV = window.setTimeout((() => {
          SV(!1)
        }), Yp.b);
        return () => {
          window.clearTimeout(VV)
        }
      }), [IV]);
      const {
        message: gV,
        itemNames: jV
      } = XV, ZV = gV.baf2CoreTier, cV = nV(ZV), bV = eV(ZV, YV(gV)), [TV, wV] = gV.baf2CoreMachines, [sV, UV] = gV.baf2CoreBelts, CV = gV.baf2CoreStorage, lV = gV.baf2CoreReady, [EV, OV] = (0, tV.useState)(null), FV = (null === EV || void 0 === EV ? void 0 : EV.at) === ZV && EV.ready === lV ? EV.tier : bV ? ZV + 1 : ZV;
      let KV = "coreTierLocked";
      FV <= ZV ? KV = "coreTierReached" : FV === ZV + 1 && (KV = "coreTierNext");
      const rV = fV(`${qZ}${nV(FV).nameKey}`),
        WV = FV === ZV + 1 ? bV : null,
        dV = kV(FV, {
          tier: KV,
          stage: GZ[KV],
          atomic: JZ[KV]
        }),
        aV = fV(`${qZ}${dV.key}`, {
          ...dV.params,
          name: rV
        }),
        iV = kV(ZV, LV),
        zV = fV(`${qZ}${iV.key}`, {
          ...iV.params,
          name: fV(`${qZ}${cV.nameKey}`)
        });
      return (0, Sf.jsx)(fI.c, {
        close: PV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2CoreTitle",
                children: fV(`${qZ}coreTitle`)
              }), void 0 !== gV.baf2CoreIslandName && (0, Sf.jsx)("p", {
                className: "Baf2CoreIsland",
                children: gV.baf2CoreIslandName
              }), (0, Sf.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Sf.jsx)("span", {
                  children: zV
                }), (0, Sf.jsx)("span", {
                  className: gp()({
                    Full: TV >= wV
                  }),
                  children: fV(`${qZ}coreMachineCount`, {
                    amount: String(TV),
                    total: String(wV)
                  })
                }), (0, Sf.jsx)("span", {
                  className: gp()({
                    Full: sV >= UV
                  }),
                  children: fV(`${qZ}coreBeltCount`, {
                    amount: String(sV),
                    total: String(UV)
                  })
                }), void 0 !== CV && (0, Sf.jsx)("span", {
                  className: gp()({
                    Full: CV[0] >= CV[1]
                  }),
                  children: fV(`${qZ}coreStorageCount`, {
                    amount: String(CV[0]),
                    total: String(CV[1])
                  })
                })]
              })]
            }), (0, Sf.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [gV.baf2CoreIslands && (0, Sf.jsx)(II.d, {
                className: "Baf2CoreIslandsButton",
                disabled: IV,
                onClick: () => {
                  SV(!0), pV()
                },
                children: fV(`${qZ}islandsOpenButton`)
              }), (0, Sf.jsx)(II.g, {
                onClick: PV
              })]
            })]
          }), (0, Sf.jsx)(LZ, {
            tier: ZV,
            shown: FV,
            sk: VV => {
              OV({
                tier: VV,
                at: ZV,
                ready: lV
              })
            }
          }), (0, Sf.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [aV, FV > ZV + 1 && (0, Sf.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: hZ(fV, FV)
            })]
          }), 6 === FV && FV > ZV && (0, Sf.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: fV(`${qZ}coreStagesNote`)
          }), 11 === FV && FV > ZV && (0, Sf.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: fV(`${qZ}coreAtomicNote`)
          }), WV && (0, Sf.jsx)(QZ, {
            message: gV,
            itemNames: jV,
            next: WV
          }), !WV && (0, Sf.jsx)(oZ, {
            message: gV,
            itemNames: jV,
            shown: FV
          })]
        })
      })
    }
    const RZ = {
      stepDropToRuin: "ruin",
      stepDropToOldWorks: "works",
      stepCometDrop: "comet",
      stepIsotopeAfterComet: "comet",
      stepCometOwedReady: "owed",
      stepIsotopeReady: "owed",
      stepIsotopeAgain: "owed",
      stepIsotopeAgainHome: "owed",
      stepCometThenDig: "owed",
      stepDropToDig: "dig"
    };
    const MZ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Np,
      nameKey: "item:relayCoil",
      useKey: "buildAFactory2Game:dropSalvageCoil",
      params: {
        amount: String(2)
      }
    }, {
      item: "Deposit Seed (Copper)",
      nameKey: "buildAFactory2Game:dropSalvageSeedName",
      useKey: "buildAFactory2Game:dropSalvageSeed"
    }];

    function AZ(VV) {
      return VV.baf2DropCometOreOnly ? "dropCometOre" : VV.baf2DropCometIsotope ? "seed" === VV.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function yZ(VV) {
      let {
        message: XV,
        quests: PV,
        close: pV,
        leave: fV
      } = VV;
      const IV = eI(),
        {
          t: SV
        } = (0, bp.F)(),
        gV = (0, ij.j)(Up, PV.get()),
        jV = function(VV) {
          var XV;
          if (!WV(VV.tutorial)) return null;
          const PV = VV.rows.find((VV => VV.current)),
            tV = PV ? RZ[PV.key] : void 0;
          return null !== (XV = null !== tV && void 0 !== tV ? tV : VV.side ? RZ[VV.side.row.key] : void 0) && void 0 !== XV ? XV : null
        }(gV),
        ZV = null === gV.tier || Ap(gV.tier),
        cV = ZV ? MZ : MZ.filter((VV => {
          let {
            item: XV
          } = VV;
          return XV !== Np
        })),
        [bV, kV] = (0, tV.useState)(null),
        LV = null !== bV && void 0 !== bV ? bV : !XV.baf2DropFoundSalvage && ZV,
        TV = XV.baf2DropRuinDistance,
        wV = XV.baf2DropComet,
        nV = XV.baf2DropOldWorks,
        eV = XV.baf2DropGrove,
        sV = function(VV) {
          return 2 + Number(void 0 !== VV.baf2DropComet) + Number(!!VV.baf2DropOwedComet || void 0 !== VV.baf2DropOwedWaitMinutes) + Number(void 0 !== VV.baf2DropDigDistance) + Number(void 0 !== VV.baf2DropOldWorks) + Number(void 0 !== VV.baf2DropGrove)
        }(XV),
        YV = VV => {
          IV.send("baf2Drop", {
            baf2DropTo: VV
          }), fV()
        };
      let UV = SV("buildAFactory2Game:dropRuinNone");
      if (null !== TV) {
        let VV = XV.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        XV.baf2DropRuinOldWorks && (VV = "dropRuinOldWorks");
        const PV = void 0 === XV.baf2DropRuinCluster ? SV("buildAFactory2Game:dropRuinOpen") : SV("buildAFactory2Game:dropRuinCluster", {
          count: String(XV.baf2DropRuinCluster)
        });
        UV = `${SV(`buildAFactory2Game:${VV}`,{distance:String(TV)})} ${PV}`
      }
      let CV = SV("buildAFactory2Game:dropBelowDescription");
      void 0 !== XV.baf2DropBelowLook && (CV = SV("buildAFactory2Game:dropBelowLook", {
        look: SV(XV.baf2DropBelowLook)
      }));
      const lV = "buildAFactory2Game:wildsRegion_survivorGrove" === XV.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        EV = ff(SV, 60 * function(VV) {
          const [XV, PV] = (0, tV.useState)((() => Date.now())), [pV, fV] = (0, tV.useState)(XV);
          return (0, tV.useEffect)((() => {
            const VV = Date.now();
            PV(VV), fV(VV)
          }), [VV]), (0, tV.useEffect)((() => {
            const VV = window.setInterval((() => {
              fV(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(VV)
            }
          }), []), Math.max(1, VV.baf2DropRenewMinutes - Math.floor((pV - XV) / 6e4))
        }(XV)),
        OV = function(VV, XV, PV) {
          return "ruin" === VV && !PV || "owed" === VV && !XV.baf2DropOwedComet ? null : VV
        }(jV, XV, null !== TV),
        FV = function(VV) {
          for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
          return gp()("Baf2DropTile", ...PV, {
            Wanted: OV === VV
          })
        };
      return (0, Sf.jsx)(fI.c, {
        close: pV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Sf.jsxs)("section", {
          className: gp()("Baf2Panel Baf2DropMap", {
            Many: sV >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: SV("buildAFactory2Game:dropMapTitle")
              }), (0, Sf.jsx)("p", {
                children: SV("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Sf.jsx)(II.g, {
              onClick: pV
            })]
          }), (0, Sf.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== wV && (0, Sf.jsxs)(II.x, {
              className: FV("comet", "Baf2DropComet"),
              onClick: () => {
                YV("comet")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropComet")
              }), (0, Sf.jsx)("span", {
                children: SV(`buildAFactory2Game:${AZ(XV)}`, {
                  distance: String(wV)
                })
              })]
            }), XV.baf2DropOwedComet && (0, Sf.jsxs)(II.x, {
              className: FV("owed", "Baf2DropComet"),
              onClick: () => {
                YV("owed")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropOwedComet")
              }), (0, Sf.jsx)("span", {
                children: XV.baf2DropOwedIsotope ? SV("buildAFactory2Game:dropOwedIsotopeDescription") : SV("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== XV.baf2DropOwedWaitMinutes && (0, Sf.jsxs)(II.x, {
              className: FV("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropOwedComet")
              }), (0, Sf.jsx)("span", {
                children: SV("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(XV.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Sf.jsxs)(II.d, {
              className: FV("below"),
              onClick: () => {
                YV("below")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropBelow")
              }), (0, Sf.jsx)("span", {
                children: CV
              })]
            }), void 0 !== XV.baf2DropDigDistance && (0, Sf.jsxs)(II.o, {
              className: FV("dig"),
              onClick: () => {
                YV("dig")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropDig")
              }), (0, Sf.jsx)("span", {
                children: SV("buildAFactory2Game:dropDigDescription", {
                  distance: String(XV.baf2DropDigDistance),
                  y: pf(XV.baf2DropDigY)
                })
              })]
            }), void 0 !== eV && (0, Sf.jsxs)(II.o, {
              className: FV("grove", "Baf2DropGrove"),
              onClick: () => {
                YV("grove")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropGrove")
              }), (0, Sf.jsx)("span", {
                children: SV(`buildAFactory2Game:${lV}`, {
                  distance: String(eV)
                })
              })]
            }), (0, Sf.jsxs)(II.k, {
              className: FV("ruin"),
              disabled: null === TV,
              onClick: () => {
                YV("ruin")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropRuin")
              }), (0, Sf.jsx)("span", {
                children: UV
              })]
            }), void 0 !== nV && (0, Sf.jsxs)(II.I, {
              className: FV("works"),
              onClick: () => {
                YV("works")
              },
              children: [(0, Sf.jsx)("strong", {
                children: SV("buildAFactory2Game:dropOldWorks")
              }), (0, Sf.jsx)("span", {
                children: SV("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(nV)
                })
              })]
            })]
          }), (0, Sf.jsx)("p", {
            className: "Baf2DropRenew",
            children: SV("buildAFactory2Game:dropRenew", {
              time: EV
            })
          }), (0, Sf.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: LV,
            onToggle: VV => {
              VV.currentTarget.open !== LV && kV(VV.currentTarget.open)
            },
            children: [(0, Sf.jsx)("summary", {
              children: SV("buildAFactory2Game:dropSalvageWhat")
            }), (0, Sf.jsx)("p", {
              children: SV("buildAFactory2Game:dropSalvageIntro")
            }), (0, Sf.jsx)("ul", {
              children: cV.map((VV => {
                let {
                  item: XV,
                  nameKey: PV,
                  useKey: tV,
                  params: pV
                } = VV;
                return (0, Sf.jsxs)("li", {
                  children: [(0, Sf.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Sf.jsx)(Lp.e, {
                      itemName: XV,
                      amount: 0
                    })
                  }), (0, Sf.jsxs)("span", {
                    children: [(0, Sf.jsx)("strong", {
                      children: SV(PV)
                    }), ": ", SV(tV, pV)]
                  })]
                }, XV)
              }))
            })]
          })]
        })
      })
    }
    const xZ = "buildAFactory2Game:";

    function HZ(VV, XV) {
      return VV.sendIslandEdit(PX, {
        baf2CoopAction: "leave",
        baf2IslandId: XV.baf2IslandId
      })
    }

    function mZ(VV) {
      let {
        card: XV,
        canRename: PV,
        done: pV,
        t: fV
      } = VV;
      const IV = eI(),
        [SV, gV] = (0, tV.useState)(XV.baf2IslandName),
        jV = mg(SV),
        ZV = "" === jV || Vj(jV),
        cV = () => {
          !ZV && PV && (jV !== XV.baf2IslandName ? pV(IV.sendIslandEdit(XX, {
            baf2IslandsAction: "rename",
            baf2IslandId: XV.baf2IslandId,
            baf2IslandName: jV
          })) : pV(null))
        },
        bV = () => {
          pV(null)
        };
      return (0, Sf.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Uj(bV),
        children: [(0, Sf.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [fV(`${xZ}islandsRenameLabel`), (0, Sf.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: SV,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cj,
            onChange: VV => {
              gV(VV.target.value)
            },
            ...Yj(cV, bV)
          })]
        }), "" === jV && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: fV(`${xZ}islandsRenameEmpty`)
        }), Vj(jV) && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: fV(`${xZ}islandsNameReserved`)
        }), (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Sf.jsx)(II.o, {
            disabled: ZV || !PV,
            onClick: cV,
            children: fV(`${xZ}islandsRenameSave`)
          }), (0, Sf.jsx)(II.d, {
            onClick: bV,
            children: fV(`${xZ}islandsCancel`)
          })]
        })]
      })
    }

    function Vc(VV) {
      let {
        card: XV,
        canDelete: PV,
        done: pV,
        t: fV
      } = VV;
      const IV = eI(),
        [SV, gV] = (0, tV.useState)(""),
        jV = function(VV, XV) {
          return mg(VV).toLowerCase() === mg(XV).toLowerCase()
        }(SV, XV.baf2IslandName),
        ZV = () => {
          jV && PV && pV(IV.sendIslandEdit(XX, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: XV.baf2IslandId
          }))
        },
        cV = () => {
          pV(null)
        },
        bV = Zj("name"),
        [kV, LV = ""] = fV(`${xZ}islandsDeleteConfirm`, {
          name: bV
        }).split(bV);
      return (0, Sf.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Uj(cV),
        children: [(0, Sf.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Sf.jsxs)("span", {
            children: [kV, (0, Sf.jsx)("strong", {
              children: XV.baf2IslandName
            }), LV]
          }), (0, Sf.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: SV,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cj,
            onChange: VV => {
              gV(VV.target.value)
            },
            ...Yj(ZV, cV)
          })]
        }), wj(XV) && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: fV(`${xZ}islandsDeleteLeftBack`)
        }), (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Sf.jsx)(II.I, {
            disabled: !jV || !PV,
            onClick: ZV,
            children: fV(`${xZ}islandsDeleteForGood`)
          }), (0, Sf.jsx)(II.d, {
            onClick: cV,
            children: fV(`${xZ}islandsCancel`)
          })]
        })]
      })
    }

    function Xc(VV) {
      let {
        members: XV,
        t: PV
      } = VV;
      const tV = XV.length;
      return (0, Sf.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Sf.jsxs)("span", {
          children: [1 === tV ? PV(`${xZ}islandsPlayersOne`) : PV(`${xZ}islandsPlayers`, {
            count: String(tV)
          }), " "]
        }), XV.map(((VV, XV) => (0, Sf.jsxs)("span", {
          className: gp()("Baf2IslandMember", {
            Here: VV.baf2MemberHere
          }),
          title: VV.baf2MemberHere ? PV(`${xZ}islandsPlayerHere`) : void 0,
          children: [VV.baf2MemberName, XV < tV - 1 ? ", " : ""]
        }, VV.baf2MemberKey)))]
      })
    }

    function Pc(VV) {
      let {
        card: XV,
        answered: PV,
        nowMs: pV,
        t: fV
      } = VV;
      const IV = eI(),
        [SV, gV] = (0, tV.useState)(new Map),
        jV = wj(XV);
      if (!jV) return null;
      return (0, Sf.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Sf.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: fV(`${xZ}islandsLeftTitle`)
        }), (0, Sf.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: jV.left.map((VV => {
            const tV = VV.baf2LeftKey,
              ZV = ej(SV.get(tV), PV, pV),
              cV = function(VV) {
                return 1 === VV ? [`${Ag}islandsLeftItemsOne`] : [`${Ag}islandsLeftItems`, {
                  count: String(VV)
                }]
              }(VV.baf2LeftItems);
            return (0, Sf.jsx)("li", {
              className: gp()("Baf2IslandPerson", {
                Pending: ZV
              }),
              children: (0, Sf.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Sf.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: VV.baf2LeftName
                }), (0, Sf.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: fV(cV[0], cV[1])
                }), jV.claim && (0, Sf.jsx)(II.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: ZV,
                  onClick: () => {
                    (VV => {
                      const PV = IV.sendIslandEdit(PX, {
                        baf2CoopAction: "claim",
                        baf2IslandId: XV.baf2IslandId,
                        baf2LeftKey: VV
                      });
                      gV((XV => new Map(XV).set(VV, {
                        atMs: Date.now(),
                        answer: PV
                      })))
                    })(tV)
                  },
                  children: fV(`${xZ}islandsClaim`)
                })]
              })
            }, tV)
          }))
        }), jV.goThere && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: fV(`${xZ}islandsClaimGoThere`)
        })]
      })
    }

    function tc(VV) {
      let {
        card: XV,
        view: PV,
        blocked: pV,
        maxIslands: fV,
        answered: IV,
        nowMs: SV,
        done: gV,
        openSocial: jV,
        t: ZV
      } = VV;
      const cV = eI(),
        [bV, kV] = (0, tV.useState)(new Map),
        [LV, TV] = (0, tV.useState)(new Map),
        [wV, nV] = (0, tV.useState)(null),
        eV = (0, tV.useRef)(null);
      Fj(eV);
      const sV = XV.baf2IslandId,
        YV = XV.baf2IslandCoop,
        UV = null !== YV && void 0 !== YV && YV.baf2CoopMembers.some((VV => VV.baf2MemberKey === wV)) ? wV : null,
        CV = function(VV, XV) {
          const PV = VV.baf2IslandCoop;
          return PV && nj(PV) || null !== XV ? void 0 : VV.baf2IslandInvitable
        }(XV, pV),
        lV = function(VV, XV) {
          const PV = VV.baf2IslandCoop;
          return PV && nj(PV) ? {
            key: `${Ag}islandsCoopFull`,
            params: {
              max: String(PV.baf2CoopMax)
            }
          } : void 0 !== VV.baf2IslandInvitable && null === XV || PV && !PV.baf2CoopManageHere ? null : "degraded" === XV || "stuck" === XV ? {
            key: `${Ag}islandsInviteNotLoaded`
          } : null === XV || function(VV) {
            return "notHome" === VV || "wilds" === VV || "visiting" === VV
          }(XV) || pj(XV) ? {
            key: `${Ag}islandsInviteGoThere`
          } : {
            key: `${Ag}islandsInviteBusy`
          }
        }(XV, pV),
        EV = () => {
          var VV;
          nV(null), null === (VV = eV.current) || void 0 === VV || VV.focus()
        };
      return (0, Sf.jsxs)("div", {
        ref: eV,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Uj(null === UV ? gV : EV),
        children: [YV && (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: ZV(`${xZ}islandsPlayersTitle`, {
              count: String(YV.baf2CoopMembers.length),
              max: String(YV.baf2CoopMax)
            })
          }), (0, Sf.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: YV.baf2CoopMembers.map(((VV, XV) => {
              const tV = VV.baf2MemberKey,
                pV = ej(bV.get(tV), IV, SV);
              return (0, Sf.jsxs)("li", {
                className: gp()("Baf2IslandPerson", {
                  Pending: pV
                }),
                children: [(0, Sf.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Sf.jsx)("span", {
                    className: gp()("Baf2IslandPersonName", {
                      Here: VV.baf2MemberHere
                    }),
                    children: VV.baf2MemberName
                  }), VV.baf2MemberHere && (0, Sf.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: ZV(`${xZ}islandsPlayerHere`)
                  }), 0 === XV && (0, Sf.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: ZV(`${xZ}islandsPlayerOwner`)
                  }), PV.remove && XV > 0 && !pV && UV !== tV && (0, Sf.jsx)(II.K, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var VV;
                      nV(tV), null === (VV = eV.current) || void 0 === VV || VV.focus()
                    },
                    children: ZV(`${xZ}islandsRemove`)
                  })]
                }), UV === tV && (0, Sf.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Sf.jsx)("p", {
                    children: cj(ZV, `${xZ}islandsRemoveConfirm`, {
                      player: VV.baf2MemberName
                    })
                  }), (0, Sf.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Sf.jsx)(II.I, {
                      onClick: () => {
                        (VV => {
                          const XV = cV.sendIslandEdit(PX, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: sV,
                            baf2MemberKey: VV.baf2MemberKey
                          });
                          kV((PV => new Map(PV).set(VV.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: XV
                          }))), EV()
                        })(VV)
                      },
                      children: ZV(`${xZ}islandsRemoveYes`)
                    }), (0, Sf.jsx)(II.d, {
                      onClick: EV,
                      children: ZV(`${xZ}islandsCancel`)
                    })]
                  })]
                })]
              }, tV)
            }))
          })]
        }), (void 0 !== CV || null !== lV) && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ZV(`${xZ}islandsInviteTitle`)
        }), !YV && (void 0 !== CV || null !== lV) && (0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ZV(`${xZ}islandsInviteShareNote`)
        }), 0 === (null === CV || void 0 === CV ? void 0 : CV.length) && (0, Sf.jsx)(pc, {
          openSocial: jV,
          t: ZV
        }), void 0 !== CV && CV.length > 0 && (0, Sf.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: CV.map((VV => {
            const XV = !0 === VV.baf2InvitableSent || ej(LV.get(VV.baf2InvitableId), IV, SV);
            return (0, Sf.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Sf.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Sf.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: VV.baf2InvitableName
                }), VV.baf2InvitableFull && !XV && (0, Sf.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ZV(`${xZ}islandsInviteTheirFull`, {
                    max: String(fV)
                  })
                }), (XV || !VV.baf2InvitableFull) && (0, Sf.jsx)(II.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: XV,
                  onClick: () => {
                    (VV => {
                      const XV = cV.sendIslandEdit(PX, {
                        baf2CoopAction: "invite",
                        baf2IslandId: sV,
                        baf2InvitableId: VV
                      });
                      TV((PV => new Map(PV).set(VV, {
                        atMs: Date.now(),
                        answer: XV
                      })))
                    })(VV.baf2InvitableId)
                  },
                  children: ZV(XV ? `${xZ}islandsInvited` : `${xZ}islandsInvite`)
                })]
              })
            }, VV.baf2InvitableId)
          }))
        }), lV && (0, Sf.jsx)(Wj, {
          note: lV,
          t: ZV
        }), (0, Sf.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Sf.jsx)(II.d, {
            onClick: gV,
            children: ZV(`${xZ}islandsDone`)
          })
        })]
      })
    }

    function pc(VV) {
      let {
        openSocial: XV,
        t: PV
      } = VV;
      return (0, Sf.jsxs)(Sf.Fragment, {
        children: [(0, Sf.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: PV(XV ? `${xZ}islandsInviteNobody` : `${xZ}islandsInviteNobodyGuest`)
        }), XV && (0, Sf.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Sf.jsx)(II.d, {
            onClick: XV,
            children: PV("socialBar:social")
          })
        })]
      })
    }

    function fc(VV) {
      let {
        className: XV,
        text: PV,
        ConfirmButton: pV,
        confirmLabel: fV,
        canConfirm: IV,
        send: SV,
        done: gV,
        t: jV
      } = VV;
      const ZV = (0, tV.useRef)(null);
      Fj(ZV);
      const cV = () => {
        gV(null)
      };
      return (0, Sf.jsxs)("div", {
        ref: ZV,
        tabIndex: -1,
        className: gp()("Baf2IslandForm", XV),
        ...Uj(cV),
        children: [(0, Sf.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: PV
        }), (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Sf.jsx)(pV, {
            disabled: !IV,
            onClick: () => {
              IV && gV(SV())
            },
            children: fV
          }), (0, Sf.jsx)(II.d, {
            onClick: cV,
            children: jV(`${xZ}islandsCancel`)
          })]
        })]
      })
    }

    function Ic(VV) {
      return "hidden" !== VV
    }

    function Sc(VV) {
      var XV, PV;
      let {
        card: pV,
        keepOwn: fV,
        blocked: IV,
        maxIslands: SV,
        serverNowMs: gV,
        nowMs: jV,
        actions: ZV,
        full: cV,
        waits: bV,
        answered: kV,
        mode: LV,
        setMode: TV,
        pending: wV,
        onSent: nV,
        switchTo: eV,
        leave: sV,
        coopOn: YV,
        openSocial: UV,
        t: CV
      } = VV;
      const lV = eI(),
        EV = pV.baf2IslandActive,
        OV = EV ? null : function(VV, XV) {
          if (VV <= 0) return null;
          const PV = XV - VV;
          if (PV < Vf) return [`${Ag}islandsPlayedJustNow`];
          if (PV < yg) return [`${Ag}islandsPlayedMinutes`, {
            minutes: String(Math.floor(PV / Vf))
          }];
          if (PV < xg) return [`${Ag}islandsPlayedHours`, {
            hours: String(Math.floor(PV / yg))
          }];
          const tV = Math.floor(PV / xg);
          return 1 === tV ? [`${Ag}islandsPlayedDay`] : [`${Ag}islandsPlayedDays`, {
            days: String(tV)
          }]
        }(pV.baf2IslandLastPlayedMs, gV),
        FV = void 0 === (KV = pV.baf2IslandItems) ? null : 0 === KV ? [`${Ag}islandsItemsNone`] : 1 === KV ? [`${Ag}islandsItemsOne`] : [`${Ag}islandsItems`, {
          count: String(KV)
        }];
      var KV;
      const rV = function(VV) {
          return VV ? 1 === VV ? [`${Ag}islandsWaitingOne`] : [`${Ag}islandsWaiting`, {
            count: String(VV)
          }] : null
        }(pV.baf2IslandWaiting),
        WV = pV.baf2IslandUnreadable,
        dV = pV.baf2IslandCoop,
        aV = Tj(pV, ZV, fV, cV, YV, IV),
        iV = (0, tV.useRef)(null);
      lj(null !== LV, iV);
      const zV = () => {
          var VV;
          TV(null), null === (VV = iV.current) || void 0 === VV || VV.focus()
        },
        uV = (VV, XV) => {
          zV(), null !== VV && nV(VV, XV)
        },
        vV = (VV, XV) => CV(`${xZ}${VV}`, {
          time: ff(CV, XV)
        });
      return (0, Sf.jsxs)("li", {
        ref: iV,
        tabIndex: -1,
        className: gp()("Baf2IslandCard", {
          Active: EV,
          Pending: wV,
          Shared: void 0 !== dV
        }),
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Sf.jsx)("strong", {
            className: "Baf2IslandName",
            children: pV.baf2IslandName
          }), EV && (0, Sf.jsx)("span", {
            className: "Baf2IslandBadge",
            children: CV(`${xZ}islandsOnThis`)
          }), dV && (0, Sf.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: CV(`${xZ}islandsShared`)
          })]
        }), "member" === (null === dV || void 0 === dV ? void 0 : dV.baf2CoopRole) && (0, Sf.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cj(CV, `${xZ}islandsSharedBy`, {
            owner: dV.baf2CoopOwner
          })
        }), void 0 !== WV && (0, Sf.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: CV("newer" === WV ? `${xZ}islandsUnreadable` : `${xZ}islandsDamaged`)
        }), "corrupt" === WV && cV && (0, Sf.jsx)("p", {
          className: "Baf2IslandStats",
          children: CV(`${xZ}islandsDamagedFull`)
        }), void 0 === WV && (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)(rj, {
            tier: pV.baf2IslandTier,
            t: CV
          }), (0, Sf.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Sf.jsx)("span", {
              children: 1 === pV.baf2IslandQuestsDone ? CV(`${xZ}islandsQuestsDoneOne`) : CV(`${xZ}islandsQuestsDone`, {
                count: String(pV.baf2IslandQuestsDone)
              })
            }), (0, Sf.jsx)("span", {
              children: 1 === pV.baf2IslandMachines ? CV(`${xZ}islandsMachinesOne`) : CV(`${xZ}islandsMachines`, {
                count: String(pV.baf2IslandMachines)
              })
            }), FV && (0, Sf.jsx)("span", {
              children: CV(FV[0], FV[1])
            }), rV && (0, Sf.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: CV(rV[0], rV[1])
            }), OV && (0, Sf.jsx)("span", {
              children: CV(OV[0], OV[1])
            })]
          })]
        }), dV && void 0 === dV.baf2CoopState && "people" !== LV && (0, Sf.jsx)(Xc, {
          members: dV.baf2CoopMembers,
          t: CV
        }), null === LV && (0, Sf.jsx)(Pc, {
          card: pV,
          answered: kV,
          nowMs: jV,
          t: CV
        }), aV.note && (0, Sf.jsx)(Wj, {
          note: aV.note,
          className: gp()({
            Unreachable: void 0 !== (null === dV || void 0 === dV ? void 0 : dV.baf2CoopState)
          }),
          t: CV
        }), "rename" === LV && (0, Sf.jsx)(mZ, {
          card: pV,
          canRename: "enabled" === aV.rename,
          done: uV,
          t: CV
        }), "delete" === LV && (0, Sf.jsx)(Vc, {
          card: pV,
          canDelete: "enabled" === aV.delete,
          done: VV => {
            uV(VV, dV ? "delete" : void 0)
          },
          t: CV
        }), "people" === LV && (0, Sf.jsx)(tc, {
          card: pV,
          view: aV,
          blocked: IV,
          maxIslands: SV,
          answered: kV,
          nowMs: jV,
          done: zV,
          openSocial: UV,
          t: CV
        }), "leave" === LV && (0, Sf.jsx)(fc, {
          className: "Leave",
          text: cj(CV, `${xZ}islandsLeaveConfirm`, {
            island: pV.baf2IslandName,
            owner: null !== (XV = null === (PV = pV.baf2IslandCoop) || void 0 === PV ? void 0 : PV.baf2CoopOwner) && void 0 !== XV ? XV : ""
          }),
          ConfirmButton: II.I,
          confirmLabel: CV(`${xZ}islandsLeaveYes`),
          canConfirm: "enabled" === aV.leave,
          send: () => HZ(lV, pV),
          done: VV => {
            uV(VV, "leave"), null !== VV && EV && sV()
          },
          t: CV
        }), "unshare" === LV && (0, Sf.jsx)(fc, {
          className: "Unshare",
          text: cj(CV, `${xZ}islandsStopSharingConfirm`, {
            island: pV.baf2IslandName
          }),
          ConfirmButton: II.o,
          confirmLabel: CV(`${xZ}islandsStopSharing`),
          canConfirm: "enabled" === aV.unshare,
          send: () => lV.sendIslandEdit(PX, {
            baf2CoopAction: "unshare",
            baf2IslandId: pV.baf2IslandId
          }),
          done: VV => {
            uV(VV), null !== VV && sV()
          },
          t: CV
        }), null === LV && !wV && (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": pV.baf2IslandName,
          children: [Ic(aV.switch) && (0, Sf.jsx)(II.o, {
            disabled: "enabled" !== aV.switch,
            onClick: eV,
            children: "tryAgain" === aV.switchLabel ? CV(`${xZ}islandsTryAgain`) : bV.switch > 0 ? vV("islandsSwitchIn", bV.switch) : CV(`${xZ}islandsSwitch`)
          }), Ic(aV.rename) && (0, Sf.jsx)(II.d, {
            disabled: "enabled" !== aV.rename,
            onClick: () => {
              TV("rename")
            },
            children: CV(`${xZ}islandsRename`)
          }), Ic(aV.people) && (0, Sf.jsx)(II.d, {
            disabled: "enabled" !== aV.people,
            onClick: () => {
              TV("people")
            },
            children: CV("players" === aV.peopleLabel ? `${xZ}islandsPlayersButton` : `${xZ}islandsInviteButton`)
          }), Ic(aV.unshare) && (0, Sf.jsx)(II.d, {
            disabled: "enabled" !== aV.unshare,
            onClick: () => {
              TV("unshare")
            },
            children: CV(`${xZ}islandsStopSharing`)
          }), Ic(aV.dismiss) && (0, Sf.jsx)(II.d, {
            disabled: "enabled" !== aV.dismiss,
            onClick: () => {
              nV(HZ(lV, pV), "dismiss"), EV && sV()
            },
            children: CV(`${xZ}islandsDismiss`)
          }), Ic(aV.leave) && (0, Sf.jsx)(II.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== aV.leave,
            onClick: () => {
              TV("leave")
            },
            children: EV && bV.switch > 0 ? vV("islandsLeaveIn", bV.switch) : CV(`${xZ}islandsLeave`)
          }), Ic(aV.delete) && (0, Sf.jsx)(II.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== aV.delete,
            onClick: () => {
              TV("delete")
            },
            children: bV.change > 0 && aV.deleteWaits ? vV("islandsDeleteIn", bV.change) : CV(`${xZ}islandsDelete`)
          })]
        })]
      })
    }
    const gc = "buildAFactory2Game:";

    function jc(VV) {
      let {
        invite: XV,
        actions: PV,
        full: pV,
        maxIslands: fV,
        waitSeconds: IV,
        focus: SV,
        focused: gV,
        join: jV,
        decline: ZV,
        t: cV
      } = VV;
      const [bV, kV] = (0, tV.useState)(!1), LV = (0, tV.useRef)(null);
      lj(bV, LV), (0, tV.useEffect)((() => {
        var VV;
        SV && (kV(!0), null === (VV = LV.current) || void 0 === VV || VV.focus(), gV())
      }), [SV, gV]);
      const TV = function(VV, XV, PV, tV, pV) {
          return PV ? {
            join: !1,
            note: {
              key: `${Ag}islandsJoinTooMany`,
              params: {
                max: String(tV)
              }
            }
          } : VV.baf2InvitePlayers >= pV ? {
            join: !1,
            note: {
              key: `${Ag}islandsJoinFull`
            }
          } : {
            join: XV.switch,
            note: null
          }
        }(XV, PV, pV, fV, 10),
        wV = XV.baf2InviteIsland,
        nV = XV.baf2InvitePlayers,
        eV = () => {
          var VV;
          kV(!1), null === (VV = LV.current) || void 0 === VV || VV.focus()
        },
        sV = IV > 0 && null === TV.note ? cV(`${gc}islandsJoinIn`, {
          time: ff(cV, IV)
        }) : cV(`${gc}islandsJoin`);
      return (0, Sf.jsxs)("li", {
        ref: LV,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...bV ? Uj(eV) : {},
        children: [(0, Sf.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Sf.jsx)("strong", {
            className: "Baf2IslandName",
            children: wV
          })
        }), (0, Sf.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cj(cV, `${gc}islandsInvitedBy`, {
            owner: XV.baf2InviteOwner
          })
        }), (0, Sf.jsx)(rj, {
          tier: XV.baf2InviteTier,
          t: cV
        }), (0, Sf.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Sf.jsx)("span", {
            children: 1 === nV ? cV(`${gc}islandsPlayersCountOne`) : cV(`${gc}islandsPlayersCount`, {
              count: String(nV)
            })
          })
        }), TV.note && (0, Sf.jsx)(Wj, {
          note: TV.note,
          t: cV
        }), bV && (0, Sf.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: cj(cV, `${gc}islandsJoinConfirm`, {
            island: wV
          })
        }), !bV && (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": wV,
          children: [(0, Sf.jsx)(II.o, {
            disabled: !TV.join,
            onClick: () => {
              var VV;
              kV(!0), null === (VV = LV.current) || void 0 === VV || VV.focus()
            },
            children: sV
          }), (0, Sf.jsx)(II.d, {
            onClick: ZV,
            children: cV(`${gc}islandsDecline`)
          })]
        }), bV && (0, Sf.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Sf.jsx)(II.o, {
            disabled: !TV.join,
            onClick: jV,
            children: cV(`${gc}islandsJoinYes`)
          }), (0, Sf.jsx)(II.d, {
            onClick: eV,
            children: cV(`${gc}islandsCancel`)
          })]
        })]
      })
    }

    function Zc(VV) {
      let {
        invites: XV,
        actions: PV,
        full: tV,
        maxIslands: pV,
        waitSeconds: fV,
        focus: IV,
        focused: SV,
        leave: gV,
        declined: jV,
        t: ZV
      } = VV;
      const cV = eI();
      return (0, Sf.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Sf.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: ZV(`${gc}islandsInvitesTitle`)
        }), (0, Sf.jsx)("ul", {
          className: "Baf2IslandCards",
          children: XV.map((VV => {
            const XV = VV.baf2InviteId;
            return (0, Sf.jsx)(jc, {
              invite: VV,
              actions: PV,
              full: tV,
              maxIslands: pV,
              waitSeconds: fV,
              focus: IV === XV,
              focused: SV,
              join: () => {
                cV.send(PX, {
                  baf2CoopAction: "accept",
                  baf2InviteId: XV
                }), gV()
              },
              decline: () => {
                cV.send(PX, {
                  baf2CoopAction: "decline",
                  baf2InviteId: XV
                }), jV(XV)
              },
              t: ZV
            }, XV)
          }))
        })]
      })
    }
    const cc = "buildAFactory2Game:";

    function bc(VV) {
      let {
        cards: XV,
        activeName: PV,
        canStart: pV,
        waitSeconds: fV,
        leave: IV,
        t: SV
      } = VV;
      const gV = eI(),
        [jV, ZV] = (0, tV.useState)(!1),
        [cV, bV] = (0, tV.useState)(""),
        kV = (0, tV.useRef)(null);
      lj(jV, kV), (0, tV.useEffect)((() => {
        var VV;
        jV && (null === (VV = kV.current) || void 0 === VV || VV.focus())
      }), [jV]);
      const LV = Xj(XV),
        TV = mg(cV),
        wV = Vj(TV),
        nV = () => {
          pV && !wV && (gV.send(XX, {
            baf2IslandsAction: "new",
            baf2IslandName: TV === LV ? "" : TV
          }), IV())
        },
        eV = () => {
          var VV;
          ZV(!1), null === (VV = kV.current) || void 0 === VV || VV.focus()
        };
      return (0, Sf.jsxs)("li", {
        ref: kV,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...jV ? Uj(eV) : {},
        children: [(0, Sf.jsx)("strong", {
          className: "Baf2IslandName",
          children: SV(`${cc}islandsNewTitle`)
        }), !jV && (0, Sf.jsx)("p", {
          className: "Baf2IslandStats",
          children: SV(`${cc}islandsNewNote`)
        }), jV && (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: cj(SV, `${cc}islandsNewConfirm`, {
              name: PV
            })
          }), (0, Sf.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [SV(`${cc}islandsNewNameLabel`), (0, Sf.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: cV,
              placeholder: LV,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Cj,
              onChange: VV => {
                bV(VV.target.value)
              },
              ...Yj(nV, eV)
            })]
          }), wV && (0, Sf.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: SV(`${cc}islandsNameReserved`)
          })]
        }), (0, Sf.jsxs)("div", {
          className: gp()("Baf2IslandButtons", {
            Stacked: jV
          }),
          children: [(0, Sf.jsx)(II.o, {
            disabled: !pV || jV && wV,
            onClick: () => {
              if (!jV) return bV(LV), void ZV(!0);
              nV()
            },
            children: fV > 0 ? SV(`${cc}islandsNewIn`, {
              time: ff(SV, fV)
            }) : SV(jV ? `${cc}islandsNewConfirmButton` : `${cc}islandsNew`)
          }), jV && (0, Sf.jsx)(II.d, {
            onClick: eV,
            children: SV(`${cc}islandsCancel`)
          })]
        })]
      })
    }

    function kc(VV) {
      var XV, PV;
      let {
        message: pV,
        arrivedAtMs: fV,
        close: IV,
        leave: SV,
        openSocial: gV
      } = VV;
      const jV = eI(),
        {
          t: ZV
        } = (0, bp.F)(),
        cV = Kj(1e3),
        [bV, kV] = (0, tV.useState)(null),
        [LV, TV] = (0, tV.useState)(new Map),
        [wV, nV] = (0, tV.useState)(new Set),
        eV = pV.baf2IslandCards,
        sV = function(VV, XV, PV, tV) {
          return (null !== VV && void 0 !== VV ? VV : []).filter((VV => XV + VV.baf2InviteLeftMs > PV && !tV.has(VV.baf2InviteId)))
        }(pV.baf2IslandsInvites, fV, cV, wV),
        YV = sV.map((VV => VV.baf2InviteId)).join(" "),
        UV = (0, tV.useRef)(null),
        CV = Ej(UV);
      Oj(), (0, tV.useEffect)((() => {
        var VV, XV;
        null !== (VV = UV.current) && void 0 !== VV && VV.contains(document.activeElement) || (null === (XV = UV.current) || void 0 === XV || XV.focus())
      }), [pV, YV]), (0, tV.useEffect)((() => {
        TV((VV => function(VV, XV, PV, tV) {
          const pV = new Map;
          for (const fV of XV) {
            const XV = VV.get(fV.baf2IslandId);
            XV && (void 0 !== XV.untilGone || tV < XV.answer) && gj(XV, fV, PV) && pV.set(fV.baf2IslandId, XV)
          }
          return pV.size === VV.size ? VV : pV
        }(VV, pV.baf2IslandCards, Date.now(), pV.baf2IslandsAnswered)))
      }), [pV]);
      const lV = Hg(fV, pV.baf2IslandsWaitMs, cV),
        EV = pV.baf2IslandsBlocked,
        OV = fj(EV, lV),
        FV = function(VV, XV) {
          const PV = fj(VV, 0);
          return {
            switch: PV.switch ? XV : 0,
            change: PV.change ? XV : 0
          }
        }(EV, lV),
        KV = eV.length >= pV.baf2IslandsMax,
        rV = eV.length > 0,
        WV = function(VV, XV, PV) {
          return VV + Math.max(0, PV - XV)
        }(pV.baf2IslandsNowMs, fV, cV),
        dV = null !== (XV = null === (PV = eV.find((VV => VV.baf2IslandActive))) || void 0 === PV ? void 0 : PV.baf2IslandName) && void 0 !== XV ? XV : "",
        aV = function(VV) {
          const XV = VV.filter(Lj).length;
          return XV <= 1 && XV < VV.length
        }(eV),
        iV = !0 === pV.baf2IslandsCoop,
        zV = function(VV, XV) {
          const PV = VV.find((VV => VV.baf2IslandActive)),
            tV = null === PV || void 0 === PV ? void 0 : PV.baf2IslandCoop;
          return PV && "member" === (null === tV || void 0 === tV ? void 0 : tV.baf2CoopRole) ? {
            key: `${Ag}islandsKeepOwnMember`,
            names: {
              owner: tV.baf2CoopOwner,
              island: PV.baf2IslandName
            }
          } : {
            key: XV ? `${Ag}islandsKeepOwn` : `${Ag}islandsKeepOwnSolo`
          }
        }(eV, iV),
        [uV, vV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        void 0 !== pV.baf2IslandsFocusInvite && vV(pV.baf2IslandsFocusInvite)
      }), [pV]);
      const DV = (0, tV.useCallback)((() => {
          vV(null)
        }), []),
        BV = bV ? eV.find((VV => VV.baf2IslandId === bV.id)) : void 0,
        QV = bV && BV && "hidden" !== Tj(BV, OV, aV, KV, iV, EV)[bV.mode] ? bV : null;
      return (0, Sf.jsx)(fI.c, {
        close: IV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Sf.jsxs)("section", {
          ref: UV,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: CV ? {
            marginTop: `${CV.marginTop}px`,
            maxHeight: `${CV.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: ZV(`${cc}islandsTitle`)
              }), rV && (0, Sf.jsx)("p", {
                children: ZV(`${cc}islandsSubtitle`, {
                  count: String(eV.length),
                  max: String(pV.baf2IslandsMax)
                })
              })]
            }), (0, Sf.jsx)(II.g, {
              ariaLabel: ZV(`${cc}islandsClose`),
              onClick: IV
            })]
          }), (0, Sf.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== EV && (0, Sf.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: cj(ZV, Pj(EV, tj(eV)), {
                island: dV
              })
            }), rV && sV.length > 0 && (0, Sf.jsx)(Zc, {
              invites: sV,
              actions: OV,
              full: KV,
              maxIslands: pV.baf2IslandsMax,
              waitSeconds: FV.switch,
              focus: uV,
              focused: DV,
              leave: SV,
              declined: VV => {
                nV((XV => new Set(XV).add(VV)))
              },
              t: ZV
            }), rV && (0, Sf.jsxs)(Sf.Fragment, {
              children: [KV && (0, Sf.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: ZV(`${cc}islandsFull`, {
                  max: String(pV.baf2IslandsMax)
                })
              }), (0, Sf.jsx)("p", {
                className: "Baf2IslandsNote",
                children: cj(ZV, zV.key, zV.names)
              }), (0, Sf.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [eV.map((VV => {
                  const XV = VV.baf2IslandId;
                  return (0, Sf.jsx)(Sc, {
                    card: VV,
                    keepOwn: aV,
                    coopOn: iV,
                    openSocial: gV,
                    blocked: EV,
                    maxIslands: pV.baf2IslandsMax,
                    serverNowMs: WV,
                    nowMs: cV,
                    actions: OV,
                    full: KV,
                    waits: FV,
                    answered: pV.baf2IslandsAnswered,
                    mode: (null === QV || void 0 === QV ? void 0 : QV.id) === XV ? QV.mode : null,
                    setMode: VV => {
                      kV(null === VV ? null : {
                        id: XV,
                        mode: VV
                      })
                    },
                    pending: gj(LV.get(XV), VV, cV),
                    onSent: (PV, tV) => {
                      TV((pV => {
                        const fV = {
                          atMs: Date.now(),
                          from: VV.baf2IslandName,
                          answer: PV
                        };
                        return new Map(pV).set(XV, tV ? {
                          ...fV,
                          untilGone: tV
                        } : fV)
                      }))
                    },
                    leave: SV,
                    switchTo: () => {
                      jV.send(XX, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: XV
                      }), SV()
                    },
                    t: ZV
                  }, XV)
                })), !KV && (0, Sf.jsx)(bc, {
                  cards: eV,
                  activeName: dV,
                  canStart: OV.change,
                  waitSeconds: FV.change,
                  leave: SV,
                  t: ZV
                })]
              })]
            })]
          })]
        })
      })
    }
    var Lc = PV(4786);
    const Tc = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        hX: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      wc = Object.keys(Tc),
      nc = new Set([...Object.keys(BX), ...[...lX.Press.recipes, ...lX["Wire Mill"].recipes].map((VV => VV.output))]),
      ec = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      sc = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Yc = / Bar$|Alloy$/,
      Uc = /Porkchop|Beef|Mutton|Venison|Steak/,
      Cc = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const lc = (0, tV.memo)((function(VV) {
      let {
        item: XV,
        name: PV,
        amount: tV,
        selected: pV,
        small: fV,
        onPick: IV
      } = VV;
      return (0, Sf.jsxs)("button", {
        type: "button",
        className: gp()("Baf2TermTile", {
          On: pV,
          Small: fV
        }),
        "aria-label": `${PV}: ${tV}`,
        "aria-pressed": pV,
        onClick: () => {
          IV(XV)
        },
        children: [(0, Sf.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2TermCount",
          children: tf(tV, 1e4)
        }), !fV && (0, Sf.jsx)("span", {
          className: "Baf2TermName",
          children: PV
        })]
      })
    }));

    function Ec(VV) {
      let {
        store: XV,
        close: PV,
        send: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), {
        isTouchScreen: IV
      } = (0, fp.k)(["isTouchScreen"]);
      ! function(VV) {
        const [XV, PV] = (0, tV.useState)(VV.version);
        (0, tV.useEffect)((() => (PV(VV.version), VV.subscribe((() => {
          PV(VV.version)
        })))), [VV])
      }(XV);
      const [SV, gV] = (0, tV.useState)("all"), [jV, ZV] = (0, tV.useState)(!1), [cV, bV] = (0, tV.useState)(""), [kV, LV] = (0, tV.useState)(""), [TV, wV] = (0, tV.useState)(null), [nV, eV] = (0, tV.useState)(!1), [sV, YV, UV] = function() {
        const VV = (0, tV.useRef)(null),
          [XV, PV] = (0, tV.useState)(!1),
          pV = () => {
            const XV = VV.current;
            PV(null !== XV && XV.scrollLeft + XV.clientWidth < XV.scrollWidth - 1)
          };
        return (0, tV.useEffect)(pV), (0, tV.useEffect)((() => {
          const XV = VV.current;
          if (!XV) return;
          const PV = new ResizeObserver(pV);
          return PV.observe(XV), () => {
            PV.disconnect()
          }
        }), []), [VV, XV, pV]
      }(), CV = (0, tV.useMemo)((() => new Map), [fV]), lV = VV => {
        let XV = CV.get(VV);
        return void 0 === XV && (XV = function(VV, XV) {
          const PV = /^(.+) \((.+)\)$/.exec(VV);
          return PV ? XV(PV[2], PV[1]) : VV
        }((0, hp.f)(fV, VV), ((VV, XV) => fV("buildAFactory2Game:terminalTileKind", {
          kind: VV,
          base: XV
        }))), CV.set(VV, XV)), XV
      }, EV = XV.isReadOnly(), OV = nV && !EV, FV = XV.recent(), KV = XV.items(), rV = kV.trim().toLowerCase(), WV = OV ? XV.heldItems(TV) : ("recent" === SV ? FV : KV).filter((VV => {
        const XV = lV(VV);
        return ("all" === SV || "recent" === SV || function(VV) {
          return yp(VV) ? "farm" : ec.test(VV) ? "nuclear" : Yc.test(VV) ? "bars" : Uc.test(VV) ? "farm" : sc.test(VV) ? "hX" : nc.has(VV) ? "parts" : Cc.test(VV) ? "farm" : "other"
        }(VV) === SV) && ("" === rV || XV.toLowerCase().includes(rV)) && ("" === cV || XV.toUpperCase().startsWith(cV))
      })), dV = new Set(KV.map((VV => lV(VV).charAt(0).toUpperCase()))), aV = VV => OV ? XV.heldAmount(VV) : XV.amount(VV), iV = !OV && "recent" !== SV && FV.length > 0, zV = function(VV, XV) {
        return null !== VV && XV.includes(VV) ? VV : null
      }(TV, iV ? [...WV, ...FV] : WV), uV = null === zV ? 0 : XV.amount(zV), vV = null === zV ? 0 : aV(zV), DV = (0, tV.useCallback)((VV => {
        wV((XV => XV === VV ? null : VV))
      }), []), BV = VV => vV > 0 || OV && null === zV && "fill" === VV && WV.length > 0, QV = OV ? [
        ["one", fV("buildAFactory2Game:terminalStoreOne")],
        ["stack", fV("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", fV(null === zV ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", fV("buildAFactory2Game:terminalTakeOne")],
        ["stack", fV("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", fV("buildAFactory2Game:terminalFill")]
      ], oV = OV ? fV("buildAFactory2Game:terminalStoreEmpty") : "" !== cV ? fV("buildAFactory2Game:terminalEmptyLetter", {
        letter: cV
      }) : "" !== rV ? fV("buildAFactory2Game:terminalEmptySearch", {
        query: kV
      }) : fV("buildAFactory2Game:terminalEmpty");
      return (0, Sf.jsx)(fI.c, {
        close: PV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              children: [(0, Sf.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: fV(XV.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Sf.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Sf.jsx)("span", {
                  className: gp()({
                    Off: OV
                  }),
                  children: fV("buildAFactory2Game:terminalSubtitle", {
                    count: String(XV.siloCount())
                  })
                }), !EV && (0, Sf.jsx)("span", {
                  className: gp()({
                    Off: !OV
                  }),
                  children: fV("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !EV && (0, Sf.jsx)(Lc.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: fV("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: fV("buildAFactory2Game:terminalModeStore")
              }],
              value: OV ? "store" : "take",
              onChange: VV => {
                eV("store" === VV), wV(null)
              },
              ariaLabel: fV("buildAFactory2Game:terminalModes")
            }), (0, Sf.jsx)(II.g, {
              onClick: PV
            })]
          }), (0, Sf.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Sf.jsxs)("div", {
              className: gp()("Baf2TermTools", {
                Hidden: OV
              }),
              children: [(0, Sf.jsx)("div", {
                ref: sV,
                className: gp()("Baf2TermChips", {
                  MoreRight: YV
                }),
                onScroll: UV,
                children: jV ? (0, Sf.jsxs)(Sf.Fragment, {
                  children: [(0, Sf.jsx)("button", {
                    type: "button",
                    "aria-label": fV("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      ZV(!1), bV("")
                    },
                    children: "\u2190"
                  }), [...dV].sort().map((VV => (0, Sf.jsx)("button", {
                    type: "button",
                    className: gp()({
                      On: cV === VV
                    }),
                    onClick: () => {
                      bV(cV === VV ? "" : VV)
                    },
                    children: VV
                  }, VV)))]
                }) : (0, Sf.jsxs)(Sf.Fragment, {
                  children: [(0, Sf.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      ZV(!0)
                    },
                    children: fV("buildAFactory2Game:terminalLetters")
                  }), wc.map((VV => (0, Sf.jsx)("button", {
                    type: "button",
                    className: gp()({
                      On: SV === VV
                    }),
                    onClick: () => {
                      gV(VV)
                    },
                    children: fV(Tc[VV])
                  }, VV)))]
                })
              }), !IV && (0, Sf.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: kV,
                placeholder: fV("buildAFactory2Game:terminalSearch"),
                "aria-label": fV("buildAFactory2Game:terminalSearch"),
                onChange: VV => {
                  LV(VV.target.value)
                },
                onKeyDown: VV => {
                  VV.stopPropagation()
                }
              }), (0, Sf.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": fV("buildAFactory2Game:terminalResort"),
                title: fV("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  XV.resort()
                },
                children: "\u21c5"
              })]
            }), iV && (0, Sf.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Sf.jsx)("span", {
                children: fV(Tc.recent)
              }), FV.map((VV => (0, Sf.jsx)(lc, {
                item: VV,
                name: lV(VV),
                amount: XV.amount(VV),
                selected: zV === VV,
                small: !0,
                onPick: DV
              }, VV)))]
            }), (0, Sf.jsx)("div", {
              className: "Baf2TermTiles",
              children: WV.length > 0 ? WV.map((VV => (0, Sf.jsx)(lc, {
                item: VV,
                name: lV(VV),
                amount: aV(VV),
                selected: zV === VV,
                onPick: DV
              }, VV))) : (0, Sf.jsx)("p", {
                className: "Baf2TermEmpty",
                children: oV
              })
            }), (0, Sf.jsxs)("div", {
              className: gp()("Baf2TermActions", {
                Hidden: OV && 0 === WV.length
              }),
              children: [(0, Sf.jsx)("span", {
                className: "Baf2TermPicked",
                children: EV ? (0, Sf.jsxs)(Sf.Fragment, {
                  children: [null !== zV && uV > 0 ? lV(zV) : fV("buildAFactory2Game:terminalVisiting"), (0, Sf.jsx)("small", {
                    children: fV("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== zV ? (0, Sf.jsxs)(Sf.Fragment, {
                  children: [lV(zV), (0, Sf.jsx)("small", {
                    children: fV("buildAFactory2Game:terminalStored", {
                      amount: uV.toLocaleString()
                    })
                  })]
                }) : fV(OV ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !EV && QV.map((VV => {
                let [PV, tV] = VV;
                const fV = "fill" === PV ? II.k : II.d;
                return (0, Sf.jsx)(fV, {
                  className: "Baf2TermTake",
                  disabled: !BV(PV),
                  onClick: () => {
                    (VV => {
                      BV(VV) && pV(null === zV ? XV.putAll() : OV ? XV.put(VV, zV) : XV.take(VV, zV))
                    })(PV)
                  },
                  children: tV
                }, PV)
              }))]
            })]
          })]
        })
      })
    }

    function Oc(VV) {
      let {
        kind: XV,
        icon: PV,
        label: tV,
        number: pV,
        preview: fV,
        note: IV,
        tone: SV = null,
        share: gV,
        onExplain: jV
      } = VV;
      return (0, Sf.jsxs)("button", {
        type: "button",
        className: gp()("NxLane", XV, {
          Warn: "warn" === SV,
          Danger: "danger" === SV
        }),
        onClick: jV,
        children: [(0, Sf.jsxs)("span", {
          className: "NxLaneHead",
          children: [PV, (0, Sf.jsx)("span", {
            className: "NxLaneLabel",
            children: tV
          })]
        }), (0, Sf.jsxs)("span", {
          className: "NxLaneNum",
          children: [pV, fV && (0, Sf.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", fV]
          })]
        }), (0, Sf.jsx)("span", {
          className: "NxLaneNote",
          children: IV
        }), void 0 !== gV && (0, Sf.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, gV)) + "%"
          }
        })]
      })
    }

    function Fc(VV) {
      let {
        kind: XV,
        step: PV,
        short: tV,
        planned: pV
      } = VV;
      return (0, Sf.jsx)("i", {
        className: gp()("NxPipe", XV, `Step${PV}`, {
          Short: tV,
          Planned: pV
        }),
        "aria-hidden": "true"
      })
    }

    function Kc(VV) {
      let {
        max: XV,
        bands: PV,
        ticks: tV,
        now: pV,
        settle: fV,
        settleTone: IV,
        onExplain: SV
      } = VV;
      const gV = VV => Math.max(0, Math.min(XV, VV)) / XV * 100 + "%";
      let jV = 0;
      return (0, Sf.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: SV,
        children: [(0, Sf.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [PV.map((VV => {
            const XV = {
              bottom: gV(jV),
              height: `calc(${gV(VV.upTo)} - ${gV(jV)})`
            };
            return jV = VV.upTo, (0, Sf.jsx)("i", {
              className: gp()("NxGaugeBand", VV.kind),
              style: XV
            }, VV.kind)
          })), null !== pV && (0, Sf.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: gV(pV)
            }
          }), void 0 !== fV && null !== fV && (0, Sf.jsx)("i", {
            className: gp()("NxGaugeSettle", {
              Bad: "bad" === IV
            }),
            style: {
              bottom: gV(fV)
            }
          })]
        }), (0, Sf.jsx)("span", {
          className: "NxGaugeTicks",
          children: tV.map((VV => (0, Sf.jsx)("small", {
            style: {
              bottom: gV(VV)
            },
            children: VV
          }, VV)))
        })]
      })
    }

    function rc(VV) {
      const [XV, PV] = (0, tV.useState)(null), [pV, fV] = (0, tV.useState)((() => {
        try {
          return null === window.localStorage.getItem(VV)
        } catch {
          return !1
        }
      })), IV = (0, tV.useRef)(null);
      (0, tV.useEffect)((() => () => {
        null !== IV.current && clearTimeout(IV.current)
      }), []);
      const SV = (0, tV.useCallback)((XV => {
          PV(XV), fV(!1);
          try {
            window.localStorage.setItem(VV, "1")
          } catch {}
          null !== IV.current && clearTimeout(IV.current), IV.current = setTimeout((() => {
            IV.current = null, PV(null)
          }), 5e3)
        }), [VV]),
        gV = (0, tV.useCallback)(((XV, PV) => {
          const tV = `${VV}:${XV}`;
          try {
            if (null !== window.localStorage.getItem(tV)) return;
            window.localStorage.setItem(tV, "1")
          } catch {
            return
          }
          SV(PV)
        }), [SV, VV]);
      return {
        explained: XV,
        hinting: pV,
        explain: SV,
        explainOnce: gV
      }
    }

    function Wc(VV) {
      let {
        text: XV,
        tone: PV,
        explained: tV
      } = VV;
      return (0, Sf.jsxs)("p", {
        className: gp()("NxStatus", null === tV ? PV : "Explain"),
        "aria-live": "polite",
        children: [null !== tV && (0, Sf.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== tV && void 0 !== tV ? tV : XV]
      })
    }
    const dc = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ac(VV, XV) {
      const PV = Number(VV[XV]);
      return 1 === PV || 2 === PV || 3 === PV ? PV : 0
    }

    function ic(VV) {
      return !!Xg("reactor", VV.baf2RxNeed) || void 0 !== VV.baf2RxLayout && VV.baf2RxNeed.some((VV => {
        let [XV, PV] = VV;
        return PV > 0 && dc.includes(XV)
      }))
    }
    const zc = "buildAFactory2Game:";

    function uc(VV) {
      let {
        status: XV,
        store: PV,
        busy: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)();
      return function(VV) {
        return 0 !== (VV.baf2RxFlags & vV) && (!VV.baf2RxFormed || void 0 !== VV.baf2RxLayout)
      }(XV) ? (0, Sf.jsx)(II.k, {
        disabled: !ic(XV) || tV,
        onClick: () => {
          PV.tap("fill", (() => {
            PV.send("fill")
          }))
        },
        children: pV(void 0 !== XV.baf2RxLayout ? `${zc}rxFillLayout` : `${zc}rxFill`)
      }) : null
    }

    function vc(VV) {
      let {
        status: XV,
        store: PV,
        readOnly: pV,
        bare: fV = !1
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), SV = XV.baf2RxLayout, [gV, jV, ZV] = XV.baf2RxDims, cV = (0, tV.useMemo)((() => {
        if (void 0 === SV) return 0;
        const VV = Uint8Array.from(SV, ((VV, XV) => ac(SV, XV)));
        return aS([gV - 2, jV - 2, ZV - 2], VV).max
      }), [SV, gV, jV, ZV]);
      return void 0 === SV ? null : (0, Sf.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!fV && (0, Sf.jsx)("span", {
          className: "Baf2RxHint",
          children: IV(`${zc}rxLayoutLine`, {
            amount: gg(cV)
          })
        }), !pV && (0, Sf.jsx)(II.d, {
          onClick: () => {
            PV.send("layout", 0)
          },
          children: IV(`${zc}rxLayoutHide`)
        })]
      })
    }
    const Dc = "buildAFactory2Game:",
      Bc = {
        off: {
          colour: "#6b717c",
          rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
        },
        calm: {
          colour: "#5aa9ff",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
        },
        warm: {
          colour: "#ffb020",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
        },
        hot: {
          colour: "#ff7a2b",
          rows: [".......w", "oo....ow", ".oo..oo.", "........", "..oooo..", ".o....o.", "........", "........"]
        },
        alarm: {
          colour: "#ff3b30",
          rows: ["o......o", ".oo..oo.", ".oo..oo.", "........", "..oooo..", "..o..o..", "..oooo..", "........"]
        }
      };

    function Qc(VV) {
      let {
        id: XV,
        title: PV,
        body: tV,
        bodyParams: pV,
        yes: fV,
        cancel: IV,
        confirm: SV
      } = VV;
      const {
        t: gV
      } = (0, bp.F)();
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": XV,
        children: [(0, Sf.jsx)("h3", {
          id: XV,
          children: gV(PV)
        }), (0, Sf.jsx)("p", {
          children: gV(tV, pV)
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Sf.jsx)(II.e, {
            onClick: IV,
            children: gV(`${Dc}rxCancel`)
          }), (0, Sf.jsx)(II.I, {
            onClick: SV,
            children: gV(fV)
          })]
        })]
      })
    }

    function oc(VV) {
      const [XV, PV] = (0, tV.useState)((() => VV.get()));
      return (0, tV.useEffect)((() => (PV(VV.get()), VV.subscribe((() => {
        PV(VV.get())
      })))), [VV]), XV
    }

    function hc(VV) {
      let {
        kind: XV,
        cap: PV,
        busy: pV = !1,
        whyNot: fV = null,
        apart: IV
      } = VV;
      const {
        t: SV
      } = (0, bp.F)(), [gV, jV] = (0, tV.useState)(!1), ZV = null !== fV, cV = (0, tV.useRef)(null);
      if ((0, tV.useEffect)((() => {
          ZV && jV(!1)
        }), [ZV]), (0, tV.useLayoutEffect)((() => {
          var VV;
          const XV = null === (VV = cV.current) || void 0 === VV ? void 0 : VV.firstElementChild;
          ZV ? null === XV || void 0 === XV || XV.setAttribute("aria-disabled", "true") : pV || null === XV || void 0 === XV || XV.removeAttribute("aria-disabled")
        })), !gV || ZV) return (0, Sf.jsx)("span", {
        ref: cV,
        className: "Baf2RxApartWrap",
        children: (0, Sf.jsx)(II.e, {
          disabled: pV,
          className: gp()({
            Baf2RxNotYet: ZV
          }),
          onClick: () => {
            fV ? fV() : jV(!0)
          },
          children: SV(`${Dc}rxApart`)
        })
      });
      const bV = "battery" === XV,
        kV = void 0 === PV ? `${Dc}batApartConfirmBodyPlan` : `${Dc}batApartConfirmBody`;
      return (0, Sf.jsx)(Qc, {
        id: `baf2ApartTitle_${XV}`,
        title: bV ? `${Dc}batApartConfirmTitle` : `${Dc}rxApartConfirmTitle`,
        body: bV ? kV : `${Dc}rxApartConfirmBody`,
        bodyParams: void 0 === PV ? void 0 : {
          cap: PV
        },
        yes: `${Dc}rxApart`,
        cancel: () => {
          jV(!1)
        },
        confirm: () => {
          jV(!1), IV()
        }
      })
    }

    function qc(VV) {
      let {
        mood: XV,
        big: PV
      } = VV;
      const tV = Bc[XV],
        pV = [];
      return tV.rows.forEach(((VV, XV) => {
        for (let PV = 0; PV < VV.length; PV++) "." !== VV[PV] && pV.push((0, Sf.jsx)("rect", {
          x: PV + 1,
          y: XV + 1,
          width: 1,
          height: 1,
          fill: "w" === VV[PV] ? "#8fd3ff" : tV.colour
        }, `${PV},${XV}`))
      })), (0, Sf.jsxs)("svg", {
        className: gp()("Baf2RxFace", {
          Big: PV,
          Alarm: "alarm" === XV
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Sf.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Sf.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), pV]
      })
    }

    function Gc(VV) {
      return Pf(VV, "+").replace("+", "")
    }

    function Jc(VV) {
      let {
        kind: XV,
        dims: PV,
        cap: tV,
        disabled: pV,
        compact: fV,
        resize: IV
      } = VV;
      const {
        t: SV
      } = (0, bp.F)(), {
        min: gV,
        max: jV
      } = rP(XV), ZV = Math.min(tV, jV), cV = [`${Dc}rxWide`, `${Dc}rxTall`, `${Dc}rxDeep`], bV = {
        w: String(PV[0]),
        h: String(PV[1]),
        d: String(PV[2]),
        blocks: String(Sg(XV, PV))
      };
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Sf.jsx)("div", {
          className: "Baf2RxSteppers",
          children: PV.map(((VV, XV) => {
            const fV = tV => {
                const pV = [PV[0], PV[1], PV[2]];
                pV[XV] = VV + tV, IV(pV)
              },
              bV = VV >= ZV;
            return (0, Sf.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Sf.jsx)("button", {
                type: "button",
                "aria-label": SV(`${Dc}rxSmaller`),
                disabled: pV || VV <= gV,
                onClick: () => {
                  fV(-1)
                },
                children: "\u2212"
              }), (0, Sf.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [VV, (0, Sf.jsx)("small", {
                  children: SV(cV[XV])
                })]
              }), (0, Sf.jsx)("button", {
                type: "button",
                "aria-label": SV(`${Dc}rxBigger`),
                disabled: pV || bV,
                onClick: () => {
                  fV(1)
                },
                children: bV && tV < jV ? "\ud83d\udd12" : "+"
              })]
            }, cV[XV])
          }))
        }), !fV && (0, Sf.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === XV ? SV(`${Dc}rxSizeLine`, {
            ...bV,
            water: String(Ig(PV))
          }) : SV(`${Dc}batSizeLine`, bV)
        })]
      })
    }

    function Nc(VV) {
      let {
        on: XV,
        label: PV,
        disabled: tV,
        locked: pV,
        pending: fV,
        toggle: IV
      } = VV;
      return (0, Sf.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": XV,
        disabled: tV,
        "aria-disabled": pV || void 0,
        className: gp()("Baf2RxSwitch", {
          On: XV,
          Locked: pV,
          Pending: fV
        }),
        onClick: IV,
        children: [(0, Sf.jsx)("span", {
          className: "Baf2RxKnob"
        }), PV]
      })
    }
    const Rc = "buildAFactory2Game:",
      Mc = .95;

    function Ac(VV, XV) {
      return 0 !== (VV.baf2RxFlags & XV)
    }

    function yc(VV) {
      return "cryo" === VV ? fX.n : fX.p
    }

    function xc(VV) {
      var XV, PV, tV, pV, fV, IV, SV, gV, jV;
      return VV.baf2RxCryo ? {
        Fk: "cryo",
        usePerS: null !== (pV = VV.baf2RxCryoUse) && void 0 !== pV ? pV : 0,
        needPerS: null !== (fV = VV.baf2RxCryoNeed) && void 0 !== fV ? fV : 0,
        inPerS: null !== (IV = VV.baf2RxCryoIn) && void 0 !== IV ? IV : 0,
        stored: null !== (SV = VV.baf2RxCryoStored) && void 0 !== SV ? SV : 0,
        makersShort: null !== (gV = VV.baf2RxMixersShort) && void 0 !== gV ? gV : 0,
        waterBeside: null !== (jV = VV.baf2RxWaterUse) && void 0 !== jV ? jV : 0,
        pct: VV.baf2RxWater
      } : {
        Fk: "water",
        usePerS: null !== (XV = VV.baf2RxWaterUse) && void 0 !== XV ? XV : 0,
        needPerS: null !== (PV = VV.baf2RxWaterNeed) && void 0 !== PV ? PV : 0,
        inPerS: VV.baf2RxWaterIn,
        stored: VV.baf2RxWaterStored,
        makersShort: null !== (tV = VV.baf2RxCondensersShort) && void 0 !== tV ? tV : 0,
        waterBeside: 0,
        pct: VV.baf2RxWater
      }
    }

    function Hc(VV) {
      const XV = "running" === VV.baf2RxState || "idle" === VV.baf2RxState;
      return VV.baf2RxFormed && VV.baf2RxTarget !== VV.baf2RxThrottle && XV ? mc(VV, VV.baf2RxTarget) : null
    }

    function mc(VV, XV) {
      const [PV, tV, pV, , , , fV, , IV] = VV.baf2RxStats, SV = Ac(VV, zV), gV = xc(VV), jV = gV.pct / 100, {
        gen: ZV,
        out: cV,
        load: bV
      } = function(VV, XV, PV, tV) {
        const pV = PV ? ES : 1,
          fV = Math.min(VV.fuelHeat * pV * Math.max(0, Math.min(1, XV)), VV.size * pV);
        return {
          gen: fV,
          out: fV,
          load: GS(fV, VV.cooling, tV)
        }
      }({
        fuelHeat: PV,
        cooling: tV,
        size: pV
      }, XV / 100, SV, jV), kV = NS(fV || dS(...VV.baf2RxDims)), LV = VV.baf2RxHeat, TV = Math.abs(bV - LV), wV = function(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fX.p;
        const fV = PV ? ES : 1,
          IV = Math.min(VV.fuelHeat * fV * XV / 100, VV.size * fV),
          SV = IV,
          gV = VV.fuelHeat * fV,
          jV = VV.cooling * qS(tV.pct / 100),
          ZV = gV > 0 && jV < VV.size * fV ? Math.floor(100 * jV / gV) : 100,
          cV = IV * pV - tV.inPerS;
        return {
          out: SV,
          hotAbove: ZV >= 100 ? null : Math.max(0, ZV),
          waterSecs: tV.pct >= 100 && cV > 1e-6 ? Math.max(0, tV.stored) / cV : null
        }
      }({
        fuelHeat: PV,
        cooling: tV,
        size: pV
      }, XV, SV, {
        pct: gV.pct,
        inPerS: gV.inPerS,
        stored: gV.stored
      }, yc(gV.Fk));
      return {
        pct: XV,
        out: cV,
        coolPerS: ZV * yc(gV.Fk),
        pelletsPerMin: IV > 0 ? cV / IV * 60 : 0,
        settle: bV,
        settleS: TV > 2 ? kV * Math.log(TV / 2) : 0,
        overheatS: bV > 100 && LV < 100 ? kV * Math.log((bV - LV) / (bV - 100)) : null,
        hotAbove: wV.hotAbove,
        coolantSecs: wV.waterSecs
      }
    }

    function Vb(VV) {
      return VV.baf2RxThrottle <= 0 && "running" !== VV.baf2RxState ? 0 : mc(VV, VV.baf2RxTarget).pelletsPerMin / 60
    }

    function Xb(VV, XV) {
      if (VV <= 0 || XV <= 0) return 0;
      const PV = VV / XV;
      return PV < .25 ? 1 : PV < .5 ? 2 : PV < .8 ? 3 : 4
    }

    function Pb(VV, XV) {
      const PV = {};
      for (const [tV, pV] of Object.entries(XV.params)) PV[tV] = "time" === tV ? ff(VV, pV) : "amount" === tV ? gg(pV) : String(Math.round(pV));
      return VV(XV.key, PV)
    }

    function tb(VV, XV) {
      return {
        key: `${Rc}${VV}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: XV
      }
    }

    function pb(VV) {
      var XV;
      const PV = Ac(VV, zV),
        tV = "running" === VV.baf2RxState,
        pV = yS(VV),
        fV = VV.baf2RxHeat;
      var IV;
      if (tV && fV > CS) return {
        key: null !== (IV = pV.fix) && void 0 !== IV ? IV : `${Rc}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const SV = tV ? mc(VV, VV.baf2RxTarget).coolantSecs : null,
        gV = "cryo" === xc(VV).Fk;
      if (null !== SV && SV >= 1 && SV <= 30) return tb(gV ? "rxWarnCryo" : "rxWarnWater", "bad");
      const jV = rS(dS(...VV.baf2RxDims)).waste,
        ZV = tV ? Pg(VV, jV, Vb(VV)).fullInS : null;
      if (null !== ZV && ZV <= 120 && VV.baf2RxWaste >= .5 * jV) return tb("rxWarnWaste", "warn");
      if (null !== SV && SV >= 1) return tb(gV ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: SV
      });
      const cV = "noWater" === VV.baf2RxState && fV > CS;
      if (VV.baf2RxDamage >= 1 && !cV) return tb("rxDamagedHeals", "warn", {
        pct: VV.baf2RxDamage
      });
      if (VV.baf2RxCryoCut) return tb("rxFix_cryoCut", "warn");
      const bV = xc(VV);
      if ("noWater" === VV.baf2RxState && "cryo" === bV.Fk) return tb("noWater" === VV.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const kV = pV.fix === `${Rc}rxFix_scramCool` || "idle" === VV.baf2RxState && VV.baf2RxTarget <= 0;
      if (kV && VV.baf2RxFuel <= 0) return tb("rxFix_noFuel", "warn");
      if (kV && VV.baf2RxWaterIn <= 0 && (null !== (XV = VV.baf2RxCryoIn) && void 0 !== XV ? XV : 0) <= 0) return tb("rxFix_noWater", "warn");
      const LV = pV.fix === `${Rc}rxFix_scramCool` ? HS(VV) : null;
      if (null !== LV) return {
        key: LV.key,
        params: {
          amount: LV.amount
        },
        tone: "info"
      };
      if ("running" !== VV.baf2RxState && "idle" !== VV.baf2RxState && null !== pV.fix) return {
        key: pV.fix,
        params: {},
        tone: "scram" === VV.baf2RxState ? "info" : cV ? "bad" : "warn"
      };
      var TV;
      if ("idle" === VV.baf2RxState && VV.baf2RxTarget <= 0) return {
        key: null !== (TV = pV.fix) && void 0 !== TV ? TV : `${Rc}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const wV = VV.baf2RxCryoStarved;
      if ("cryo" === bV.Fk && wV && bV.needPerS > 0 && bV.usePerS < Mc * bV.needPerS) return tb("noWater" === wV ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const nV = "cryo" === bV.Fk,
        eV = bV.needPerS > 0 && bV.usePerS < Mc * bV.needPerS;
      if (nV ? eV || bV.makersShort > 0 && bV.pct < 100 : bV.pct < 100) {
        const XV = nV && eV ? Math.floor(100 * bV.usePerS / bV.needPerS) : Math.min(100, bV.pct);
        if (bV.makersShort > 0) {
          return tb(`${nV?"rxCryoShortLine":"rxWaterShortLine"}${1===bV.makersShort?"One":""}${!nV&&VV.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: XV,
            count: bV.makersShort
          })
        }
        return tb(nV ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: XV
        })
      }
      const sV = function(VV) {
        const [XV, PV, tV] = VV.baf2RxStats, pV = xc(VV), fV = JS({
          fuelHeat: XV,
          cooling: PV,
          size: tV
        }, "cryo" === pV.Fk ? fX.f : 1, !0);
        return Math.max(0, fV * yc(pV.Fk) - pV.inPerS)
      }(VV);
      if (PV && sV > 0) return tb("cryo" === bV.Fk ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(sV)
      });
      if (fV >= oS) return tb("rxHotLine", "warn");
      const YV = mc(VV, VV.baf2RxTarget);
      var UV;
      if (null !== YV.overheatS) return tb("rxWillOverheat", "bad", {
        pct: VV.baf2RxTarget,
        time: YV.overheatS,
        safe: null !== (UV = YV.hotAbove) && void 0 !== UV ? UV : 100
      });
      if (Math.abs(YV.settle - fV) >= 3) return tb("rxSettling", "info", {
        pct: VV.baf2RxTarget,
        heat: Math.round(YV.settle),
        time: YV.settleS
      });
      const CV = HS(VV);
      if (null !== CV) return {
        key: CV.key,
        params: {
          amount: CV.amount
        },
        tone: "info"
      };
      const lV = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== XV && ("running" !== XV || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === VV.rods ? `${RS}rxLimitNoRods` : `${RS}rxLimit_${QS(VV)}`
      }({
        rods: VV.baf2RxStats[3],
        ...xS(VV)
      }, VV.baf2RxState, VV.baf2RxOut >= Mc * VV.baf2RxMaxNow, !1);
      if (lV === `${Rc}rxLimit_size`) {
        const [XV, , PV, tV] = VV.baf2RxStats, pV = tV > 0 && XV > 0 ? Math.ceil(PV / (XV / tV) - 1e-9) : tV, fV = VV.baf2RxDims.every((VV => VV >= rP("reactor").max));
        if (pV < tV) return tb(fV ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: pV,
          have: tV
        });
        if (fV) return tb("rxLimit_sizeMax", "info")
      }
      return null !== lV ? {
        key: lV,
        params: {},
        tone: "info"
      } : tb("rxSteady", "ok", {
        pct: VV.baf2RxTarget
      })
    }

    function fb(VV) {
      var XV;
      if (VV.melted) return tb("rxMeltedBody", "bad");
      if (-1 === VV.bad) return tb("rxFix_noRoom", "warn");
      if (VV.bad > 0) return tb(1 === VV.bad ? "rxBadOne" : "rxBad", "warn", {
        count: VV.bad
      });
      if (VV.left > 0) {
        const XV = 1 === VV.left ? "One" : "";
        return tb(VV.canFill ? `rxPlanLeft${XV}` : `rxPlanLeftNoFill${XV}`, "info", {
          count: VV.left
        })
      }
      if (0 === VV.rods) return tb("rxLimitNoRods", "warn");
      const PV = null !== (XV = VV.idle) && void 0 !== XV ? XV : 0;
      return PV > 0 ? tb(1 === PV ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: PV
      }) : tb("rxPlanReady", "ok")
    }

    function Ib(VV) {
      return Math.floor(Math.max(0, VV[1] - 1) / 2)
    }

    function Sb(VV) {
      if (VV >= zS && VV < uS) {
        const XV = VV - zS;
        return {
          key: 0 === XV ? `${Rc}rxWhy_rodAlone` : 1 === XV ? `${Rc}rxWhy_rodOne` : `${Rc}rxWhy_rod`,
          params: {
            count: String(XV),
            heat: String(LS * (1 + TS * XV))
          }
        }
      }
      return VV === uS ? {
        key: `${Rc}rxWhy_channel`,
        params: {
          amount: String(nS)
        }
      } : VV === vS ? {
        key: `${Rc}rxWhy_deadChannel`,
        params: {}
      } : VV === DS ? {
        key: `${Rc}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Rc}rxWhy_core`,
        params: {}
      }
    }
    const gb = "buildAFactory2Game:";

    function jb(VV, XV) {
      return 0 !== (VV.baf2RxFlags & XV)
    }

    function Zb(VV) {
      let {
        status: XV,
        pending: PV,
        store: tV,
        explain: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), IV = jb(XV, iV), SV = XV.baf2RxTarget, gV = XV.baf2RxThrottle, jV = function(VV) {
        return {
          press: () => {
            VV.throttlePress()
          },
          drag: XV => {
            VV.throttleDrag(XV)
          },
          release: () => {
            VV.throttleRelease()
          }
        }
      }(tV), ZV = null === (cV = mc(XV, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, cV - 10),
        red: cV
      };
      var cV;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2RxThrottle", {
          Off: IV
        }),
        onClick: () => {
          IV && pV(`${gb}rxWhy_startFirst`)
        },
        children: [(0, Sf.jsx)("span", {
          className: "HideNarrow",
          children: fV(`${gb}rxThrottle`)
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Sf.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: SV,
            disabled: IV,
            style: IV ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": fV(`${gb}rxThrottle`),
            onPointerDown: () => {
              jV.press();
              const VV = () => {
                window.removeEventListener("pointerup", VV), window.removeEventListener("pointercancel", VV), jV.release()
              };
              window.addEventListener("pointerup", VV), window.addEventListener("pointercancel", VV)
            },
            onKeyUp: jV.release,
            onChange: VV => {
              jV.drag(Number(VV.target.value))
            }
          }), (0, Sf.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${ZV.amber}%, #ffb020 ${ZV.amber}% ${ZV.red}%, #ff3b30 ${ZV.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Sf.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${gV}% + ${8*(1-gV/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Sf.jsxs)("b", {
          children: [`${SV}%`, (0, Sf.jsx)("i", {
            className: gp()("Baf2RxPendingDot", {
              On: PV
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function cb(VV) {
      let {
        status: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), tV = mc(XV, XV.baf2RxTarget), pV = xc(XV).Fk, fV = PV("cryo" === pV ? `${gb}rxRateCryo` : `${gb}rxRateWater`, {
        rate: Gc(tV.coolPerS)
      }), IV = PV(`${gb}rxChain`, {
        pct: String(XV.baf2RxTarget),
        out: gg(tV.out),
        heat: String(Math.round(tV.settle)),
        coolant: fV
      }), SV = null !== tV.coolantSecs ? tV.coolantSecs >= 1 ? PV("cryo" === pV ? `${gb}rxThrottleCryoOut` : `${gb}rxThrottleWaterOut`, {
        time: ff(PV, tV.coolantSecs)
      }) : PV("cryo" === pV ? `${gb}rxThrottleCryoDry` : `${gb}rxThrottleWaterDry`) : null;
      return (0, Sf.jsxs)("p", {
        className: "Baf2RxChain",
        children: [IV, null !== SV ? (0, Sf.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", SV]
        }) : (0, Sf.jsxs)("span", {
          children: [" \xb7 ", PV(`${gb}rxChainPellets`, {
            amount: jg(tV.pelletsPerMin)
          })]
        })]
      })
    }

    function bb(VV) {
      let {
        view: XV,
        store: PV,
        explain: pV,
        explainOnce: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), {
        status: SV
      } = XV, [gV, jV] = (0, tV.useState)(!1), ZV = jb(SV, iV), bV = jb(SV, zV), kV = !jb(SV, DV), LV = SV.baf2RxHeat > 100;
      return (0, Sf.jsxs)(Sf.Fragment, {
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Sf.jsx)(Zb, {
            status: SV,
            pending: XV.throttlePending,
            store: PV,
            explain: pV
          }), (0, Sf.jsx)(Nc, {
            on: bV,
            label: bV ? IV(`${gb}rxOdLeft`, {
              time: ff(IV, SV.baf2RxOdLeft)
            }) : IV(`${gb}rxOverdrive`),
            locked: kV,
            pending: 0 !== (XV.pendingFlags & zV),
            toggle: () => {
              kV ? pV(`${gb}rxOverdriveTier`, {
                amount: String(cV(13))
              }) : bV ? PV.setFlag(zV, !1) : XV.odConfirmed ? PV.setFlag(zV, !0) : jV(!0)
            }
          }), ZV || XV.startGuard ? (0, Sf.jsx)(II.o, {
            disabled: XV.busy.has("start") || XV.startGuard,
            onClick: () => {
              PV.tap("start", (() => {
                PV.setFlag(iV, !1)
              }))
            },
            children: IV(XV.startGuard ? `${gb}rxStarting` : `${gb}rxStart`)
          }) : (0, Sf.jsx)("span", {
            className: gp()("Baf2RxScram", {
              Pulse: LV
            }),
            children: (0, Sf.jsx)(II.I, {
              onClick: () => {
                PV.shutDown()
              },
              children: IV(`${gb}rxScram`)
            })
          })]
        }), (0, Sf.jsx)(cb, {
          status: SV
        }), gV && (0, Sf.jsx)(Qc, {
          id: "baf2RxOdTitle",
          title: `${gb}rxOdConfirmTitle`,
          body: `${gb}rxOdConfirmBody`,
          yes: `${gb}rxOdConfirm`,
          cancel: () => {
            jV(!1)
          },
          confirm: () => {
            jV(!1), PV.tap("odConfirm", (() => {
              PV.confirmOverdrive(), PV.setFlag(zV, !0)
            })), fV(`${gb}rxWhy_overdrive`)
          }
        })]
      })
    }

    function kb(VV) {
      let {
        view: XV,
        store: PV,
        keepSize: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), {
        status: fV
      } = XV;
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Sf.jsx)(Jc, {
          kind: "reactor",
          dims: XV.dims,
          cap: fV.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: VV => {
            PV.resize(VV)
          }
        }), tV ? (0, Sf.jsx)(II.e, {
          onClick: tV,
          children: pV(`${gb}rxKeepSize`)
        }) : (0, Sf.jsxs)(Sf.Fragment, {
          children: [(0, Sf.jsx)(Nc, {
            on: XV.guide,
            label: pV(`${gb}rxGuide`),
            toggle: () => {
              PV.toggleGuide()
            }
          }), jb(fV, QV) && (0, Sf.jsx)(Nc, {
            on: XV.starter,
            label: pV(`${gb}rxStarter`),
            toggle: () => {
              PV.toggleStarter()
            }
          }), (0, Sf.jsx)(uc, {
            status: fV,
            store: PV,
            busy: XV.busy.has("fill")
          })]
        })]
      })
    }

    function Lb(VV) {
      let {
        need: XV,
        kind: PV = "reactor",
        explain: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), fV = XV.length <= 3, IV = XV.reduce(((VV, XV) => {
        let [, PV] = XV;
        return VV + PV
      }), 0);
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2RxParts", {
          Compact: !fV
        }),
        onClick: () => {
          tV("battery" === PV ? `${gb}batWhy_store` : `${gb}rxShellHint`)
        },
        children: [IV > 0 && (0, Sf.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === IV ? pV(`${gb}rxBlocksOne`) : pV(`${gb}rxBlocks`, {
            blocks: String(IV)
          })
        }), 0 === XV.length ? (0, Sf.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: pV("battery" === PV ? `${gb}batPartsDone` : `${gb}rxShellDone`)
        }) : Vg(XV).map((VV => {
          let [XV, PV, tV] = VV;
          const IV = function(VV) {
            const XV = fg[VV];
            if (void 0 === XV) return null;
            const [PV, tV, pV] = tg[XV].colour.map((VV => Math.round(255 * VV)));
            return `rgb(${PV}, ${tV}, ${pV})`
          }(XV);
          return (0, Sf.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, hp.f)(pV, XV),
            children: [(0, Sf.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === IV ? {
                visibility: "hidden"
              } : {
                background: IV
              },
              title: pV(`${gb}rxShopGhost`)
            }), (0, Sf.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Sf.jsx)(Lp.e, {
                itemName: XV,
                amount: 0
              })
            }), (0, Sf.jsx)("span", {
              className: "Baf2RxChipName",
              children: fV ? `${PV} ${SV=(0,hp.f)(pV,XV),SV.replace(/^(Reactor|Battery) (?=\S)/,"")}` : PV
            }), tV >= PV ? (0, Sf.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Sf.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: fV ? pV(`${gb}rxShopShort`, {
                count: String(PV - tV)
              }) : "\u2212" + (PV - tV)
            })]
          }, XV);
          var SV
        }))]
      })
    }
    const Tb = "buildAFactory2Game:";

    function wb(VV) {
      var XV, PV, pV, fV, IV, SV, gV;
      let {
        store: jV,
        close: ZV
      } = VV;
      const {
        t: cV
      } = (0, bp.F)(), bV = eI(), kV = oc(jV), {
        explained: LV,
        explain: TV
      } = rc("baf2RxExplained"), wV = (0, tV.useCallback)(((VV, XV) => {
        TV(cV(VV, XV))
      }), [TV, cV]), nV = null === kV || void 0 === kV ? void 0 : kV.status, eV = !0 === (null === nV || void 0 === nV ? void 0 : nV.baf2BatReadOnly), sV = VV => {
        nV && bV.send(dV, aV(nV.baf2BatAt, VV))
      }, [YV, UV, CV] = null !== (XV = null === kV || void 0 === kV ? void 0 : kV.dims) && void 0 !== XV ? XV : [0, 0, 0], lV = gg(null !== (PV = null === kV || void 0 === kV ? void 0 : kV.yc) && void 0 !== PV ? PV : 0), EV = !0 === (null === nV || void 0 === nV ? void 0 : nV.baf2BatFormed), OV = null !== (pV = null === nV || void 0 === nV ? void 0 : nV.baf2BatStored) && void 0 !== pV ? pV : 0, FV = Math.max(1, null !== (fV = null === nV || void 0 === nV ? void 0 : nV.baf2BatIslandCap) && void 0 !== fV ? fV : 1), KV = Math.min(100, 100 * OV / FV), rV = null === nV || void 0 === nV ? void 0 : nV.baf2BatNetPerS, WV = function(VV, XV, PV) {
        return PV > 0 && XV >= PV ? "full" : void 0 !== VV && VV >= .05 ? "charging" : void 0 !== VV && VV <= -.05 && XV > 0 ? "draining" : "steady"
      }(rV, OV, null !== (IV = null === nV || void 0 === nV ? void 0 : nV.baf2BatIslandCap) && void 0 !== IV ? IV : 0), iV = null !== (SV = null === nV || void 0 === nV ? void 0 : nV.baf2BatMadePerS) && void 0 !== SV ? SV : 0, zV = null !== (gV = null === nV || void 0 === nV ? void 0 : nV.baf2BatUsedPerS) && void 0 !== gV ? gV : 0;
      let uV, vV = {},
        DV = "info";
      if (nV)
        if (EV) "charging" === WV ? (uV = `${Tb}batLine_charging`, vV = {
          time: ff(cV, (FV - OV) / Math.max(.05, null !== rV && void 0 !== rV ? rV : 0))
        }, DV = "ok") : "draining" === WV ? (uV = `${Tb}batLine_draining`, vV = {
          time: ff(cV, OV / Math.max(.05, -(null !== rV && void 0 !== rV ? rV : 0)))
        }, DV = "warn") : uV = "full" === WV ? `${Tb}batLine_full` : OV <= 0 && zV > 0 ? `${Tb}batLine_empty` : `${Tb}batLine_steady`;
        else {
          var BV;
          const VV = fb({
            left: nV.baf2BatNeed.reduce(((VV, XV) => {
              let [, PV] = XV;
              return VV + PV
            }), 0),
            bad: nV.baf2BatBad,
            rods: 1,
            canFill: !0 === nV.baf2BatCanFill,
            melted: !1
          });
          uV = VV.key, vV = {
            count: String(null !== (BV = VV.params.count) && void 0 !== BV ? BV : 0)
          }, DV = VV.tone
        }
      else uV = `${Tb}batLine_steady`;
      const QV = Math.max(iV, zV, 1);
      return (0, Sf.jsx)(fI.c, {
        close: ZV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Sf.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Sf.jsx)(Lp.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Sf.jsxs)("div", {
                children: [(0, Sf.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: cV(`${Tb}batTitle`)
                }), nV && (0, Sf.jsxs)("p", {
                  className: gp()("Baf2RxSubtitle", {
                    good: EV && "charging" === WV,
                    warn: EV && "draining" === WV
                  }),
                  children: [YV, "\xd7", UV, "\xd7", CV, " \xb7 ", cV(EV ? `${Tb}batState_${WV}` : `${Tb}rxSubPlanShort`)]
                })]
              })]
            }), (0, Sf.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [nV && !eV && (0, Sf.jsx)(hc, {
                kind: "battery",
                cap: EV ? lV : void 0,
                busy: null === kV || void 0 === kV ? void 0 : kV.busy.has("apart"),
                apart: () => {
                  jV.tap("apart", (() => {
                    sV("apart")
                  }))
                }
              }), (0, Sf.jsx)(II.g, {
                onClick: ZV
              })]
            })]
          }), kV && nV && (0, Sf.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Sf.jsxs)("div", {
              className: gp()("Baf2RxFlow Baf2BatFlow", {
                Plan: !EV
              }),
              children: [(0, Sf.jsx)(Oc, {
                kind: "Power",
                label: cV(`${Tb}batMade`),
                number: EV ? `\u26a1 ${gg(iV)}/s` : "\u2014",
                note: cV(`${Tb}batMadeNote`),
                share: EV ? iV / QV : void 0,
                onExplain: () => {
                  wV(`${Tb}batWhy_made`)
                }
              }), (0, Sf.jsx)(Fc, {
                kind: "Power",
                step: EV ? Xb(iV, QV) : 0,
                planned: !EV
              }), (0, Sf.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  wV(`${Tb}batWhy_store`)
                },
                children: [(0, Sf.jsx)(Kc, {
                  max: 100,
                  bands: [{
                    upTo: EV ? KV : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Sf.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Sf.jsx)("b", {
                    className: "Baf2BatStored",
                    children: EV ? cV(`${Tb}batStoredOf`, {
                      amount: gg(OV),
                      cap: gg(nV.baf2BatIslandCap)
                    }) : cV(`${Tb}batWillHold`, {
                      cap: lV
                    })
                  }), (0, Sf.jsx)("span", {
                    children: cV(`${Tb}batAdds`, {
                      cap: lV
                    })
                  }), EV && (0, Sf.jsx)("small", {
                    children: cV(`${Tb}batBreakNote`, {
                      cap: lV
                    })
                  })]
                })]
              }), (0, Sf.jsx)(Fc, {
                kind: "Power",
                step: EV ? Xb(zV, QV) : 0,
                planned: !EV
              }), (0, Sf.jsx)(Oc, {
                kind: "Power",
                label: cV(`${Tb}batUsed`),
                number: EV ? `\u26a1 ${gg(zV)}/s` : "\u2014",
                note: cV(`${Tb}batUsedNote`),
                share: EV ? zV / QV : void 0,
                onExplain: () => {
                  wV(`${Tb}batWhy_used`)
                }
              })]
            }), (0, Sf.jsx)(Wc, {
              text: cV(uV, vV),
              tone: DV,
              explained: LV
            }), eV ? (0, Sf.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: cV(`${Tb}rxNotYours`)
            }) : !EV && (0, Sf.jsxs)(Sf.Fragment, {
              children: [(0, Sf.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Sf.jsx)(Jc, {
                  kind: "battery",
                  dims: kV.dims,
                  cap: nV.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: VV => {
                    jV.resize(VV)
                  }
                }), (0, Sf.jsx)(Nc, {
                  on: kV.guide,
                  label: cV(`${Tb}rxGuide`),
                  toggle: () => {
                    jV.toggleGuide()
                  }
                }), nV.baf2BatCanFill && (0, Sf.jsx)(II.k, {
                  disabled: !Xg("battery", nV.baf2BatNeed) || kV.busy.has("fill"),
                  onClick: () => {
                    jV.tap("fill", (() => {
                      sV("fill")
                    }))
                  },
                  children: cV(`${Tb}rxFill`)
                })]
              }), (0, Sf.jsx)(Lb, {
                need: nV.baf2BatNeed,
                kind: "battery",
                explain: wV
              })]
            })]
          })]
        })
      })
    }
    const nb = "buildAFactory2Game:",
      eb = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function sb(VV, XV) {
      return VV === iS ? null : XV ? "#4a4440" : VV < uS ? eb[VV - zS] : VV === uS ? "#3fd0f0" : VV === vS ? "#2c3e4c" : "#55585e"
    }

    function Yb(VV) {
      let {
        inner: XV,
        looks: PV,
        layer: tV,
        setLayer: pV,
        glow: fV,
        melted: IV,
        explain: SV
      } = VV;
      const {
        t: gV
      } = (0, bp.F)(), [jV, ZV, cV] = XV, bV = Math.max(0, Math.min(ZV - 1, tV)), kV = [];
      for (let TV = 0; TV < cV; TV++)
        for (let VV = 0; VV < jV; VV++) {
          var LV;
          const XV = null !== (LV = PV[(bV * cV + TV) * jV + VV]) && void 0 !== LV ? LV : iS,
            tV = sb(XV, IV),
            pV = XV >= zS && XV < uS;
          kV.push(null === tV ? (0, Sf.jsx)("circle", {
            cx: VV + .5,
            cy: TV + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${VV},${TV}`) : (0, Sf.jsx)("rect", {
            x: VV + .06,
            y: TV + .06,
            width: .88,
            height: .88,
            fill: tV,
            opacity: pV && !IV ? .5 + .5 * fV : 1,
            onClick: VV => {
              VV.stopPropagation();
              const PV = Sb(XV);
              SV(PV.key, PV.params)
            }
          }, `${VV},${TV}`))
        }
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Sf.jsx)("svg", {
          className: gp()("Baf2RxMapGrid", {
            Melted: IV
          }),
          viewBox: `0 0 ${Math.max(1,jV)} ${Math.max(1,cV)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": gV(`${nb}rxWhy_core`),
          onClick: () => {
            SV(`${nb}rxWhy_core`, {})
          },
          children: kV
        }), ZV > 1 && (0, Sf.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Sf.jsx)("button", {
            type: "button",
            "aria-label": gV(`${nb}rxLayerDown`),
            disabled: bV <= 0,
            onClick: () => {
              pV(bV - 1)
            },
            children: "\u25bc"
          }), (0, Sf.jsxs)("span", {
            children: [(0, Sf.jsx)("span", {
              className: "HideNarrow",
              children: gV(`${nb}rxLayer`, {
                n: String(bV + 1),
                of: String(ZV)
              })
            }), (0, Sf.jsx)("span", {
              className: "ShowNarrow",
              children: gV(`${nb}rxLayerShort`, {
                n: String(bV + 1),
                of: String(ZV)
              })
            })]
          }), (0, Sf.jsx)("button", {
            type: "button",
            "aria-label": gV(`${nb}rxLayerUp`),
            disabled: bV >= ZV - 1,
            onClick: () => {
              pV(bV + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Ub = "buildAFactory2Game:",
      Cb = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: lS,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: AS,
        kind: "red"
      }],
      lb = [50, lS, 100];

    function Eb(VV) {
      let {
        stats: XV,
        t: PV,
        explain: tV
      } = VV;
      const pV = QS(XV),
        fV = Math.max(1, XV.fuelHeat, XV.cooling, XV.size),
        IV = [
          ["fuel", `${Ub}rxBarRods`, XV.fuelHeat],
          ["cooling", `${Ub}rxBarCooling`, XV.cooling],
          ["size", `${Ub}rxBarSize`, XV.size]
        ];
      return (0, Sf.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          tV(`${Ub}rxWhy_bars`)
        },
        children: [(0, Sf.jsx)("span", {
          className: "Baf2RxMostLine",
          children: PV(`${Ub}rxMost`, {
            amount: gg(Math.min(XV.fuelHeat, XV.cooling, XV.size))
          })
        }), (0, Sf.jsx)("span", {
          className: "Baf2RxMostBars",
          children: IV.map((VV => {
            let [XV, tV, IV] = VV;
            return (0, Sf.jsxs)("span", {
              className: gp()("Baf2RxMostBar", XV, {
                Low: XV === pV
              }),
              children: [(0, Sf.jsx)("small", {
                children: PV(tV)
              }), (0, Sf.jsx)("i", {
                children: (0, Sf.jsx)("b", {
                  style: {
                    width: 100 * IV / fV + "%"
                  }
                })
              })]
            }, XV)
          }))
        })]
      })
    }

    function Ob(VV) {
      var XV;
      let {
        view: PV,
        heat: pV,
        settle: fV,
        settleLine: IV,
        settleBad: SV,
        explain: gV
      } = VV;
      const {
        t: jV
      } = (0, bp.F)(), {
        status: ZV
      } = PV, cV = ZV.baf2RxAt.join(","), [bV, kV] = (0, tV.useState)((() => Ib(PV.inner)));
      (0, tV.useEffect)((() => {
        kV(Ib(PV.inner))
      }), [cV, PV.inner[1]]);
      const LV = null !== (XV = PV.plan) && void 0 !== XV ? XV : xS(ZV),
        TV = PV.plan ? PV.plan.powerPerUnit : ZV.baf2RxStats[8],
        wV = null === pV ? null : "alarm" === (nV = MS(ZV)) ? "red" : "hot" === nV ? "hot" : "warm" === nV ? "warm" : "cold";
      var nV;
      const eV = !ZV.baf2RxFormed && function(VV, XV) {
          return 0 !== (VV.baf2RxFlags & XV)
        }(ZV, uV),
        sV = ZV.baf2RxDamage,
        YV = ZV.baf2RxDamageTrend;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2RxCore", null !== wV && void 0 !== wV ? wV : "plan"),
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Sf.jsx)(Yb, {
            inner: PV.inner,
            looks: PV.looks,
            layer: bV,
            setLayer: kV,
            glow: ZV.baf2RxFormed ? ZV.baf2RxThrottle / 100 : 1,
            melted: eV,
            explain: gV
          }), (0, Sf.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              gV(`${Ub}rxWhy_heat`)
            },
            children: [null !== pV ? (0, Sf.jsxs)(Sf.Fragment, {
              children: [(0, Sf.jsx)("b", {
                children: jV(`${Ub}rxHeatPct`, {
                  pct: String(pV)
                })
              }), (0, Sf.jsx)("span", {
                className: gp()("Baf2RxBand", wV),
                children: jV(`${Ub}rxBand_${wV}`)
              })]
            }) : (0, Sf.jsx)("b", {
              children: jV(`${Ub}rxHeat`)
            }), null !== IV && (0, Sf.jsx)("span", {
              className: gp()("Baf2RxSettle", {
                Bad: SV
              }),
              children: IV
            }), sV >= 1 && (0, Sf.jsxs)("span", {
              className: gp()("Baf2RxDamage", YV),
              children: [jV(`${Ub}rxDamageLine`, {
                pct: String(sV)
              }), " \xb7 ", jV(`${Ub}rxDamage_${YV}`), (0, Sf.jsx)("i", {
                children: (0, Sf.jsx)("b", {
                  style: {
                    width: `${Math.min(100,sV)}%`
                  }
                })
              })]
            })]
          }), (0, Sf.jsx)(Kc, {
            max: AS,
            bands: Cb,
            ticks: lb,
            now: pV,
            settle: fV,
            settleTone: SV ? "bad" : null,
            onExplain: () => {
              gV(`${Ub}rxWhy_heat`)
            }
          })]
        }), (0, Sf.jsx)(Eb, {
          stats: LV,
          t: jV,
          explain: gV
        }), TV > 0 && (0, Sf.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            gV(`${Ub}rxWhy_perPellet`)
          },
          children: jV(`${Ub}rxPerPellet`, {
            amount: gg(TV)
          })
        })]
      })
    }

    function Fb(VV, XV) {
      var PV;
      if (!VV.baf2RxStore) return {
        note: XV(`${Ub}rxUpTo`, {
          amount: gg(VV.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [tV, pV] = VV.baf2RxStore, fV = pV > 0 ? tV / pV : 0, IV = String(Math.floor(100 * fV)), SV = null !== (PV = VV.baf2RxStoreNetPerS) && void 0 !== PV ? PV : 0, gV = function(VV) {
        var XV, PV;
        const [tV, pV] = null !== (XV = VV.baf2RxStore) && void 0 !== XV ? XV : [0, 0], fV = null !== (PV = VV.baf2RxStoreNetPerS) && void 0 !== PV ? PV : 0;
        return pV > 0 && tV >= pV - 1 ? "running" === VV.baf2RxState ? `${Rc}rxStoreFull` : `${Rc}rxStoreFullOnly` : fV > .05 ? `${Rc}rxStoreLine` : fV < -.05 ? "running" === VV.baf2RxState ? `${Rc}rxStoreUsesMore` : `${Rc}rxStoreDraining` : `${Rc}rxStorePct`
      }(VV);
      return {
        note: XV(gV, gV === `${Ub}rxStoreLine` ? {
          pct: IV,
          time: ff(XV, (pV - tV) / SV)
        } : {
          pct: IV
        }),
        share: fV
      }
    }

    function Kb(VV) {
      let {
        view: XV,
        explain: PV,
        preview: tV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), {
        status: fV
      } = XV, IV = rS(dS(...XV.dims)), SV = Vb(fV), gV = Math.min(Math.round(fV.baf2RxFuel), IV.fuel), jV = "running" === fV.baf2RxState, ZV = jV ? Xb(fV.baf2RxOut, fV.baf2RxMaxNow) : 0, cV = function(VV, XV, PV) {
        const tV = xc(VV),
          pV = "cryo" === tV.Fk,
          fV = PV ? PV.coolantSecs : tV.pct >= 100 && VV.baf2RxOut >= 1 ? mc(VV, VV.baf2RxThrottle).coolantSecs : null;
        let IV, SV = !1;
        if (tV.pct < 100) {
          const PV = 1 === tV.makersShort,
            fV = !pV && VV.baf2RxCryoOpen ? "OrCryo" : "";
          IV = tV.makersShort > 0 ? XV(pV ? `${Ub}rxCryoAddMixer${PV?"":"s"}` : `${Ub}rxWaterAddCondenser${PV?"":"s"}${fV}`, {
            count: String(tV.makersShort)
          }) : XV(`${Ub}rxWaterNeeds`, {
            rate: Gc(tV.needPerS)
          })
        } else if (null !== fV) IV = XV(`${Ub}rxWaterRunsOut`, {
          time: ff(XV, fV)
        });
        else if (tV.waterBeside > 0) IV = XV(`${Ub}rxCryoPlusWater`, {
          rate: Gc(tV.waterBeside)
        });
        else {
          const VV = function(VV) {
            return VV.inPerS <= 0 ? "rxWaterNoSupply" : VV.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(tV);
          SV = "rxWaterNoSupply" === VV, IV = XV(`${Ub}${VV}`, {
            amount: gg(tV.stored)
          })
        }
        return {
          kind: pV ? "Cryo" : "Water",
          label: XV(pV ? `${Ub}rxCryo` : `${Ub}rxWater`),
          number: `${Gc(tV.usePerS)}/s`,
          preview: PV ? `${Gc(PV.coolPerS)}/s` : null,
          note: IV,
          tone: "noWater" === VV.baf2RxState ? "danger" : SV ? "warn" : (gV = tV.pct, jV = fV, gV < 100 ? "danger" : null === jV ? null : jV < 300 ? "danger" : "warn"),
          share: tV.pct / 100,
          why: pV ? `${Ub}rxWhy_cryo` : `${Ub}rxWhy_water`,
          short: tV.pct < 100
        };
        var gV, jV
      }(fV, pV, tV), bV = Pg(fV, IV.waste, SV), kV = Fb(fV, pV), LV = mc(fV, fV.baf2RxTarget), TV = jV && Math.abs(LV.settle - fV.baf2RxHeat) >= 3, wV = tV ? tV.pelletsPerMin / 60 : null;
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Sf.jsx)(Oc, {
            kind: "Fuel",
            label: pV(`${Ub}rxFuel`),
            number: String(gV),
            preview: null !== wV && wV > 0 && fV.baf2RxFuel > 0 ? ff(pV, fV.baf2RxFuel / wV) : null,
            note: fV.baf2RxFuel <= 0 ? pV(`${Ub}rxFuelEmpty`) : SV > 0 ? pV(`${Ub}rxFuelLeft`, {
              time: ff(pV, fV.baf2RxFuel / SV)
            }) : pV(1 === gV ? `${Ub}rxFuelPellet` : `${Ub}rxFuelPellets`),
            tone: "noFuel" === fV.baf2RxState ? "danger" : fV.baf2RxFuel < 2 ? "warn" : null,
            share: fV.baf2RxFuel / IV.fuel,
            onExplain: () => {
              PV(`${Ub}rxWhy_fuel`)
            }
          }), (0, Sf.jsx)(Oc, {
            kind: cV.kind,
            label: cV.label,
            number: cV.number,
            preview: cV.preview,
            note: cV.note,
            tone: cV.tone,
            share: cV.share,
            onExplain: () => {
              PV(cV.why)
            }
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Sf.jsx)(Fc, {
            kind: "Fuel",
            step: ZV,
            short: "noFuel" === fV.baf2RxState
          }), (0, Sf.jsx)(Fc, {
            kind: cV.kind,
            step: ZV,
            short: cV.short || "noWater" === fV.baf2RxState
          })]
        }), (0, Sf.jsx)(Ob, {
          view: XV,
          heat: fV.baf2RxHeat,
          settle: Math.min(AS, LV.settle),
          settleLine: TV ? pV(`${Ub}rxHeatSettles`, {
            pct: String(Math.round(LV.settle)),
            time: ff(pV, LV.settleS)
          }) : null,
          settleBad: LV.settle > 100,
          explain: PV
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Sf.jsx)(Fc, {
            kind: "Power",
            step: ZV
          }), (0, Sf.jsx)(Fc, {
            kind: "Waste",
            step: jV && fV.baf2RxFuel - fV.baf2RxPu > 0 ? ZV : 0,
            short: bV.full
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Sf.jsx)(Oc, {
            kind: "Power",
            label: pV(`${Ub}rxPowerOut`),
            number: `\u26a1 ${gg(fV.baf2RxOut)}/s`,
            preview: tV ? gg(tV.out) : null,
            note: kV.note,
            share: kV.share,
            onExplain: () => {
              PV(`${Ub}rxWhy_power`)
            }
          }), (0, Sf.jsx)(Oc, {
            kind: "Waste",
            label: pV(`${Ub}rxWaste`),
            number: `${Math.floor(fV.baf2RxWaste)}/${IV.waste}`,
            note: bV.full ? pV(`${Ub}rxWasteFull`) : null !== bV.fullInS ? pV(`${Ub}rxWasteFullIn`, {
              time: ff(pV, bV.fullInS)
            }) : pV(`${Ub}rxWasteSpent`),
            tone: "wasteFull" === fV.baf2RxState ? "danger" : bV.full ? "warn" : null,
            share: fV.baf2RxWaste / IV.waste,
            onExplain: () => {
              PV(`${Ub}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function rb(VV) {
      let {
        view: XV,
        explain: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = XV.plan;
      if (!pV) return null;
      const fV = pV.fuelHeat <= 0 ? null : pV.cooling > 0 ? Math.min(AS, 100 * pV.fuelHeat / pV.cooling) : AS,
        IV = tV(`${Ub}rxPlanAtFull`);
      return (0, Sf.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Sf.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Sf.jsx)(Oc, {
            kind: "Fuel",
            label: tV(`${Ub}rxFuel`),
            number: tV(`${Ub}rxPlanPerMin`, {
              amount: jg(pV.pelletsPerMin)
            }),
            note: tV(`${Ub}rxPlanPellets`),
            onExplain: () => {
              PV(`${Ub}rxWhy_fuel`)
            }
          }), (0, Sf.jsx)(Oc, {
            kind: "Water",
            label: tV(`${Ub}rxWater`),
            number: `${Gc(pV.waterPerS)}/s`,
            note: XV.status.baf2RxCryoOpen && pV.waterPerS > 0 ? tV(`${Ub}rxPlanOrCryo`, {
              rate: Gc(JS(pV, fX.f) * fX.n)
            }) : IV,
            onExplain: () => {
              PV(`${Ub}rxWhy_water`)
            }
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Sf.jsx)(Fc, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Sf.jsx)(Fc, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Sf.jsx)(Ob, {
          view: XV,
          heat: null,
          settle: fV,
          settleLine: null === fV ? null : tV(`${Ub}rxPlanHeat`, {
            pct: String(Math.round(fV))
          }),
          settleBad: null !== fV && fV > 100,
          explain: PV
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Sf.jsx)(Fc, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Sf.jsx)(Fc, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Sf.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Sf.jsx)(Oc, {
            kind: "Power",
            label: tV(`${Ub}rxPowerOut`),
            number: `\u26a1 ${gg(pV.max)}/s`,
            note: IV,
            onExplain: () => {
              PV(`${Ub}rxWhy_power`)
            }
          }), (0, Sf.jsx)(Oc, {
            kind: "Waste",
            label: tV(`${Ub}rxWaste`),
            number: tV(`${Ub}rxPlanPerMin`, {
              amount: jg(pV.pelletsPerMin)
            }),
            note: tV(`${Ub}rxWasteSpent`),
            onExplain: () => {
              PV(`${Ub}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Wb = "buildAFactory2Game:";

    function db(VV, XV) {
      return 0 !== (VV.baf2RxFlags & XV)
    }

    function ab(VV) {
      var XV, PV;
      let {
        store: pV,
        close: fV
      } = VV;
      const {
        t: IV
      } = (0, bp.F)(), SV = oc(pV), {
        explained: gV,
        hinting: jV,
        explain: ZV,
        explainOnce: cV
      } = rc("baf2RxExplained"), bV = (0, tV.useCallback)(((VV, XV) => {
        ZV(IV(VV, XV))
      }), [ZV, IV]), kV = (0, tV.useCallback)(((VV, XV) => {
        cV(VV, IV(VV, XV))
      }), [cV, IV]), [LV, TV] = (0, tV.useState)(!1), [wV, nV] = (0, tV.useState)(!1), eV = null === SV || void 0 === SV ? void 0 : SV.status, sV = null === eV || void 0 === eV ? void 0 : eV.baf2RxAt.join(","), YV = !0 === (null === eV || void 0 === eV ? void 0 : eV.baf2RxFormed);
      (0, tV.useEffect)((() => {
        nV(!1), TV(!1)
      }), [sV, YV]), (0, tV.useEffect)((() => () => {
        pV.closed()
      }), [pV]);
      const UV = void 0 !== eV && db(eV, BV),
        CV = eV ? YV ? MS(eV) : null !== SV && void 0 !== SV && SV.plan ? function(VV, XV) {
          if (VV <= 0) return "off";
          if (XV <= 0) return "alarm";
          const PV = 100 * VV / XV;
          return PV < 50 ? "calm" : PV < oS ? "warm" : PV <= 100 ? "hot" : "alarm"
        }(SV.plan.fuelHeat, SV.plan.cooling) : "off" : "off",
        lV = eV ? yS(eV) : null,
        EV = SV ? YV ? pb(SV.status) : function(VV) {
          var XV, PV;
          const {
            status: tV
          } = VV;
          return fb({
            left: tV.baf2RxNeed.reduce(((VV, XV) => {
              let [, PV] = XV;
              return VV + PV
            }), 0),
            bad: tV.baf2RxBad,
            rods: null !== (XV = null === (PV = VV.plan) || void 0 === PV ? void 0 : PV.rods) && void 0 !== XV ? XV : 0,
            canFill: db(tV, vV),
            melted: db(tV, uV),
            idle: VV.looks.reduce(((VV, XV) => VV + (XV === vS ? 1 : 0)), 0)
          })
        }(SV) : null,
        OV = jV && null !== EV && ("ok" === EV.tone || "info" === EV.tone),
        FV = eV ? function(VV) {
          const XV = 0 !== (VV.baf2RxFlags & iV),
            PV = VV.baf2RxHeat < OS;
          return 0 !== (VV.baf2RxFlags & uV) || PV && (XV || !VV.baf2RxFormed) ? null : VV.baf2RxFormed && !XV ? {
            key: `${RS}rxApartScram`,
            params: {}
          } : {
            key: `${RS}rxApartCooling`,
            params: {
              pct: String(OS)
            }
          }
        }(eV) : null,
        [KV, rV, WV] = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.dims) && void 0 !== XV ? XV : [0, 0, 0],
        dV = `${KV}\xd7${rV}\xd7${WV}`;
      return (0, Sf.jsx)(fI.c, {
        close: fV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Sf.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Sf.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Sf.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Sf.jsx)(qc, {
                mood: CV
              }), (0, Sf.jsxs)("div", {
                children: [(0, Sf.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: IV(`${Wb}rxTitle`)
                }), SV && (0, Sf.jsxs)("p", {
                  className: gp()("Baf2RxSubtitle", YV && (null === lV || void 0 === lV ? void 0 : lV.tone)),
                  children: [YV && !UV ? (0, Sf.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": IV(`${Wb}rxChangeSize`),
                    onClick: () => {
                      if (!eV) return;
                      const VV = db(eV, iV);
                      var XV;
                      (XV = {
                        scram: VV,
                        heat: eV.baf2RxHeat
                      }).scram && XV.heat < OS ? TV(!0) : bV(VV ? `${Wb}rxResizeCooling` : `${Wb}rxResizeHot`, {
                        pct: String(OS)
                      })
                    },
                    children: [dV, " \u270e"]
                  }) : dV, " \xb7 ", IV(YV ? null !== (PV = null === lV || void 0 === lV ? void 0 : lV.label) && void 0 !== PV ? PV : `${Wb}rxState_running` : `${Wb}rxSubPlanShort`)]
                })]
              })]
            }), (0, Sf.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [SV && !UV && (0, Sf.jsx)(hc, {
                kind: "reactor",
                busy: SV.busy.has("apart"),
                whyNot: FV ? () => {
                  bV(FV.key, FV.params)
                } : null,
                apart: () => {
                  pV.tap("apart", (() => {
                    pV.send("apart")
                  }))
                }
              }), (0, Sf.jsx)(II.g, {
                onClick: fV
              })]
            })]
          }), SV && EV && (0, Sf.jsxs)("div", {
            className: "Baf2RxBody",
            children: [YV ? (0, Sf.jsx)(Kb, {
              view: SV,
              explain: bV,
              preview: Hc(SV.status)
            }) : (0, Sf.jsx)(rb, {
              view: SV,
              explain: bV
            }), (0, Sf.jsx)(Wc, {
              text: OV ? `${Pb(IV,EV)} ${IV(`${Wb}rxTapHint`)}` : Pb(IV, EV),
              tone: EV.tone,
              explained: gV
            }), UV ? (0, Sf.jsxs)(Sf.Fragment, {
              children: [(0, Sf.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: IV(`${Wb}rxNotYours`)
              }), (0, Sf.jsx)(vc, {
                status: SV.status,
                store: pV,
                readOnly: !0
              })]
            }) : YV && !wV ? (0, Sf.jsxs)(Sf.Fragment, {
              children: [(0, Sf.jsx)(bb, {
                view: SV,
                store: pV,
                explain: bV,
                explainOnce: kV
              }), void 0 !== SV.status.baf2RxLayout && ic(SV.status) && (0, Sf.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Sf.jsx)(vc, {
                  status: SV.status,
                  store: pV,
                  readOnly: !1,
                  bare: !0
                }), (0, Sf.jsx)(uc, {
                  status: SV.status,
                  store: pV,
                  busy: SV.busy.has("fill")
                })]
              })]
            }) : (0, Sf.jsxs)(Sf.Fragment, {
              children: [(0, Sf.jsx)(kb, {
                view: SV,
                store: pV,
                keepSize: YV ? () => {
                  nV(!1)
                } : void 0
              }), mS(SV.dims, SV.status.baf2RxDims) && (0, Sf.jsx)(Lb, {
                need: SV.status.baf2RxNeed,
                explain: bV
              }), (0, Sf.jsx)(vc, {
                status: SV.status,
                store: pV,
                readOnly: !1
              })]
            }), LV && (0, Sf.jsx)(Qc, {
              id: "baf2ResizeTitle",
              title: `${Wb}rxResizeConfirmTitle`,
              body: `${Wb}rxResizeConfirmBody`,
              yes: `${Wb}rxChangeSize`,
              cancel: () => {
                TV(!1)
              },
              confirm: () => {
                TV(!1), nV(!0)
              }
            })]
          })]
        })
      })
    }
    class ib {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(VV) {
        this.view = VV;
        for (const XV of this.listeners) XV()
      }
      get() {
        return this.view
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }

    function zb(VV) {
      let {
        requests: XV,
        store: PV,
        power: pV,
        water: fV,
        reactor: IV,
        battery: SV,
        collider: gV,
        terminal: jV,
        quests: ZV,
        tutorial: cV,
        close: bV,
        leave: kV,
        askIslands: LV,
        showCore: TV,
        openSocial: wV
      } = VV;
      const {
        userContext: nV
      } = (0, bS.d)(), eV = cS.featureFlags.useSocialFeatures && nV.isLoggedIn(), [sV, YV] = (0, tV.useState)((() => PV.get()));
      (0, tV.useEffect)((() => PV.subscribe((() => {
        YV(PV.get())
      }))), [PV]);
      const UV = "islands" === (null === sV || void 0 === sV ? void 0 : sV.kind) ? sV.backToCore : void 0;
      return (0, Sf.jsxs)(MI, {
        requests: XV,
        children: ["core" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(NZ, {
          view: sV.core,
          close: bV,
          askIslands: LV
        }), "dropMap" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(yZ, {
          message: sV.dropMap,
          quests: ZV,
          close: bV,
          leave: kV
        }), "islands" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(kc, {
          message: sV.islands,
          arrivedAtMs: sV.arrivedAtMs,
          close: UV ? () => {
            TV(UV)
          } : bV,
          leave: kV,
          openSocial: eV ? wV : null
        }), "quests" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(ZZ, {
          store: ZV,
          tutorial: cV,
          close: bV
        }), "transfer" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(aj, {
          message: sV.transfer,
          arrivedAtMs: sV.arrivedAtMs,
          close: bV,
          leave: kV
        }), "power" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(LI, {
          store: pV,
          close: bV
        }), "water" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(RI, {
          store: fV,
          close: bV
        }), "reactor" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(ab, {
          store: IV,
          close: bV
        }), "battery" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(wb, {
          store: SV,
          close: bV
        }), "collider" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(Mg, {
          store: gV,
          close: bV
        }), "terminal" === (null === sV || void 0 === sV ? void 0 : sV.kind) && (0, Sf.jsx)(Ec, {
          store: jV,
          close: bV,
          send: VV => {
            XV.send(IX, VV)
          }
        })]
      })
    }
    var ub = PV(41440);

    function vb(VV, XV) {
      return VV.distSq - XV.distSq
    }
    class Db {
      constructor() {
        this.list = [], this.pool = []
      }
      add(VV, XV, PV, tV) {
        let pV = this.pool[this.list.length];
        pV || (pV = {
          x: 0,
          y: 0,
          distSq: 0,
          element: XV,
          liftRem: PV,
          dot: tV
        }, this.pool.push(pV)), pV.x = VV.x, pV.y = VV.y, pV.distSq = VV.distSq, pV.element = XV, pV.liftRem = PV, pV.dot = tV, this.list.push(pV)
      }
    }
    class Bb {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = VV, this.sizes = new WeakMap, this.observer = new ResizeObserver((VV => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const XV of VV) {
            const VV = XV.borderBoxSize[0];
            "dot" !== XV.target.dataset.crowded && 0 !== VV.inlineSize && 0 !== VV.blockSize && this.sizes.set(XV.target, {
              width: VV.inlineSize,
              height: VV.blockSize
            })
          }
        })), this.remPx = 16, this.Pc = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.AY = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.AY)
      }
      observe(VV) {
        this.observer.observe(VV)
      }
      unobserve(VV) {
        this.observer.unobserve(VV)
      }
      run(VV) {
        const XV = VV.list;
        XV.sort(vb);
        const PV = this.pxPerVw,
          tV = this.pxPerVh;
        this.Pc.length = 0, this.hud && this.Pc.push(...this.hud.boxes(performance.now()));
        for (const fV of XV) {
          var pV;
          const VV = this.sizes.get(fV.element);
          let XV = "no";
          if (VV && VV.width > 0) {
            const pV = fV.x * PV,
              IV = fV.y * tV - fV.liftRem * this.remPx;
            this.fit(pV, IV, VV.width, VV.height) || (XV = fV.dot && this.fit(pV, IV, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (pV = fV.element.dataset.crowded) && void 0 !== pV ? pV : "no") !== XV && ("no" === XV ? delete fV.element.dataset.crowded : fV.element.dataset.crowded = XV), "hidden" !== XV && (0, ub.e)(fV.element, fV.x, fV.y)
        }
        XV.length = 0
      }
      fit(VV, XV, PV, tV) {
        const pV = VV - PV / 2,
          fV = VV + PV / 2,
          IV = XV - tV,
          SV = this.Pc;
        for (let gV = 0; gV < SV.length; gV += 4)
          if (pV < SV[gV + 1] - 2 && fV > SV[gV] + 2 && IV < SV[gV + 3] - 2 && XV > SV[gV + 2] + 2) return !1;
        return SV.push(pV, fV, IV, XV), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.AY)
      }
    }
    const Qb = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class ob {
      constructor() {
        this.cards = Qb.map((VV => document.getElementsByClassName(VV))), this.watched = Qb.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(VV) {
        VV - this.refreshedAt > 1e3 && (this.refreshedAt = VV, this.stale = !0);
        for (let PV = 0; PV < this.cards.length; PV++) {
          var XV;
          const VV = null !== (XV = this.cards[PV][0]) && void 0 !== XV ? XV : null;
          VV !== this.watched[PV] && this.watch(PV, VV)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let VV = 0; VV < this.watched.length; VV++) this.watch(VV, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const VV = this.list;
        VV.length = 0;
        for (const XV of this.watched) {
          if (!XV || XV.closest(".NoRoom")) continue;
          const PV = XV.getBoundingClientRect();
          let tV = PV.top,
            pV = PV.bottom;
          if (XV === this.watched[0] && this.hud) {
            const VV = this.hud.getBoundingClientRect();
            tV = Math.max(tV, VV.top), pV = Math.min(pV, VV.bottom)
          }
          PV.width > 0 && pV > tV && VV.push(PV.left, PV.right, tV, pV)
        }
      }
      watch(VV, XV) {
        const PV = this.watched[VV];
        var tV, pV;
        (PV && this.sizes.unobserve(PV), this.watched[VV] = XV, this.stale = !0, XV && this.sizes.observe(XV), 0 === VV) && (null === (tV = this.hud) || void 0 === tV || tV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (pV = null === XV || void 0 === XV ? void 0 : XV.closest(".Baf2QuestHud")) && void 0 !== pV ? pV : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var hb = PV(41444);
    class qb {
      constructor(VV) {
        this.onElement = VV, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(VV) {
        const XV = [];
        for (let PV = 0; PV + 4 < VV.length; PV += 5) {
          const tV = [VV[PV], VV[PV + 1], VV[PV + 2]];
          XV.push({
            key: tV.join(","),
            pos: tV,
            status: Nt[VV[PV + 3]],
            kind: nX[VV[PV + 4]]
          })
        }
        this.markers = XV, this.keys = new Set(XV.map((VV => {
          let {
            key: XV
          } = VV;
          return XV
        }))), this.notify()
      }
      covers(VV) {
        return this.keys.has(VV)
      }
      get() {
        return this.markers
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      bind(VV) {
        let XV = this.refs.get(VV);
        return XV || (XV = XV => {
          const PV = this.elements.get(VV);
          var tV, pV;
          PV && (null === (tV = this.onElement) || void 0 === tV || tV.call(this, PV, !1));
          XV ? (this.elements.set(VV, XV), null === (pV = this.onElement) || void 0 === pV || pV.call(this, XV, !0)) : (this.elements.delete(VV), this.refs.delete(VV))
        }, this.refs.set(VV, XV)), XV
      }
      onAfterRender(VV, XV, PV) {
        for (const tV of this.markers) {
          const pV = this.elements.get(tV.key);
          if (!pV) continue;
          const fV = (0, hb.d)(pV, VV, XV, tV.pos, 1.05, 24);
          fV && PV.add(fV, pV, .45, !0)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }
    const Gb = {
      noFuel: "Coal",
      outputFull: "Chest",
      noDeposit: "Iron Deposit",
      noPower: "Generator",
      noTree: "Maple Log",
      noSky: "Sky Tap",
      noCrops: "Wheat Seeds",
      noWater: "Fluid Tank",
      noOutlet: "Fluid Pipe"
    };
    const Jb = (0, tV.memo)((function(VV) {
        let {
          status: XV,
          kind: PV,
          bindRef: tV
        } = VV;
        const {
          t: pV
        } = (0, bp.F)(), fV = function(VV, XV) {
          var PV;
          if ("noFuel" === VV) {
            var tV, pV;
            const VV = null === (tV = lX[XV]) || void 0 === tV || null === (pV = tV.fuels) || void 0 === pV ? void 0 : pV.find((VV => RX.includes(VV)));
            return null !== VV && void 0 !== VV ? VV : Gb.noFuel
          }
          return void 0 !== (null === (PV = lX[XV]) || void 0 === PV ? void 0 : PV.cryoMade) ? "noOutlet" === VV ? "Fluid Pipe" : "noInput" === VV ? "Biomass" : Gb[VV] : Gb[VV]
        }(XV, PV);
        return (0, Sf.jsxs)("div", {
          className: gp()("Baf2StallMarker", XV),
          ref: tV,
          hidden: !0,
          children: [fV && (0, Sf.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Sf.jsx)(Lp.e, {
              itemName: fV,
              amount: 0
            })
          }), (0, Sf.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === XV ? "?" : "!"
          }), (0, Sf.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: pV(`buildAFactory2Game:stallTag_${XV}`)
          })]
        })
      })),
      Nb = (0, tV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const [PV, pV] = (0, tV.useState)((() => XV.get()));
        return (0, tV.useEffect)((() => (pV(XV.get()), XV.subscribe((() => {
          pV(XV.get())
        })))), [XV]), (0, Sf.jsx)("div", {
          className: "Baf2StallMarkers",
          children: PV.map((VV => (0, Sf.jsx)(Jb, {
            status: VV.status,
            kind: VV.kind,
            bindRef: XV.bind(VV.key)
          }, VV.key)))
        })
      })),
      Rb = fP.n + 150;
    class Mb {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(VV, XV) {
        const PV = XV - VV;
        null === this.offset || PV < this.offset ? this.offset = PV : this.offset = Math.min(PV, this.offset + .02 * (XV - this.sampledAt)), this.sampledAt = XV
      }
      toLocal(VV) {
        var XV;
        return VV + (null !== (XV = this.offset) && void 0 !== XV ? XV : 0) + Rb
      }
    }
    var Ab = PV(41450);
    const yb = 15 * Math.PI / 180,
      xb = Math.SQRT2,
      Hb = [4, 2];

    function mb(VV, XV) {
      const PV = [1 / 0, 1 / 0, 1 / 0],
        tV = [-1 / 0, -1 / 0, -1 / 0];
      for (const gV of VV)
        for (let VV = 0; VV < 3; VV++) PV[VV] = Math.min(PV[VV], gV[VV]), tV[VV] = Math.max(tV[VV], gV[VV]);
      const pV = (PV[0] + tV[0]) / 2,
        fV = (PV[1] + tV[1]) / 2,
        IV = (PV[2] + tV[2]) / 2;
      let SV = 0;
      for (const gV of VV) SV = Math.max(SV, Math.hypot(gV[0] - pV, gV[1] - fV, gV[2] - IV));
      return {
        x: pV,
        y: fV,
        z: IV,
        r: SV + XV
      }
    }

    function Vk(VV, XV, PV) {
      const tV = XV.x - VV.x,
        pV = XV.y - VV.y,
        fV = XV.z - VV.z,
        IV = Math.sqrt(tV * tV + pV * pV + fV * fV);
      if (IV <= XV.r + 8) return 1;
      const SV = XV.r / IV,
        gV = Math.sqrt(1 - SV * SV),
        jV = gV < -VV.cosHalf,
        ZV = (tV * VV.dx + pV * VV.dy + fV * VV.dz) / IV;
      if (!jV && ZV < VV.cosHalf * gV - VV.sinHalf * SV) return 0;
      const cV = PV * xb * VV.frameMs * VV.pxPerBlock / (IV - XV.r);
      for (let bV = 0; bV < Hb.length; bV++)
        if (cV * Hb[bV] <= 1) return Hb[bV];
      return 1
    }

    function Xk(VV, XV) {
      return {
        name: VV,
        at: XV,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Pk = [0, 0, 0];

    function tk(VV, XV, PV) {
      let [, tV, pV, fV, IV, SV] = XV;
      const gV = fP.g * (null !== IV && void 0 !== IV ? IV : 1),
        jV = [];
      for (let kV = 0; kV < tV.length; kV += 3) jV.push([tV[kV] + .5, tV[kV + 1] + .65, tV[kV + 2] + .5]);
      const ZV = [];
      for (let kV = 0; kV < jV.length - 1; kV++) {
        const [VV, XV] = [jV[kV], jV[kV + 1]];
        ZV.push([(VV[0] + XV[0]) / 2, (VV[1] + XV[1]) / 2, (VV[2] + XV[2]) / 2])
      }
      const cV = jV.slice(1, -1),
        bV = new Uint8Array(cV.length);
      for (const kV of null !== SV && void 0 !== SV ? SV : []) bV[kV >> 1] |= 1 & kV ? 2 : 1;
      return {
        island: VV,
        length: cV.length,
        loop: fV,
        cellsPerMs: gV,
        edges: ZV,
        Sw: cV,
        bounds: mb([...ZV, ...cV], .3),
        changed: !0,
        culled: !1,
        hide: bV,
        items: pV.map((VV => {
          let [XV, tV] = VV;
          return Xk(XV, (0, fP.B)(XV, tV, PV, gV).at)
        }))
      }
    }

    function pk(VV, XV) {
      const {
        items: PV
      } = VV;
      if (0 === PV.length) return;
      const tV = VV.length / VV.cellsPerMs,
        pV = Math.floor((XV - PV[0].at) / tV) - 1;
      if (pV > 0)
        for (const fV of PV) fV.at += pV * tV
    }

    function fk(VV, XV) {
      const PV = Math.min(Math.floor(XV), VV.length - 1),
        tV = VV.hide[PV];
      return 0 !== tV && 0 !== (tV & (XV - PV < .5 ? 1 : 2))
    }

    function Ik(VV, XV) {
      const PV = Math.min(Math.floor(XV), VV.length - 1),
        tV = XV - PV,
        pV = tV < .5,
        fV = pV ? VV.edges[PV] : VV.Sw[PV],
        IV = pV ? VV.Sw[PV] : VV.edges[PV + 1],
        SV = pV ? 2 * tV : 2 * tV - 1;
      Pk[0] = fV[0] + (IV[0] - fV[0]) * SV, Pk[1] = fV[1] + (IV[1] - fV[1]) * SV, Pk[2] = fV[2] + (IV[2] - fV[2]) * SV
    }
    const Sk = Math.PI / 4;
    class gk {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Mb, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
          x: 0,
          y: 0,
          z: 0,
          dx: 0,
          dy: 0,
          dz: 1,
          cosHalf: -1,
          sinHalf: 0,
          pxPerBlock: 0,
          frameMs: 0
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.AY = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(VV) {
        const XV = performance.now();
        this.clock.sample(VV.baf2BeltLinesAt, XV), this.queue(VV.baf2BeltLinesAt, VV, 0, null, null, 0), this.applyDue(XV)
      }
      onMoves(VV) {
        const XV = performance.now(),
          PV = VV.baf2BeltMovesAt;
        this.clock.sample(PV, XV);
        for (const [tV, pV, fV, IV] of VV.baf2BeltMoveList) null === pV ? this.queue(PV - fV, null, tV, null, null, null !== IV && void 0 !== IV ? IV : 0) : this.queue(PV - fV, null, tV, pV, null !== IV && void 0 !== IV ? IV : null, 0);
        this.applyDue(XV)
      }
      start(VV) {
        this.pool = new Ab.e(VV, {
          scale: .3,
          yaw: Sk
        }, 64), this.AY(), window.addEventListener("resize", this.AY)
      }
      onAfterRender(VV) {
        const {
          pool: XV
        } = this;
        if (!XV) return;
        const PV = performance.now(),
          tV = PV - this.lastRenderAt;
        this.lastRenderAt = PV, tV < 100 && (this.frameMs += .1 * (tV - this.frameMs));
        const pV = PV + this.frameMs;
        this.applyDue(pV);
        const fV = VV.cameraPosition,
          IV = XV.follow(fV);
        this.setView(VV, fV);
        const SV = this.frame++;
        for (let gV = 0; gV < this.shown.length; gV++) {
          const VV = this.shown[gV],
            PV = Vk(this.view, VV.bounds, VV.cellsPerMs),
            tV = VV.culled && 0 !== PV;
          if (VV.culled = 0 === PV, !IV && !VV.changed && !tV && (0 === PV || (SV + gV) % PV !== 0)) continue;
          VV.changed = !1, VV.loop && (pk(VV, pV), (0, fP.z)(VV.items, VV.length, pV, VV.cellsPerMs));
          let fV = VV.length;
          for (let SV = 0; SV < VV.items.length; SV++) {
            const PV = VV.items[SV],
              tV = (0, fP.C)(PV.at, fV, pV, VV.cellsPerMs);
            if (fV = tV - fP.q, fk(VV, tV)) {
              null === PV.kind || PV.hidden || (PV.kind.hide(PV.slot), PV.hidden = !0);
              continue
            }
            let gV = PV.kind;
            if (null === gV) {
              if (gV = XV.kindOf(PV.name), null === gV) continue;
              PV.kind = gV, PV.slot = gV.take(), PV.hidden = !0, PV.drawn = NaN
            } else if (tV === PV.drawn && !PV.hidden && !IV) continue;
            Ik(VV, tV), gV.write(PV.slot, Pk[0], Pk[1], Pk[2]), PV.hidden = !1, PV.drawn = tV
          }
        }
        XV.commit()
      }
      dispose() {
        var VV;
        window.removeEventListener("resize", this.AY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (VV = this.pool) || void 0 === VV || VV.dispose(), this.pool = null
      }
      setView(VV, XV) {
        const {
          cameraDir: PV,
          lastDir: tV
        } = this, pV = VV.cameraDirection;
        for (let ZV = 0; ZV < 3; ZV++) tV[ZV] = PV[ZV], PV[ZV] = pV[ZV];
        const fV = PV[0] * tV[0] + PV[1] * tV[1] + PV[2] * tV[2],
          IV = Number.isNaN(fV) ? 0 : Math.acos(Math.min(1, Math.max(-1, fV))),
          {
            width: SV,
            height: gV
          } = this,
          jV = VV.tanHalfFovX;
        ! function(VV, XV, PV, tV, pV, fV, IV) {
          let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          VV.x = XV[0], VV.y = XV[1], VV.z = XV[2], VV.dx = PV[0], VV.dy = PV[1], VV.dz = PV[2];
          const gV = Math.min(Math.PI, Math.atan(Math.sqrt(tV * tV + pV * pV)) + yb + SV);
          VV.cosHalf = Math.cos(gV), VV.sinHalf = Math.sin(gV), VV.pxPerBlock = fV / (2 * pV), VV.frameMs = IV
        }(this.view, XV, PV, jV, jV * gV / SV, gV * window.devicePixelRatio, this.frameMs, IV)
      }
      queue(VV, XV, PV, tV, pV, fV) {
        const IV = Math.max(this.clock.toLocal(VV), this.lastPendingAt);
        this.lastPendingAt = IV, this.pending.push({
          at: IV,
          lines: XV,
          line: PV,
          name: tV,
          pos: pV,
          idx: fV
        })
      }
      applyDue(VV) {
        const {
          pending: XV
        } = this;
        for (; this.pendingHead < XV.length && XV[this.pendingHead].at <= VV;) {
          const VV = XV[this.pendingHead++];
          if (VV.lines) this.applyLines(VV.lines, VV.at), VV.lines = null;
          else {
            const XV = this.lines.get(VV.line);
            XV && this.applyMove(XV, VV, VV.at)
          }
        }
        this.pendingHead === XV.length ? (XV.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > XV.length && (XV.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(VV, XV) {
        this.clearIsland(VV.baf2BeltIsland);
        for (const PV of VV.baf2BeltLineList) this.lines.set(PV[0], tk(VV.baf2BeltIsland, PV, XV));
        this.shown = [...this.lines.values()]
      }
      applyMove(VV, XV, PV) {
        let {
          name: tV,
          pos: pV,
          idx: fV
        } = XV;
        VV.changed = !0, VV.loop && (pk(VV, PV), (0, fP.z)(VV.items, VV.length, PV, VV.cellsPerMs)), null !== tV && null !== pV ? (0, fP.A)(VV.items, VV.length, Xk(tV, PV), pV, PV, VV.cellsPerMs) : null !== tV ? VV.items.push(Xk(tV, PV)) : VV.items.length > fV && this.release((0, fP.D)(VV.items, VV.length, PV, VV.cellsPerMs, fV))
      }
      clearIsland(VV) {
        for (const [XV, PV] of this.lines)
          if (PV.island === VV) {
            for (const VV of PV.items) this.release(VV);
            this.lines.delete(XV)
          }
      }
      release(VV) {
        null !== VV.kind && (VV.kind.release(VV.slot), VV.kind = null, VV.slot = -1, VV.hidden = !0, VV.drawn = NaN)
      }
    }
    var jk = PV(39510),
      Zk = PV(41459);

    function ck(VV) {
      let {
        depth: XV,
        store: PV,
        t: pV
      } = VV;
      const fV = function(VV) {
        const [XV, PV] = (0, tV.useState)(VV.lastPlayerY());
        return (0, ij.f)(Cp, PV), (0, tV.useEffect)((() => {
          PV(VV.lastPlayerY())
        }), [VV]), XV
      }(PV);
      if (null === fV) return null;
      const [IV, SV] = XV, gV = fV > IV ? IV : null !== SV && fV < SV ? SV : null, jV = {
        y: pf(fV),
        target: null === gV ? "" : pf(gV)
      };
      return (0, Sf.jsx)("span", {
        className: gp()("Baf2QuestDepth", {
          Reached: null === gV
        }),
        children: pV(`${Dj}${null===gV?"questDepthReached":"questDepth"}`, jV)
      })
    }

    function bk(VV) {
      let {
        also: XV,
        view: PV,
        t: tV
      } = VV;
      return (0, Sf.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Sf.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Sf.jsx)("strong", {
            children: tV(`${Dj}questAlsoDownHere`)
          }), (0, Sf.jsx)("span", {
            className: "Baf2QuestChips",
            children: XV.map((VV => {
              let [XV, pV, fV, IV] = VV;
              return (0, Sf.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": tV(`${Dj}questAlsoItem`, {
                  item: Qj(tV, PV.itemNames[XV], XV),
                  have: String(pV),
                  need: String(fV)
                }),
                children: [(0, Sf.jsx)(qj, {
                  item: XV
                }), (0, Sf.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${pV}/${fV}`
                }), null !== IV && (0, Sf.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: tV(`${Dj}questAlsoDepth`, {
                    y: pf(IV)
                  })
                })]
              }, XV)
            }))
          })]
        })]
      })
    }
    var kk = PV(5213);

    function Lk(VV) {
      let {
        expanded: XV,
        inventoryOpen: PV,
        children: pV
      } = VV;
      const fV = (0, tV.useRef)(null);
      return (0, tV.useEffect)((() => {
        const VV = fV.current,
          XV = null === VV || void 0 === VV ? void 0 : VV.closest(".RightElements"),
          tV = null === VV || void 0 === VV ? void 0 : VV.firstElementChild;
        if (!VV || !XV || !tV) return;
        return (0, Zk.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [XV, tV], (() => {
          const pV = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === pV.length) return;
          const fV = Math.max(...pV.map((VV => VV.getBoundingClientRect().bottom))),
            IV = XV.getBoundingClientRect(),
            SV = PV ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (SV) {
            const XV = parseFloat(getComputedStyle(tV).marginLeft) + parseFloat(getComputedStyle(tV).marginRight),
              PV = IV.right - SV.getBoundingClientRect().right - 8 - XV;
            VV.style.setProperty("--baf2-quest-room", `${PV}px`), VV.classList.toggle("NoRoom", PV < 150)
          } else VV.style.removeProperty("--baf2-quest-room"), VV.classList.remove("NoRoom");
          const gV = fV - IV.top + 8,
            jV = function(VV, XV, PV) {
              const tV = XV.getBoundingClientRect(),
                pV = VV.getBoundingClientRect(),
                fV = (0, kk.h)(pV.left, pV.right, tV.top + PV);
              if (null !== fV && fV < tV.bottom) return fV - tV.top;
              return tV.height - (parseFloat(getComputedStyle(XV).paddingBottom) || 0)
            }(VV, XV, gV) - 8,
            ZV = window.innerHeight / 2 - IV.top,
            {
              top: cV,
              maxHeight: bV
            } = function(VV, XV, PV, tV, pV) {
              const fV = Math.min(PV, Math.max(0, XV - VV)),
                IV = pV ? VV : Math.max(VV, Math.min(tV - fV / 2, XV - fV));
              return {
                top: IV,
                maxHeight: Math.max(0, XV - IV)
              }
            }(gV, jV, function(VV) {
              const XV = VV.firstElementChild,
                PV = XV ? XV.scrollHeight - XV.clientHeight : 0;
              return VV.getBoundingClientRect().height + Math.max(0, PV)
            }(tV), ZV, (0, If.d)());
          VV.style.top = `${cV}px`, VV.style.maxHeight = `${bV}px`
        }))
      }), [PV]), (0, Sf.jsx)("div", {
        ref: fV,
        className: gp()("Baf2QuestHud", {
          Expanded: XV
        }),
        children: pV
      })
    }

    function Tk(VV) {
      let {
        amount: XV,
        t: PV
      } = VV;
      return (0, Sf.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Sf.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Sf.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: PV(`${Dj}questStepsDone`, {
            amount: String(XV)
          })
        })]
      })
    }

    function wk(VV) {
      let {
        pulse: XV
      } = VV;
      return 0 === XV ? null : (0, Sf.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, XV)
    }

    function nk(VV) {
      var XV;
      let {
        store: PV
      } = VV;
      const pV = (0, ij.j)(Up, PV.get()),
        [fV, IV] = (0, tV.useState)(!1),
        {
          t: SV
        } = (0, bp.F)(),
        gV = (0, If.g)(),
        {
          openInGameMenuName: jV,
          openEverythingMenuName: ZV
        } = (0, fp.k)(["openInGameMenuName", "openEverythingMenuName"]),
        cV = "inventory" === jV && null === ZV,
        bV = null !== jV && !cV || null !== ZV;
      if (! function(VV) {
          return null !== VV.name || null !== VV.side
        }(pV) || bV || "off" === pV.tutorial) return null;
      const kV = rp(pV.rows),
        LV = kV.filter((VV => VV.done)).length,
        TV = function(VV, XV) {
          const PV = ap(VV);
          let tV = 0;
          return VV.filter(((VV, pV) => !!VV.justFinished || !(VV.done || pV < PV || tV > XV) && (tV++, !0)))
        }(pV.rows, gV ? 0 : 2),
        wV = gV ? TV : function(VV, XV) {
          const PV = XV.filter((VV => !VV.justFinished));
          if (PV.length < 2) return [...XV];
          const tV = VV.indexOf(PV[0]),
            pV = VV.indexOf(PV[PV.length - 1]),
            fV = new Set(rp(VV));
          return VV.filter(((VV, PV) => XV.includes(VV) || VV.done && fV.has(VV) && PV > tV && PV < pV))
        }(pV.rows, TV),
        nV = fV ? pV.rows : wV,
        eV = fV || gV ? [] : function(VV, XV) {
          const PV = new Array(XV.length + 1).fill(0),
            tV = new Set(rp(VV));
          let pV = 0;
          for (const fV of VV) pV < XV.length && fV === XV[pV] ? pV++ : fV.done && tV.has(fV) && PV[pV]++;
          return PV
        }(pV.rows, wV),
        sV = fV || wV.length < pV.rows.length || null !== pV.reward,
        YV = Kp(pV),
        UV = YV ? SV(`${Dj}questLineComplete`) : pV.tier ? Nj(SV, pV.tier) : SV(`${Dj}currentQuest`),
        CV = function(VV) {
          var XV, PV;
          if (Kp(VV)) return null;
          const tV = null === (XV = VV.chapters) || void 0 === XV ? void 0 : XV.find((XV => {
            let [PV] = XV;
            return PV === VV.tier
          }));
          if (!tV) return null;
          const pV = tV[1].filter((VV => !VV[4]));
          if (0 === pV.length) return null;
          const fV = null === (PV = VV.name) || void 0 === PV ? void 0 : PV[0],
            IV = VV => pV.findIndex((XV => XV[0] === fV && (!VV || !XV[3]))),
            SV = IV(!0),
            gV = SV >= 0 ? SV : IV(!1);
          if (gV >= 0) return [gV + 1, pV.length];
          const jV = pV.filter((VV => VV[3])).length;
          return [Math.min(jV + 1, pV.length), pV.length]
        }(pV);
      return (0, Sf.jsx)(jk.g, {
        placement: "topRight",
        children: (0, Sf.jsx)(Lk, {
          expanded: fV,
          inventoryOpen: cV,
          children: (0, Sf.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Bj,
            children: [null !== pV.name && (0, Sf.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Sf.jsx)(wk, {
                pulse: pV.pulse
              }), (0, Sf.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Sf.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [UV, CV && (0, Sf.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": SV(`${Dj}questPlaceLabel`, {
                      n: String(CV[0]),
                      total: String(CV[1])
                    }),
                    children: SV(`${Dj}questPlace`, {
                      n: String(CV[0]),
                      total: String(CV[1])
                    })
                  }), pV.tier && pV.core && !YV && (0, Sf.jsx)(Rj, {
                    core: pV.core,
                    t: SV
                  })]
                })
              }), (0, Sf.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: SV(`${Dj}${pV.name[0]}`, oj(pV.name[1]))
              }), (kV.length > 1 || sV) && (0, Sf.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [kV.length > 1 && (0, Sf.jsx)(Mj, {
                  rows: kV,
                  t: SV
                }), sV && (0, Sf.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": fV,
                  onClick: () => {
                    IV(!fV)
                  },
                  children: [(0, Sf.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: SV(`${Dj}questStepsToggle`, {
                      done: String(LV),
                      total: String(kV.length)
                    })
                  }), (0, Sf.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: fV ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Sf.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [nV.map(((VV, XV) => {
                  var fV;
                  const IV = VV.current && pV.depth;
                  return (0, Sf.jsxs)(tV.Fragment, {
                    children: [(null !== (fV = eV[XV]) && void 0 !== fV ? fV : 0) > 0 && (0, Sf.jsx)(Tk, {
                      amount: eV[XV],
                      t: SV
                    }), (0, Sf.jsx)(Aj, {
                      row: VV,
                      view: pV,
                      t: SV,
                      extra: IV && (0, Sf.jsx)(ck, {
                        depth: IV,
                        store: PV,
                        t: SV
                      })
                    })]
                  }, VV.id)
                })), (null !== (XV = eV[nV.length]) && void 0 !== XV ? XV : 0) > 0 && (0, Sf.jsx)(Tk, {
                  amount: eV[nV.length],
                  t: SV
                }), pV.also.length > 0 && (0, Sf.jsx)(bk, {
                  also: pV.also,
                  view: pV,
                  t: SV
                })]
              }), fV && pV.reward && (0, Sf.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [SV(`${Dj}questReward`), (0, Sf.jsx)(qj, {
                  item: pV.reward
                }), Qj(SV, pV.itemNames[pV.reward], pV.reward)]
              })]
            }), pV.side && (0, Sf.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Op(pV, Date.now()) && (0, Sf.jsx)(wk, {
                pulse: pV.sideCameUpAt
              }), (0, Sf.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: SV(`${Dj}questSide`)
              }), (0, Sf.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: SV(`${Dj}${pV.side.name[0]}`, oj(pV.side.name[1]))
              }), (0, Sf.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Sf.jsx)(Aj, {
                  row: pV.side.row,
                  view: pV,
                  t: SV
                })
              })]
            })]
          })
        })
      })
    }
    const ek = "baf2ToastView";
    class sk {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = VV, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: VV,
          holdMs: XV
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const VV = this.dropCovered();
          VV && this.show(VV.message, VV.holdMs)
        }), 250));
        const PV = this.dropCovered();
        null !== PV && (PV.holdMs > 0 || "baf2ToastCelebrate" === PV.message.baf2ToastStyle) && "baf2ToastCelebrate" !== VV.baf2ToastStyle && this.show(PV.message, PV.holdMs);
        const tV = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== VV.baf2ToastStyle && tV > 0) return this.pending = {
          message: VV,
          holdMs: XV
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const VV = this.pending;
          this.pending = null, VV && this.present(VV.message, VV.holdMs)
        }), tV));
        this.present(VV, XV)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(VV, XV) {
        this.clearTimers(), this.pending = null;
        const PV = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: VV.baf2ToastText,
          style: VV.baf2ToastStyle,
          swapped: PV,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === VV.baf2ToastStyle ? 1500 : XV), this.mZ();
        const tV = Math.min(8e3, Math.max(1e3, VV.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), tV)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.mZ(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.mZ()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const VV = this.covering;
        return this.covering = null, VV
      }
      mZ() {
        ep.j.mZ(ek, this.view, !0)
      }
    }
    var Yk = PV(87);
    const Uk = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Ck(VV) {
      let {
        store: XV
      } = VV;
      const PV = (0, ij.j)(ek, XV.get()),
        {
          openInGameMenuName: tV,
          openEverythingMenuName: pV
        } = (0, fp.k)(["openInGameMenuName", "openEverythingMenuName"]),
        fV = PV && (0, Sf.jsxs)("div", {
          className: gp()("Baf2Toast", Uk[PV.style], {
            Swapped: PV.swapped,
            Leaving: PV.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === PV.style && (0, Sf.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Sf.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Sf.jsx)(Tp.b, {
              text: PV.text
            })
          })]
        }, PV.id);
      return null !== tV && null === pV ? (0, Yk.createPortal)((0, Sf.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: fV
      }), document.body) : (0, Sf.jsx)(jk.g, {
        children: fV
      })
    }
    const lk = "baf2AreaView";
    class Ek {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.Zg = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.Zg = null
      }
      arrive(VV, XV) {
        XV && function(VV) {
          return "home" === VV.baf2AreaPlace && void 0 !== VV.baf2AreaNameText
        }(VV) ? this.Zg = VV : this.show(VV)
      }
      release() {
        const VV = this.Zg;
        null !== VV && this.show(VV)
      }
      show(VV) {
        this.clearTimer(), this.Zg = null;
        const XV = void 0 === VV.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: VV,
          ms: XV
        }, this.mZ(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.mZ()
        }), XV)
      }
      dispose() {
        this.clearTimer(), this.Zg = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      mZ() {
        ep.j.mZ(lk, this.view, !0)
      }
    }

    function Ok(VV) {
      var XV;
      let {
        store: PV
      } = VV;
      const {
        t: tV
      } = (0, bp.F)(), pV = (0, ij.j)(lk, PV.get());
      if (!pV) return null;
      const {
        area: fV
      } = pV, IV = fV.baf2AreaResetMinutes;
      return (0, Sf.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": fV.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${pV.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Sf.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), fV.baf2AreaHeading && (0, Sf.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: tV(fV.baf2AreaHeading)
        }), (0, Sf.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (XV = fV.baf2AreaNameText) && void 0 !== XV ? XV : tV(fV.baf2AreaName)
        }), fV.baf2AreaNote && (0, Sf.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: tV(fV.baf2AreaNote)
        }), void 0 !== IV && (0, Sf.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: tV("buildAFactory2Game:areaWildsReset", {
            time: ff(tV, 60 * IV)
          })
        })]
      }, pV.id)
    }
    const Fk = "baf2GearGauge";
    class Kk {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Gw(VV) {
        var XV;
        if (this.clearLinger(), null === VV.gearPowerKind) return void this.set(null);
        const PV = "jetpack" === VV.gearPowerKind && (tV = VV.gearChargeState, pV = VV.gearCharge, "flying" === tV || "charging" === tV || "outOfCharge" === tV || "ceiling" === tV || "offPlot" === tV || "noPower" === tV && pV <= 0);
        var tV, pV;
        const fV = !0 === (null === (XV = this.view) || void 0 === XV ? void 0 : XV.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          IV = PV || "jetpack" === VV.gearPowerKind && fV;
        this.set({
          gauge: VV,
          jetShown: IV
        }), IV && !PV && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(VV) {
        this.view = VV, ep.j.mZ(Fk, VV, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const rk = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Wk(VV) {
      let {
        store: XV
      } = VV;
      const PV = (0, ij.j)(Fk, XV.get());
      return PV ? "jetpack" === PV.gauge.gearPowerKind ? (0, Sf.jsx)(dk, {
        view: PV
      }) : (0, Sf.jsx)(ak, {
        gauge: PV.gauge
      }) : null
    }

    function dk(VV) {
      let {
        view: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), {
        gauge: tV
      } = XV, pV = tV.gearChargeMax > 0 ? Math.max(0, Math.min(1, tV.gearCharge / tV.gearChargeMax)) : 0, fV = rk[tV.gearChargeState], IV = fV ? PV(fV) : null;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2JetArc", {
          Shown: XV.jetShown,
          Low: pV < .2,
          Warm: pV >= .2 && pV < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - pV)
        },
        "aria-hidden": !XV.jetShown,
        children: [(0, Sf.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Sf.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: ik,
            pathLength: 100
          }), (0, Sf.jsx)("path", {
            className: "Baf2JetArcFill",
            d: ik,
            pathLength: 100
          })]
        }), (0, Sf.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * pV), "%"]
        }), IV && (0, Sf.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: IV
        })]
      })
    }

    function ak(VV) {
      let {
        gauge: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), tV = function(VV, XV) {
        switch (XV.gearPowerKind) {
          case "skyPack":
            return VV("buildAFactory2Game:gearSkyPack", {
              charge: XV.gearCharge,
              max: XV.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return VV("buildAFactory2Game:gearIslandDraw", {
              power: pX(XV.gearIslandPower),
              cost: pX(XV.gearCostPerUse)
            });
          case "barrier":
            return VV("buildAFactory2Game:gearBarrier", {
              shield: Math.round(XV.gearCharge),
              max: XV.gearChargeMax,
              power: pX(XV.gearIslandPower)
            });
          default:
            return null
        }
      }(PV, XV);
      return null === tV ? null : (0, Sf.jsx)(jk.g, {
        children: (0, Sf.jsx)("div", {
          className: gp()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === XV.gearChargeState || "outOfCharge" === XV.gearChargeState
          }),
          role: "status",
          children: tV
        })
      })
    }
    const ik = (() => {
      const VV = VV => {
        const XV = VV * Math.PI / 180;
        return `${(40*Math.cos(XV)).toFixed(2)} ${(40*Math.sin(XV)).toFixed(2)}`
      };
      return `M ${VV(160)} A 40 40 0 1 1 ${VV(380)}`
    })();
    class zk {
      constructor(VV) {
        this.onElement = VV, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Gw(VV) {
        let XV = VV.baf2LabelsReset || VV.baf2LabelsIsland !== this.island;
        XV && (this.labels.clear(), this.island = VV.baf2LabelsIsland);
        for (const [PV, tV, pV, fV, IV] of VV.baf2LabelsList) {
          const VV = `${PV},${tV},${pV}`,
            SV = this.labels.get(VV);
          null === fV ? XV = this.labels.delete(VV) || XV : SV && SV.item === fV && (SV.count === IV || SV.count >= 0 && IV >= 0) ? SV.count !== IV && (SV.count = IV, this.writeCount(VV, IV)) : (this.labels.set(VV, {
            key: VV,
            pos: [PV, tV, pV],
            item: fV,
            count: IV
          }), this.writeCount(VV, IV), XV = !0)
        }
        if (this.changes++, XV) {
          this.snapshot = [...this.labels.values()];
          for (const VV of this.listeners) VV()
        }
      }
      bindCount(VV) {
        const XV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${VV}`;
        let PV = this.countRefs.get(XV);
        return PV || (PV = PV => {
          var tV, pV;
          PV ? (this.countElements.set(XV, PV), this.writeCount(VV, null !== (tV = null === (pV = this.labels.get(VV)) || void 0 === pV ? void 0 : pV.count) && void 0 !== tV ? tV : -1)) : (this.countElements.delete(XV), this.countRefs.delete(XV))
        }, this.countRefs.set(XV, PV)), PV
      }
      setCountWords(VV) {
        this.countWords = VV;
        for (const [XV, PV] of this.labels) this.writePart(`words|${XV}`, VV(PV.count), PV.count)
      }
      writeCount(VV, XV) {
        this.writePart(`bare|${VV}`, tf(XV), XV), this.countElements.has(`words|${VV}`) && this.writePart(`words|${VV}`, this.countWords(XV), XV)
      }
      writePart(VV, XV, PV) {
        const tV = this.countElements.get(VV);
        if (!tV || PV < 0) return;
        const pV = tV.firstChild;
        pV && 3 === pV.nodeType && !pV.nextSibling ? pV.nodeValue !== XV && (pV.nodeValue = XV) : tV.textContent !== XV && (tV.textContent = XV)
      }
      list() {
        return this.snapshot
      }
      at(VV) {
        return this.labels.get(`${VV[0]},${VV[1]},${VV[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      bind(VV) {
        let XV = this.refs.get(VV);
        return XV || (XV = XV => {
          const PV = this.elements.get(VV);
          var tV, pV;
          PV && (null === (tV = this.onElement) || void 0 === tV || tV.call(this, PV, !1));
          XV ? (this.elements.set(VV, XV), null === (pV = this.onElement) || void 0 === pV || pV.call(this, XV, !0)) : (this.elements.delete(VV), this.refs.delete(VV))
        }, this.refs.set(VV, XV)), XV
      }
      onAfterRender(VV, XV, PV, tV) {
        for (const pV of this.snapshot) {
          const fV = this.elements.get(pV.key);
          if (!fV) continue;
          if (tV(pV.key)) {
            (0, ub.f)(fV, !0);
            continue
          }
          const IV = (0, hb.d)(fV, VV, XV, pV.pos, 1.1, 24);
          IV && PV.add(IV, fV, 0, !1)
        }
      }
    }
    const uk = (0, tV.memo)((function(VV) {
        let {
          item: XV
        } = VV;
        return (0, Sf.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Sf.jsx)(Lp.e, {
            itemName: XV,
            amount: 0
          })
        })
      })),
      vk = (0, tV.memo)((function(VV) {
        let {
          label: XV,
          bindRef: PV,
          countRef: tV,
          wordsRef: pV
        } = VV;
        return (0, Sf.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: PV,
          hidden: !0,
          children: [(0, Sf.jsx)(uk, {
            item: XV.item
          }), XV.count >= 0 && (0, Sf.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Sf.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: pV
            }), (0, Sf.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: tV
            })]
          })]
        })
      })),
      Dk = (0, tV.memo)((function(VV) {
        let {
          store: XV
        } = VV;
        const {
          t: PV
        } = (0, bp.F)(), [pV, fV] = (0, tV.useState)((() => XV.list()));
        return (0, tV.useEffect)((() => (fV(XV.list()), XV.subscribe((() => {
          fV(XV.list())
        })))), [XV]), (0, tV.useEffect)((() => {
          XV.setCountWords((VV => PV("buildAFactory2Game:labelSiloCount", {
            count: tf(VV)
          })))
        }), [XV, PV]), (0, Sf.jsx)("div", {
          className: "Baf2IslandLabels",
          children: pV.map((VV => -2 === VV.count ? null : (0, Sf.jsx)(vk, {
            label: VV,
            bindRef: XV.bind(VV.key),
            countRef: XV.bindCount(VV.key),
            wordsRef: XV.bindCount(VV.key, "words")
          }, VV.key)))
        })
      })),
      Bk = {
        read: () => !0,
        write: () => {}
      };

    function Qk(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }

    function hk(VV) {
      let [XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV] = VV;
      const kV = void 0 === cV || void 0 === bV ? function(VV) {
        return [Math.floor((VV - 1) / 2), 0]
      }(fV) : [cV, bV];
      return {
        kind: 0 === gV ? "reactor" : "battery",
        box: aP([XV, PV, tV], pV, fV, IV, SV, kV),
        formed: 1 === jV,
        level: ZV
      }
    }
    class qk {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bk;
        this.guideSetting = VV, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = VV.read()
      }
      Gw(VV) {
        var XV;
        const PV = new Map;
        for (const tV of VV.baf2RxPlanList) {
          const VV = hk(tV);
          PV.set(Qk(VV.box.ctrl), VV)
        }
        this.plans = PV, this.layouts = new Map((null !== (XV = VV.baf2RxLayouts) && void 0 !== XV ? XV : []).map((VV => {
          let [XV, PV, tV, pV] = VV;
          return [Qk([XV, PV, tV]), pV]
        }))), this.predicted.clear(), VV.baf2RxFormedAt && (this.formed = {
          ctrl: VV.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const tV of [...this.startersOff]) {
          const VV = PV.get(tV);
          VV && !VV.formed || this.startersOff.delete(tV)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((VV => this.planByKey(VV)))
      }
      planAt(VV) {
        return this.planByKey(Qk(VV))
      }
      predictSize(VV, XV) {
        this.predicted.set(Qk(VV), XV), this.changed()
      }
      unpredict(VV) {
        this.predicted.delete(Qk(VV)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(VV) {
        var XV;
        const PV = Qk(VV);
        return this.predicted.has(PV) ? null : null !== (XV = this.layouts.get(PV)) && void 0 !== XV ? XV : null
      }
      showsStarter(VV) {
        return !this.startersOff.has(Qk(VV))
      }
      setStarter(VV, XV) {
        const PV = Qk(VV);
        XV ? this.startersOff.delete(PV) : this.startersOff.add(PV), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(VV) {
        this.guide = VV, this.guideSetting.write(VV), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(VV) {
        const XV = this.plans.get(VV);
        if (!XV) return null;
        const PV = this.predicted.get(VV);
        return PV ? {
          ...XV,
          box: zP(XV.box, XV.kind, PV[0], PV[1], PV[2])
        } : XV
      }
      changed() {
        this.version++;
        for (const VV of this.listeners) VV()
      }
    }
    var Gk = PV(219);
    const Jk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function Nk(VV, XV, PV, tV) {
      const pV = VV.length / 3;
      for (let fV = 0; fV < Jk.length / 3; fV++) VV.push(Jk[3 * fV] * tV[0] / 2 + PV[0], Jk[3 * fV + 1] * tV[1] / 2 + PV[1], Jk[3 * fV + 2] * tV[2] / 2 + PV[2]);
      for (let fV = pV; fV < pV + 24; fV += 4) XV.push(fV, fV + 1, fV + 2, fV, fV + 2, fV + 3)
    }

    function Rk(VV, XV, PV) {
      const tV = XV[0][0],
        pV = [],
        fV = [];
      for (const [IV, SV] of XV) Nk(pV, fV, [IV[0] - tV[0], IV[1] - tV[1], IV[2] - tV[2]], SV);
      return VV.createGameMesh({
        positions: pV,
        indices: fV
      }, PV, tV)
    }

    function Mk(VV, XV) {
      const PV = VV.w - 2,
        tV = VV.d - 2;
      return 1 === function(VV, XV, PV, tV) {
        const [pV, fV, IV] = VV;
        if (Number(pV <= 2) + Number(fV <= 2) + Number(IV <= 2) >= 2) return function(VV, XV, PV) {
          return (VV + XV + PV) % 2 === 0 ? 1 : 3
        }(XV, PV, tV);
        const [SV, gV] = pV >= fV && pV >= IV ? [PV, tV] : fV >= IV ? [XV, tV] : [XV, PV];
        return SV % 2 === 0 && gV % 2 === 0 ? 1 : 3
      }([PV, VV.h - 2, tV], XV % PV, Math.floor(XV / (PV * tV)), Math.floor(XV / PV) % tV) ? "rod" : "channel"
    }

    function Ak(VV, XV, PV) {
      if ("reactor" !== VV.kind || VV.formed || !XV) return !1;
      const tV = DP(VV.box);
      for (let pV = 0; pV < tV; pV++) {
        const VV = PV(pV);
        if (null !== VV && sP(VV)) return !1
      }
      return !0
    }

    function yk(VV, XV, PV, tV, pV) {
      var fV;
      let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const SV = GP(VV.box, XV),
        gV = MP(VV.kind, SV, PV);
      if ("wrong" === gV || "blocked" === gV) return "wrong";
      if (!pV) return null;
      if ("inside" === SV && "reactor" === VV.kind && "Air" === YP(PV)) {
        if (null !== IV) {
          var jV;
          const PV = dc[ac(IV, JP(VV.box, XV))];
          return PV && null !== (jV = pg(PV)) && void 0 !== jV ? jV : null
        }
        if (tV) return Mk(VV.box, JP(VV.box, XV))
      }
      if ("missing" !== gV) return null;
      const ZV = AP(VV.kind, SV);
      return null === ZV ? null : null !== (fV = pg(ZV)) && void 0 !== fV ? fV : null
    }
    const xk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Hk(VV, XV, PV) {
      const tV = PV => {
        const tV = XV(hP(VV.box, PV));
        return null !== tV && function(VV, XV) {
          return "reactor" !== VV.kind || XV !== QP(VV.box) && "inside" !== GP(VV.box, XV)
        }(VV, PV) && "ok" !== MP(VV.kind, GP(VV.box, PV), tV)
      };
      if (PV) {
        const fV = qP(VV.box, [Math.floor(PV[0]), Math.floor(PV[1]), Math.floor(PV[2])]);
        if (fV >= 0 && (tV(fV) || (pV = fV, "reactor" === VV.kind && "inside" === GP(VV.box, pV) && "Air" === XV(hP(VV.box, pV))))) return fV
      }
      var pV;
      const fV = DP(VV.box);
      for (let IV = 0; IV < fV; IV++)
        if (tV(IV)) return IV;
      return -1
    }

    function mk(VV, XV) {
      return Math.floor(XV / (VV.w * VV.d))
    }

    function VL(VV, XV, PV) {
      return PV >= 0 && mk(VV, XV) > mk(VV, PV)
    }

    function XL(VV, XV) {
      return XV >= 0 && VV.h >= 3 && mk(VV, XV) === VV.h - 1
    }

    function PL(VV) {
      const XV = YP(VV);
      return XV === gP || "Collider" === XV || "Laser" === XV || XV.startsWith("_Collider ")
    }

    function tL(VV, XV, PV, tV) {
      if (tV(VV)) return null;
      if (!xk.every((XV => {
          let [tV, pV, fV] = XV;
          const IV = PV([VV[0] + tV, VV[1] + pV, VV[2] + fV]);
          return null !== IV && !KP("reactor", IV) && "reactor" !== UP(IV)
        }))) return null;
      const pV = rP("reactor").min,
        fV = aP([VV[0], VV[1], VV[2]], function(VV, XV) {
          const PV = XV[0] - (VV[0] + .5),
            tV = XV[2] - (VV[2] + .5);
          return Math.abs(PV) >= Math.abs(tV) ? PV >= 0 ? 2 : 4 : tV >= 0 ? 1 : 3
        }(VV, XV), pV, pV, pV, iP("reactor", pV)),
        IV = QP(fV);
      let SV = !0;
      for (let gV = 0; gV < DP(fV) && SV; gV++) {
        if (gV === IV) continue;
        const VV = hP(fV, gV),
          XV = PV(VV);
        SV = !tV(VV) && (null === XV || !PL(XV))
      }
      return {
        box: fV,
        fits: SV
      }
    }
    const pL = tg,
      fL = "baf2Goal",
      IL = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      SL = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      gL = .4;

    function jL(VV, XV) {
      let [PV, tV, pV] = VV;
      const fV = cg([PV - .02, tV - .02, pV - .02], [PV + 1.02, tV + 1.02, pV + 1.02], .07);
      return XV && (fV.push([
        [PV + .5, tV + 1 + .7, pV + .5],
        [.08, 1.4, .08]
      ]), fV.push([
        [PV + .5, tV + 1 + 1.4 + .2, pV + .5],
        [gL, gL, gL]
      ])), fV
    }

    function ZL(VV, XV) {
      let [PV, tV, pV] = XV;
      return VV.isBlockInLoadedChunk(PV, tV, pV) ? VV.blockIdToBlockName(VV.getBlockId(PV, tV, pV)) : null
    }
    let cL = null;
    const bL = new Set;
    let kL = null;

    function LL(VV) {
      cL = VV;
      for (const XV of bL) XV(VV)
    }
    class TL {
      constructor(VV) {
        var XV;
        this.plans = VV, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (XV = VV => {
          var XV, PV;
          this.setGoal(null !== (XV = null === VV || void 0 === VV ? void 0 : VV.goal) && void 0 !== XV ? XV : null, null !== (PV = null === VV || void 0 === VV ? void 0 : VV.startsBattery) && void 0 !== PV && PV)
        }, kL ??= [ep.j.subscribe("setDirectionArrow", (VV => {
          let {
            id: XV,
            position: PV,
            text: tV
          } = VV;
          XV === fL && LL({
            goal: [Math.floor(PV[0]), Math.floor(PV[1]), Math.floor(PV[2])],
            startsBattery: JSON.stringify(null !== tV && void 0 !== tV ? tV : null).includes("arrowStartBattery")
          })
        })), ep.j.subscribe("clearDirectionArrow", (VV => {
          let {
            id: XV
          } = VV;
          null !== XV && XV !== fL || LL(null)
        }))], bL.add(XV), XV(cL), () => {
          bL.delete(XV)
        })
      }
      onAfterRender(VV, XV) {
        const PV = performance.now();
        if (this.cues.length > 0) {
          const XV = .55 + .45 * Math.sin(PV / 1100 * Math.PI * 2);
          for (const PV of this.cues) VV.setGameMesh(PV, {
            visibility: XV
          })
        }
        if (PV - this.lastCheckMs < 150) return;
        this.lastCheckMs = PV;
        const tV = this.plans.all().filter((VV => {
            const [PV, tV, pV] = VV.box.ctrl;
            return (!VV.formed || null !== this.plans.layoutOf(VV.box.ctrl)) && (PV - XV[0]) ** 2 + (tV - XV[1]) ** 2 + (pV - XV[2]) ** 2 <= 2304
          })),
          pV = function(VV, XV) {
            const PV = Gk.e.wc,
              tV = new Map;
            for (const fV of XV) {
              const XV = hP(fV.box, 0),
                IV = hP(fV.box, DP(fV.box) - 1),
                SV = [Math.min(XV[0], IV[0]), Math.min(XV[1], IV[1]), Math.min(XV[2], IV[2])].map((VV => Math.floor(VV / PV))),
                gV = [Math.max(XV[0], IV[0]), Math.max(XV[1], IV[1]), Math.max(XV[2], IV[2])].map((VV => Math.floor(VV / PV)));
              for (let PV = SV[0]; PV <= gV[0]; PV++)
                for (let XV = SV[1]; XV <= gV[1]; XV++)
                  for (let fV = SV[2]; fV <= gV[2]; fV++) {
                    var pV;
                    tV.set(`${PV},${XV},${fV}`, null !== (pV = VV.getChunkVersion(PV, XV, fV)) && void 0 !== pV ? pV : -1)
                  }
            }
            return tV
          }(VV, tV);
        this.plans.getVersion() === this.storeVersion && (function(VV, XV) {
          if (VV.size !== XV.size) return !1;
          for (const [PV, tV] of VV)
            if (XV.get(PV) !== tV) return !1;
          return !0
        }(pV, this.chunkVersions) || PV - this.lastRescanMs < 600) || (this.lastRescanMs = PV, this.storeVersion = this.plans.getVersion(), this.chunkVersions = pV, this.redraw(VV, tV))
      }
      dispose(VV) {
        this.unwatch(), cL = null, this.clearMeshes(VV), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(VV, XV) {
        var PV;
        (null === VV || void 0 === VV ? void 0 : VV.join()) === (null === (PV = this.goal) || void 0 === PV ? void 0 : PV.join()) && XV === this.startsBattery || (this.goal = VV, this.startsBattery = XV, this.storeVersion = -1)
      }
      redraw(VV, XV) {
        const PV = XV => ZL(VV, XV),
          tV = new Map,
          pV = [],
          fV = this.plans.guideOn();
        for (const jV of XV) {
          const VV = fV && Ak(jV, this.plans.showsStarter(jV.box.ctrl), (VV => PV(hP(jV.box, VV)))),
            XV = "reactor" === jV.kind ? this.plans.layoutOf(jV.box.ctrl) : null,
            IV = fV && !jV.formed ? Hk(jV, PV, this.goal) : -1;
          IV >= 0 && pV.push([hP(jV.box, IV), XL(jV.box, IV)]);
          const SV = DP(jV.box);
          for (let pV = 0; pV < SV; pV++) {
            const SV = hP(jV.box, pV),
              gV = PV(SV),
              ZV = null === gV ? null : yk(jV, pV, gV, VV, fV, XV);
            if (null !== ZV) {
              const VV = "wrong" !== ZV && VL(jV.box, pV, IV),
                XV = VV ? `${ZV}Dim` : ZV;
              let PV = tV.get(XV);
              PV || (PV = {
                draw: {
                  ghost: ZV,
                  dim: VV
                },
                list: []
              }, tV.set(XV, PV)), PV.list.push(SV)
            }
          }
        }
        if (fV && this.startsBattery && this.goal) {
          const [VV, XV, pV] = this.goal, fV = [];
          for (const [tV, IV, SV] of IL) {
            const gV = [VV + tV, XV + IV, pV + SV];
            "Air" === PV(gV) && fV.push(gV)
          }
          if (fV.length > 0) {
            var IV;
            const VV = null !== (IV = tV.get("cell")) && void 0 !== IV ? IV : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            VV.list.push(...fV), tV.set("cell", VV)
          }
        }
        const SV = [...tV.keys()].sort(),
          gV = [...SV.map((VV => `${VV}:${tV.get(VV).list.join(";")}`)), `cue:${pV.join(";")}`].join("|");
        if (gV !== this.shownKey) {
          this.shownKey = gV, this.clearMeshes(VV);
          for (const XV of SV) {
            const {
              draw: PV,
              list: pV
            } = tV.get(XV);
            this.meshes.push(this.build(VV, PV, pV))
          }
          for (const [XV, PV] of pV) this.cues.push(Rk(VV, jL(XV, PV), SL))
        }
      }
      build(VV, XV, PV) {
        let {
          ghost: tV,
          dim: pV
        } = XV;
        const {
          size: fV,
          colour: IV,
          alpha: SV
        } = pL[tV], gV = PV[0], jV = [], ZV = [];
        for (const [cV, bV, kV] of PV) Nk(jV, ZV, [cV - gV[0] + .5, bV - gV[1] + .5, kV - gV[2] + .5], [fV, fV, fV]);
        return VV.createGameMesh({
          positions: jV,
          indices: ZV
        }, {
          rgb: IV,
          alpha: SV * (pV ? .3 : 1)
        }, gV)
      }
      clearMeshes(VV) {
        for (const XV of [...this.meshes, ...this.cues]) VV.disposeGameMesh(XV);
        this.meshes = [], this.cues = []
      }
    }
    const wL = [.56, .83, 1],
      nL = [1, .3, .25];
    class eL {
      constructor(VV) {
        this.plans = VV, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(VV, XV, PV) {
        var tV;
        const pV = performance.now();
        if (pV - this.lastCheckMs < 150) return;
        this.lastCheckMs = pV;
        const fV = XV => ZL(VV, XV),
          IV = null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name,
          SV = IV && "Reactor Frame" === YP(IV) ? VV.getTargetedBlock() : null,
          gV = SV ? [SV.kw[0], SV.kw[1], SV.kw[2]] : null,
          jV = null !== gV && "Air" === fV(gV) && gV.every(((VV, XV) => Math.abs(VV + .5 - PV[XV]) <= 8)) ? tL(gV, PV, fV, (VV => this.inPlan(VV))) : null,
          ZV = jV ? `${jV.box.ctrl.join()}|${jV.box.rot}|${jV.fits}` : "";
        ZV !== this.shownKey && this.show(VV, ZV, jV)
      }
      dispose(VV) {
        this.clear(VV), this.shownKey = ""
      }
      inPlan(VV) {
        return this.plans.all().some((XV => qP(XV.box, VV) >= 0))
      }
      show(VV, XV, PV) {
        if (this.clear(VV), this.shownKey = XV, !PV) return;
        const {
          box: tV,
          fits: pV
        } = PV, fV = pV ? wL : nL, {
          lo: IV,
          hi: SV
        } = Zg(tV);
        this.meshes.push(Rk(VV, cg(IV, SV, .05), {
          rgb: fV,
          alpha: 1
        }));
        const gV = [],
          jV = hP(tV, 0)[1];
        for (let ZV = 0; ZV < tV.w * tV.d; ZV++) {
          const [VV, , XV] = hP(tV, ZV);
          gV.push([
            [VV + .5, jV + .02 + .01, XV + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(Rk(VV, gV, {
          rgb: fV,
          alpha: .25
        }))
      }
      clear(VV) {
        for (const XV of this.meshes) VV.disposeGameMesh(XV);
        this.meshes = []
      }
    }
    const sL = "buildAFactory2Game:";

    function YL(VV, XV, PV) {
      const tV = VV => {
          const [PV, tV, pV] = VV.box.ctrl;
          return PV === XV[0] && tV === XV[1] && pV === XV[2]
        },
        pV = VV.find((VV => tV(VV) || qP(VV.box, XV) >= 0));
      if (!pV) return null;
      const fV = function(VV, XV, PV) {
        const {
          w: tV,
          h: pV,
          d: fV
        } = VV.box, IV = "reactor" === VV.kind ? `${sL}rxTitle` : `${sL}batTitle`;
        if (VV.formed) return {
          key: `${sL}lookPlanFormed`,
          kindKey: IV,
          w: tV,
          h: pV,
          d: fV,
          count: 0
        };
        let SV = 0,
          gV = 0;
        for (let ZV = 0; ZV < DP(VV.box); ZV++) {
          const XV = PV(hP(VV.box, ZV)),
            tV = null === XV ? "ok" : MP(VV.kind, GP(VV.box, ZV), XV);
          SV += "missing" === tV ? 1 : 0, gV += "wrong" === tV || "blocked" === tV ? 1 : 0
        }
        const jV = function(VV, XV, PV) {
          if (XV < 0 || null === PV) return;
          const tV = GP(VV.box, XV),
            pV = MP(VV.kind, tV, PV);
          return "blocked" === pV ? `${sL}lookWhy_blocked` : "wrong" === pV ? "ctrl" === tV ? `${sL}lookWhy_ctrl` : `${sL}lookWhy_reactor_${tV}` : void 0
        }(VV, qP(VV.box, XV), PV([XV[0], XV[1], XV[2]]));
        if (SV > 0) return {
          key: `${sL}lookPlanToBuild`,
          kindKey: IV,
          w: tV,
          h: pV,
          d: fV,
          count: SV,
          why: jV
        };
        if (gV > 0) return {
          key: `${sL}lookPlanTakeOut`,
          kindKey: IV,
          w: tV,
          h: pV,
          d: fV,
          count: gV,
          why: jV
        };
        return {
          key: "reactor" === VV.kind ? `${sL}lookPlanNoRods` : `${sL}lookPlanDone`,
          kindKey: IV,
          w: tV,
          h: pV,
          d: fV,
          count: 0
        }
      }(pV, XV, PV);
      return "reactor" === pV.kind && tV(pV) ? {
        ...fV,
        ctrl: !0
      } : fV
    }

    function UL(VV, XV) {
      return VV === XV || null !== VV && null !== XV && VV.key === XV.key && VV.kindKey === XV.kindKey && VV.w === XV.w && VV.h === XV.h && VV.d === XV.d && VV.count === XV.count && VV.why === XV.why && VV.ctrl === XV.ctrl
    }

    function CL() {
      return performance.now()
    }
    class lL {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CL;
        this.now = VV, this.sentAt = void 0, this.sentAt = VV()
      }
      answered() {
        return this.age() > Yp.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class EL {
      constructor() {
        this.echoes = []
      }
      add(VV) {
        this.echoes = this.echoes.filter((VV => !VV.answered())), this.echoes.push(VV)
      }
      answered() {
        var VV, XV;
        return null === (VV = null === (XV = this.echoes.at(-1)) || void 0 === XV ? void 0 : XV.answered()) || void 0 === VV || VV
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((VV => VV.answered()))
      }
      age() {
        var VV, XV;
        return null !== (VV = null === (XV = this.echoes.at(-1)) || void 0 === XV ? void 0 : XV.age()) && void 0 !== VV ? VV : null
      }
      clear() {
        this.echoes = []
      }
    }
    class OL {
      constructor(VV) {
        this.send = VV, this.value = null, this.sent = null, this.echoes = new EL, this.down = !1, this.timer = null
      }
      shown(VV) {
        return null === this.value ? VV : this.down || this.value !== this.sent ? this.value : VV === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), VV) : this.value
      }
      pendingFor(VV) {
        return null !== this.value && this.value === this.sent && VV !== this.value ? this.echoes.age() : null
      }
      assume(VV, XV) {
        this.disarm(), this.down = !1, this.value = VV, this.sent = VV, this.echoes.clear(), this.echoes.add(XV)
      }
      press() {
        this.down = !0
      }
      drag(VV) {
        this.value = VV, this.arm(this.down ? 1e3 : 400)
      }
      release() {
        this.down = !1, this.flush()
      }
      flush() {
        this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
      }
      clear() {
        this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
      }
      arm(VV) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), VV)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class FL {
      constructor() {
        this.pending = new Map
      }
      set(VV, XV, PV) {
        var tV;
        const pV = null !== (tV = this.pending.get(VV)) && void 0 !== tV ? tV : {
          on: XV,
          echoes: new EL
        };
        pV.on = XV, pV.echoes.add(PV), this.pending.set(VV, pV)
      }
      shown(VV) {
        let XV = VV;
        for (const [PV, {
            on: tV,
            echoes: pV
          }] of this.pending) 0 !== (VV & PV) === tV && pV.agreeCounts() || pV.answered() ? this.pending.delete(PV) : XV = tV ? XV | PV : XV & ~PV;
        return XV
      }
      pendingMask() {
        let VV = 0;
        for (const XV of this.pending.keys()) VV |= XV;
        return VV
      }
      pendingFor(VV) {
        let XV = null;
        for (const [tV, {
            on: pV,
            echoes: fV
          }] of this.pending) {
          if (void 0 !== VV && 0 !== (VV & tV) === pV) continue;
          const IV = fV.age();
          var PV;
          if (null !== IV) XV = Math.max(null !== (PV = XV) && void 0 !== PV ? PV : 0, IV)
        }
        return XV
      }
      clear() {
        this.pending.clear()
      }
    }
    class KL {
      constructor() {
        this.dims = null, this.echoes = new EL, this.unmet = null
      }
      shown(VV) {
        var XV;
        return this.dims && (rL(this.dims, VV) && this.echoes.agreeCounts() || this.echoes.answered()) && (rL(this.dims, VV) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (XV = this.dims) && void 0 !== XV ? XV : VV
      }
      takeUnmet() {
        const VV = this.unmet;
        return this.unmet = null, VV
      }
      set(VV, XV) {
        this.dims = VV, this.echoes.add(XV)
      }
      pendingFor(VV) {
        return null === this.dims || VV && rL(this.dims, VV) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function rL(VV, XV) {
      return VV[0] === XV[0] && VV[1] === XV[1] && VV[2] === XV[2]
    }
    class WL {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CL;
        this.now = VV, this.taps = new Map
      }
      tap(VV, XV, PV) {
        return !this.busy(VV) && (this.taps.set(VV, {
          at: this.now(),
          done: XV
        }), PV(), !0)
      }
      settle(VV) {
        for (const [XV, PV] of [...this.taps]) PV.done(VV) && this.taps.delete(XV)
      }
      busy(VV) {
        const XV = this.taps.get(VV);
        return !!XV && (!(this.now() - XV.at >= Yp.b) || (this.taps.delete(VV), !1))
      }
      busyIds() {
        const VV = new Set;
        for (const XV of [...this.taps.keys()]) this.busy(XV) && VV.add(XV);
        return VV
      }
      clear() {
        this.taps.clear()
      }
    }

    function dL() {
      return performance.now()
    }

    function aL(VV) {
      const XV = VV.baf2RxNeed.map((VV => {
        let [XV, PV] = VV;
        return [XV, PV]
      }));
      return JSON.stringify([VV.baf2RxFormed, XV, VV.baf2RxBad, VV.baf2RxCells])
    }

    function iL(VV, XV) {
      const PV = 0 !== (XV & iV),
        tV = 0 !== (VV.baf2RxFlags & iV);
      return !PV || tV || "running" !== VV.baf2RxState && "idle" !== VV.baf2RxState ? !PV && tV && "scram" === VV.baf2RxState && VV.baf2RxFuel > 0 ? "idle" : VV.baf2RxState : "scram"
    }

    function zL(VV) {
      return JSON.stringify([VV.baf2BatFormed, VV.baf2BatNeed, VV.baf2BatBad])
    }

    function uL(VV) {
      return VV.join(",")
    }
    class vL {
      constructor() {
        this.listeners = new Set
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class DL {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(VV, XV) {
        this.lastAt = VV, this.lastUntil = VV + XV
      }
      answered(VV) {
        return this.lastAt >= VV || VV < this.lastUntil
      }
    }
    class BL {
      constructor(VV, XV) {
        this.send = VV, this.now = XV, this.hold = new KL, this.picked = null, this.notTaken = null
      }
      shown(VV) {
        const XV = this.hold.shown(VV);
        if (this.hold.takeUnmet() && this.picked) {
          var PV;
          const {
            plans: XV,
            ctrl: tV,
            at: pV
          } = this.picked;
          this.picked = null, XV.unpredict(tV), null === (PV = this.notTaken) || void 0 === PV || PV.call(this, VV, pV)
        }
        return XV
      }
      pendingFor(VV) {
        return this.hold.pendingFor(VV)
      }
      sk(VV, XV, PV) {
        VV.predictSize(XV, PV), this.picked = {
          plans: VV,
          ctrl: XV,
          at: this.now()
        }, this.send(aV(XV, "plan", ...PV)), this.hold.set(PV, new lL(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class QL {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dL;
        this.plans = VV, this.readInterior = XV, this.sendRequest = PV, this.now = tV, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new FL, this.throttle = void 0, this.oneShots = void 0, this.listeners = new vL, this.redraw = null, this.size = new BL(PV, tV), this.oneShots = new WL(tV), this.throttle = new OL((VV => this.sendEchoed("throttle", VV)))
      }
      set(VV) {
        !VV.baf2RxOpen && this.raw && uL(this.raw.baf2RxAt) === uL(VV.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(VV), this.mZ(VV)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(VV) {
        this.size.notTaken = VV
      }
      resize(VV) {
        this.raw && (this.size.sk(this.plans, this.raw.baf2RxAt, VV), this.mZ(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const VV = this.raw.baf2RxAt;
        this.plans.setStarter(VV, !this.plans.showsStarter(VV)), this.mZ(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.mZ(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.mZ(this.raw)
      }
      send(VV) {
        if (this.raw) {
          for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
          this.sendRequest(aV(this.raw.baf2RxAt, VV, ...PV))
        }
      }
      tap(VV, XV) {
        this.raw && this.oneShots.tap(VV, function(VV, XV) {
          if ("start" === VV) return VV => 0 === (VV.baf2RxFlags & iV);
          if ("odConfirm" === VV) return VV => 0 !== (VV.baf2RxFlags & zV);
          const PV = aL(XV);
          return VV => aL(VV) !== PV
        }(VV, this.raw), XV) && ("start" === VV && (this.startedAt = this.now()), this.mZ(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(iV, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(VV, XV) {
        if (!this.raw) return;
        const PV = VV === iV ? this.sendEchoed(XV ? "scram" : "start") : this.sendEchoed("od", XV ? 1 : 0);
        this.flags.set(VV, XV, PV), XV && VV === iV && this.throttle.assume(0, PV), this.mZ(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(VV) {
        this.throttle.drag(VV), this.raw && this.mZ(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.mZ(this.raw)
      }
      subscribe(VV) {
        return this.listeners.subscribe(VV)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        return this.sendRequest(aV(this.raw.baf2RxAt, VV, ...PV)), new lL(this.now)
      }
      mZ(VV) {
        var XV;
        this.raw = VV;
        const PV = this.flags.shown(VV.baf2RxFlags),
          tV = {
            ...VV,
            baf2RxFlags: PV,
            baf2RxTarget: this.throttle.shown(VV.baf2RxTarget),
            baf2RxState: iL(VV, PV)
          },
          pV = this.size.shown(tV.baf2RxDims),
          fV = this.throttle.pendingFor(),
          IV = [this.throttle.pendingFor(VV.baf2RxTarget), this.flags.pendingFor(VV.baf2RxFlags), this.size.pendingFor(VV.baf2RxDims)].some((VV => null !== VV)),
          SV = this.oneShots.busyIds(),
          gV = tV.baf2RxAt;
        let jV, ZV, cV = null,
          bV = [Math.max(0, pV[0] - 2), Math.max(0, pV[1] - 2), Math.max(0, pV[2] - 2)];
        if (tV.baf2RxFormed) {
          const [VV, XV, PV] = tV.baf2RxDims;
          bV = [Math.max(0, VV - 2), Math.max(0, XV - 2), Math.max(0, PV - 2)], jV = Array.from(tV.baf2RxCells, Number), ZV = `${bV.join(",")}:${tV.baf2RxCells}`
        } else {
          var kV;
          const VV = null === (kV = this.plans.planAt(gV)) || void 0 === kV ? void 0 : kV.box,
            XV = VV ? zP(VV, "reactor", ...pV) : aP(gV, 1, ...pV, iP("reactor", pV[0])),
            PV = this.readInterior(XV);
          cV = aS(bV, PV), jV = PV, ZV = `${bV.join(",")}:${PV.join("")}`
        }(null === (XV = this.looksOf) || void 0 === XV ? void 0 : XV.key) !== ZV && (this.looksOf = {
          key: ZV,
          looks: BS(bV, jV)
        }), this.view = {
          status: tV,
          dims: pV,
          plan: cV,
          inner: bV,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(gV),
          odConfirmed: this.odConfirmed || 0 !== (tV.baf2RxFlags & oV),
          guide: this.plans.guideOn(),
          throttlePending: null !== fV,
          pendingFlags: this.flags.pendingMask(),
          busy: SV,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (IV || SV.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.mZ(this.raw)
        }), 250))
      }
    }
    class oL {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dL;
        this.plans = VV, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new vL, this.redraw = null, this.size = new BL(XV, PV), this.oneShots = new WL(PV)
      }
      set(VV) {
        !VV.baf2BatOpen && this.view && uL(this.view.status.baf2BatAt) === uL(VV.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(VV), this.mZ(VV)
      }
      tap(VV, XV) {
        if (!this.view) return;
        const PV = zL(this.view.status);
        this.oneShots.tap(VV, (VV => zL(VV) !== PV), XV) && this.mZ(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(VV) {
        this.size.notTaken = VV
      }
      resize(VV) {
        this.view && (this.size.sk(this.plans, this.view.status.baf2BatAt, VV), this.mZ(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.mZ(this.view.status)
      }
      subscribe(VV) {
        return this.listeners.subscribe(VV)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      mZ(VV) {
        const XV = this.size.shown(VV.baf2BatDims),
          PV = this.oneShots.busyIds();
        this.view = {
          status: VV,
          dims: XV,
          yc: mS(XV, VV.baf2BatDims) ? VV.baf2BatCapacity : hS(...XV),
          guide: this.plans.guideOn(),
          busy: PV
        }, this.listeners.notify(), PV.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.mZ(this.view.status)
        }), 250))
      }
    }
    const hL = "buildAFactory2Game:";

    function qL() {
      var VV;
      const XV = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!XV) return null;
      const PV = XV.querySelector(".ExitButton");
      return function(VV, XV) {
        const PV = XV ? XV.left - 8 : VV.right;
        return {
          left: VV.left,
          top: VV.top,
          width: Math.max(0, PV - VV.left),
          height: VV.height
        }
      }(XV.getBoundingClientRect(), null !== (VV = null === PV || void 0 === PV ? void 0 : PV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
    }
    const GL = (0, tV.memo)((function(VV) {
      let {
        store: XV
      } = VV;
      const {
        t: PV
      } = (0, bp.F)(), [pV, fV] = (0, tV.useState)((() => XV.get())), [IV, SV] = (0, tV.useState)((() => performance.now()));
      (0, tV.useEffect)((() => (fV(XV.get()), XV.subscribe((() => {
        fV(XV.get()), SV(performance.now())
      })))), [XV]);
      const {
        alarm: gV,
        boomAt: jV
      } = pV, ZV = null !== gV && null !== gV.secs, [cV, bV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        if (!ZV) return;
        bV(qL());
        const VV = setInterval((() => {
          SV(performance.now()), bV(qL())
        }), 250);
        return () => {
          clearInterval(VV)
        }
      }), [ZV]);
      const [kV, LV] = (0, tV.useState)(!1);
      return (0, tV.useEffect)((() => {
        if (jV === -1 / 0) return;
        LV(!0);
        const VV = setTimeout((() => {
          LV(!1)
        }), 1300);
        return () => {
          clearTimeout(VV)
        }
      }), [jV]), (0, Sf.jsxs)(Sf.Fragment, {
        children: [null !== gV && (0, Sf.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: PV(gV.hot ? `${hL}rxAlarmSiren` : `${hL}rxAlarmDamaged`, {
            amount: String(gV.damage)
          })
        }), null !== gV && null !== gV.secs && (0, Sf.jsx)("div", {
          className: cV ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== cV && void 0 !== cV ? cV : void 0,
          "aria-live": "assertive",
          children: PV(`${hL}rxAlarmCountdown`, {
            amount: String((TV = gV.secs, wV = IV - gV.receivedAt, Math.max(1, Math.ceil(TV - wV / 1e3))))
          })
        }), kV && (0, Sf.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var TV, wV
    }));
    class JL {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Gw(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const PV = VV.baf2RxAlarmAt.join(",");
        let tV = this.snapshot.boomAt;
        if (VV.baf2RxAlarmBoom) this.byReactor.delete(PV), tV = XV;
        else if (VV.baf2RxAlarmDamage <= 0) this.byReactor.delete(PV);
        else {
          var pV;
          this.byReactor.set(PV, {
            damage: VV.baf2RxAlarmDamage,
            secs: null !== (pV = VV.baf2RxAlarmSecs) && void 0 !== pV ? pV : null,
            hot: !0 === VV.baf2RxAlarmHot,
            receivedAt: XV
          })
        }
        this.mZ(tV)
      }
      retain(VV) {
        let XV = !1;
        for (const PV of [...this.byReactor.keys()]) VV.has(PV) || (this.byReactor.delete(PV), XV = !0);
        XV && this.mZ(this.snapshot.boomAt)
      }
      has(VV) {
        return this.byReactor.has(VV)
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      mZ(VV) {
        let XV = null;
        for (const PV of this.byReactor.values())(!XV || PV.damage > XV.damage) && (XV = PV);
        this.snapshot = {
          alarm: XV,
          boomAt: VV
        };
        for (const PV of this.listeners) PV()
      }
    }
    const NL = {
      formed: {
        colour: [1, 1, .85],
        ms: 1200,
        thick: .18
      },
      on: {
        colour: [.45, 1, .35],
        ms: 900,
        thick: .14
      }
    };

    function RL(VV) {
      return [VV[0], VV[1], VV[2]]
    }

    function ML(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }
    class AL {
      constructor(VV) {
        if (this.plans = VV, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var VV;
            return {
              active: this.glows.flatMap((VV => {
                let {
                  record: XV
                } = VV;
                return XV ? [XV] : []
              })),
              log: [...null !== (VV = this.devLog) && void 0 !== VV ? VV : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var VV;
        return null !== (VV = this.devLog) && void 0 !== VV ? VV : []
      }
      check(VV, XV, PV) {
        const tV = new Set(XV.map((VV => ML(VV.box.ctrl))));
        for (const IV of function(VV, XV) {
            const PV = [],
              tV = new Map(VV);
            VV.clear();
            for (const pV of XV) {
              const XV = Qk(pV.box.ctrl),
                fV = pV.formed ? pV.level : 0;
              VV.set(XV, fV), fV > 0 && 0 === tV.get(XV) && PV.push(pV)
            }
            return PV
          }(this.levels, this.plans.all())) tV.has(ML(IV.box.ctrl)) && this.show(VV, IV, "on", PV);
        const pV = this.plans.lastFormed();
        if (null === pV || pV.receivedAt <= this.flashedAt) return null;
        this.flashedAt = pV.receivedAt;
        const fV = function(VV, XV) {
          var PV;
          const tV = Qk(VV);
          return null !== (PV = XV.find((VV => Qk(VV.box.ctrl) === tV))) && void 0 !== PV ? PV : null
        }(pV.ctrl, XV);
        return fV && this.show(VV, fV, "formed", PV), fV
      }
      fade(VV, XV) {
        0 !== this.glows.length && (this.glows = this.glows.filter((PV => {
          let {
            mesh: tV,
            glow: pV,
            startMs: fV,
            record: IV
          } = PV;
          const SV = (XV - fV) / NL[pV].ms;
          return SV >= 1 ? (VV.disposeGameMesh(tV), IV && (IV.endMs = XV), !1) : (VV.setGameMesh(tV, {
            visibility: "formed" === pV ? 1 - SV : Math.sin(Math.PI * SV)
          }), !0)
        })))
      }
      dispose(VV) {
        for (const {
            mesh: PV
          }
          of this.glows) VV.disposeGameMesh(PV);
        this.glows = [], this.levels.clear();
        const XV = "undefined" !== typeof window ? window : null;
        (null === XV || void 0 === XV ? void 0 : XV.baf2Glows) === this.devAccessor && delete XV.baf2Glows
      }
      show(VV, XV, PV, tV) {
        const {
          lo: pV,
          hi: fV
        } = Zg(XV.box);
        let IV = null;
        this.devLog && (IV = {
          glow: PV,
          ctrl: RL(XV.box.ctrl),
          lo: RL(pV),
          hi: RL(fV),
          startMs: tV,
          endMs: null
        }, this.devLog.push(IV), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(VV, PV, cg(pV, fV, NL[PV].thick)),
          glow: PV,
          startMs: tV,
          record: IV
        })
      }
      build(VV, XV, PV) {
        const tV = Rk(VV, PV, {
          rgb: NL[XV].colour,
          alpha: 1
        });
        return VV.setGameMesh(tV, {
          visibility: 0
        }), tV
      }
    }
    const yL = 1 / .6,
      xL = {
        colours: [
          [150, 150, 156],
          [104, 104, 110]
        ],
        alpha: .55,
        size: [.16, .3],
        life: [1.2, 2],
        power: [.3, .6],
        lift: .15,
        spread: .15,
        count: 1,
        blendMode: kS.g.Standard,
        soft: !0
      },
      HL = {
        ...xL,
        size: [.25, .4],
        count: 2
      };

    function mL(VV) {
      return {
        colours: [VV, VV],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: kS.g.Add,
        soft: !1
      }
    }
    const VT = mL([150, 225, 255]),
      XT = mL([185, 145, 255]),
      PT = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function tT(VV) {
      const XV = lX[VV];
      return null === XV.fuelSlot || MX(XV) ? PT.includes(VV) ? XT : VT : xL
    }
    const pT = {
        kind: "smokePuff"
      },
      fT = [.2, .025, .2];

    function IT(VV, XV) {
      const [
        [PV, tV, pV],
        [fV, IV, SV]
      ] = VV.colours;
      return {
        texture: VV.soft ? pT : "square_particle",
        yc: XV,
        minLifeTime: VV.life[0] / yL,
        maxLifeTime: VV.life[1] / yL,
        minEmitPower: VV.power[0] * yL,
        maxEmitPower: VV.power[1] * yL,
        minSize: VV.size[0],
        maxSize: VV.size[1],
        emitRate: 0,
        gravity: [0, VV.lift * yL * yL, 0],
        dir1: [-VV.spread, 1, -VV.spread],
        dir2: [VV.spread, 1, VV.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [PV, tV, pV, VV.alpha],
          maxColor: [fV, IV, SV, VV.alpha]
        }, {
          timeFraction: 1,
          minColor: [PV, tV, pV, 0],
          maxColor: [fV, IV, SV, 0]
        }],
        blendMode: VV.blendMode
      }
    }
    class ST {
      constructor(VV) {
        this.fixed = VV, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(VV, XV, PV) {
        var tV;
        if (PV === this.lastFrame) return !1;
        this.lastFrame = PV;
        const pV = this.at;
        pV[0] = XV[0] + .5, pV[1] = XV[1] + 1.025, pV[2] = XV[2] + .5;
        const fV = null !== (tV = this.fixed) && void 0 !== tV ? tV : SV() ? HL : xL;
        let IV = this.particles.get(fV);
        return IV || (IV = VV.createParticles(function(VV) {
          return IT(VV, Math.ceil(12 * VV.count * VV.life[1]) + VV.count)
        }(fV), {
          pos: pV,
          half: fT
        }), this.particles.set(fV, IV)), IV.moveTo(pV), IV.emit(fV.count), !0
      }
      dispose() {
        for (const VV of this.particles.values()) VV.stop();
        this.particles.clear()
      }
    }
    class gT {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(VV) {
        this.indexed = !0;
        for (const XV of nX) {
          const PV = tT(XV);
          for (let tV = 1; tV <= 4; tV++) {
            const pV = VV.blockNameToBlockId(`${XV}|meta|rot${tV}|Running`, !0);
            if (null === pV) continue;
            let fV = this.pufferIndexByStyle.get(PV);
            void 0 === fV && (fV = this.pufferList.push(new ST(PV === xL ? null : PV)) - 1, this.pufferIndexByStyle.set(PV, fV)), this.pufferIndexById[pV] = fV + 1
          }
        }
      }
      onAfterRender(VV, XV) {
        this.indexed || this.index(VV);
        const PV = performance.now(),
          tV = 0 === this.lastMs ? 0 : Math.min(PV - this.lastMs, 250) / 1e3;
        this.lastMs = PV, this.frame++, VV.particlesEnabled() ? (this.scan(VV, XV), this.puff(VV, tV)) : this.sources = []
      }
      dispose() {
        for (const VV of this.pufferList) VV.dispose();
        this.sources = [], this.found = []
      }
      scan(VV, XV) {
        0 === this.scanRow && (this.origin = [Math.floor(XV[0]) - 12, Math.floor(XV[1]) - 6, Math.floor(XV[2]) - 12]);
        const PV = Math.min(this.scanRow + 16, 325),
          [tV, pV, fV] = this.origin,
          IV = this.hits;
        IV.length = 0;
        for (let SV = this.scanRow; SV < PV; SV++) {
          const XV = tV + SV % 25,
            PV = pV + Math.floor(SV / 25);
          VV.scanBlocks(XV, PV, fV, XV + 1, PV + 1, fV + 25, this.pufferIndexById, IV)
        }
        for (let SV = 0; SV < IV.length; SV += 4) {
          const VV = IV[SV + 3];
          this.found.push({
            pos: [IV[SV], IV[SV + 1], IV[SV + 2]],
            rS: VV,
            puffer: this.pufferList[this.pufferIndexById[VV] - 1]
          })
        }
        this.scanRow = PV, 325 === PV && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(VV, XV) {
        const PV = this.sources.length;
        if (0 !== PV) {
          this.budget = Math.min(this.budget + Math.min(PV / 1.2, 12) * XV, 2);
          for (let XV = 0; XV < PV && this.budget >= 1; XV++) {
            const XV = this.sources[this.cursor % PV];
            this.cursor = (this.cursor + 1) % PV, VV.getBlockId(XV.pos[0], XV.pos[1], XV.pos[2]) === XV.rS && (XV.puffer.puff(VV, XV.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const jT = {
        ...mL([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ZT = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function cT(VV) {
      return 0 === VV.spots.length ? 0 : Math.min(1 * VV.level, 4)
    }

    function bT(VV) {
      return 0 === VV.glass.length ? 0 : Math.min(.75 * VV.level, 3)
    }

    function kT(VV) {
      return `${VV.ctrl.join(",")}:${VV.rot}:${VV.cu},${VV.cv}:${VV.w},${VV.h},${VV.d}`
    }

    function LT(VV, XV) {
      const PV = XV.w - 2,
        tV = XV.h - 2,
        pV = XV.d - 2,
        fV = [];
      for (let IV = 0; IV < PV * tV * pV; IV++) {
        const SV = IV % PV,
          gV = Math.floor(IV / PV) % pV,
          jV = Math.floor(IV / (PV * pV));
        if (SV > 0 && SV < PV - 1 && gV > 0 && gV < pV - 1 && jV > 0 && jV < tV - 1) continue;
        const ZV = hP(XV, NP(XV, IV)),
          cV = ZL(VV, ZV);
        if (null !== cV && "Fuel Rod" === YP(cV))
          for (const XV of ZT) {
            const PV = [ZV[0] + XV[0], ZV[1] + XV[1], ZV[2] + XV[2]];
            wT(VV, PV) && fV.push(nT(PV, XV))
          }
      }
      return fV
    }

    function TT(VV, XV) {
      const {
        lo: PV,
        hi: tV
      } = Zg(XV), pV = [];
      for (let fV = PV[0]; fV < tV[0]; fV++)
        for (let XV = PV[1]; XV < tV[1]; XV++) {
          const IV = fV === PV[0] || fV === tV[0] - 1 || XV === PV[1] || XV === tV[1] - 1 ? 1 : Math.max(1, tV[2] - 1 - PV[2]);
          for (let SV = PV[2]; SV < tV[2]; SV += IV) {
            const IV = [fV, XV, SV];
            if (!wT(VV, IV)) continue;
            const gV = fV === PV[0] ? ZT[1] : fV === tV[0] - 1 ? ZT[0] : SV === PV[2] ? ZT[5] : SV === tV[2] - 1 ? ZT[4] : XV === PV[1] ? ZT[3] : ZT[2];
            pV.push(nT(IV, gV))
          }
        }
      return pV
    }

    function wT(VV, XV) {
      const PV = ZL(VV, XV);
      return null !== PV && "Reactor Glass" === YP(PV)
    }

    function nT(VV, XV) {
      return [
        [VV[0] + .5 + .55 * XV[0], VV[1] + .5 + .55 * XV[1], VV[2] + .5 + .55 * XV[2]],
        [0 === XV[0] ? .4 : .02, 0 === XV[1] ? .4 : .02, 0 === XV[2] ? .4 : .02]
      ]
    }
    class eT {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(VV, XV, PV, tV) {
        const pV = [],
          fV = new Set;
        for (const jV of XV) {
          var IV, SV, gV;
          const {
            box: XV
          } = jV;
          if ("reactor" !== jV.kind || jV.level <= 0 || (XV.ctrl[0] - PV[0]) ** 2 + (XV.ctrl[1] - PV[1]) ** 2 + (XV.ctrl[2] - PV[2]) ** 2 > 576) continue;
          const ZV = kT(XV);
          fV.add(ZV);
          let cV = this.spots.get(ZV);
          if ((!cV || tV - cV.at > 3e3) && (cV = {
              at: tV,
              spots: LT(VV, XV),
              glass: TT(VV, XV)
            }, this.spots.set(ZV, cV)), 0 === cV.spots.length && 0 === cV.glass.length) continue;
          const bV = this.sparking.find((VV => VV.key === ZV));
          pV.push({
            key: ZV,
            level: jV.level,
            spots: cV.spots,
            glass: cV.glass,
            budget: null !== (IV = null === bV || void 0 === bV ? void 0 : bV.budget) && void 0 !== IV ? IV : 0,
            cursor: null !== (SV = null === bV || void 0 === bV ? void 0 : bV.cursor) && void 0 !== SV ? SV : 0,
            glassBudget: null !== (gV = null === bV || void 0 === bV ? void 0 : bV.glassBudget) && void 0 !== gV ? gV : 0
          })
        }
        for (const jV of this.spots.keys()) fV.has(jV) || this.spots.delete(jV);
        this.sparking = pV
      }
      emit(VV, XV, PV) {
        var tV;
        if (0 === this.sparking.length || !VV.particlesEnabled() || PV === this.lastFrame) return;
        this.lastFrame = PV;
        let pV = 0,
          fV = 0;
        for (const LV of this.sparking) pV += cT(LV), fV += bT(LV);
        const IV = pV > 8 ? 8 / pV : 1,
          SV = fV > 6 ? 6 / fV : 1;
        let gV, jV = null,
          ZV = null;
        for (const LV of this.sparking) LV.budget = Math.min(LV.budget + cT(LV) * IV * XV, 2), LV.budget >= 1 && (!jV || LV.budget > jV.budget) && (jV = LV), LV.glassBudget = Math.min(LV.glassBudget + bT(LV) * SV * XV, 2), LV.glassBudget >= 1 && (!ZV || LV.glassBudget > ZV.glassBudget) && (ZV = LV);
        if (jV) jV.budget--, gV = jV.spots[jV.cursor++ % jV.spots.length];
        else {
          if (!ZV) return;
          ZV.glassBudget--, gV = ZV.glass[Math.floor(Math.random() * ZV.glass.length)]
        }
        const [cV, bV] = gV, kV = null !== (tV = this.emitter) && void 0 !== tV ? tV : this.create(VV, cV, bV);
        kV.moveTo(cV, bV), kV.emit(jT.count)
      }
      dispose() {
        var VV;
        null === (VV = this.emitter) || void 0 === VV || VV.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(VV, XV, PV) {
        const tV = Math.ceil(14 * jT.count * jT.life[1]) + jT.count;
        return this.emitter = VV.createParticles(IT(jT, tV), {
          pos: XV,
          half: PV
        }), this.emitter
      }
    }
    const sT = [2, 3.2],
      YT = 1 / 3,
      UT = 1 / .6,
      CT = {
        texture: pT,
        yc: Math.ceil(18 * sT[1]) + 4,
        minLifeTime: sT[0] / UT,
        maxLifeTime: sT[1] / UT,
        minEmitPower: 1,
        maxEmitPower: 1.8333333333333335,
        minSize: .5,
        maxSize: .9,
        emitRate: 0,
        gravity: [0, .6944444444444445, 0],
        dir1: [-.2, 1, -.2],
        dir2: [.2, 1, .2],
        colorGradients: [{
          timeFraction: 0,
          minColor: [235, 245, 240, .55],
          maxColor: [215, 232, 226, .5]
        }, {
          timeFraction: 1,
          minColor: [235, 245, 240, 0],
          maxColor: [215, 232, 226, 0]
        }],
        blendMode: kS.g.Standard
      };
    class lT {
      constructor(VV) {
        this.plans = VV, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new eT, this.frame = 0, this.outline = new AL(VV)
      }
      onAfterRender(VV, XV, PV) {
        const tV = performance.now(),
          pV = 0 === this.lastMs ? 0 : Math.min(tV - this.lastMs, 250) / 1e3;
        if (this.lastMs = tV, this.outline.fade(VV, tV), this.puff(VV, pV, PV), this.sparks.emit(VV, pV, this.frame++), tV - this.lastCheckMs < 150) return;
        this.lastCheckMs = tV;
        const fV = this.plans.all().filter((VV => VV.formed && ET(VV.box.ctrl, PV) <= 4096));
        this.plumes = fV.filter((VV => "reactor" === VV.kind && VV.level > 0)).map((VV => ({
          box: VV.box,
          level: VV.level
        }))), this.updateHums(VV, XV, fV, PV), this.sparks.update(VV, fV, PV, tV), this.chimeFormed(VV, XV, fV, tV)
      }
      dispose(VV) {
        var XV;
        this.outline.dispose(VV), null === (XV = this.steam) || void 0 === XV || XV.dispose(), this.steam = null, this.sparks.dispose();
        for (const PV of this.hums.values()) PV.stop();
        this.hums.clear()
      }
      chimeFormed(VV, XV, PV, tV) {
        const pV = this.outline.check(VV, PV, tV);
        pV && VV.playSound(XV, "exp_levelup", .6, 1, {
          Cf: [pV.box.ctrl[0] + .5, pV.box.ctrl[1], pV.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(VV, XV, PV) {
        const tV = this.plumes;
        if (0 === tV.length || !VV.particlesEnabled()) return void(this.plumeBudget = 0);
        const pV = tV.reduce(((VV, XV) => VV + 3 * XV.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + pV * XV, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let fV = this.plumeCursor % (pV / 3);
        this.plumeCursor++;
        let IV = tV[0];
        for (const cV of tV) {
          if (fV < cV.level) {
            IV = cV;
            break
          }
          fV -= cV.level
        }
        const {
          lo: SV,
          hi: gV
        } = Zg(IV.box);
        if (function(VV, XV, PV) {
            const tV = Math.max(VV[0] - PV[0], 0, PV[0] - XV[0]),
              pV = Math.max(VV[2] - PV[2], 0, PV[2] - XV[2]);
            return Math.hypot(tV, PV[1] - XV[1], pV)
          }(SV, gV, PV) < 6 && Math.random() > YT) return;
        const jV = [(SV[0] + gV[0]) / 2, gV[1] + .05, (SV[2] + gV[2]) / 2],
          ZV = [(gV[0] - SV[0]) / 2 - .5, .05, (gV[2] - SV[2]) / 2 - .5];
        this.steam ??= VV.createParticles(CT, {
          pos: jV,
          half: ZV
        }), this.steam.moveTo(jV, ZV), this.steam.emit(1)
      }
      updateHums(VV, XV, PV, tV) {
        const pV = new Map;
        for (const IV of PV) "reactor" === IV.kind && IV.level > 0 && ET(IV.box.ctrl, tV) <= 576 && pV.set(`${fV=IV.box.ctrl,`${fV[0]},${fV[1]},${fV[2]}`}:${IV.level}`, IV);
        var fV;
        for (const [IV, SV] of this.hums) pV.has(IV) || (SV.stop(), this.hums.delete(IV));
        for (const [IV, SV] of pV) {
          if (this.hums.has(IV)) continue;
          const {
            lo: PV,
            hi: tV
          } = Zg(SV.box), pV = [(PV[0] + tV[0]) / 2, PV[1], (PV[2] + tV[2]) / 2], fV = VV.playSound(XV, "rocketEngineLoop", .08 + .06 * SV.level, .55, {
            Cf: pV,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          fV && this.hums.set(IV, fV)
        }
      }
    }

    function ET(VV, XV) {
      return (VV[0] - XV[0]) ** 2 + (VV[1] - XV[1]) ** 2 + (VV[2] - XV[2]) ** 2
    }
    class OT {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Gw(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const tV = [VV.baf2BombAt[0], VV.baf2BombAt[1], VV.baf2BombAt[2]],
          pV = VV.baf2BombR;
        if (VV.baf2BombBoom) {
          const VV = Math.hypot(XV[0] - tV[0], XV[1] - tV[1], XV[2] - tV[2]);
          this.mZ({
            fuse: null,
            blast: {
              at: tV,
              r: pV,
              receivedAt: PV,
              distance: VV,
              flash: VV <= 3 * pV
            }
          })
        } else this.mZ({
          ...this.snapshot,
          fuse: VV.baf2BombMs > 0 ? {
            at: tV,
            r: pV,
            endsAt: PV + VV.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      mZ(VV) {
        this.snapshot = VV;
        for (const XV of this.listeners) XV()
      }
    }
    const FT = (0, tV.memo)((function(VV) {
      var XV;
      let {
        store: PV
      } = VV;
      const {
        t: pV
      } = (0, bp.F)(), [fV, IV] = (0, tV.useState)((() => PV.get())), [SV, gV] = (0, tV.useState)((() => performance.now()));
      (0, tV.useEffect)((() => (IV(PV.get()), PV.subscribe((() => {
        IV(PV.get()), gV(performance.now())
      })))), [PV]);
      const {
        fuse: jV,
        blast: ZV
      } = fV;
      (0, tV.useEffect)((() => {
        if (!jV) return;
        const VV = setInterval((() => {
          gV(performance.now())
        }), 250);
        return () => {
          clearInterval(VV)
        }
      }), [jV]);
      const [cV, bV] = (0, tV.useState)(!1);
      (0, tV.useEffect)((() => {
        if (null === ZV || void 0 === ZV || !ZV.flash) return;
        bV(!0);
        const VV = setTimeout((() => {
          bV(!1)
        }), 2500);
        return () => {
          clearTimeout(VV)
        }
      }), [ZV]);
      const kV = jV ? function(VV, XV) {
        return VV.endsAt <= XV ? 0 : Math.ceil((VV.endsAt - XV) / 1e3)
      }(jV, SV) : 0;
      return (0, Sf.jsxs)(Sf.Fragment, {
        children: [kV > 0 && (0, Sf.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: pV("buildAFactory2Game:bombCountdown", {
            amount: String(kV),
            radius: String(null !== (XV = null === jV || void 0 === jV ? void 0 : jV.r) && void 0 !== XV ? XV : 0)
          })
        }), cV && (0, Sf.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function KT(VV) {
      const XV = Math.min(4, Math.max(1, VV / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * VV / 4)),
        capSpread: Math.min(5 * VV / 8, 24 * XV),
        capThick: 6 * XV,
        stemHalfWidth: 3 * XV,
        puffScale: XV
      }
    }
    class rT {
      constructor() {
        this.Zg = !1
      }
      hold(VV) {
        VV.getCameraFar() < 1e3 && (VV.setCameraFar(1e3), this.Zg = !0)
      }
      release(VV) {
        this.Zg && (this.Zg = !1, VV.setCameraFar(null))
      }
    }
    const WT = 1 / .6,
      dT = [.2, .1, .2],
      aT = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      iT = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: kS.g.Standard,
        from: [
          [255, 170, 60, .95],
          [255, 120, 40, .9]
        ],
        to: [
          [90, 85, 80, 0],
          [70, 66, 62, 0]
        ],
        gravity: 0
      },
      zT = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: kS.g.Standard,
        from: [
          [255, 190, 110, .9],
          [200, 150, 110, .85]
        ],
        to: [
          [80, 76, 72, 0],
          [60, 58, 56, 0]
        ],
        gravity: .08
      },
      uT = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: kS.g.Standard,
        from: [
          [220, 200, 160, .85],
          [200, 180, 140, .8]
        ],
        to: [
          [170, 150, 120, 0],
          [150, 130, 110, 0]
        ],
        gravity: 0
      },
      vT = {
        texture: pT,
        yc: Math.ceil(120) + 4,
        minLifeTime: 1.62,
        maxLifeTime: 1.7999999999999998,
        minEmitPower: 33.333333333333336,
        maxEmitPower: 33.333333333333336,
        minSize: .6,
        maxSize: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [140, 255, 100, .95],
          maxColor: [90, 255, 120, .9]
        }, {
          timeFraction: 1,
          minColor: [60, 200, 80, 0],
          maxColor: [40, 160, 60, 0]
        }],
        blendMode: kS.g.Add
      };
    class DT {
      constructor(VV) {
        this.store = VV, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new rT, this.timers = []
      }
      onAfterRender(VV, XV) {
        const PV = performance.now(),
          tV = 0 === this.lastMs ? 0 : Math.min(PV - this.lastMs, 250) / 1e3;
        this.lastMs = PV;
        const {
          fuse: pV,
          blast: fV
        } = this.store.get();
        null !== fV && fV !== this.shownBlast && (this.shownBlast = fV, this.startBlast(VV, XV, fV, PV));
        const IV = VV.particlesEnabled();
        null !== pV && pV.endsAt > PV && IV ? this.emitBeacon(VV, pV, tV, PV) : this.beaconBudget = 0, null !== this.cloud && (PV - this.cloud.startMs > 33e3 ? this.disposeCloud(VV) : (this.far.hold(VV), IV && this.emitCloud(VV, tV, PV)))
      }
      dispose(VV) {
        var XV;
        null === (XV = this.beacon) || void 0 === XV || XV.dispose(), this.beacon = null, this.disposeCloud(VV);
        for (const PV of this.timers) clearTimeout(PV);
        this.timers.length = 0
      }
      emitBeacon(VV, XV, PV, tV) {
        const pV = XV.endsAt - tV < 5e3 ? 350 : 1e3,
          fV = .5 + .5 * Math.sin(2 * Math.PI * tV / pV);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * fV * PV, 4), this.beaconBudget < 1) return;
        const IV = Math.floor(this.beaconBudget);
        this.beaconBudget -= IV;
        const [SV, gV, jV] = XV.at, ZV = [SV + .5, gV + 1.1, jV + .5];
        this.beacon ??= VV.createParticles(vT, {
          pos: ZV,
          half: dT
        }), this.beacon.moveTo(ZV), this.beacon.emit(IV)
      }
      startBlast(VV, XV, PV, tV) {
        var pV;
        null === (pV = this.beacon) || void 0 === pV || pV.dispose(), this.beacon = null, this.disposeCloud(VV);
        const fV = (0, cS.isMobile)() ? .5 : 1;
        this.streams = [iT, zT, uT].map((VV => {
          const XV = Math.round(VV.count * fV);
          return {
            spec: VV,
            particles: null,
            rate: XV / ((VV.toMs - VV.fromMs) / 1e3),
            budget: 0,
            left: XV
          }
        })), this.cloud = {
          blast: PV,
          startMs: tV
        };
        const IV = Math.max(.25, 1 - PV.distance / (6 * PV.r)),
          SV = PV.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [PV, tV, pV] of aT) QT(VV, XV, PV, IV * tV, pV)
        }), SV))
      }
      emitCloud(VV, XV, PV) {
        const {
          blast: tV,
          startMs: pV
        } = this.cloud, fV = PV - pV, [IV, SV, gV] = tV.at, jV = KT(tV.r);
        for (const ZV of this.streams) {
          const {
            spec: PV
          } = ZV;
          if (ZV.left <= 0 || fV < PV.fromMs) continue;
          ZV.budget += ZV.rate * XV;
          const pV = Math.min(Math.floor(ZV.budget), ZV.left);
          if (pV < 1) continue;
          ZV.budget -= pV, ZV.left -= pV;
          const cV = ZV.particles ??= this.createStream(VV, PV, tV);
          if (PV === iT) {
            const VV = jV.stemHalfWidth;
            cV.moveTo([IV, SV + 1, gV], [VV, 1, VV])
          } else if (PV === zT) {
            const VV = jV.capSpread * Math.min(1, (fV - PV.fromMs) / 3e3),
              XV = Math.sqrt(Math.random()),
              tV = 2 * Math.random() * Math.PI,
              pV = Math.cos(tV) * XV,
              ZV = Math.sin(tV) * XV,
              bV = IV + pV * VV,
              kV = gV + ZV * VV,
              LV = jV.capThick,
              TV = SV + jV.capHeight + LV * (1 - XV * XV) * 2;
            cV.setDirections([.7 * pV, .05, .7 * ZV], [pV, .2, ZV]), cV.moveTo([bV, TV, kV], [LV, LV, LV])
          } else {
            this.ringAngle += 2.39996;
            const VV = Math.cos(this.ringAngle),
              XV = Math.sin(this.ringAngle);
            cV.setDirections([VV, .05, XV], [VV, .1, XV]), cV.moveTo([IV + 2 * VV, SV + .5, gV + 2 * XV], [0, .5, 0])
          }
          cV.emit(pV)
        }
      }
      createStream(VV, XV, PV) {
        const {
          r: tV
        } = PV, pV = Math.max(XV.life[0], tV / 25), fV = XV === uT ? [.9 * pV, pV] : XV.life, IV = KT(tV), SV = XV === uT ? 1 : IV.puffScale, gV = {
          texture: pT,
          yc: XV.count + 4,
          minLifeTime: fV[0] / WT,
          maxLifeTime: fV[1] / WT,
          minSize: XV.size[0] * SV,
          maxSize: XV.size[1] * SV,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, XV.gravity * WT * WT, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: XV.from[0],
            maxColor: XV.from[1]
          }, {
            timeFraction: .6,
            minColor: BT(XV.from[0], XV.to[0]),
            maxColor: BT(XV.from[1], XV.to[1])
          }, {
            timeFraction: 1,
            minColor: XV.to[0],
            maxColor: XV.to[1]
          }],
          blendMode: XV.blend
        };
        if (XV === iT) {
          const VV = IV.capHeight / ((fV[0] + fV[1]) / 2);
          gV.minEmitPower = .9 * VV * WT, gV.maxEmitPower = 1.05 * VV * WT, gV.dir1 = [-.1, 1, -.1], gV.dir2 = [.1, 1, .1]
        } else XV === zT ? (gV.minEmitPower = 1.2, gV.maxEmitPower = 2, gV.dir1 = [-1, .05, -1], gV.dir2 = [1, .2, 1]) : (gV.minEmitPower = 39.583333333333336, gV.maxEmitPower = 41.66666666666667, gV.dir1 = [1, 0, 0], gV.dir2 = [1, 0, 0]);
        return VV.createParticles(gV, {
          pos: PV.at
        })
      }
      disposeCloud(VV) {
        for (const PV of this.streams) {
          var XV;
          null === (XV = PV.particles) || void 0 === XV || XV.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(VV)
      }
    }

    function BT(VV, XV) {
      return [(VV[0] + XV[0]) / 2, (VV[1] + XV[1]) / 2, (VV[2] + XV[2]) / 2, .75 * VV[3]]
    }

    function QT(VV, XV, PV, tV, pV) {
      try {
        VV.playSound(XV, PV, tV, pV)
      } catch (fV) {
        console.error(fV)
      }
    }
    const oT = {
        yc: 720,
        perS: 100
      },
      hT = {
        yc: 320,
        perS: 44
      };
    class qT {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(VV, XV) {
        this.zone = {
          centre: [...VV.centre],
          r: VV.r,
          band: VV.band ? [VV.band[0], VV.band[1]] : void 0
        }, this.endsAt = XV
      }
      stop() {
        this.zone = null
      }
      Gw(VV, XV) {
        const {
          baf2FalloutMs: PV,
          baf2FalloutAt: tV,
          baf2FalloutR: pV,
          baf2FalloutY: fV
        } = VV;
        PV > 0 && tV && void 0 !== pV ? this.start({
          centre: tV,
          r: pV,
          band: fV
        }, XV + PV) : this.stop()
      }
      perS(VV, XV, PV) {
        const tV = this.zone;
        if (!tV) return 0;
        const pV = this.endsAt - VV;
        return pV <= 0 ? (this.zone = null, 0) : tV.band && (XV[1] < tV.band[0] || XV[1] > tV.band[1]) || Math.hypot(XV[0] - tV.centre[0], XV[2] - tV.centre[2]) > tV.r ? 0 : PV.perS * Math.min(1, pV / 5e3)
      }
    }
    const GT = [5, 7],
      JT = [24, 8, 24],
      NT = .5,
      RT = 1 / .6,
      MT = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class AT {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cS.isMobile)();
        this.state = new qT, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(VV) {
          return VV ? hT : oT
        }(VV)
      }
      startFallout(VV, XV) {
        this.state.start(VV, XV)
      }
      stopFallout() {
        this.state.stop()
      }
      Gw(VV) {
        this.state.Gw(VV, performance.now())
      }
      onAfterRender(VV, XV) {
        var PV;
        const tV = performance.now(),
          pV = 0 === this.lastMs ? 0 : Math.min(tV - this.lastMs, 250) / 1e3;
        this.lastMs = tV;
        const fV = this.state.perS(tV, XV, this.tier);
        if (fV <= 0 || !VV.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + fV * pV, fV / 4);
        const IV = Math.floor(this.budget);
        if (IV < 1) return;
        this.budget -= IV;
        const SV = this.at;
        SV[0] = XV[0], SV[1] = XV[1] + 12, SV[2] = XV[2];
        const gV = null !== (PV = this.systems) && void 0 !== PV ? PV : this.create(VV, SV),
          jV = this.amounts;
        jV[0] = 0, jV[1] = 0;
        for (let ZV = 0; ZV < IV; ZV++) jV[Math.random() < .3 ? 1 : 0]++;
        for (let ZV = 0; ZV < gV.length; ZV++) jV[ZV] > 0 && (gV[ZV].moveTo(SV, JT), gV[ZV].emit(jV[ZV]))
      }
      dispose() {
        for (const XV of null !== (VV = this.systems) && void 0 !== VV ? VV : []) {
          var VV;
          XV.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(VV, XV) {
        return this.systems = MT.map((PV => {
          let {
            rgba: [tV, pV, fV, IV],
            share: SV
          } = PV;
          const gV = {
            texture: "square_particle",
            yc: Math.ceil(this.tier.yc * SV),
            minLifeTime: GT[0] / RT,
            maxLifeTime: GT[1] / RT,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [NT, -1, NT],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tV, pV, fV, 0]
            }, {
              timeFraction: .15,
              minColor: [tV, pV, fV, IV]
            }, {
              timeFraction: .8,
              minColor: [tV, pV, fV, IV]
            }, {
              timeFraction: 1,
              minColor: [tV, pV, fV, 0]
            }],
            blendMode: kS.g.Standard
          };
          return VV.createParticles(gV, {
            pos: XV,
            half: JT
          })
        })), this.systems
      }
    }
    const yT = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function xT(VV) {
      const XV = /\|rot(\d)/.exec(VV);
      return yT[XV ? Number(XV[1]) : 1]
    }
    var HT = PV(672),
      mT = PV(41402);
    const Vw = new Set(HT.p);

    function Xw(VV) {
      if (-2 !== VV.count) return null;
      const XV = xV(VV.item);
      return null !== XV && Vw.has(XV) ? XV : null
    }

    function Pw(VV) {
      const {
        width: XV,
        height: PV
      } = (0, mT.c)(VV).hitBoxDimensions;
      return .55 / Math.max(XV, PV)
    }

    function tw(VV, XV, PV) {
      if (!PV) return !1;
      const tV = VV[0] + .5 - XV[0],
        pV = VV[1] + .5 - XV[1],
        fV = VV[2] + .5 - XV[2];
      return tV * tV + pV * pV + fV * fV <= 576
    }

    function pw(VV, XV) {
      return Math.atan2(VV[0], VV[2]) + Math.PI + XV
    }

    function fw(VV, XV) {
      const PV = 2 * Math.PI;
      return (VV + PV * XV / 1e4) % PV
    }
    class Iw {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = VV, this.now = XV, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = VV.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(VV, XV) {
        if (0 === this.farms.size) return;
        const PV = this.now(),
          tV = Number.isNaN(this.frameMs) ? 0 : Math.min(PV - this.frameMs, 100);
        this.frameMs = PV, PV - this.checkedMs >= 1e3 && (this.checkedMs = PV, this.check(VV, XV));
        for (const pV of this.farms.values()) pV.shown && pV.running && null !== pV.model && tV > 0 && (pV.spin = fw(pV.spin, tV), pV.model.setPose(pV.feet, pw(pV.front, pV.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const VV of this.farms.values()) this.drop(VV);
        this.farms.clear()
      }
      sync() {
        const VV = new Set;
        for (const XV of this.labels.list()) {
          const PV = Xw(XV);
          if (null === PV) continue;
          VV.add(XV.key);
          const tV = this.farms.get(XV.key);
          if ((null === tV || void 0 === tV ? void 0 : tV.mob) === PV) continue;
          tV && this.drop(tV);
          const [pV, fV, IV] = XV.pos;
          this.farms.set(XV.key, {
            pos: XV.pos,
            feet: [pV + .5, fV + 1, IV + .5],
            mob: PV,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [XV, PV] of this.farms) VV.has(XV) || (this.drop(PV), this.farms.delete(XV));
        this.checkedMs = -1 / 0
      }
      check(VV, XV) {
        for (const PV of this.farms.values()) {
          const [tV, pV, fV] = PV.pos, IV = ZL(VV, PV.pos);
          null !== IV && YP(IV) === GV && tw(PV.pos, XV, "Air" === ZL(VV, [tV, pV + 1, fV])) ? (PV.running = IV.endsWith("|Running"), PV.front = xT(IV), null === PV.model && (PV.model = VV.createMobModel(PV.mob, Pw(PV.mob)), null === PV.model) || (PV.model.setPose(PV.feet, pw(PV.front, PV.spin)), PV.shown || (PV.model.setVisible(!0), PV.shown = !0))) : (PV.shown && null !== PV.model && PV.model.setVisible(!1), PV.shown = !1)
        }
      }
      drop(VV) {
        var XV;
        null === (XV = VV.model) || void 0 === XV || XV.dispose(), VV.model = null, VV.shown = !1
      }
    }
    class Sw {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(VV) {
        var XV;
        this.island = VV.baf2ColIsland, this.islandSite = (XV = VV.baf2ColSite) && 8 === XV.length ? {
          spawnXZ: [XV[0], XV[1]],
          coreXZ: [XV[2], XV[3]],
          minXZ: [XV[4], XV[5]],
          maxXZ: [XV[6], XV[7]]
        } : null, this.views = VV.baf2ColList.map((VV => ({
          entry: ZX(VV)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(VV) {
        this.status = VV, this.emit()
      }
      onOpen(VV) {
        this.openHeld = VV
      }
      heldAtOpen() {
        return this.openHeld
      }
      site() {
        return this.islandSite
      }
      colliders() {
        return this.views
      }
      entries() {
        return this.views.map((VV => VV.entry))
      }
      entryAtRoot(VV) {
        var XV;
        return null === (XV = this.views.find((XV => {
          let {
            entry: PV
          } = XV;
          return PV.focus[0] === VV[0] && PV.focus[1] === VV[1] + 1 && PV.focus[2] === VV[2]
        }))) || void 0 === XV ? void 0 : XV.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(VV, XV) {
        return wg(this.entries(), VV, XV)
      }
      lookSource() {
        return {
          handles: VV => Pt(VV) >= 0 || tt(VV),
          line: (VV, XV) => this.lookLine(VV, XV),
          version: () => this.beamsVersion
        }
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const VV of this.listeners) VV()
      }
    }
    const gw = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((VV => VV / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((VV => [VV, VV + 1, VV + 2, VV, VV + 2, VV + 3]))
    };

    function jw(VV, XV, PV, tV, pV, fV, IV) {
      let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const gV = Math.cos(SV),
        jV = Math.sin(SV),
        ZV = VV.positions.length / 3,
        {
          positions: cV,
          indices: bV
        } = gw;
      for (let kV = 0; kV < cV.length; kV += 3) {
        const SV = cV[kV] * pV,
          ZV = cV[kV + 2] * IV;
        VV.positions.push(XV + SV * gV + ZV * jV, PV + cV[kV + 1] * fV, tV - SV * jV + ZV * gV)
      }
      for (const kV of bV) VV.indices.push(ZV + kV)
    }

    function Zw(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return XV < 1 ? {
        rgb: VV,
        alpha: XV
      } : {
        rgb: VV,
        alpha: 1,
        opaque: !0
      }
    }
    class bw {
      constructor(VV, XV) {
        this.style = VV, this.perSource = XV, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(VV) {
        this.sources = VV, 0 === VV.length && (this.budget = 0)
      }
      rc(VV, XV, PV) {
        const tV = this.sources.length;
        if (0 !== tV) {
          var pV, fV;
          this.budget = Math.min(this.budget + (pV = tV, fV = this.perSource, Math.min(pV * fV, dg) * XV), 2);
          for (let XV = 0; XV < tV && this.budget >= 1; XV++) {
            const XV = this.sources[this.cursor % tV];
            this.cursor = (this.cursor + 1) % tV;
            if (!(Math.max(Math.abs(XV.x - PV[0]), Math.abs(XV.y - PV[1]), Math.abs(XV.z - PV[2])) > 32)) return this.puff(VV, XV), void this.budget--
          }
        }
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.dispose(), this.particles = null, this.sources = []
      }
      puff(VV, XV) {
        let {
          x: PV,
          y: tV,
          z: pV,
          h: fV,
          faces: IV
        } = XV;
        const SV = function(VV, XV, PV, tV, pV) {
            const [fV, IV, SV] = pV[Math.floor(Math.random() * pV.length)], gV = .04, jV = (VV, XV, PV) => VV > 0 ? XV + PV + gV : VV < 0 ? XV - gV : XV + .1, ZV = (VV, XV, PV) => VV > 0 ? XV + PV + gV : VV < 0 ? XV - gV : XV + PV - .1, cV = [jV(fV, VV, 1), jV(IV, XV, tV), jV(SV, PV, 1)], bV = [ZV(fV, VV, 1), ZV(IV, XV, tV), ZV(SV, PV, 1)];
            return {
              pos: [(cV[0] + bV[0]) / 2, (cV[1] + bV[1]) / 2, (cV[2] + bV[2]) / 2],
              half: [(bV[0] - cV[0]) / 2, (bV[1] - cV[1]) / 2, (bV[2] - cV[2]) / 2],
              out: [fV, IV, SV]
            }
          }(PV, tV, pV, fV, IV),
          {
            style: gV
          } = this,
          jV = this.particles ??= VV.createParticles(IT(gV, Math.ceil(gV.count * dg * gV.life[1]) + 4), SV);
        jV.moveTo(SV.pos, SV.half);
        const [ZV, cV, bV] = SV.out, kV = gV.spread;
        jV.setDirections([ZV - kV, .6 + cV, bV - kV], [ZV + kV, 1 + cV, bV + kV]), jV.emit(gV.count)
      }
    }
    const kw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Lw {
      constructor() {
        this.green = new bw(ig.green, rg), this.pink = new bw(ig.pink, Wg), this.colliders = [], this.lastMs = 0
      }
      setSources(VV) {
        this.colliders = VV;
        const XV = [],
          PV = [];
        for (const tV of VV) {
          const [VV, pV, fV] = tV.focus;
          XV.push({
            x: VV,
            y: pV - 1,
            z: fV,
            h: 2,
            faces: kw
          });
          for (let XV = 0; XV < 4; XV++) {
            if (!tV.live[XV]) continue;
            const [VV, pV, fV] = It(tV.focus, XV, yP.LASER_D), [IV, , SV] = ft[XV], gV = kw.filter((VV => VV[0] !== IV || VV[2] !== SV || 0 !== VV[1]));
            PV.push({
              x: VV,
              y: pV,
              z: fV,
              h: 1,
              faces: gV
            })
          }
        }
        this.green.setSources(XV), this.pink.setSources(PV)
      }
      onAfterRender(VV) {
        const XV = performance.now(),
          PV = 0 === this.lastMs ? 0 : Math.min(XV - this.lastMs, 250) / 1e3;
        if (this.lastMs = XV, 0 === this.colliders.length || !VV.particlesEnabled()) return;
        const tV = VV.getCameraPosition();
        this.green.rc(VV, PV, tV), this.pink.rc(VV, PV, tV)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Tw = 1.04,
      ww = Zw([1, 120 / 255, 220 / 255]),
      nw = Zw([1, .25, .25], .35);
    class ew {
      constructor(VV) {
        this.store = VV, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Lw
      }
      onAfterRender(VV) {
        this.store.version() !== this.builtVersion && this.rebuild(VV);
        const XV = performance.now();
        for (const PV of this.beams) {
          const tV = 1 + .35 * Math.sin(XV / 700 * Math.PI * 2 + PV.phase);
          VV.setGameMesh(PV.mesh, {
            scale: [PV.alongX ? 1 : tV, tV, PV.alongX ? tV : 1]
          })
        }
        this.glow.onAfterRender(VV)
      }
      dispose(VV) {
        this.clear(VV), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(VV) {
        this.clear(VV), this.builtVersion = this.store.version();
        const XV = [];
        for (const {
            entry: PV
          }
          of this.store.colliders()) PV.on && PV.live.some(Boolean) && (this.addBeams(VV, PV), XV.push(PV)), PV.blockers.length > 0 && this.addMarkers(VV, PV);
        this.glow.setSources(XV)
      }
      addBeams(VV, XV) {
        const [PV, tV, pV] = XV.focus, fV = Kg - .25, IV = (.25 + Kg) / 2;
        for (let SV = 0; SV < 4; SV++) {
          if (!XV.live[SV]) continue;
          const [gV, , jV] = ft[SV], ZV = 0 !== gV, cV = {
            positions: [],
            indices: []
          };
          jw(cV, 0, 0, 0, ZV ? fV : .2, .2, ZV ? .2 : fV);
          const bV = [PV + .5 + gV * IV, tV + .5, pV + .5 + jV * IV],
            kV = VV.createGameMesh(cV, ww, bV);
          this.meshes.push(kV), this.beams.push({
            mesh: kV,
            alongX: ZV,
            phase: SV * Math.PI / 2
          })
        }
      }
      addMarkers(VV, XV) {
        const PV = XV.blockers[0],
          tV = {
            positions: [],
            indices: []
          };
        for (const [pV, fV, IV] of XV.blockers) jw(tV, pV - PV[0] + .5, fV - PV[1] + .5, IV - PV[2] + .5, Tw, Tw, Tw);
        this.meshes.push(VV.createGameMesh(tV, nw, PV))
      }
      clear(VV) {
        for (const XV of this.meshes) VV.disposeGameMesh(XV);
        this.meshes = [], this.beams = []
      }
    }
    const sw = [.56, .83, 1],
      Yw = [1, .73, .08],
      Uw = [1, .25, .25],
      Cw = [.85, .85, .85],
      lw = [.3, .45, .6];

    function Ew(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const IV = pV / 2,
        SV = pV + fV;
      for (const gV of [-IV, IV])
        for (const pV of [-IV, IV]) jw(VV, XV, PV + gV, tV + pV, SV, fV, fV), jw(VV, XV + gV, PV, tV + pV, fV, SV, fV), jw(VV, XV + gV, PV + pV, tV, fV, fV, SV)
    }

    function Ow(VV) {
      return XV => VV.isBlockInLoadedChunk(XV[0], XV[1], XV[2]) && 0 === VV.getBlockId(XV[0], XV[1], XV[2])
    }

    function Fw(VV) {
      return VV.map((VV => {
        let {
          free: XV,
          blocked: PV,
          gaps: tV,
          supports: pV
        } = VV;
        return `${XV.join(";")}|${PV.join(";")}|${tV.join(";")}|${pV.join(";")}`
      })).join("/")
    }

    function Kw(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const fV = XV[0],
        IV = {
          positions: [],
          indices: []
        };
      for (const [SV, gV, jV] of XV) Ew(IV, SV - fV[0] + .5, gV - fV[1] + .5, jV - fV[2] + .5, tV, pV);
      return VV.createGameMesh(IV, PV, fV)
    }
    class rw {
      constructor(VV) {
        this.store = VV, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(VV, XV, PV) {
        var tV;
        const pV = null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name;
        if (pV !== HP && pV !== xP) return void("" !== this.shownKey && this.show(VV, "", []));
        const fV = performance.now();
        if (fV - this.lastCheckMs >= 200 && (this.lastCheckMs = fV, pV === HP ? this.check(VV, PV) : this.preview(VV, PV)), this.pulses.length > 0) {
          const XV = 1 + .12 * Math.sin(fV / 1e3 * 1.25 * Math.PI * 2),
            PV = [XV, XV, XV];
          for (const tV of this.pulses) VV.setGameMesh(tV, {
            scale: PV
          })
        }
      }
      dispose(VV) {
        this.clear(VV), this.shownKey = ""
      }
      check(VV, XV) {
        const PV = Ow(VV),
          tV = [];
        for (const {
            entry: fV
          }
          of this.store.colliders()) {
          fV.focus.every(((VV, PV) => Math.abs(VV + .5 - XV[PV]) <= yP.GHOST_REACH)) && tV.push(Fg(fV, PV))
        }
        const pV = Fw(tV);
        pV !== this.shownKey && this.show(VV, pV, tV)
      }
      preview(VV, XV) {
        const PV = VV.getTargetedBlock(),
          tV = PV ? [PV.kw[0], PV.kw[1], PV.kw[2]] : null,
          pV = null !== tV && tV.every(((VV, PV) => Math.abs(VV + .5 - XV[PV]) <= 8)),
          fV = this.store.site(),
          IV = pV && fV ? function(VV, XV, PV) {
            const tV = pt(VV);
            if (!tV.every(XV)) return null;
            const pV = jt(VV, PV);
            return {
              column: tV,
              spots: Fg({
                focus: tV[1],
                lasers: [!1, !1, !1, !1],
                open: pV,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, XV),
              fits: pV.filter(Boolean).length >= yP.MIN_SPOTS
            }
          }(tV, Ow(VV), fV) : null,
          SV = IV ? [IV.spots] : [],
          gV = IV ? `preview ${tV.join(",")}|${IV.fits}|${Fw(SV)}` : "";
        var jV, ZV;
        gV !== this.shownKey && this.show(VV, gV, SV, null !== (jV = null === IV || void 0 === IV ? void 0 : IV.column) && void 0 !== jV ? jV : [], null === (ZV = null === IV || void 0 === IV ? void 0 : IV.fits) || void 0 === ZV || ZV)
      }
      show(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(VV), this.shownKey = XV, tV.length > 0 && this.meshes.push(Kw(VV, tV, Zw(pV ? Cw : Uw)));
        for (const {
            free: fV,
            blocked: IV,
            gaps: SV,
            supports: gV
          }
          of PV) {
          for (const [XV, PV, tV] of fV) {
            const pV = {
              positions: [],
              indices: []
            };
            Ew(pV, 0, 0, 0);
            const fV = VV.createGameMesh(pV, Zw(sw), [XV + .5, PV + .5, tV + .5]);
            this.meshes.push(fV), this.pulses.push(fV)
          }
          IV.length > 0 && this.meshes.push(Kw(VV, IV, Zw(Yw))), SV.length > 0 && this.meshes.push(Kw(VV, SV, Zw(Uw), 1.06, .07)), gV.length > 0 && this.meshes.push(Kw(VV, gV, Zw(lw)))
        }
      }
      clear(VV) {
        for (const XV of this.meshes) VV.disposeGameMesh(XV);
        this.meshes = [], this.pulses = []
      }
    }
    class Ww {
      constructor() {
        this.stored = new Map, this.Zg = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(VV) {
        if (!VV.baf2TermOpen) return !1;
        VV.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [XV, PV] of VV.baf2TermItems) PV > 0 ? this.stored.set(XV, PV) : this.stored.delete(XV);
        if (VV.baf2TermHeld && (this.Zg = new Map(VV.baf2TermHeld)), this.pending = this.pending.filter((XV => XV.seq > VV.baf2TermAcked)), this.silos = VV.baf2TermSilos, this.readOnly = VV.baf2TermReadOnly, this.pocket = !0 === VV.baf2TermPocket, VV.baf2TermReset) this.resort();
        else {
          const VV = new Set(this.order);
          for (const XV of this.stored.keys()) VV.has(XV) || this.order.push(XV)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((VV, XV) => this.amount(XV) - this.amount(VV) || VV.localeCompare(XV))), this.changed()
      }
      take(VV, XV) {
        const PV = SX(VV, this.amount(XV));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: XV,
          amount: PV,
          put: !1
        }), this.recents = [XV, ...this.recents.filter((VV => VV !== XV))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: VV,
          baf2TerminalItem: XV
        }
      }
      put(VV, XV) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: XV,
          amount: SX(VV, this.heldAmount(XV)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: VV,
          baf2TerminalItem: XV
        }
      }
      putAll() {
        this.seq++;
        for (const VV of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: VV,
          amount: this.heldAmount(VV),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(VV) {
        var XV;
        let PV = null !== (XV = this.stored.get(VV)) && void 0 !== XV ? XV : 0;
        for (const tV of this.pending) tV.item === VV && (PV += tV.put ? tV.amount : -tV.amount);
        return Math.max(0, PV)
      }
      heldAmount(VV) {
        var XV;
        let PV = null !== (XV = this.Zg.get(VV)) && void 0 !== XV ? XV : 0;
        for (const tV of this.pending) tV.put && tV.item === VV && (PV -= tV.amount);
        return Math.max(0, PV)
      }
      heldItems() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((XV => XV === VV || this.heldAmount(XV) > 0))
      }
      items() {
        return this.order.filter((VV => this.amount(VV) > 0))
      }
      recent() {
        return this.recents.filter((VV => this.amount(VV) > 0))
      }
      siloCount() {
        return this.silos
      }
      isReadOnly() {
        return this.readOnly
      }
      isPocket() {
        return this.pocket
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      changed() {
        this.version++;
        for (const VV of this.listeners) VV()
      }
    }
    var dw = PV(41345);
    const aw = {
      isBlock: VV => void 0 !== KV.j[VV],
      harvestType: VV => {
        var XV;
        return null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.harvestType
      },
      harvestLevel: VV => {
        var XV;
        return null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.harvestLevel
      },
      dropsNothing: VV => {
        var XV;
        return null === (null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.drops)
      },
      displayName: VV => {
        var XV;
        return null === (XV = WI.q[VV]) || void 0 === XV ? void 0 : XV.displayName
      },
      description: VV => {
        var XV;
        return null === (XV = WI.q[VV]) || void 0 === XV ? void 0 : XV.description
      },
      harvests: VV => {
        var XV;
        return null === (XV = WI.q[VV]) || void 0 === XV ? void 0 : XV.harvests
      },
      level: VV => {
        var XV;
        return null === (XV = WI.q[VV]) || void 0 === XV ? void 0 : XV.level
      }
    };

    function iw(VV, XV, PV) {
      return function(VV, XV, PV, tV) {
        var pV, fV;
        const IV = XV.split("|")[0],
          SV = VV.isBlock(XV) ? XV : VV.isBlock(IV) ? IV : null;
        if (null === SV || "rock" !== VV.harvestType(SV) || VV.dropsNothing(SV) && !Ot.has(IV)) return null;
        const gV = PV && "rock" === VV.harvests(PV) ? null !== (pV = VV.level(PV)) && void 0 !== pV ? pV : 0 : null,
          jV = null !== (fV = null !== tV && void 0 !== tV ? tV : VV.harvestLevel(SV)) && void 0 !== fV ? fV : 0;
        return (null !== gV ? jV <= gV : 0 === VV.harvestLevel(SV)) ? null : wt(VV, jV)
      }(aw, VV, XV, PV)
    }

    function zw(VV, XV) {
      return function(VV, XV, PV) {
        if (XV === Tt[0]) return [(0, qV.qe)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, qV.L.whiteUiText)];
        const tV = PV.split("|")[0],
          pV = VV.isBlock(tV) ? VV.displayName(tV) : void 0,
          fV = "string" === typeof pV ? pV : pV && "translationKey" in pV ? `$t(${pV.translationKey})` : tV;
        return [(0, qV.qe)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: fV
          }
        }, qV.L.whiteUiText), (0, qV.qe)({
          translationKey: `item:${(0,qV.We)(XV)}`
        }, qV.L.yellowUiText)]
      }(aw, VV, XV)
    }
    const uw = "buildAFactory2Game:";
    const vw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Dw(VV) {
      return VV.endsWith(" Ore")
    }
    const Bw = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Qw = [],
      ow = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Bw,
        plan: null,
        atomic: Qw
      },
      hw = "buildAFactory2Game:",
      qw = new Set(["Splitter", "Sorting Gate"]),
      Gw = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Jw {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = VV, this.planAt = XV, this.tierOf = PV, this.rS = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.Zg = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = ow, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(VV, XV, PV) {
        var tV, pV, fV;
        let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const SV = null !== (tV = null === (pV = VV.HtV(XV)) || void 0 === pV ? void 0 : pV.name) && void 0 !== tV ? tV : null,
          gV = VV.isPlayerCrouching(XV),
          jV = 0 === PV ? null : this.resolve(VV, PV),
          ZV = null !== jV && null !== IV && qw.has(jV.rootName) && function(VV, XV) {
            return Gw.some((PV => {
              let [tV, pV] = PV;
              const fV = VV.getBlockId(XV[0] + tV, XV[1], XV[2] + pV);
              return 0 !== fV && "Express Belt" === VV.getMetaInfo(fV).rootName
            }))
          }(VV, IV),
          cV = this.updatePlan(0 === PV ? null : IV),
          bV = this.tierOf(),
          kV = null === IV ? null : (0, dw.h)(PV),
          LV = null !== kV && null !== IV && (0, dw.k)(function(VV) {
            return (XV, PV, tV) => VV.getBlockId(XV, PV, tV)
          }(VV), IV[0], IV[1], IV[2], kV),
          TV = this.readAfloat(VV, PV, IV);
        if (PV === this.rS && LV === this.missesMaker && TV === this.afloat && SV === this.Zg && gV === this.crouching && ZV === this.express && bV === this.tier && !cV && (!this.targetsLive || !this.liveMoved(IV))) return;
        this.rS = PV, this.missesMaker = LV, this.afloat = TV, this.Zg = SV, this.crouching = gV, this.express = ZV;
        const wV = ZV && jV ? function(VV) {
          if (null === VV.info) return null;
          return VV.express ??= {
            ...VV.info,
            detail: `${hw}lookKeepsUpExpress`,
            detailItem: null
          }, VV.express
        }(jV) : null !== jV && LV && null !== kV ? this.besideMaker(jV, PV, kV) : null !== jV && TV ? this.hanging(jV) : null !== (fV = null === jV || void 0 === jV ? void 0 : jV.info) && void 0 !== fV ? fV : null;
        this.tier = bV;
        const nV = jV && wV ? function(VV, XV) {
          var PV, tV;
          const pV = KV.j[VV];
          if (!VV.endsWith(" Ore") || "rock" !== (null === pV || void 0 === pV ? void 0 : pV.harvestType) || 0 === pV.harvestLevel) return null;
          const fV = null !== (PV = pV.harvestLevel) && void 0 !== PV ? PV : 0,
            IV = XV ? WI.q[XV] : void 0;
          if ("rock" === (null === IV || void 0 === IV ? void 0 : IV.harvests) && (null !== (tV = IV.level) && void 0 !== tV ? tV : 0) >= fV) return null;
          const SV = (gV = fV, wt(aw, gV));
          var gV;
          if (null === SV) return null;
          const jV = (0, hp.c)(SV),
            ZV = /^[AEIOU]/.test(SV) ? "An" : "";
          if ("rock" === (null === IV || void 0 === IV ? void 0 : IV.harvests) && XV) return {
            key: `${hw}lookToolTooWeak${ZV}`,
            Zg: (0, hp.c)(XV),
            needed: jV
          };
          return {
            key: SV === Tt[0] ? `${hw}lookNeedAnyPickaxe` : `${hw}lookNeedPickaxe${ZV}`,
            Zg: null,
            needed: jV
          }
        }(jV.rootName, SV) : null;
        this.targetsLive = !0 === (null === jV || void 0 === jV ? void 0 : jV.live) && null !== IV;
        let eV = null;
        this.targetsLive && jV && IV && this.live && (this.livePos[0] = IV[0], this.livePos[1] = IV[1], this.livePos[2] = IV[2], this.liveVersion = this.live.version(), eV = this.live.line(jV.rootName, IV));
        const sV = null === wV ? Bw : function(VV, XV, PV) {
            const tV = function(VV, XV, PV) {
              const tV = CP(VV);
              if (null === tV) return null;
              const pV = `${uw}lookPortMode_${tV}`,
                fV = rt(XV);
              if (fV && PV) return {
                mode: null,
                detail: pV,
                next: `${uw}lookWrenchPickUp`,
                nextState: null
              };
              const IV = lP(VV),
                SV = null === IV ? null : CP(IV);
              return null === SV ? {
                mode: null,
                detail: pV,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: pV,
                next: fV ? `${uw}lookWrenchNext` : `${uw}lookPortWrench`,
                nextState: `${uw}lookPortState_${SV}`
              }
            }(VV, XV, PV);
            if (null !== tV) return tV;
            const pV = Jt(VV, XV, PV);
            return null === pV.mode && null === pV.next ? Bw : pV
          }(VV.blockIdToBlockName(PV), SV, gV),
          YV = this.plan,
          UV = jV && wV ? this.rowsOf(jV.rootName, bV) : Qw,
          CV = this.snapshot;
        if (!(null === wV ? !CV.visible : CV.visible && wV === CV.info && (lV = nV, EV = CV.tool, lV === EV || null !== lV && null !== EV && lV.key === EV.key && lV.Zg === EV.Zg && lV.needed === EV.needed) && function(VV, XV) {
            return VV === XV || null !== VV && null !== XV && VV.key === XV.key && JSON.stringify([VV.params, VV.keys]) === JSON.stringify([XV.params, XV.keys])
          }(eV, CV.live) && function(VV, XV) {
            return VV.mode === XV.mode && VV.detail === XV.detail && VV.next === XV.next && VV.nextState === XV.nextState
          }(sV, CV.wrench) && UL(YV, CV.plan) && UV === CV.atomic)) {
          var lV, EV;
          this.snapshot = null === wV ? {
            ...CV,
            visible: !1
          } : {
            info: wV,
            visible: !0,
            tool: nV,
            live: eV,
            wrench: sV,
            plan: YV,
            atomic: UV
          };
          for (const VV of this.listeners) VV()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ow, this.rS = 0, this.Zg = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(VV, XV, PV) {
        if (null === PV || 0 === XV || !SV() || !Dw(this.resolve(VV, XV).rootName)) return !1;
        const tV = `${PV[0]},${PV[1]},${PV[2]},${XV}`,
          pV = performance.now();
        return tV === this.afloatKey && pV - this.afloatAt < Nw ? this.afloat : (this.afloatKey = tV, this.afloatAt = pV, function(VV, XV) {
          for (const [PV, tV, pV] of vw) {
            const fV = XV(VV[0] + PV, VV[1] + tV, VV[2] + pV);
            if (void 0 === fV || null !== fV && !Dw(fV)) return !1
          }
          return !0
        }(PV, ((XV, PV, tV) => function(VV, XV, PV, tV) {
          if (!VV.isBlockInLoadedChunk(XV, PV, tV)) return;
          const pV = VV.getBlockId(XV, PV, tV);
          return 0 === pV ? null : VV.getMetaInfo(pV).rootName
        }(VV, XV, PV, tV))))
      }
      liveMoved(VV) {
        var XV;
        const {
          livePos: PV
        } = this;
        return null === VV || VV[0] !== PV[0] || VV[1] !== PV[1] || VV[2] !== PV[2] || (null === (XV = this.live) || void 0 === XV ? void 0 : XV.version()) !== this.liveVersion
      }
      updatePlan(VV) {
        const XV = null === VV ? "" : VV.join(","),
          PV = performance.now();
        if (XV === this.planPos && PV - this.planMs < 250) return !1;
        this.planPos = XV, this.planMs = PV;
        const tV = null === VV ? null : this.planAt([VV[0], VV[1], VV[2]]),
          pV = !UL(tV, this.plan);
        return this.plan = tV, pV
      }
      besideMaker(VV, XV, PV) {
        let {
          info: tV
        } = VV;
        if (null === tV) return null;
        let pV = this.besideMakerById.get(XV);
        if (void 0 === pV) {
          const VV = "cryo" === PV ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          pV = {
            ...tV,
            detail: `${hw}${VV}`,
            detailItem: null
          }, this.besideMakerById.set(XV, pV)
        }
        return pV
      }
      hanging(VV) {
        let {
          info: XV,
          rootName: PV
        } = VV;
        if (null === XV) return null;
        let tV = this.afloatByRoot.get(PV);
        return void 0 === tV && (tV = {
          ...XV,
          detail: `${hw}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(PV, tV)), tV
      }
      rowsOf(VV, XV) {
        if (null === XV) return Qw;
        const PV = `${VV}|${XV}`;
        let tV = this.rowsByKey.get(PV);
        if (void 0 === tV) {
          const pV = function(VV, XV) {
            var PV;
            if (!(VV in lX)) return [];
            const tV = null !== (PV = EX[VV]) && void 0 !== PV ? PV : [],
              pV = new Map;
            for (const IV of Ef(VV, XV))
              if ((tV.includes(IV) || lf(IV.output) && Uf(IV.output) > tX(VV)) && Uf(IV.output) <= XV) {
                var fV;
                const VV = null !== (fV = pV.get(IV.output)) && void 0 !== fV ? fV : [];
                VV.push(IV.input), pV.set(IV.output, VV)
              } return Ff([...pV], (VV => {
              let [XV] = VV;
              return -Uf(XV)
            })).map((VV => {
              let [XV, PV] = VV;
              return {
                output: XV,
                inputs: PV
              }
            }))
          }(VV, XV);
          tV = pV.length > 0 ? pV : Qw, this.rowsByKey.set(PV, tV)
        }
        return tV
      }
      resolve(VV, XV) {
        const {
          rootId: PV,
          rootName: tV
        } = VV.getMetaInfo(XV), pV = (0, pP.o)(tV) ? XV : PV;
        let fV = this.byRootId.get(pV);
        const IV = SV();
        if (void 0 === fV || fV.nuclear !== IV) {
          var gV;
          const PV = function(VV) {
            return lt(aw, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV)
          }(tV, VV.blockIdToBlockName(XV));
          fV = {
            info: PV,
            rootName: tV,
            live: null !== PV && !0 === (null === (gV = this.live) || void 0 === gV ? void 0 : gV.handles(tV)),
            nuclear: IV
          }, this.byRootId.set(pV, fV)
        }
        return fV
      }
    }
    const Nw = 500;
    const Rw = (0, tV.memo)((function(VV) {
      var XV, PV;
      let {
        store: pV
      } = VV;
      const {
        t: fV
      } = (0, bp.F)(), [IV, SV] = (0, tV.useState)((() => pV.get()));
      (0, tV.useEffect)((() => (SV(pV.get()), pV.subscribe((() => {
        SV(pV.get())
      })))), [pV]);
      const {
        openInGameMenuName: gV,
        openEverythingMenuName: jV,
        isTouchScreen: ZV
      } = (0, fp.k)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: cV,
        tool: bV,
        live: kV,
        wrench: LV,
        atomic: TV
      } = IV, wV = IV.visible && null === gV && null === jV;
      if (null === cV) return null;
      const nV = null !== LV.detail ? fV(LV.detail) : null !== (XV = IV.plan) && void 0 !== XV && XV.ctrl ? fV("buildAFactory2Game:lookPlanCtrl") : null !== cV.detail ? fV(cV.detail, null === cV.detailItem ? void 0 : {
        item: fV(cV.detailItem)
      }) : null;
      return (0, Sf.jsxs)("div", {
        className: gp()("Baf2LookTarget", {
          Visible: wV
        }),
        "aria-hidden": !wV,
        children: [(0, Sf.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: fV(cV.name)
        }), null !== IV.plan && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: fV(IV.plan.key, {
            kind: fV(IV.plan.kindKey),
            w: String(IV.plan.w),
            h: String(IV.plan.h),
            d: String(IV.plan.d),
            count: String(IV.plan.count)
          })
        }), void 0 !== (null === (PV = IV.plan) || void 0 === PV ? void 0 : PV.why) && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: fV(IV.plan.why)
        }), null !== LV.mode && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: fV(LV.mode)
        }), null !== bV ? (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: fV(bV.key, {
            item: fV(bV.needed),
            Zg: null === bV.Zg ? "" : fV(bV.Zg)
          })
        }) : null !== kV ? (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: fV(kV.key, zg(fV, kV))
        }) : null !== nV && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nV
        }), TV.length > 0 && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: fV("buildAFactory2Game:lookAtomicRecipes", {
            list: TV.map((VV => {
              let {
                output: XV,
                inputs: PV
              } = VV;
              const tV = PV.length > 1 ? ` ${fV("buildAFactory2Game:recipeMore",{count:String(PV.length-1)})}` : "";
              return `${fV((0,hp.c)(PV[0]))}${tV} \u2192 ${fV((0,hp.c)(XV))}`
            })).join(", ")
          })
        }), null !== LV.next && (0, Sf.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: fV(LV.next, {
            state: null === LV.nextState ? "" : fV(LV.nextState),
            use: fV(ZV ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var Mw = PV(41461);
    const Aw = [],
      yw = [
        [0, -1, 0]
      ];

    function xw(VV) {
      const XV = [VV];
      for (let PV = 1; PV <= 4; PV++) PV > 1 && XV.push(`${VV}|meta|rot${PV}`), XV.push(`${VV}|meta|rot${PV}|Running`);
      return XV
    }

    function Hw(VV, XV) {
      return [Math.floor(VV[0] / XV), Math.floor(VV[1] / XV), Math.floor(VV[2] / XV)]
    }

    function mw(VV, XV, PV) {
      return `${VV},${XV},${PV}`
    }

    function Vn(VV) {
      const XV = VV.split("|")[0];
      if (!mX(XV)) return Aw;
      const PV = lX[XV];
      if (JX(PV)) return yw;
      const tV = xT(VV);
      return NX(PV) ? [
        [-tV[0], -tV[1], -tV[2]]
      ] : jp(PV) ? function(VV, XV) {
        const PV = VV[0] - 2 * XV[0],
          tV = VV[2] - 2 * XV[2],
          pV = [];
        for (let fV = -1; fV <= 1; fV++)
          for (let XV = -1; XV <= 1; XV++) pV.push([PV + fV, VV[1], tV + XV]);
        return pV
      }([0, 0, 0], tV) : Aw
    }
    const Xn = [.5, .5, .5],
      Pn = [.2, .8, .3],
      tn = [.45, 1, .5];
    class pn {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(VV) {
        this.indexed = !0;
        for (const XV of nX)
          for (const PV of xw(XV)) {
            const XV = VV.blockNameToBlockId(PV, !0),
              tV = Vn(PV);
            null !== XV && tV.length > 0 && (this.offsetsList.push(tV), this.offsetsIndexById[XV] = this.offsetsList.length)
          }
      }
      onAfterRender(VV, XV) {
        this.indexed || this.index(VV);
        const PV = performance.now();
        if (PV - this.lastCheckMs < 100) return;
        this.lastCheckMs = PV, this.checks++;
        const tV = Gk.e.wc,
          [pV, fV, IV] = Hw(XV, tV);
        let SV = !1;
        const gV = [];
        let jV = 0;
        for (let ZV = pV - 2; ZV <= pV + 2; ZV++)
          for (let XV = fV - 1; XV <= fV + 1; XV++)
            for (let pV = IV - 2; pV <= IV + 2; pV++) {
              const fV = jV++,
                IV = mw(ZV, XV, pV),
                cV = VV.getChunkVersion(ZV, XV, pV);
              let bV = this.chunks.get(IV);
              null !== cV ? (bV || (bV = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(IV, bV)), bV.seenAt = this.checks, bV.checkedVersion !== cV && (bV.checkedVersion = cV, SV = !0), bV.scannedVersion !== cV && PV - bV.scannedAt >= 500 && gV.push({
                slot: fV,
                entry: bV,
                origin: [ZV * tV, XV * tV, pV * tV]
              })) : (SV ||= void 0 !== bV, this.chunks.delete(IV))
            }
        this.scanDue(VV, gV) && (SV = !0);
        for (const [ZV, cV] of this.chunks) cV.seenAt !== this.checks && (SV ||= cV.machines.length > 0, this.chunks.delete(ZV));
        for (const ZV of this.chunks.values())
          for (const [XV, PV, tV] of ZV.cellChunks)(Math.abs(XV - pV) > 2 || Math.abs(PV - fV) > 1 || Math.abs(tV - IV) > 2) && this.watchCellChunk(VV, XV, PV, tV) && (SV = !0);
        for (const [ZV, cV] of this.cellChunks) cV.seenAt !== this.checks && this.cellChunks.delete(ZV);
        SV && this.refresh(VV)
      }
      dispose(VV) {
        this.clearMeshes(VV), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(VV, XV) {
        const PV = Math.max(XV.findIndex((VV => {
          let {
            slot: XV
          } = VV;
          return XV >= this.scanFrom
        })), 0);
        let tV = 96;
        for (let pV = 0; pV < XV.length; pV++) {
          const {
            slot: fV,
            entry: IV,
            origin: SV
          } = XV[(PV + pV) % XV.length];
          if (tV -= this.scan(VV, IV, SV), tV <= 0) {
            this.scanFrom = fV + 1;
            break
          }
        }
        return XV.length > 0
      }
      scan(VV, XV, PV) {
        let [tV, pV, fV] = PV;
        const IV = Gk.e.wc,
          SV = this.hits;
        SV.length = 0;
        const gV = VV.scanBlocks(tV, pV, fV, tV + IV, pV + IV, fV + IV, this.offsetsIndexById, SV),
          jV = [];
        for (let ZV = 0; ZV < SV.length; ZV += 4) jV.push({
          pos: [SV[ZV], SV[ZV + 1], SV[ZV + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[SV[ZV + 3]] - 1]
        });
        return XV.machines = jV, XV.cellChunks = function(VV, XV) {
          const PV = new Set,
            tV = [];
          for (const {
              pos: pV,
              offsets: fV
            }
            of VV)
            for (const [VV, IV, SV] of fV) {
              const fV = Hw([pV[0] + VV, pV[1] + IV, pV[2] + SV], XV),
                gV = mw(...fV);
              PV.has(gV) || (PV.add(gV), tV.push(fV))
            }
          return tV
        }(jV, IV), XV.scannedVersion = XV.checkedVersion, XV.scannedAt = performance.now(), Math.max(gV, 1)
      }
      watchCellChunk(VV, XV, PV, tV) {
        const pV = mw(XV, PV, tV),
          fV = VV.getChunkVersion(XV, PV, tV),
          IV = this.cellChunks.get(pV);
        return null === fV ? this.cellChunks.delete(pV) : (null === IV || void 0 === IV ? void 0 : IV.version) === fV ? (IV.seenAt = this.checks, !1) : (this.cellChunks.set(pV, {
          version: fV,
          seenAt: this.checks
        }), !0)
      }
      refresh(VV) {
        const XV = function(VV, XV) {
            const PV = new Set,
              tV = [];
            for (const {
                pos: pV,
                offsets: fV
              }
              of VV)
              for (const [VV, IV, SV] of fV) {
                const fV = pV[0] + VV,
                  gV = pV[1] + IV,
                  jV = pV[2] + SV,
                  ZV = `${fV},${gV},${jV}`;
                PV.has(ZV) || (PV.add(ZV), XV(fV, gV, jV) && tV.push([fV, gV, jV]))
              }
            return tV
          }([...this.chunks.values()].flatMap((VV => VV.machines)), ((XV, PV, tV) => VV.isBlockInLoadedChunk(XV, PV, tV) && 0 === VV.getBlockId(XV, PV, tV))),
          PV = XV.join(";");
        PV !== this.shownKey && (this.shownKey = PV, this.clearMeshes(VV), XV.length > 0 && (this.meshes = [this.build(VV, XV, !1), this.build(VV, XV, !0)]))
      }
      build(VV, XV, PV) {
        const tV = XV[0],
          pV = [],
          fV = [];
        for (const [IV, SV, gV] of XV)(0, Mw.c)(pV, fV, [IV - tV[0] + .5, SV - tV[1] + .5, gV - tV[2] + .5], Xn, PV);
        return VV.createGameMesh({
          positions: pV,
          indices: fV
        }, {
          rgb: PV ? tn : Pn,
          alpha: .4
        }, tV)
      }
      clearMeshes(VV) {
        for (const XV of this.meshes) VV.disposeGameMesh(XV);
        this.meshes = []
      }
    }
    const fn = 1 / .6,
      In = 200,
      Sn = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      gn = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      jn = 2 * Math.PI / 3;
    class Zn {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sn;
        this.style = VV, this.particles = null, this.points = new Float32Array(800), this.budget = In, this.lastMs = 0
      }
      static blade() {
        return new Zn(gn)
      }
      Gw(VV, XV) {
        const PV = Math.min(XV.arcStruck, XV.arcPoints.length);
        this.draw(VV, [XV.arcFrom, ...XV.arcPoints], XV.arcPoints.slice(0, PV))
      }
      onBlade(VV, XV) {
        const [PV, tV, pV] = XV.bladeCentre, [fV, IV] = XV.bladeFacing, SV = PV - 1.5 * fV, gV = pV - 1.5 * IV, jV = Math.atan2(IV, fV), ZV = [];
        for (let cV = 0; cV <= 8; cV++) {
          const VV = jV - jn / 2 + jn * cV / 8;
          ZV.push([SV + 2.5 * Math.cos(VV), tV, gV + 2.5 * Math.sin(VV)])
        }
        this.draw(VV, ZV, XV.bladeStruck)
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
      }
      draw(VV, XV, PV) {
        if (!VV.particlesEnabled() || XV.length < 2) return;
        const tV = performance.now();
        this.budget = Math.min(In, this.budget + (tV - this.lastMs) / 1e3 * In), this.lastMs = tV;
        const pV = [];
        let fV = 0,
          IV = XV[0];
        for (const nV of XV.slice(1)) {
          const VV = Math.min(48, Math.round(Math.hypot(nV[0] - IV[0], nV[1] - IV[1], nV[2] - IV[2]) * this.style.perBlock));
          pV.push([IV, nV, VV]), fV += VV, IV = nV
        }
        const SV = PV.length;
        fV += 10 * SV;
        const gV = fV > this.budget ? this.budget / fV : 1;
        if (0 === fV || gV * fV < 1) return;
        const jV = XV[0],
          [ZV, cV, bV] = jV,
          kV = this.points;
        let LV = 0;
        const TV = (VV, XV, PV, tV) => {
          const pV = 4 * LV;
          kV[pV] = VV - ZV, kV[pV + 1] = XV - cV, kV[pV + 2] = PV - bV, kV[pV + 3] = tV, LV++
        };
        pV.forEach(((VV, XV) => {
          let [PV, tV, pV] = VV;
          const fV = Math.min(Math.floor(pV * gV), In - LV),
            IV = Math.hypot(tV[0] - PV[0], tV[1] - PV[1], tV[2] - PV[2]),
            SV = 0 === XV && IV > 0 ? Math.min(.5, .1 * IV) / IV : 0;
          for (let gV = 0; gV < fV; gV++) {
            const VV = SV + (gV + .5) / fV * (1 - SV);
            TV(PV[0] + (tV[0] - PV[0]) * VV, PV[1] + (tV[1] - PV[1]) * VV, PV[2] + (tV[2] - PV[2]) * VV, .15)
          }
        }));
        const wV = Math.floor(10 * gV);
        for (let nV = 0; nV < SV; nV++) {
          const [VV, XV, tV] = PV[nV];
          for (let PV = 0; PV < wV && LV < In; PV++) TV(VV, XV, tV, 2.5)
        }
        this.budget -= LV, this.particles ??= VV.createParticles(function(VV) {
          const [XV, PV] = VV.colours;
          return {
            texture: "square_particle",
            yc: 400,
            minLifeTime: VV.life[0] / fn,
            maxLifeTime: VV.life[1] / fn,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [XV[0], XV[1], XV[2], 1],
              maxColor: [PV[0], PV[1], PV[2], 1]
            }, {
              timeFraction: 1,
              minColor: [XV[0], XV[1], XV[2], 0],
              maxColor: [PV[0], PV[1], PV[2], 0]
            }],
            blendMode: kS.g.Add
          }
        }(this.style), {
          pos: jV
        }), this.particles.emitPoints(jV, kV, LV)
      }
    }
    const cn = new Set(["Sky Spring"]);

    function bn(VV, XV, PV) {
      const tV = VV.split("|")[0];
      return "Air" !== XV || PV || ! function(VV) {
        const XV = VV.split("|")[0];
        return void 0 !== yX[XV] || cn.has(XV)
      }(tV) ? null : VV
    }
    class kn {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(VV) {
        const XV = VV - this.lastTapAt >= 300;
        return this.lastTapAt = VV, XV
      }
    }
    class Ln {
      constructor() {
        this.presses = new kn, this.predicted = null
      }
      tap(VV, XV) {
        const PV = this.presses.isNewPress(XV);
        return PV && (this.predicted = {
          station: VV,
          at: XV
        }), PV
      }
      consumeServerOpen(VV, XV) {
        const PV = this.predicted;
        return !(null === PV || PV.station !== VV || XV - PV.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Tn {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(VV, XV) {
        return VV && (this.thrustAt = XV), XV - this.thrustAt < 200
      }
    }
    const wn = [.1, .05, .1],
      nn = {
        texture: "effect_5",
        yc: Math.ceil(48),
        minLifeTime: .35,
        maxLifeTime: .8,
        minEmitPower: 1,
        maxEmitPower: 2,
        minSize: .2,
        maxSize: .45,
        emitRate: 0,
        gravity: [0, -2, 0],
        dir1: [-.15, -1, -.15],
        dir2: [.15, -1, .15],
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 217, 77, 1],
          maxColor: [255, 242, 128, 1]
        }, {
          timeFraction: 1,
          minColor: [120, 30, 0, 1],
          maxColor: [150, 45, 5, 1]
        }],
        blendMode: kS.g.OneOne
      };
    class en {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Tn, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Gw(VV, XV) {
        for (const [PV, tV] of XV.baf2JetFlames) VV.isLocalPlayer(PV) || (tV ? this.lit.add(PV) : this.lit.delete(PV))
      }
      onAfterRender(VV, XV) {
        const PV = performance.now(),
          tV = this.hold.lit(this.selfThrusting(VV, XV), PV);
        for (const [pV, fV] of this.flames)(pV === XV ? tV : this.lit.has(pV)) || this.setEmitting(fV, !1), pV === XV || VV.getPositionView(pV) ? !fV.emitting && PV - fV.offAt >= 1300 && (fV.particles.stop(), this.flames.delete(pV)) : (fV.particles.dispose(), this.flames.delete(pV), this.lit.delete(pV));
        tV && this.draw(VV, XV, XV);
        for (const pV of this.lit) this.draw(VV, XV, pV)
      }
      dispose() {
        for (const VV of this.flames.values()) VV.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(VV, XV) {
        var PV;
        const tV = VV.getLocalPlayerMovement();
        return !!tV && (null !== (pV = {
          option: null !== (PV = VV.getClientOption(XV, "jumpHoldThrust")) && void 0 !== PV ? PV : null,
          jumping: tV.jumpHeld,
          onGround: tV.onGround,
          alive: VV.isAlive(XV)
        }).option && pV.option.maxUpSpeed >= 0 && pV.jumping && !pV.onGround && pV.alive);
        var pV
      }
      draw(VV, XV, PV) {
        var tV, pV;
        const fV = this.pos;
        if (!VV.readDrawnPosition(PV, fV)) return;
        const IV = VV.readDrawnPosition(XV, this.camera) ? this.camera : fV;
        if (!((fV[0] - IV[0]) ** 2 + (fV[1] - IV[1]) ** 2 + (fV[2] - IV[2]) ** 2 < 1600) || !VV.particlesEnabled()) {
          const VV = this.flames.get(PV);
          return void(VV && this.setEmitting(VV, !1))
        }
        const SV = null !== (tV = this.flames.get(PV)) && void 0 !== tV ? tV : this.create(VV, PV, fV),
          gV = null !== (pV = VV.getDrawnHeading(PV)) && void 0 !== pV ? pV : 0,
          jV = this.at;
        jV[0] = fV[0] - .35 * Math.sin(gV), jV[1] = fV[1] + 1.05, jV[2] = fV[2] - .35 * Math.cos(gV), SV.particles.moveTo(jV), this.setEmitting(SV, !0)
      }
      setEmitting(VV, XV) {
        VV.emitting !== XV && (VV.emitting = XV, XV || (VV.offAt = performance.now()), VV.particles.setEmitRate(XV ? 60 : 0))
      }
      create(VV, XV, PV) {
        const tV = {
          particles: VV.createParticles(nn, {
            pos: PV,
            half: wn
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(XV, tV), tV
      }
    }

    function sn(VV) {
      return "Reactor Frame" === RP("reactor", VV)
    }

    function Yn(VV) {
      return KP("reactor", VV) && !sn(VV) && (VV.startsWith("Reactor Glass") || VV.startsWith("Reactor Port"))
    }
    const Un = "baf2Goal";
    class Cn {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [ep.j.subscribe("setDirectionArrow", (VV => {
          let {
            id: XV,
            position: PV
          } = VV;
          XV === Un && (this.goal = PV, this.checkedAt = -1 / 0)
        })), ep.j.subscribe("clearDirectionArrow", (VV => {
          let {
            id: XV
          } = VV;
          null !== XV && XV !== Un || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const VV of this.subs) ep.j.unsubscribe(VV)
      }
      sideOf(VV, XV, PV, tV) {
        const pV = this.goal;
        if (!pV) return 0;
        PV - this.checkedAt > 1e3 && (this.checkedAt = PV, this.open = function(VV, XV) {
          const [PV, tV, pV] = VV.map(Math.floor);
          if (!Yn(XV(PV, tV, pV))) return null;
          for (const [fV, IV] of [
              [1, 0],
              [0, 1]
            ]) {
            const VV = XV(PV + fV, tV, pV + IV),
              SV = XV(PV - fV, tV, pV - IV);
            if (sn(SV) && Yn(VV)) return [fV, 0, IV];
            if (sn(VV) && Yn(SV)) return [0 - fV, 0, 0 - IV]
          }
          return null
        }(pV, ((XV, PV, tV) => VV.blockIdToBlockName(VV.getBlockId(XV, PV, tV)))));
        const fV = this.open;
        if (!fV) return 0;
        const IV = tV(pV);
        if (Math.abs(IV.x - XV.x) > .05 || Math.abs(IV.y - XV.y) > .05) return 0;
        const SV = tV([pV[0] + fV[0], pV[1], pV[2] + fV[2]]).x - IV.x;
        return Math.abs(SV) < .3 ? 0 : SV > 0 ? 1 : -1
      }
    }
    class En {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Cn, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.KL = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.AY = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((VV => {
          for (const XV of VV) XV.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(XV.target, XV.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.KL || this.clear()
        }, window.addEventListener("resize", this.AY)
      }
      onAfterRender(VV, XV) {
        var PV;
        this.api = VV, this.project = null !== (PV = null === XV || void 0 === XV ? void 0 : XV.projectWorldPosToScreenPos) && void 0 !== PV ? PV : null, this.queued || this.KL || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.KL = !0;
        for (const VV of this.moved.keys()) VV.style.transform = "";
        this.moved.clear();
        for (const VV of this.sideLabels.keys()) VV.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.AY)
      }
      clear() {
        for (const fV of this.moved.keys()) fV.isConnected || this.moved.delete(fV);
        for (const fV of this.sideLabels.keys()) fV.isConnected || this.sideLabels.delete(fV);
        if (0 === this.arrows.length) return;
        const VV = performance.now(),
          XV = VV - this.refreshedAt > 1e3;
        XV && (this.refreshedAt = VV, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const PV = this.trackerBox(),
          tV = this.barsBox(),
          pV = this.toastBox(XV);
        (PV || tV || pV) && XV && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let fV = 0; fV < this.arrows.length; fV++) {
          const XV = this.arrows[fV];
          this.labelOffsets.set(XV, this.runLabelAside(XV, VV));
          const IV = (PV ? this.shiftLeftOf(XV, PV) : 0) || this.shiftOnScreen(XV),
            SV = Math.min(tV ? this.liftAbove(XV, tV, IV) : 0, pV ? this.liftAbove(XV, pV, IV) : 0),
            gV = this.moved.get(XV);
          if (0 !== IV || 0 !== SV) {
            const VV = 0 === SV ? `translateX(${IV}px)` : `translate(${IV}px, ${SV}px)`;
            gV !== VV && (XV.style.transform = VV, this.moved.set(XV, VV))
          } else void 0 !== gV && (XV.style.transform = "", this.moved.delete(XV))
        }
      }
      trackerBox() {
        var VV, XV;
        const PV = null !== (VV = this.tracker) && void 0 !== VV && VV.isConnected ? this.tracker : null !== (XV = this.trackers[0]) && void 0 !== XV ? XV : null;
        if (PV !== this.tracker && this.watch(PV), this.boxStale && PV) {
          var tV, pV, fV;
          this.boxStale = !1;
          const VV = PV.closest(".NoRoom") ? null : PV.getBoundingClientRect(),
            XV = VV && VV.width > 0 ? null === (tV = this.hud) || void 0 === tV ? void 0 : tV.getBoundingClientRect() : void 0,
            IV = VV && XV ? Math.max(VV.top, XV.top) : null !== (pV = null === VV || void 0 === VV ? void 0 : VV.top) && void 0 !== pV ? pV : 0,
            SV = VV && XV ? Math.min(VV.bottom, XV.bottom) : null !== (fV = null === VV || void 0 === VV ? void 0 : VV.bottom) && void 0 !== fV ? fV : 0;
          this.box = VV && VV.width > 0 && SV > IV ? {
            left: VV.left,
            top: IV,
            right: VV.right,
            bottom: SV
          } : null
        }
        return PV ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var VV;
          this.barsStale = !1;
          const XV = null === (VV = this.statBars[0]) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
          this.bars = XV && XV.width > 0 && XV.height > 0 ? {
            left: XV.left,
            top: XV.top,
            right: XV.right,
            bottom: XV.bottom
          } : null
        }
        return this.bars
      }
      toastBox(VV) {
        var XV;
        const PV = null !== (XV = this.toasts[0]) && void 0 !== XV ? XV : null;
        if (PV !== this.toastEl || VV && PV) {
          this.toastEl = PV;
          const VV = null === PV || void 0 === PV ? void 0 : PV.getBoundingClientRect();
          this.toast = VV && VV.width > 0 && VV.height > 0 ? {
            left: VV.left,
            top: VV.top,
            right: VV.right,
            bottom: VV.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(VV, XV, PV) {
        var tV;
        const pV = this.anchorOf(VV);
        if (!pV) return 0;
        const fV = pV.x + PV + (null !== (tV = this.labelOffsets.get(VV)) && void 0 !== tV ? tV : 0),
          {
            halfWidth: IV,
            labelled: SV
          } = this.extentOf(VV),
          gV = pV.y + this.em * (SV ? 6.2 : 3);
        return gV < XV.top - 6 || fV + IV < XV.left - 6 || fV - IV > XV.right + 6 ? 0 : XV.top - 6 - gV
      }
      watch(VV) {
        var XV, PV;
        this.tracker && this.sizes.unobserve(this.tracker), null === (XV = this.hud) || void 0 === XV || XV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = VV, this.hud = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.closest(".Baf2QuestHud")) && void 0 !== PV ? PV : null, this.box = null, this.boxStale = !0, VV && this.sizes.observe(VV), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(VV, XV) {
        var PV;
        const tV = this.anchorOf(VV);
        if (!tV) return 0;
        const {
          y: pV
        } = tV, fV = tV.x + (null !== (PV = this.labelOffsets.get(VV)) && void 0 !== PV ? PV : 0), IV = this.em, {
          halfWidth: SV,
          labelled: gV
        } = this.extentOf(VV), jV = pV - IV, ZV = fV + SV;
        return pV + IV * (gV ? 6.2 : 3) < XV.top || jV > XV.bottom || ZV < XV.left - 6 || fV - SV > XV.right ? 0 : Math.max(XV.left - 6 - ZV, 6 - (fV - SV))
      }
      shiftOnScreen(VV) {
        var XV;
        const PV = this.anchorOf(VV);
        if (!PV) return 0;
        const {
          halfWidth: tV
        } = this.extentOf(VV), pV = PV.x + (null !== (XV = this.labelOffsets.get(VV)) && void 0 !== XV ? XV : 0), fV = pV + tV - (this.innerWidth - 6);
        return fV > 0 ? -fV : Math.max(0, 6 - (pV - tV))
      }
      runLabelAside(VV, XV) {
        var PV;
        let tV = null;
        for (let IV = 0; IV < VV.children.length; IV++) VV.children[IV].classList.contains("DirectionArrowLabel") && (tV = VV.children[IV]);
        if (!tV) return 0;
        const pV = VV.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(VV) : null,
          fV = (pV && this.api ? this.side.sideOf(this.api, {
            x: pV.x / this.innerWidth * 100,
            y: pV.y / this.innerHeight * 100
          }, XV, this.project) : 0) * this.halfWidthOf(tV);
        return fV !== (null !== (PV = this.sideLabels.get(tV)) && void 0 !== PV ? PV : 0) && (tV.style.transform = 0 === fV ? "" : `translateX(-50%) translateX(${fV}px)`, 0 === fV ? this.sideLabels.delete(tV) : this.sideLabels.set(tV, fV)), fV
      }
      extentOf(VV) {
        let XV = this.em,
          PV = !1;
        for (let tV = 0; tV < VV.children.length; tV++) {
          const pV = VV.children[tV],
            fV = pV.classList.contains("DirectionArrowLabel");
          PV ||= fV, (fV || pV.classList.contains("DirectionArrowDistance")) && (XV = Math.max(XV, this.halfWidthOf(pV)))
        }
        return {
          halfWidth: XV,
          labelled: PV
        }
      }
      halfWidthOf(VV) {
        let XV = this.halfWidths.get(VV);
        return void 0 === XV && (XV = VV.offsetWidth / 2, this.halfWidths.set(VV, XV), this.sizes.observe(VV), this.labels.add(VV)), XV
      }
      forgetGoneLabels() {
        for (const VV of this.labels) VV.isConnected || (this.sizes.unobserve(VV), this.halfWidths.delete(VV), this.labels.delete(VV))
      }
      anchorOf(VV) {
        const XV = VV.style.translate,
          PV = this.anchors.get(VV);
        if (PV && PV.translate === XV && PV.innerWidth === this.innerWidth && PV.innerHeight === this.innerHeight) return PV;
        const tV = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(XV);
        if (!tV) return null;
        const pV = {
          translate: XV,
          x: parseFloat(tV[1]) / 100 * this.innerWidth,
          y: parseFloat(tV[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(VV, pV), pV
      }
    }
    const On = "Baf2ArrowText";

    function Fn(VV, XV) {
      const PV = VV.rows.find((VV => VV.current));
      return WV(VV.tutorial) && null !== PV && void 0 !== PV && PV.item && Wp(PV) && OV(PV.item).includes(XV) ? PV.item : null
    }
    const Kn = new class {
      constructor(VV) {
        this.select = VV, this.picks = new Map
      }
      open(VV, XV, PV) {
        const tV = Fn(XV, VV);
        null !== tV && this.sk(VV, tV, PV)
      }
      follow(VV, XV) {
        if (SV())
          for (const [PV, {
              item: tV,
              had: pV
            }] of this.picks) {
            const fV = Fn(VV, PV);
            fV !== tV && (null !== fV && XV(tV) > pV ? this.sk(PV, fV, XV) : this.picks.delete(PV))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      sk(VV, XV, PV) {
        this.picks.set(VV, {
          item: XV,
          had: PV(XV)
        }), this.select(VV, XV)
      }
    }(sp.s);

    function rn(VV) {
      return XV => {
        let PV = 0;
        for (const tV of VV.getInventoryItems())(null === tV || void 0 === tV ? void 0 : tV.name) === XV && (PV += null === tV.amount ? 1 : Math.max(tV.amount, 0));
        return PV
      }
    }

    function Wn(VV, XV, PV, tV) {
      VV.getClientOption(XV, "canCraft") && "inventory" !== fp.b.get("openInGameMenuName") && (Kn.open(PV, tV.get(), rn(VV)), ep.j.mZ("toggleMenu", `inventory|${PV}`))
    }
    let dn = null,
      an = !1;

    function zn(VV) {
      const XV = (0, If.d)();
      VV === dn && XV === an || (dn = VV, an = XV, (0, sp.u)(function(VV, XV) {
        const PV = new Map;
        for (let tV = VV + 1; tV <= pV.length; tV++) {
          const pV = Kf(tV, VV, XV);
          if (pV)
            for (const XV of nV(tV).unlocks) PV.set(XV, {
              ...pV,
              stepsAway: tV - VV
            })
        }
        return PV
      }(VV, XV)))
    }

    function un() {
      return (0, sp.B)(Ff(Object.keys(EV), Uf)), () => {
        (0, sp.B)([])
      }
    }

    function vn(VV, XV, PV) {
      var tV, pV;
      const fV = VV.getTargetedBlock();
      if (!fV || ! function(VV, XV, PV) {
          if ("Chest" !== XV) return !1;
          const tV = VV.split("|")[0];
          if (!mX(tV) || 0 === lX[tV].outputSlots.length) return !1;
          const pV = xT(VV);
          return PV[0] === pV[0] && PV[1] === pV[1] && PV[2] === pV[2]
        }(PV, null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name, fV.normal)) return !1;
      const [IV, SV, gV] = fV.kw, jV = VV.getBlockId(IV, SV, gV);
      return 0 === jV || !0 === (null === (pV = KV.j[jV]) || void 0 === pV ? void 0 : pV.canBePlacedOver)
    }
    var Dn = PV(39215);
    const Bn = new Set(fP.e);
    class Qn {
      constructor(VV) {
        this.toasts = VV, this.lastAt = -1 / 0
      }
      onAltAction(VV, XV, PV) {
        const tV = VV.getTargetedBlock();
        if (!tV || function(VV) {
            const XV = VV.split("|")[0];
            return mX(XV) || null !== kt(XV) || CV(XV) || fP.e.includes(XV)
          }(PV) && !Bn.has(PV.split("|")[0])) return;
        const pV = VV.HtV(XV);
        if (!pV || !Bn.has(pV.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const fV = pV.typeObj.id,
          [IV, SV, gV] = tV.kw,
          jV = VV.getBlockId(IV, SV, gV),
          ZV = KV.j[jV];
        (0 === jV || null !== ZV && void 0 !== ZV && ZV.Fk || null !== ZV && void 0 !== ZV && ZV.canBePlacedOver) && VV.isSolidToPlayerBlockId(fV) && VV.canModifyBlockAt(IV, SV, gV) && VV.stV(IV, SV, gV, fV) && !VV.stV(IV, SV, gV, fV, XV) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, qV.qe)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, qV.L.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class hn {
      constructor(VV) {
        this.show = VV, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(VV, XV, PV) {
        var tV;
        if (!XV) return this.started = null, void this.gatedThisHold.clear();
        if (!VV) return void(this.started = null);
        const pV = `${VV.x},${VV.y},${VV.z},${VV.Zg}`;
        if (pV === this.started) return;
        this.started = pV;
        const fV = Et(VV.y) ? iw(VV.block, VV.Zg, VV.level) : null;
        if (null === fV || this.gatedThisHold.has(pV)) return;
        this.gatedThisHold.add(pV);
        const IV = VV.block.split("|")[0];
        PV - (null !== (tV = this.hintedAt.get(IV)) && void 0 !== tV ? tV : -1 / 0) < 5e3 || (this.hintedAt.set(IV, PV), this.show({
          baf2ToastText: zw(fV, VV.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var qn = PV(42);

    function Gn(VV, XV) {
      const PV = [...VV.baf2CoreBankPaused];
      for (const [pV] of VV.baf2CoreBanked) PV.push(pV);
      for (const IV of pV) {
        for (const {
            item: VV
          }
          of IV.cost) PV.push(VV);
        for (const VV of IV.newDeposits) PV.push(VV.block);
        for (const VV of IV.unlocks) PV.push(VV, FV(VV));
        IV.reward && PV.push(IV.reward);
        for (const {
            item: VV
          }
          of null !== (tV = null === (fV = IV.charge) || void 0 === fV ? void 0 : fV.items) && void 0 !== tV ? tV : []) {
          var tV, fV;
          PV.push(VV)
        }
      }
      return {
        message: VV,
        itemNames: XV([...new Set(PV)])
      }
    }
    const Jn = "baf2MultiblockGuide";
    const Nn = new Map;
    const Rn = function(VV, XV, PV, pV) {
      let {
        localPlayerId: fV
      } = pV;
      const IV = new AI,
        SV = new ib,
        jV = new ob,
        ZV = new Bb(jV),
        cV = (VV, XV) => {
          XV ? ZV.observe(VV) : ZV.unobserve(VV)
        },
        bV = new Db,
        kV = new qb(cV),
        LV = VV => kV.covers(VV),
        TV = new gk;
      let wV;
      const nV = new wI(((VV, XV) => {
          wV.sendMessageToServer(VV, XV)
        })),
        eV = () => {
          nV.send("baf2QuestBookRequest", null)
        },
        YV = VV => {
          nV.send(dV, VV)
        },
        UV = VV => function(VV, XV, PV) {
          const tV = {};
          for (const pV of PV) {
            let PV = Nn.get(pV);
            void 0 === PV && (PV = VV.getItemStat(XV, pV, "displayName"), Nn.set(pV, PV)), tV[pV] = PV
          }
          return tV
        }(wV, fV, VV),
        lV = new Ep(eV),
        EV = new sk((() => fp.b.get("loadingOverlayVisible"))),
        OV = new PZ(nV, lV, EV),
        FV = new Ek,
        rV = new Qn(EV),
        WV = new hn((VV => {
          EV.show(VV, VV.baf2ToastMs)
        })),
        iV = new zk(cV),
        zV = new Iw(iV),
        uV = new gI,
        vV = new Ww,
        DV = new iI,
        BV = new qk({
          read: () => !1 !== qn.l.getItem(Jn),
          write: VV => {
            qn.l.setItem(Jn, VV)
          }
        }),
        QV = new TL(BV),
        oV = new eL(BV),
        hV = new QL(BV, (VV => function(VV, XV) {
          const PV = dS(XV.w, XV.h, XV.d),
            tV = new Uint8Array(PV);
          for (let pV = 0; pV < PV; pV++) {
            const PV = ZL(VV, hP(XV, NP(XV, pV)));
            tV[pV] = null === PV ? 0 : FS(PV)
          }
          return tV
        }(wV, VV)), YV),
        JV = new oL(BV, YV),
        NV = new DL,
        RV = (VV, XV) => {
          let [PV, tV, pV] = VV;
          NV.answered(XV) || EV.show({
            baf2ToastText: [(0, qV.qe)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: PV,
                h: tV,
                d: pV
              }
            }, qV.L.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      hV.onSizeNotTaken(RV), JV.onSizeNotTaken(RV);
      const MV = new JL,
        AV = new lT(BV),
        HV = new OT,
        mV = new DT(HV),
        VX = new AT,
        PX = new Sw,
        tX = new ew(PX),
        pX = new rw(PX),
        SX = PX.lookSource(),
        gX = new Jw({
          handles: VV => SX.handles(VV) || VV === GV,
          line: (VV, XV) => VV === GV ? function(VV, XV, PV) {
            var tV;
            const pV = xV(null === (tV = XV.at(PV)) || void 0 === tV ? void 0 : tV.item);
            return null === pV ? {
              key: `${hw}lookFarmEmpty`
            } : {
              key: VV.blockIdToBlockName(VV.getBlockId(PV[0], PV[1], PV[2])).endsWith("|Running") ? `${hw}lookFarmRunning` : `${hw}lookFarmWaiting`,
              keys: {
                mob: yV(pV)
              }
            }
          }(wV, iV, XV) : SX.line(VV, XV),
          version: () => SX.version() + iV.version()
        }, (VV => YL(BV.all(), VV, (VV => ZL(wV, VV)))), (() => lV.get().tier)),
        jX = new gT,
        ZX = new pn,
        bX = new Zn,
        kX = Zn.blade(),
        LX = new en,
        TX = new Kk,
        wX = new En,
        eX = new Ln,
        sX = new kn;
      let YX = -1 / 0,
        UX = -1 / 0,
        CX = -1 / 0;
      const EX = () => {
          nV.send(XX, {
            baf2IslandsAction: "close"
          }), CX = Date.now()
        },
        OX = [];

      function FX(VV) {
        var XV, PV, tV, pV, fV, IV, gV;
        "core" === (null === (XV = SV.get()) || void 0 === XV ? void 0 : XV.kind) && "core" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && nV.send(sV, {
          baf2CoreAction: "close"
        }), "power" === (null === (PV = SV.get()) || void 0 === PV ? void 0 : PV.kind) && "power" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && nV.send("baf2PowerClose", null), "water" === (null === (tV = SV.get()) || void 0 === tV ? void 0 : tV.kind) && "water" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && nV.send(fX.w, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (pV = SV.get()) || void 0 === pV ? void 0 : pV.kind) && "terminal" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && nV.send(IX, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (fV = SV.get()) || void 0 === fV ? void 0 : fV.kind) && "islands" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && EX();
        const jV = PX.getStatus();
        "collider" === (null === (IV = SV.get()) || void 0 === IV ? void 0 : IV.kind) && "collider" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && jV && nV.send(cX, {
          baf2ColAt: jV.baf2ColAt,
          baf2ColAction: "close"
        });
        const ZV = VV => "reactor" === VV || "battery" === VV;
        if (ZV(null === (gV = SV.get()) || void 0 === gV ? void 0 : gV.kind) && !ZV(null === VV || void 0 === VV ? void 0 : VV.kind)) {
          var cV, bV, kV;
          const VV = "reactor" === (null === (cV = SV.get()) || void 0 === cV ? void 0 : cV.kind) ? null === (bV = hV.get()) || void 0 === bV ? void 0 : bV.status.baf2RxAt : null === (kV = JV.get()) || void 0 === kV ? void 0 : kV.status.baf2BatAt;
          VV && YV(aV(VV, "close"))
        }
        "quests" === (null === VV || void 0 === VV ? void 0 : VV.kind) && eV(), SV.set(VV), null === VV && FV.release()
      }

      function KX() {
        (0, pp.n)(), FX(null)
      }
      let rX = new Set,
        WX = !1;
      const dX = {
        onCreate: VV => {
          wV = VV, wV.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const XV of nX) {
            const VV = lX[XV].inputSlots ? ZS(IV) : SS(XV, IV, uV, nV);
            OX.push((0, Pp.g)(XV, VV))
          }
          OX.push((0, pp.U)((0, tV.createElement)(tV.Fragment, null, (0, tV.createElement)(Nb, {
            controller: kV
          }), (0, tV.createElement)(Dk, {
            store: iV
          }), (0, tV.createElement)(Rw, {
            store: gX
          }), (0, tV.createElement)(nk, {
            store: lV
          }), (0, tV.createElement)(Ck, {
            store: EV
          }), (0, tV.createElement)(Ok, {
            store: FV
          }), (0, tV.createElement)(Wk, {
            store: TX
          }), (0, tV.createElement)(GL, {
            store: MV
          }), (0, tV.createElement)(FT, {
            store: HV
          })), {
            content: (0, tV.createElement)(zb, {
              requests: nV,
              store: SV,
              power: uV,
              water: DV,
              reactor: hV,
              battery: JV,
              collider: PX,
              terminal: vV,
              quests: lV,
              tutorial: OV,
              close: pp.o,
              leave: () => {
                FV.dropHeld(), (0, pp.n)()
              },
              askIslands: () => {
                CX = -1 / 0, YX = Date.now(), nV.send(XX, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, pp.n)(), fp.b.set({
                  openEverythingMenuName: XP.m.SOCIAL
                })
              },
              showCore: VV => {
                FX({
                  kind: "core",
                  core: VV
                }), nV.send(sV, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              FX(null)
            }
          })), OX.push((0, tp.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              FX({
                kind: "quests"
              }), (0, pp.G)()
            }
          })), OX.push(function(VV, XV) {
            let PV = null,
              tV = () => {};
            const pV = XV => {
              var pV;
              let {
                tutorial: fV,
                tutorialKnown: IV
              } = XV;
              (null === (pV = PV) || void 0 === pV ? void 0 : pV.tutorial) === fV && PV.tutorialKnown === IV || (PV = {
                tutorial: fV,
                tutorialKnown: IV
              }, tV = (0, tp.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: VZ[fV],
                icon: {
                  kind: "icon",
                  name: mj[fV]
                },
                iconOnly: !0,
                disabled: !IV,
                className: "Baf2TutorialButton",
                onClick: () => {
                  VV.next()
                }
              }))
            };
            pV(XV.get());
            const fV = ep.j.subscribe(Up, pV);
            return () => {
              ep.j.unsubscribe(fV), tV()
            }
          }(OV, lV)), WX = !1, OX.push((0, If.i)((() => {
            null !== dn && zn(dn)
          }))), OX.push(un()), OX.push(function() {
            const VV = ep.j.subscribe(Up, Qp),
              XV = () => {
                if (Bp) {
                  const VV = Bp;
                  Bp = null, (0, sp.x)(VV)
                }
              },
              PV = ep.j.subscribe("toggleMenu", (VV => {
                "inventory" === (null === VV || void 0 === VV ? void 0 : VV.split("|")[0]) && XV()
              })),
              tV = ep.j.subscribe("appManagerUpdated|openInGameMenuName", (VV => {
                "inventory" === VV && XV()
              }));
            return () => {
              ep.j.unsubscribe(VV), ep.j.unsubscribe(PV), ep.j.unsubscribe(tV)
            }
          }()), OX.push(function(VV) {
            const XV = rn(VV),
              PV = ep.j.subscribe(Up, (VV => {
                Kn.follow(VV, XV)
              }));
            return () => {
              ep.j.unsubscribe(PV), Kn.clear()
            }
          }(wV)), OX.push(function() {
            const VV = document.documentElement,
              XV = (0, Zk.e)(".InvenBodyRight", [], (() => {
                const XV = document.querySelector(".InvenBodyRight");
                XV && VV.style.setProperty("--baf2-backpack-width", `${XV.offsetWidth}px`)
              }));
            return () => {
              XV(), VV.style.removeProperty("--baf2-backpack-width")
            }
          }()), OX.push(function() {
            const VV = document.documentElement;
            return VV.classList.add(On), () => {
              VV.classList.remove(On)
            }
          }()), OX.push((() => {
            ZV.dispose(), jV.dispose()
          })), TV.start(wV), OX.push((() => {
            TV.dispose(), LX.dispose(), zV.dispose()
          }))
        },
        onClose: () => {
          (0, sp.x)([]), Bp = null, Dp = new Set, dn = null, (0, sp.u)(new Map), Nn.clear();
          for (const VV of OX) VV();
          lV.dispose(), gX.dispose(), EV.dispose(), FV.dispose(), jX.dispose(), ZX.dispose(wV), QV.dispose(wV), oV.dispose(wV), AV.dispose(wV), mV.dispose(wV), HV.dispose(), VX.dispose(), BV.dispose(), hV.dispose(), JV.dispose(), MV.dispose(), bX.dispose(), kX.dispose(), TX.dispose(), tX.dispose(wV), pX.dispose(wV), PX.dispose(), wX.dispose()
        },
        onAfterRender: (VV, XV) => {
          var PV, tV, pV;
          try {
            TV.onAfterRender(XV)
          } catch (jV) {
            console.error("Error drawing BAF2 belt items", jV)
          }
          try {
            LX.onAfterRender(wV, fV)
          } catch (jV) {
            console.error("Error drawing BAF2 jet flames", jV)
          }
          WX || (WX = !0, nV.send("baf2ClientReady", null));
          const IV = wV.getPositionView(fV);
          kV.onAfterRender(XV, IV, bV), iV.onAfterRender(XV, IV, bV, LV), ZV.run(bV), jX.onAfterRender(wV, IV), ZX.onAfterRender(wV, IV), zV.onAfterRender(wV, IV), QV.onAfterRender(wV, IV), oV.onAfterRender(wV, fV, IV), AV.onAfterRender(wV, fV, IV), mV.onAfterRender(wV, fV), VX.onAfterRender(wV, IV), lV.onPlayerY(IV[1]), tX.onAfterRender(wV), pX.onAfterRender(wV, fV, IV);
          const gV = wV.getTargetedBlock();
          gX.onAfterRender(wV, fV, null !== (PV = null === gV || void 0 === gV ? void 0 : gV.zVV) && void 0 !== PV ? PV : 0, null !== (tV = null === gV || void 0 === gV ? void 0 : gV.position) && void 0 !== tV ? tV : null), wX.onAfterRender(wV, XV), WV.onMining(function(VV, XV) {
            var PV, tV;
            const pV = VV.getMiningBlock();
            if (!pV) return null;
            const fV = (0, KV.f)(VV.getBlockId(pV[0], pV[1], pV[2])),
              IV = null !== (PV = null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null,
              SV = VV.getItemStat(XV, fV.split("|")[0], "harvestLevel");
            return {
              block: fV,
              x: pV[0],
              y: pV[1],
              z: pV[2],
              Zg: IV,
              level: SV
            }
          }(wV, fV), wV.isMining(), performance.now()), "dropMap" === (null === (pV = SV.get()) || void 0 === pV ? void 0 : pV.kind) && Et(IV[1]) && KX()
        },
        onPlayerChangeBlock: (VV, XV, PV, tV, pV, IV) => {
          VV === fV && function(VV, XV, PV, tV, pV, fV, IV) {
            const SV = bn(fV, IV, VV.isPlayerCrouching(XV));
            if (null === SV) return;
            if (VV.Rw(PV, tV, pV, SV), !VV.getClientOption(XV, "canPickUpItems")) return;
            const gV = yX[SV.split("|")[0]];
            var jV, ZV, cV;
            void 0 !== gV && (jV = VV.getInventoryItems(), ZV = gV, cV = Gk.e.maxItemStackSize, VV.getInventoryFreeSlotCount(XV) > 0 || jV.some((VV => null !== VV && VV.name === ZV && null !== VV.amount && VV.amount < cV))) && VV.playSound(XV, (0, Dn.g)("pickUp"), .5, 1)
          }(wV, VV, XV, PV, tV, pV, IV)
        },
        onPlayerAltAction: (VV, XV, PV, tV, pV) => {
          var IV, SV;
          if (!wV.getClientOption(fV, "canPickUpItems")) return;
          const gV = null !== (IV = null === (SV = wV.HtV(fV)) || void 0 === SV ? void 0 : SV.name) && void 0 !== IV ? IV : null,
            jV = function(VV, XV) {
              const PV = VV.split("|")[0];
              return CV(PV) && XV !== Rt && "Sky Pack" !== XV ? PV : null
            }(pV, gV);
          if (null !== jV) return void(eX.tap(jV, performance.now()) && Wn(wV, fV, jV, lV));
          if (!rt(gV)) return;
          const ZV = sX.isNewPress(performance.now()),
            cV = function(VV, XV, PV) {
              return !rt(XV) || PV ? null : Qt(VV)
            }(pV, gV, wV.isPlayerCrouching(fV));
          null !== cV && ZV && wV.Rw(XV, PV, tV, cV)
        },
        onPlayerAttemptAltAction: (VV, XV, PV, tV, pV) => {
          if (function(VV, XV, PV, tV, pV) {
              "Workbench" === tV.split("|")[0] && VV.getClientOption(PV, "canCraft") && (Kn.open("Workbench", pV.get(), rn(VV)), XV.send("baf2WorkbenchOpened", null))
            }(wV, nV, fV, pV, lV), vn(wV, fV, pV)) return "preventAction";
          rV.onAltAction(wV, fV, pV)
        },
        onReceivedMessageFromServer: (VV, XV) => {
          if ("baf2MachineStatus" === VV) {
            var PV, tV, pV, jV, ZV, cV, bV, LV, eV, sV, YV, CV, OV, KV, rV, WV;
            const VV = XV,
              fV = VV.baf2MachineTaught;
            IV.set(VV.baf2MachinePos, {
              status: VV.baf2MachineStatus,
              power: null !== (PV = VV.baf2MachinePower) && void 0 !== PV ? PV : null,
              opLeftMs: null !== (tV = VV.baf2MachineOpLeftMs) && void 0 !== tV ? tV : null,
              dug: VV.baf2MachineYield ? {
                item: VV.baf2MachineYield,
                name: UV([VV.baf2MachineYield])[VV.baf2MachineYield]
              } : null,
              powerCap: null !== (pV = VV.baf2MachinePowerCap) && void 0 !== pV ? pV : null,
              powerRates: null !== (jV = VV.baf2MachinePowerRates) && void 0 !== jV ? jV : null,
              coupled: !0 === VV.baf2MachineCoupled,
              couplerLevel: null !== (ZV = VV.baf2MachineCoupler) && void 0 !== ZV ? ZV : 1,
              taught: fV,
              taughtName: fV ? UV([fV])[fV] : null,
              tier: null !== (cV = VV.baf2MachineTier) && void 0 !== cV ? cV : null,
              input: null !== (bV = VV.baf2MachineInput) && void 0 !== bV ? bV : null,
              inertCoupler: null !== (LV = VV.baf2MachineInertCoupler) && void 0 !== LV ? LV : null,
              inputShort: null !== (eV = VV.baf2MachineInputShort) && void 0 !== eV ? eV : null,
              field: null !== (sV = VV.baf2MachineField) && void 0 !== sV ? sV : null,
              noSeeds: !0 === VV.baf2MachineNoSeeds,
              fuelFed: !0 === VV.baf2MachineFuelFed,
              fuelFeeds: !0 === VV.baf2MachineFuelFeeds,
              coreFull: !0 === VV.baf2MachineCoreFull,
              waterUnpowered: !0 === VV.baf2MachineWaterUnpowered,
              powerShort: !0 === VV.baf2MachinePowerShort,
              powerWait: !0 === VV.baf2MachinePowerWait,
              reactorPowered: !0 === VV.baf2MachineReactorPowered,
              fuelLeftMs: null !== (YV = VV.baf2MachineFuelLeftMs) && void 0 !== YV ? YV : null,
              burning: null !== (CV = VV.baf2MachineBurning) && void 0 !== CV ? CV : null,
              fuelKeep: null !== (OV = VV.baf2MachineFuelKeep) && void 0 !== OV ? OV : null,
              water: null !== (KV = VV.baf2MachineWater) && void 0 !== KV ? KV : null,
              farm: null !== (rV = VV.baf2MachineFarm) && void 0 !== rV ? rV : null,
              cryo: null !== (WV = VV.baf2MachineCryo) && void 0 !== WV ? WV : null
            })
          } else if ("baf2StationOpen" === VV) {
            const VV = XV.baf2Station;
            eX.consumeServerOpen(VV, performance.now()) || Wn(wV, fV, VV, lV)
          } else if ("baf2Power" === VV) {
            const VV = XV;
            uV.set(VV), VV.baf2PowerOpen && (FX({
              kind: "power"
            }), (0, pp.G)())
          } else if (VV === fX.v) {
            const VV = XV;
            DV.set(VV), VV.baf2WaterOpen && (FX({
              kind: "water"
            }), (0, pp.G)())
          } else if ("baf2RxPlans" === VV) {
            var dV, aV, zV;
            const VV = XV;
            BV.Gw(VV);
            const PV = new Set(VV.baf2RxPlanList.map((VV => {
              let [XV, PV, tV] = VV;
              return `${XV},${PV},${tV}`
            })));
            MV.retain(PV);
            const tV = null === (dV = SV.get()) || void 0 === dV ? void 0 : dV.kind,
              pV = "reactor" === tV ? null === (aV = hV.get()) || void 0 === aV ? void 0 : aV.status.baf2RxAt : "battery" === tV ? null === (zV = JV.get()) || void 0 === zV ? void 0 : zV.status.baf2BatAt : void 0;
            pV && rX.has(pV.join(",")) && !PV.has(pV.join(",")) && KX(), rX = PV
          } else if ("baf2RxStatus" === VV) {
            const VV = XV;
            hV.set(VV), VV.baf2RxOpen && (FX({
              kind: "reactor"
            }), (0, pp.G)())
          } else if ("baf2BatStatus" === VV) {
            const VV = XV;
            JV.set(VV), VV.baf2BatOpen && (FX({
              kind: "battery"
            }), (0, pp.G)())
          } else if ("baf2RxAlarm" === VV) MV.Gw(XV);
          else if ("baf2Bomb" === VV) HV.Gw(XV, wV.getPositionView(fV));
          else if ("baf2Fallout" === VV) VX.Gw(XV);
          else if ("baf2ColBeams" === VV) PX.onBeams(XV);
          else if ("baf2ColStatus" === VV) {
            const VV = XV;
            var QV, oV;
            if (PX.onStatus(VV), VV.baf2ColOpen) PX.onOpen(null !== (QV = null === (oV = wV.HtV(fV)) || void 0 === oV ? void 0 : oV.name) && void 0 !== QV ? QV : null), FX({
              kind: "collider"
            }), (0, pp.G)()
          } else if ("baf2Terminal" === VV) {
            const VV = XV;
            var qV;
            if (vV.apply(VV)) VV.baf2TermReset && (FX({
              kind: "terminal"
            }), (0, pp.G)());
            else "terminal" === (null === (qV = SV.get()) || void 0 === qV ? void 0 : qV.kind) && (SV.set(null), (0, pp.n)())
          } else if ("baf2Core" === VV) {
            var GV;
            const VV = XV;
            if (gV(!0 === VV.baf2CoreNuclear), function(VV, XV) {
                return "core" === (null === VV || void 0 === VV ? void 0 : VV.kind) && XV.baf2CoreTier > VV.core.message.baf2CoreTier
              }(SV.get(), VV)) return void(0, pp.n)();
            if (VV.baf2CoreRefresh && "core" !== (null === (GV = SV.get()) || void 0 === GV ? void 0 : GV.kind)) return;
            FX({
              kind: "core",
              core: Gn(VV, UV)
            }), VV.baf2CoreRefresh || (0, pp.G)()
          } else if ("baf2WrenchUndo" === VV) {
            const {
              baf2WrenchPos: VV,
              baf2WrenchBlock: PV
            } = XV;
            wV.Rw(VV[0], VV[1], VV[2], PV)
          } else if ("baf2Toast" === VV) {
            const VV = XV;
            NV.heard(performance.now(), VV.baf2ToastMs), EV.show(VV)
          } else if ("baf2Area" === VV) FV.arrive(XV, null !== SV.get());
          else if ("baf2Quest" === VV) {
            const VV = XV;
            gV(!0 === VV.baf2QuestNuclear), lV.set(VV, function(VV, XV) {
              var PV, tV, pV, fV, IV;
              const SV = [];
              for (const [, , ZV, , , , , , cV, bV] of VV.baf2QuestSteps) null !== ZV && SV.push(ZV), SV.push(...null !== cV && void 0 !== cV ? cV : [], ...null !== bV && void 0 !== bV ? bV : []);
              VV.baf2QuestReward && SV.push(VV.baf2QuestReward);
              const gV = null === (PV = VV.baf2QuestSide) || void 0 === PV ? void 0 : PV[2][2];
              gV && SV.push(gV), SV.push(...null !== (tV = null === (pV = VV.baf2QuestSide) || void 0 === pV ? void 0 : pV[2][8]) && void 0 !== tV ? tV : [], ...null !== (fV = null === (IV = VV.baf2QuestSide) || void 0 === IV ? void 0 : IV[2][9]) && void 0 !== fV ? fV : []);
              for (const [ZV] of null !== (jV = VV.baf2QuestAlso) && void 0 !== jV ? jV : []) {
                var jV;
                SV.push(ZV)
              }
              return XV(SV)
            }(VV, UV)), zn(VV.baf2QuestTier)
          } else if ("baf2Route" === VV) ! function(VV, XV) {
            let {
              baf2RouteCells: PV,
              baf2RouteInto: tV
            } = XV;
            0 !== PV.length && tV ? VV.setRouteChevrons({
              cells: PV.map(((VV, XV) => {
                const [pV, , fV] = function(VV, XV, PV) {
                  const tV = PV + 1 < VV.length ? VV[PV + 1] : XV;
                  return [tV[0] - VV[PV][0], 0, tV[2] - VV[PV][2]]
                }(PV, tV, XV);
                return {
                  pos: VV,
                  way: [pV, fV]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : VV.setRouteChevrons(null)
          }(wV, XV);
          else if ("baf2QuestBook" === VV) lV.setBook(XV);
          else if ("baf2Stalls" === VV) kV.set(XV.baf2StallCells);
          else if (VV === fP.p) TV.onMoves(XV);
          else if (VV === fP.j) TV.onLines(XV);
          else if ("baf2Labels" === VV) iV.Gw(XV);
          else if ("baf2DropMap" === VV) FX({
            kind: "dropMap",
            dropMap: XV
          }), (0, pp.G)();
          else if ("baf2Islands" === VV) {
            var RV, AV;
            const VV = XV;
            if (nV.syncIslandEdits(VV.baf2IslandsAnswered), !VV.baf2IslandsOpen && "islands" !== (null === (RV = SV.get()) || void 0 === RV ? void 0 : RV.kind)) return;
            if (VV.baf2IslandsOpen) {
              var yV, xV;
              const XV = fp.b.get("openEverythingMenuName"),
                PV = "other" !== (gX = {
                  askedAtMs: YX,
                  reaskedAtMs: UX,
                  nowMs: Date.now(),
                  panel: null !== (yV = null === (xV = SV.get()) || void 0 === xV ? void 0 : xV.kind) && void 0 !== yV ? yV : null,
                  inGameMenu: fp.b.get("openInGameMenuName"),
                  everythingMenu: null === XV ? null : XV === XP.m.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== VV.baf2IslandsFocusInvite
                }).everythingMenu && (!!gX.focusInvite || "islands" === gX.panel && "clientGame" === gX.inGameMenu || !(gX.nowMs - gX.reaskedAtMs < Yp.b) && (gX.nowMs - gX.askedAtMs < Yp.b ? "core" === gX.panel && "clientGame" === gX.inGameMenu && null === gX.everythingMenu : "shop" === gX.everythingMenu || null === gX.inGameMenu));
              if (YX = -1 / 0, UX = -1 / 0, !PV) return void EX()
            }
            const PV = (tX = VV.baf2IslandsOpen, pX = "islands" === (null === (AV = SV.get()) || void 0 === AV ? void 0 : AV.kind), IX = CX, SX = Date.now(), tX && !pX && SX - IX < Yp.b);
            FX({
              kind: "islands",
              islands: VV,
              arrivedAtMs: Date.now(),
              backToCore: jj(SV.get())
            }), PV && (CX = -1 / 0, UX = Date.now(), nV.send(XX, {
              baf2IslandsAction: "open"
            })), VV.baf2IslandsOpen && ("clientGame" !== fp.b.get("openInGameMenuName") && (0, Ip.d)(), (0, pp.G)())
          } else if ("baf2CoopTransfer" === VV) {
            var mV;
            const VV = XV;
            VV.baf2TransferOn ? (FX({
              kind: "transfer",
              transfer: VV,
              arrivedAtMs: Date.now()
            }), (0, pp.G)()) : "transfer" === (null === (mV = SV.get()) || void 0 === mV ? void 0 : mV.kind) && (0, pp.n)()
          } else "baf2IslandLeft" === VV ? (FV.dropHeld(), null !== SV.get() && KX(), "inventory" === fp.b.get("openInGameMenuName") && (0, Ip.d)()) : "baf2Arc" === VV ? bX.Gw(wV, XV) : "baf2Blade" === VV ? kX.onBlade(wV, XV) : "baf2JetFlame" === VV ? LX.Gw(wV, XV) : "baf2GearPower" === VV && TX.Gw(XV);
          var tX, pX, IX, SX, gX
        }
      };
      return dX
    }
  },
  41423: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => SV
    });
    var tV = PV(411),
      pV = PV(36454),
      fV = PV(5095);

    function IV(VV) {
      const XV = (0, fV.d)(VV);
      return (0, tV.fc)(VV, void 0 === XV ? void 0 : (0, pV.displayNameOf)(XV))
    }

    function SV(VV, XV) {
      return VV(IV(XV))
    }
  },
  41459: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = new Set,
        pV = new ResizeObserver(PV),
        fV = () => {
          const XV = new Set(document.querySelectorAll(VV));
          let fV = !1;
          for (const VV of tV) XV.has(VV) || (pV.unobserve(VV), tV.delete(VV), fV = !0);
          for (const VV of XV) tV.has(VV) || (pV.observe(VV), IV.observe(VV, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), tV.add(VV));
          fV && PV()
        },
        IV = new MutationObserver((XV => {
          XV.some((VV => "attributes" === VV.type)) && PV(), XV.some((XV => function(VV, XV, PV) {
            if ("childList" !== VV.type) return !1;
            for (const tV of VV.addedNodes)
              if (tV instanceof Element && (tV.matches(XV) || tV.querySelector(XV))) return !0;
            for (const tV of VV.removedNodes)
              if (tV instanceof Element)
                for (const VV of PV)
                  if (tV.contains(VV)) return !0;
            return !1
          }(XV, VV, tV))) && fV()
        }));
      IV.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const SV of XV) pV.observe(SV);
      return window.addEventListener("resize", PV), fV(), PV(), () => {
        pV.disconnect(), IV.disconnect(), window.removeEventListener("resize", PV)
      }
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  41444: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(41440);
    const pV = 5,
      fV = [0, 0, 0],
      IV = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function SV(VV, XV, PV, SV, gV, jV) {
      let [ZV, cV, bV] = SV;
      const kV = (ZV + .5 - PV[0]) ** 2 + (cV - PV[1]) ** 2 + (bV + .5 - PV[2]) ** 2;
      let LV = null;
      kV <= jV ** 2 && (fV[0] = ZV + .5, fV[1] = cV + gV, fV[2] = bV + .5, LV = XV.projectWorldPosToViewport(fV));
      const TV = null !== LV && LV.x > -pV && LV.x < 100 + pV && LV.y > -pV && LV.y < 100 + pV;
      return (0, tV.f)(VV, !TV), TV ? (IV.x = LV.x, IV.y = LV.y, IV.distSq = kV, IV) : null
    }
  },
  41432: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => SV,
      i: () => IV
    });
    var tV = PV(894);
    const pV = "(max-height: 420px), (max-width: 650px)";

    function fV() {
      return (0, tV.b)(pV)
    }

    function IV(VV) {
      return (0, tV.i)(pV, VV)
    }

    function SV() {
      return (0, tV.e)(pV)
    }
  },
  41440: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => fV
    });
    const tV = new WeakMap;

    function pV(VV) {
      let XV = tV.get(VV);
      return XV || (XV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, tV.set(VV, XV)), XV
    }

    function fV(VV, XV) {
      const PV = pV(VV);
      PV.hidden !== XV && (PV.hidden = XV, VV.hidden = XV)
    }

    function IV(VV, XV, PV) {
      const tV = pV(VV);
      tV.x === XV && tV.y === PV || (tV.x = XV, tV.y = PV, VV.style.translate = `${XV}vw ${PV}vh`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);