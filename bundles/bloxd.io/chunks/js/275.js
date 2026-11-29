export const id = 275;
export const ids = [275];
export const modules = {
  40032: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(40039);
    const aX = [0, 0, 0];
    class nX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX;
        this.pool = XX, this.origin = RX, this.count = 0, this.free = []
      }
      take() {
        var XX;
        const RX = null !== (XX = this.free.pop()) && void 0 !== XX ? XX : this.count++;
        return RX >= this.pool.dh && this.pool.grow(Math.max(2 * this.pool.dh, RX + 1)), this.hide(RX), RX
      }
      release(XX) {
        this.hide(XX), this.free.push(XX)
      }
      write(XX, RX, CX, aX) {
        const {
          records: nX
        } = this.pool, {
          origin: AX
        } = this, oX = XX * fX.e;
        nX[oX] = RX - AX[0], nX[oX + 1] = CX - AX[1], nX[oX + 2] = aX - AX[2], nX[oX + fX.i] = 0, this.pool.markDirty(XX)
      }
      hide(XX) {
        this.pool.records[XX * fX.e + fX.i] = 1, this.pool.markDirty(XX)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class AX {
      constructor(XX, RX, CX) {
        this.api = XX, this.model = RX, this.initialCapacity = CX, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(XX) {
        let RX = this.kinds.get(XX);
        if (void 0 === RX) {
          const CX = this.api.createInstancePool({
            ...this.model,
            item: XX
          }, this.initialCapacity);
          null === CX || void 0 === CX || CX.setOrigin(this.origin[0], this.origin[1], this.origin[2]), RX = CX && new nX(CX, this.origin), this.kinds.set(XX, RX)
        }
        return RX
      }
      follow(XX) {
        const {
          origin: RX
        } = this;
        if (Math.abs(XX[0] - RX[0]) <= 512 && Math.abs(XX[1] - RX[1]) <= 512 && Math.abs(XX[2] - RX[2]) <= 512) return !1;
        RX[0] = Math.floor(XX[0]), RX[1] = Math.floor(XX[1]), RX[2] = Math.floor(XX[2]);
        for (const CX of this.kinds.values()) null === CX || void 0 === CX || CX.pool.setOrigin(RX[0], RX[1], RX[2]);
        return !0
      }
      commit() {
        for (const XX of this.kinds.values()) null === XX || void 0 === XX || XX.commit()
      }
      dispose() {
        for (const XX of this.kinds.values()) null === XX || void 0 === XX || XX.dispose();
        this.kinds.clear()
      }
    }
  },
  40050: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => oX,
      i: () => iX
    });
    const fX = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aX = [0, 1, 2, 0, 2, 3],
      nX = [4, 5];

    function AX(XX, RX, CX, fX, aX) {
      for (let AX = 0; AX < 6; AX++) nX.includes(AX) === aX && LX(XX, RX, CX, fX, AX)
    }

    function oX(XX, RX, CX, fX) {
      for (let aX = 0; aX < 6; aX++) LX(XX, RX, CX, fX, aX)
    }

    function iX(XX, RX, CX, nX, AX) {
      for (let oX = 0; oX < 6; oX++)
        for (const iX of [0, 1]) {
          const [LX, cX, dX] = [iX + 2, iX + 1, (iX + 3) % 4], hX = XX.length / 3;
          for (const [RX, aX] of [
              [iX, cX],
              [LX, cX],
              [LX, dX],
              [iX, dX]
            ])
            for (let iX = 0; iX < 3; iX++) {
              const LX = fX[3 * (4 * oX + RX) + iX],
                cX = fX[3 * (4 * oX + aX) + iX];
              XX.push((LX + (cX - LX) * AX) * nX / 2 + CX[iX])
            }
          for (const XX of aX) RX.push(hX + XX)
        }
    }

    function LX(XX, RX, CX, nX, AX) {
      let [oX, iX, LX] = CX, [cX, dX, hX] = nX;
      const PX = XX.length / 3;
      for (let aX = 4 * AX; aX < 4 * AX + 4; aX++) XX.push(fX[3 * aX] * cX / 2 + oX, fX[3 * aX + 1] * dX / 2 + iX, fX[3 * aX + 2] * hX / 2 + LX);
      for (const fX of aX) RX.push(PX + fX)
    }
  },
  40001: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => eQ
    });
    var fX = CX(58);
    const aX = [{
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
      nX = 10;
    let AX = !0;

    function oX() {
      return AX
    }

    function iX(XX) {
      AX = XX
    }
    const LX = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function cX() {
      return AX ? aX.length : nX
    }

    function dX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = aX[XX - 1]) || void 0 === CX ? void 0 : CX.reactorTier) && void 0 !== RX ? RX : 0
    }

    function hX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dX(XX) > 0;
      return CX && !AX ? "hidden" : XX <= RX ? "open" : CX ? RX < 5 ? "hidden" : RX < nX ? "teaser" : "locked" : "locked"
    }

    function PX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: fX,
        n: aX
      } = eX(XX);
      return {
        key: RX[fX],
        params: {
          [fX]: CX ? String(aX) : aX
        }
      }
    }
    const GX = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function NX(XX, RX) {
      return dX(XX) > 0 && RX < nX
    }

    function eX(XX) {
      const RX = dX(XX);
      if (RX > 0) return {
        kind: "atomic",
        n: RX,
        short: `A${RX}`
      };
      const CX = function(XX) {
        return XX >= 6 && XX <= 10 ? XX - 6 + 1 : 0
      }(XX);
      return CX > 0 ? {
        kind: "stage",
        n: CX,
        short: `S${CX}`
      } : {
        kind: "tier",
        n: XX,
        short: String(XX)
      }
    }

    function bX(XX) {
      return aX[Math.max(1, Math.min(XX, aX.length)) - 1]
    }

    function QX(XX, RX) {
      return XX < RX ? function(XX) {
        var RX;
        return null !== (RX = aX[XX]) && void 0 !== RX ? RX : null
      }(XX) : null
    }
    const TX = "baf2coresubmit",
      uX = "baf2corebankpause",
      jX = "baf2coredeposit",
      SX = "baf2corechargepause";

    function zX(XX) {
      var RX;
      return null !== (RX = XX.baf2CoreOpen) && void 0 !== RX ? RX : nX
    }
    const WX = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function ZX(XX) {
      return WX.includes(XX)
    }
    const JX = (XX, RX) => RX.map((RX => [RX, [XX]])),
      pX = Object.fromEntries([...JX("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...JX("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...JX("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...JX("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...JX("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...JX("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...JX("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...JX("Parts Bench", ["Focus Lens"]), ...JX("Machine Bench", ["Laser", "Collider"]), ...JX("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...JX("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...JX("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...JX("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...JX("Tool Bench", ["Mob Cage"]), ...JX("Tool Bench", ["Pocket Terminal"]), ...JX("Tool Bench", ["Comet Beacon"]), ...JX("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function BX(XX) {
      var RX;
      return null !== (RX = pX[XX]) && void 0 !== RX ? RX : ["Workbench"]
    }

    function VX(XX) {
      return BX(XX)[0]
    }
    aX.slice(1).map(((XX, RX) => `Core Tier ${RX+2}`));
    var MX = CX(5691);
    const UX = ["on", "hud", "off"];

    function FX(XX) {
      return "on" === XX
    }
    var xX = CX(395);
    const yX = "Mob Farm",
      kX = {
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
      mX = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      vX = {
        1: 20,
        2: 60,
        3: 120
      },
      KX = "baf2farmvoid",
      qX = "Caged ",
      lX = " Spawner Block";

    function YX(XX) {
      return `lifeform:${(0,xX.df)(XX)}`
    }

    function DX(XX) {
      if (!XX) return null;
      if (XX.startsWith(qX)) {
        const RX = XX.slice(6);
        return mX.includes(RX) ? RX : null
      }
      if (XX.endsWith(lX)) {
        const RX = XX.slice(0, -14);
        return void 0 !== kX[RX] ? RX : null
      }
      return null
    }

    function IX(XX) {
      return !0 === XX.mobFarm
    }

    function wX(XX, RX) {
      return vX[kX[RX]] * XX.opMs / 1e3
    }
    const HX = new Map;
    const sX = "baf2islands",
      OX = "baf2islandnew";

    function gX(XX) {
      const RX = aX.findIndex((RX => RX.unlocks.includes(XX)));
      return RX < 0 ? 1 : RX + 1
    }

    function EX(XX) {
      return Math.floor(XX).toLocaleString("en-US")
    }
    var tX = CX(39930);
    const rX = "baf2terminaltake",
      XR = "baf2terminalput",
      RR = ["one", "stack", "fill"];

    function CR(XX, RX, CX) {
      return `${rX} ${XX} ${RX} ${CX}`
    }

    function fR(XX, RX, CX) {
      return `${XR} ${XX} ${RX} ${CX}`
    }

    function aR(XX) {
      return `${XR} ${XX}`
    }
    const nR = [
      [`${rX} `, "take"],
      [`${XR} `, "put"]
    ];

    function AR(XX) {
      const RX = nR.find((RX => {
        let [CX] = RX;
        return XX.startsWith(CX)
      }));
      if (!RX) return null;
      const [CX, fX] = RX, [aX, nX, ...AX] = XX.slice(CX.length).trim().split(" "), oX = Number(aX);
      if (!Number.isSafeInteger(oX) || oX <= 0) return null;
      if ("put" === fX && void 0 === nX) return {
        kind: "putAll",
        seq: oX
      };
      const iX = function(XX) {
        if (RR.includes(XX)) return XX;
        const RX = Number(XX);
        return /^\d+$/.test(XX) && Number.isSafeInteger(RX) && RX > 0 ? RX : null
      }(null !== nX && void 0 !== nX ? nX : "");
      return null === iX || 0 === AX.length ? null : {
        kind: fX,
        seq: oX,
        mode: iX,
        item: AX.join(" ")
      }
    }

    function oR(XX, RX) {
      const CX = "number" === typeof XX ? XX : "one" === XX ? 1 : "stack" === XX ? 99 : RX;
      return Math.min(RX, CX)
    }

    function iR(XX, RX) {
      const CX = XX => "number" === typeof XX ? XX : "one" === XX ? 1 : 99;
      return "fill" === XX || "fill" === RX ? "fill" : CX(XX) + CX(RX)
    }

    function LR(XX, RX) {
      const CX = AR(XX),
        fX = AR(RX),
        aX = CX && fX ? function(XX, RX) {
          return "take" === XX.kind || "take" === RX.kind ? "take" === XX.kind && "take" === RX.kind && XX.item === RX.item ? {
            ...RX,
            mode: iR(XX.mode, RX.mode)
          } : null : "putAll" === XX.kind || "putAll" === RX.kind ? {
            kind: "putAll",
            seq: RX.seq
          } : XX.item === RX.item ? {
            ...RX,
            mode: iR(XX.mode, RX.mode)
          } : null
        }(CX, fX) : null;
      return aX ? "putAll" === (nX = aX).kind ? aR(nX.seq) : "put" === nX.kind ? fR(nX.seq, nX.mode, nX.item) : CR(nX.seq, nX.mode, nX.item) : null;
      var nX
    }
    const cR = "baf2rx";

    function dR(XX, RX) {
      for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
      return [cR, XX[0], XX[1], XX[2], RX, ...fX].join(" ")
    }
    const hR = 2,
      PR = 4,
      GR = 8,
      NR = 16,
      eR = 32,
      bR = 64,
      QR = 128,
      TR = 256,
      uR = 512,
      jR = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      SR = [{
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
    const zR = "Biomass",
      WR = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function ZR(XX) {
      return {
        input: zR,
        inputAmount: 1,
        output: XX,
        outputAmount: 1
      }
    }
    const JR = "baf2synth",
      pR = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      BR = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      VR = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      MR = function(XX, RX) {
        return {
          input: XX,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: RX,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      UR = function(XX, RX) {
        return {
          ...MR(XX, RX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      FR = BR.map((XX => UR(XX, "Biomass", 2))),
      xR = {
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
          recipes: [MR("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), MR("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), MR("Raw Gold", "Gold Grit", 2), MR("Messy Stone", "Sand"), MR("Gravel", "Sand"), MR("Raw Voltite", "Voltite Dust", 2), MR("Moonstone", "Moonstone Dust", 4), MR("Wheat Seeds", "Fertiliser"), MR("Raw Uranium", "Uranium Grit", 2), UR("Mossy Messy Stone", "Sand"), ...FR],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MR("Iron Grit", "Iron Bar"), MR("Copper Grit", "Copper Bar"), MR("Gold Grit", "Gold Bar"), MR("Raw Iron", "Iron Bar"), MR("Raw Copper", "Copper Bar"), MR("Raw Gold", "Gold Bar"), MR("Sand", "Glass"), MR("Messy Stone", "Stone"), ...xX.td.map((XX => MR(XX, "Charcoal", 1, 4))), MR("Wheat", "Bread", 1, 2), ...BR.map(((XX, RX) => UR(XX, VR[RX])))],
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
          recipes: [MR("Iron Bar", "Iron Plate"), MR("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MR("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MR("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [MR("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), MR("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), MR("Raw Gold", "Gold Grit", 3), MR("Raw Voltite", "Voltite Dust", 3), MR("Messy Stone", "Sand", 2), MR("Gravel", "Sand", 2), MR("Moonstone", "Moonstone Dust", 6), MR("Raw Uranium", "Uranium Grit", 3), UR("Mossy Messy Stone", "Sand", 2), ...FR],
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
          table: jR
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MR("Coal", "Diamond", 1, 24), MR("Voltite Dust", "Moonstone", 1, 12)],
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
        ...tX.e
      },
      yR = {
        Crusher: [MR("Spent Pellet", "Glow Dust"), MR("Wheat Seeds", "Biomass"), MR("Wheat", "Biomass"), MR("Dead Bush", "Biomass"), MR("Dusk Moss", "Biomass"), MR("Rotten Flesh", "Biomass"), MR("Bone", "Biomass", 2)],
        "Shatter Mill": [MR("Spent Pellet", "Glow Dust"), MR("Wheat Seeds", "Biomass"), MR("Wheat", "Biomass"), MR("Dead Bush", "Biomass"), MR("Dusk Moss", "Biomass"), MR("Rotten Flesh", "Biomass"), MR("Bone", "Biomass", 2), ...xX.td.map((XX => MR(XX, "Biomass")))],
        Smelter: [MR("Biomass", "Fertiliser", 2)],
        Press: [MR("Coal", "Graphite", 1, 4)]
      },
      kR = "Power Coupler",
      mR = "Advanced Coupler",
      vR = "Nova Coupler",
      KR = [{
        item: kR,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: mR,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: vR,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const qR = new Map;

    function lR(XX) {
      var RX, CX;
      return null !== (RX = null !== (CX = XX.fuelSlot) && void 0 !== CX ? CX : XX.couplerSlot) && void 0 !== RX ? RX : null
    }

    function YR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!XX.couplable) throw new Error(`${XX.kind} takes no Power Coupler`);
      let CX = qR.get(XX);
      CX || (CX = [], qR.set(XX, CX));
      let fX = CX[RX];
      if (!fX) {
        var aX;
        const {
          divisor: nX,
          powerPerS: AX
        } = KR[RX - 1], oX = XX.opMs / nX, iX = void 0 !== XX.fluidMade || void 0 !== XX.cryoMade ? XX.powerPerOp : AX * oX / 1e3;
        fX = {
          ...XX,
          fuelSlot: null,
          couplerSlot: null !== (aX = lR(XX)) && void 0 !== aX ? aX : void 0,
          opMs: oX,
          powerPerOp: iX,
          coupled: !0
        }, RX > 1 && (fX = {
          ...fX,
          couplerLevel: RX
        }), CX[RX] = fX
      }
      return fX
    }
    const DR = new Map;
    const IR = new Map;

    function wR(XX, RX) {
      if (null === RX || (CX = RX, !WR.includes(CX))) return XX;
      var CX;
      let fX = IR.get(RX);
      return fX || (fX = {
        ...XX,
        recipes: [ZR(RX)]
      }, IR.set(RX, fX)), fX
    }

    function HR(XX) {
      return !0 === XX.synth
    }
    const sR = (XX, RX, CX, fX) => ({
        output: XX,
        outputAmount: RX,
        tier: CX,
        inputs: fX.map((XX => {
          let [RX, CX] = XX;
          return {
            item: RX,
            amount: CX
          }
        }))
      }),
      OR = Object.fromEntries([sR("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), sR("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), sR("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sR("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), sR("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), sR("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), sR("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), sR("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), sR("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), sR("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), sR("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), sR("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), sR("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), sR("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), sR("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sR("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), sR("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sR("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), sR("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sR("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), sR("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), sR("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), sR("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), sR("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), sR("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), sR("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), sR("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), sR("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), sR("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), sR("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((XX => [XX.output, XX]))),
      gR = new Map;

    function ER(XX, RX) {
      let CX = xR[XX];
      if (RX.atomic && (CX = function(XX) {
          const RX = yR[XX.kind];
          if (!RX) return XX;
          let CX = DR.get(XX.kind);
          if (!CX) {
            const fX = new Set(RX.map((XX => XX.input))),
              aX = XX.recipes.filter((XX => !fX.has(XX.input)));
            CX = {
              ...XX,
              recipes: [...aX, ...RX]
            }, DR.set(XX.kind, CX)
          }
          return CX
        }(CX)), CX.synth) return wR(CX, RX.taught);
      if (RX.coupled && CX.couplable) return YR(CX, RX.level);
      const fX = CX.inputSlots && null !== RX.taught ? OR[RX.taught] : void 0;
      if (!fX) return CX;
      const aX = `${XX}|${fX.output}`;
      let nX = gR.get(aX);
      return nX || (nX = {
        ...CX,
        bench: fX
      }, gR.set(aX, nX)), nX
    }
    const tR = ["Diamond", "Moonstone"];

    function rR(XX) {
      return new Set(XX.flatMap((XX => XX.bonus ? [XX.output, XX.bonus.item] : [XX.output])).filter((XX => !tR.includes(XX))))
    }
    const XC = Object.values(xR).flatMap((XX => XX.recipes));
    rR(XC.filter((XX => !0 !== XX.nuclear))), rR([...XC.filter((XX => !0 === XX.nuclear)), ...Object.values(yR).flat()]);

    function RC(XX) {
      return null === XX.inputSlot && void 0 === XX.inputSlots && void 0 === XX.powerMade && void 0 === XX.fluidMade && !XX.treeCutter && void 0 === XX.table
    }

    function CC(XX) {
      return !0 === XX.treeCutter
    }
    const fC = ["Voltite Cell"];

    function aC(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = XX.fuels) || void 0 === CX ? void 0 : CX.some((XX => fC.includes(XX)))) && void 0 !== RX && RX
    }
    const nC = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(xX.td.map((XX => [XX, 8e3]))),
        ...Object.fromEntries(xX.de.map((XX => [XX, 2e3]))),
        "Voltite Cell": 12e4
      },
      AC = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      oC = {
        "Uranium Deposit": 4e3
      };

    function iC(XX) {
      var RX;
      return null !== (RX = Object.keys(AC).find((RX => AC[RX] === XX))) && void 0 !== RX ? RX : null
    }

    function LC(XX) {
      return pR.includes(XX)
    }

    function cC(XX) {
      return !0 !== XX.nuclear || oX()
    }
    var dC = CX(381);
    var hC = CX(5774),
      PC = CX(5703),
      GC = CX(5776),
      NC = CX(5768);
    const eC = "Reactor Controller",
      bC = "Reactor Port",
      QC = "Battery Cell",
      TC = ["fuel", "water", "waste"],
      uC = {
        fuel: bC,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      jC = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      SC = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      zC = "Reactor Frame",
      WC = "Reactor Glass",
      ZC = {
        edge: [zC],
        cap: [WC, bC],
        wall: [WC, bC],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [eC]
      },
      JC = {
        edge: [QC],
        cap: [QC],
        wall: [QC],
        inside: [QC],
        ctrl: [QC]
      },
      pC = ["edge", "cap", "wall", "inside"],
      BC = ["Reactor Slag"];

    function VC(XX) {
      return BC.includes(MC(XX))
    }

    function MC(XX) {
      const RX = XX.indexOf("|");
      return RX < 0 ? XX : XX.slice(0, RX)
    }

    function UC(XX) {
      return MC(XX) === eC ? "reactor" : null
    }

    function FC(XX) {
      return MC(XX) !== bC ? null : XX.endsWith("|Water") ? "water" : XX.endsWith("|Waste") ? "waste" : "fuel"
    }

    function xC(XX) {
      const RX = FC(XX);
      return null === RX ? null : mC(uC[TC[(TC.indexOf(RX) + 1) % TC.length]], function(XX) {
        return XX.includes(yC)
      }(XX))
    }
    const yC = "|meta|rot1|Formed",
      kC = new Set([zC, WC, bC]);

    function mC(XX, RX) {
      var CX;
      const fX = MC(XX);
      if (!kC.has(fX)) return XX;
      if (fX !== bC) return RX ? fX + yC : fX;
      const aX = null !== (CX = FC(XX)) && void 0 !== CX ? CX : "fuel";
      return RX ? "fuel" === aX ? fX + yC : `${fX}${yC}|${"water"===aX?"Water":"Waste"}` : uC[aX]
    }

    function vC(XX, RX) {
      const CX = ff(XX, RX);
      if ("Air" === CX) return !1;
      const fX = "reactor" === XX ? ZC : JC;
      return pC.some((XX => fX[XX].includes(CX))) || "reactor" === XX && BC.includes(CX)
    }

    function KC(XX) {
      return SC[XX]
    }

    function qC(XX) {
      var RX;
      return null !== (RX = jC[XX]) && void 0 !== RX ? RX : jC[1]
    }

    function lC(XX) {
      const [RX, , CX] = qC(XX);
      return [CX, 0, -RX]
    }

    function YC(XX, RX, CX, fX, aX, nX) {
      return {
        ctrl: [XX[0], XX[1], XX[2]],
        rot: jC[RX] ? RX : 1,
        w: CX,
        h: fX,
        d: aX,
        cu: nX[0],
        cv: nX[1]
      }
    }

    function DC(XX, RX) {
      return "reactor" === XX ? [Math.floor((RX - 1) / 2), 0] : [0, 0]
    }

    function IC(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XX.rot;
      if (CX === XX.w && fX === XX.h && aX === XX.d && nX === XX.rot) return XX;
      const [AX] = DC(RX, XX.w);
      if (XX.cu === AX && XX.cv <= 1) return YC(XX.ctrl, nX, CX, fX, aX, DC(RX, CX));
      const oX = (XX, RX) => Math.max(1, Math.min(RX, XX));
      return YC(XX.ctrl, nX, CX, fX, aX, [oX(XX.cu, CX - 2), 0 === XX.cv ? 0 : oX(XX.cv, fX - 2)])
    }
    const wC = 11,
      HC = 2 * wC + 1;
    new Uint8Array(HC * HC * HC);

    function sC(XX) {
      return XX.w * XX.h * XX.d
    }

    function OC(XX) {
      const RX = lC(XX.rot);
      return [XX.ctrl[0] - RX[0] * XX.cu, XX.ctrl[1] - XX.cv, XX.ctrl[2] - RX[2] * XX.cu]
    }

    function gC(XX) {
      return XX.cv * XX.d * XX.w + XX.cu
    }

    function EC(XX, RX) {
      const CX = RX % XX.w,
        fX = Math.floor(RX / XX.w) % XX.d;
      return [CX, Math.floor(RX / (XX.w * XX.d)), fX]
    }

    function tC(XX, RX) {
      const [CX, fX, aX] = EC(XX, RX), nX = OC(XX), AX = qC(XX.rot), oX = lC(XX.rot);
      return [nX[0] + oX[0] * CX - AX[0] * aX, nX[1] + fX, nX[2] + oX[2] * CX - AX[2] * aX]
    }

    function rC(XX, RX) {
      const CX = OC(XX),
        fX = qC(XX.rot),
        aX = lC(XX.rot),
        nX = RX[0] - CX[0],
        AX = RX[2] - CX[2],
        oX = nX * aX[0] + AX * aX[2],
        iX = -(nX * fX[0] + AX * fX[2]),
        LX = RX[1] - CX[1];
      return oX < 0 || oX >= XX.w || LX < 0 || LX >= XX.h || iX < 0 || iX >= XX.d ? -1 : (LX * XX.d + iX) * XX.w + oX
    }

    function Xf(XX, RX) {
      if (RX === gC(XX)) return "ctrl";
      const [CX, fX, aX] = EC(XX, RX), nX = 0 === fX || fX === XX.h - 1, AX = Number(0 === CX || CX === XX.w - 1) + Number(nX) + Number(0 === aX || aX === XX.d - 1);
      return AX >= 2 ? "edge" : 1 === AX ? nX ? "cap" : "wall" : "inside"
    }

    function Rf(XX, RX) {
      const [CX, fX, aX] = EC(XX, RX);
      return 0 === CX || CX === XX.w - 1 || 0 === fX || fX === XX.h - 1 || 0 === aX || aX === XX.d - 1 ? -1 : ((fX - 1) * (XX.d - 2) + (aX - 1)) * (XX.w - 2) + (CX - 1)
    }

    function Cf(XX, RX) {
      const CX = XX.w - 2,
        fX = XX.d - 2,
        aX = RX % CX + 1,
        nX = Math.floor(RX / CX) % fX + 1;
      return ((Math.floor(RX / (CX * fX)) + 1) * XX.d + nX) * XX.w + aX
    }

    function ff(XX, RX) {
      const CX = MC(RX);
      return "reactor" === XX && CX === eC ? zC : CX
    }

    function af(XX, RX, CX) {
      const fX = "ctrl" === RX ? MC(CX) : ff(XX, CX);
      return ("reactor" === XX ? ZC : JC)[RX].includes(fX) ? "ok" : "Air" === fX ? "missing" : vC(XX, CX) ? "wrong" : "blocked"
    }

    function nf(XX, RX) {
      return "battery" === XX ? QC : "inside" === RX ? null : function(XX, RX) {
        if ("inside" === RX || "ctrl" === RX || "battery" === XX) return null;
        return "edge" === RX ? zC : WC
      }(XX, RX)
    }
    const Af = {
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
      of = "Collider",
      Lf = "Laser",
      df = "Star Alloy",
      hf = "Glow Dust",
      Pf = [of, "_Collider Focus"];

    function Gf(XX) {
      return Pf.indexOf(MC(XX))
    }

    function Nf(XX) {
      return MC(XX) === Lf
    }

    function ef(XX) {
      return [
        [XX[0], XX[1], XX[2]],
        [XX[0], XX[1] + 1, XX[2]]
      ]
    }
    const bf = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Qf(XX, RX, CX) {
      const fX = bf[RX];
      return [XX[0] + fX[0] * CX, XX[1], XX[2] + fX[2] * CX]
    }

    function Tf(XX, RX) {
      if (RX[1] !== XX[1]) return null;
      const CX = RX[0] - XX[0],
        fX = RX[2] - XX[2];
      if (0 !== CX === (0 !== fX)) return null;
      const aX = Math.abs(CX + fX);
      if (aX > Af.LASER_D) return null;
      return {
        dir: fX < 0 ? 0 : CX > 0 ? 1 : fX > 0 ? 2 : 3,
        FA: aX
      }
    }

    function uf(XX, RX, CX) {
      const fX = RX => Math.abs(XX[0] - RX[0]) <= 1 && Math.abs(XX[1] - RX[1]) <= 1;
      return fX(RX) || fX(CX)
    }

    function jf(XX, RX) {
      return function(XX, RX, CX, fX) {
        return [0, 1, 2, 3].map((aX => {
          for (let nX = 1; nX <= Af.LASER_D; nX++) {
            const AX = Qf(XX, aX, nX);
            if (uf([AX[0], AX[2]], RX, CX) || !fX(AX)) return !1
          }
          return !0
        }))
      }(ef(XX)[1], RX.spawnXZ, RX.coreXZ, (XX => XX[1] >= hC.p && XX[1] < hC.p + hC.q && XX[0] >= RX.minXZ[0] && XX[0] <= RX.maxXZ[0] && XX[2] >= RX.minXZ[1] && XX[2] <= RX.maxXZ[1]))
    }
    const Sf = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function zf(XX) {
      return Math.max(48 + 16 * XX, bX(XX).machineAllowance)
    }
    const Wf = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Zf(XX) {
      const RX = XX.split("|")[0];
      return Wf.includes(RX) ? "Solar Panel" : RX === GC.e ? "Fluid Pipe" : Gf(RX) >= 0 ? "Collider" : (CX = RX, Sf.includes(CX) ? RX : null);
      var CX
    }
    const Jf = "buildAFactory2Game:solarPanelDescription";
    const pf = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Bf(XX, RX) {
      var CX;
      return null !== (CX = pf.find((CX => {
        var fX;
        return (null !== (fX = XX.level(CX)) && void 0 !== fX ? fX : 0) >= RX
      }))) && void 0 !== CX ? CX : null
    }
    const Vf = "buildAFactory2Game:";
    let Mf = null;
    const Uf = {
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
      Ff = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      xf = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      yf = {
        "Loot Chest": `${Vf}lookRuinChestName`
      };

    function kf(XX, RX) {
      var CX, fX, aX;
      let nX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX;
      if ("Solar Panel" === Zf(RX)) return {
        name: (0, xX.nf)(XX.displayName("Solar Panel")),
        detail: Jf,
        detailItem: null
      };
      const AX = RX.endsWith(" Ore"),
        iX = (Mf ??= new Set([...Object.keys((0, PC.i)()), ...Object.keys((0, GC.s)())].map((XX => XX.split("|")[0]))), Mf).has(RX),
        LX = AX || iX ? null : function(XX) {
          var RX;
          return XX.endsWith(" Log") && !XX.startsWith("Barkless ") ? "lookLog" : XX.endsWith(" Sapling") ? "lookSapling" : XX.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (RX = Uf[XX]) && void 0 !== RX ? RX : null
        }(RX);
      if (!XX.isBlock(RX) || !AX && !iX && null === LX) return null;
      const cX = null !== (CX = yf[RX]) && void 0 !== CX ? CX : (0, xX.kc)(RX, null !== (fX = XX.displayName(nX)) && void 0 !== fX ? fX : XX.displayName(RX));
      if (null !== LX) return {
        name: cX,
        detail: `${Vf}${LX}`,
        detailItem: null
      };
      const dX = null !== (aX = Ff[RX]) && void 0 !== aX ? aX : oX() ? xf[RX] : void 0;
      if (iX && void 0 !== dX) return {
        name: cX,
        detail: `${Vf}${dX}`,
        detailItem: null
      };
      const hX = AC[RX];
      if (void 0 !== hX) return {
        name: cX,
        detail: `${Vf}lookDeposit`,
        detailItem: (0, xX.kc)(hX, XX.displayName(hX))
      };
      const PX = XX.harvestLevel(RX);
      if (AX && "rock" === XX.harvestType(RX) && 0 !== PX) {
        const RX = Bf(XX, null !== PX && void 0 !== PX ? PX : 0);
        if (RX === pf[0]) return {
          name: cX,
          detail: `${Vf}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== RX) return {
          name: cX,
          detail: `${Vf}lookPickaxe`,
          detailItem: (0, xX.kc)(RX, XX.displayName(RX))
        }
      }
      return {
        name: cX,
        detail: (0, xX.nf)(XX.description(RX)),
        detailItem: null
      }
    }

    function mf(XX) {
      return XX < hC.p - 24
    }
    const vf = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Kf = "Wrench",
      qf = "Nova Wrench";

    function lf(XX) {
      return XX === Kf || XX === qf
    }
    const Yf = [...hC.M, "Belt Lift", "Belt Drop"];
    const Df = ["Belt Lift", "Belt Drop"],
      If = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function wf(XX) {
      return XX.split("|")[0]
    }

    function Hf(XX) {
      const RX = /\|rot(\d)/.exec(XX);
      return RX ? Number(RX[1]) : 1
    }

    function sf(XX) {
      return XX % 4 + 1
    }

    function Of(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === RX && "" === CX ? XX : `${XX}|meta|rot${RX}${CX}`
    }

    function gf(XX) {
      return wf(XX) === hC.z ? (0, hC.S)(XX) ? "gateRight" : "gateLeft" : (0, hC.Z)(XX)
    }

    function Ef(XX) {
      const RX = wf(XX),
        CX = Hf(XX);
      if (hC.M.includes(RX)) return (0, hC.N)(RX, sf(CX), null);
      if (RX === hC.k) return (0, hC.cb)(sf(CX), (0, hC.V)(XX));
      if (RX === hC.D) {
        const fX = If[(0, hC.Z)(XX)];
        return null === fX ? Of(RX, sf(CX)) : Of(RX, CX, hC.H[fX])
      }
      return RX === hC.z ? (0, hC.S)(XX) ? Of(RX, sf(CX)) : Of(RX, CX, hC.n) : NC.e.includes(RX) && !Df.includes(RX) || LC(RX) ? Of(RX, sf(CX)) : null
    }

    function tf(XX) {
      return NC.e.includes(XX) || LC(XX) || null !== Zf(XX)
    }

    function rf(XX) {
      return "Solar Panel" === Zf(XX)
    }
    const Xa = "buildAFactory2Game:",
      Ra = {
        leftFront: `${Xa}lookSplitDetail_leftFront`,
        frontRight: `${Xa}lookSplitDetail_frontRight`,
        gateRight: `${Xa}lookGateDetail_gateRight`
      };

    function Ca(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aX = gf(XX),
        nX = null === aX ? null : `${Xa}${aX.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${aX}`,
        AX = null === aX ? null : null !== (CX = Ra[aX]) && void 0 !== CX ? CX : null;
      if (lf(RX) && fX) {
        const CX = wf(XX);
        return RX === qf && oX() && function(XX) {
          return Yf.includes(wf(XX))
        }(XX) ? {
          mode: nX,
          detail: AX,
          next: `${Xa}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: nX,
          detail: AX,
          next: tf(CX) && !rf(CX) ? `${Xa}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const iX = lf(RX) ? Ef(XX) : null;
      if (null === iX) return {
        mode: nX,
        detail: AX,
        next: null,
        nextState: null
      };
      const LX = gf(iX);
      return null === LX || Hf(iX) !== Hf(XX) ? {
        mode: nX,
        detail: AX,
        next: `${Xa}lookWrenchTurn`,
        nextState: null
      } : {
        mode: nX,
        detail: AX,
        next: `${Xa}lookWrenchNext`,
        nextState: `${Xa}lookWrenchState_${LX}`
      }
    }
    const fa = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const aa = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function na(XX) {
      return [0, 1, 2, 3].map((RX => 0 !== (XX & 1 << RX)))
    }

    function Aa(XX) {
      const RX = [];
      for (let CX = 8; CX + 2 < XX.length; CX += 3) RX.push([XX[CX], XX[CX + 1], XX[CX + 2]]);
      return {
        focus: [XX[0], XX[1], XX[2]],
        lasers: na(XX[3]),
        open: na(XX[4]),
        live: na(XX[5]),
        on: 1 === XX[6],
        state: aa[XX[7]],
        blockers: RX
      }
    }
    const oa = "Arc Caster",
      ia = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      La = (Object.values(ia), "Jet Chestplate"),
      ca = "Nova Jet Chestplate",
      da = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      ha = Object.values(da);

    function Pa(XX, RX, CX) {
      return Math.min(function(XX) {
        return oX() && dX(XX) >= 5 ? 20 : 10
      }(CX), Math.floor(function(XX, RX) {
        return Math.max(0, XX) + (oX() ? Math.max(0, RX) : 0)
      }(XX, RX) / 5))
    }

    function Ga(XX, RX, CX) {
      const fX = Pa(RX, CX, XX),
        aX = dX(XX),
        nX = (aX >= 3 ? 55 : aX >= 1 ? 50 : XX >= 8 ? 45 : 30) + fX,
        AX = Math.max(100 + fX, 2 * nX);
      return {
        arcDamage: nX,
        arcPierce: XX >= 7 ? 2 : 1,
        arcChain: XX >= 10,
        barrierMax: (aX >= 4 ? 100 : aX >= 2 ? 90 : XX >= 9 ? 80 : XX >= 6 ? 60 : 40) + 5 * fX,
        barrierRegenPerS: aX >= 5 ? 20 : XX >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * fX,
        novaShieldRegenPerS: 32,
        bladeDamage: AX,
        bladePunch: Math.round(.5 * AX),
        forgeRank: fX
      }
    }
    const Na = {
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
    var ea = CX(38282),
      ba = CX(3490),
      Qa = CX(3483),
      Ta = CX(23),
      ua = CX(1803),
      ja = CX(1189),
      Sa = CX.n(ja);

    function za(XX) {
      return !0 === XX.field
    }
    const Wa = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Za(XX) {
      return Wa.has(XX) ? `buildAFactory2Game:itemPlural_${(0,xX.df)(XX)}` : null
    }
    var Ja = CX(1275),
      pa = CX(1482),
      Ba = CX(2124),
      Va = CX(2113),
      Ma = CX(1541),
      Ua = CX(38274),
      Fa = CX(27),
      xa = CX(38272);
    const ya = "baf2QuestView",
      ka = "baf2PlayerY",
      ma = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class va {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = XX, this.view = {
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
      set(XX, RX) {
        var CX, fX, aX, nX, AX, oX, iX, LX;
        const cX = JSON.stringify(XX.baf2QuestName) === JSON.stringify(this.view.name),
          dX = new Set(this.view.rows.filter((XX => XX.done)).map((XX => XX.id))),
          hX = new Set(this.view.rows.filter((XX => XX.justFinished)).map((XX => XX.id))),
          PX = XX.baf2QuestSide,
          GX = null !== PX && !0 === XX.baf2QuestSideFocus;
        let NX = !1,
          eX = 0;
        const bX = XX.baf2QuestSteps.map((XX => {
            const RX = Ha(XX, ma.has(XX[0]) ? XX[0] : "" + eX++),
              CX = cX && RX.done && !dX.has(RX.id);
            return RX.justFinished = CX || cX && RX.done && hX.has(RX.id), NX ||= CX, RX
          })),
          QX = wa(bX);
        QX >= 0 && !GX && (bX[QX].current = !0);
        const TX = !cX && null !== XX.baf2QuestName,
          uX = JSON.stringify(PX && [PX[0], PX[1]]),
          jX = uX === JSON.stringify(null !== (CX = null === (fX = this.view.side) || void 0 === fX ? void 0 : fX.name) && void 0 !== CX ? CX : null),
          SX = null !== PX && !this.sidesSeen.has(uX);
        SX && this.sidesSeen.add(uX), this.serverTutorial = null !== (aX = XX.baf2QuestTutorial) && void 0 !== aX ? aX : "on", (null !== (nX = XX.baf2QuestTutorialSeq) && void 0 !== nX ? nX : 0) >= this.pickSeq && this.endPick();
        const zX = !cX || !jX || XX.baf2QuestTier !== this.view.tier;
        this.view = {
          name: XX.baf2QuestName,
          rows: bX,
          reward: XX.baf2QuestReward,
          goal: XX.baf2QuestGoal,
          pulse: this.view.pulse + (NX || TX ? 1 : 0),
          itemNames: RX,
          side: PX && {
            name: [PX[0], PX[1]],
            row: {
              ...Ha(PX[2], "side"),
              current: GX
            },
            goal: null !== (AX = PX[3]) && void 0 !== AX ? AX : null
          },
          sideCameUpAt: SX ? Date.now() : this.view.sideCameUpAt,
          tier: XX.baf2QuestTier,
          core: XX.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (oX = XX.baf2QuestAlso) && void 0 !== oX ? oX : [],
          depth: null !== (iX = XX.baf2QuestDepth) && void 0 !== iX ? iX : null,
          tutorial: null !== (LX = this.pickedTutorial) && void 0 !== LX ? LX : this.serverTutorial,
          tutorialKnown: !0
        }, this.ed(), NX && this.scheduleClear(), zX && this.requestBook()
      }
      setTutorial(XX) {
        return this.endPick(), this.pickedTutorial = XX, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ed()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: XX
        }, this.ed(), this.pickSeq
      }
      onPlayerY(XX) {
        const RX = Math.floor(XX);
        RX !== this.playerY && (this.playerY = RX, this.view.depth && Fa.j.ed(ka, RX))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(XX) {
        this.view = {
          ...this.view,
          chapters: XX.baf2BookChapters
        }, this.ed()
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
            rows: this.view.rows.map((XX => XX.justFinished ? {
              ...XX,
              justFinished: !1
            } : XX))
          }, this.ed()
        }), 2400)
      }
      ed() {
        Fa.j.ed(ya, this.view, !0)
      }
    }

    function Ka(XX, RX) {
      return XX.sideCameUpAt > 0 && RX - XX.sideCameUpAt < 2400
    }

    function qa(XX) {
      return (null === XX.name || la(XX)) && null === XX.side && null !== XX.chapters
    }

    function la(XX) {
      var RX;
      return "quest_forgeOngoing" === (null === (RX = XX.name) || void 0 === RX ? void 0 : RX[0])
    }

    function Ya(XX) {
      return XX.filter((XX => !ma.has(XX.key)))
    }

    function Da(XX) {
      return XX.key.startsWith("stepCraft")
    }

    function Ia(XX, RX) {
      const CX = new Set,
        fX = XX.side ? [...XX.rows, XX.side.row] : XX.rows;
      for (const nX of fX)
        if (!nX.done) {
          !nX.item || RX && !Da(nX) || CX.add(nX.item);
          for (const [XX, RX, fX] of null !== (aX = nX.chips) && void 0 !== aX ? aX : []) {
            var aX;
            RX < fX && CX.add(XX)
          }
        } return CX
    }

    function wa(XX) {
      const RX = XX.findIndex((XX => !XX.done && !XX.away));
      return RX >= 0 ? RX : XX.findIndex((XX => !XX.done))
    }

    function Ha(XX, RX) {
      let [CX, fX, aX, nX, AX, oX, iX, LX, cX, dX] = XX;
      return {
        id: RX,
        key: CX,
        params: fX,
        item: aX,
        amount: nX,
        total: AX,
        done: oX,
        chips: null !== iX && void 0 !== iX ? iX : null,
        current: !1,
        away: !0 === LX,
        madeFor: null !== cX && void 0 !== cX ? cX : [],
        also: null !== dX && void 0 !== dX ? dX : [],
        justFinished: !1
      }
    }
    const sa = "baf2QuestItems",
      Oa = new Set;
    let ga = new Set,
      Ea = null;

    function ta(XX) {
      const RX = FX(XX.tutorial),
        CX = RX ? Ia(XX, !0) : Oa;
      "inventory" === Ta.d.get("openInGameMenuName") ? (Ea = null, (0, xa.t)(CX)) : Ea = CX;
      const fX = RX ? Ia(XX, !1) : Oa;
      (0, Ua.b)(fX, ga) || (ga = fX, Fa.j.ed(sa, ga))
    }

    function ra() {
      return (0, Ma.b)(sa, (() => ga))
    }
    var Xn = CX(40007);
    const Rn = [{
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

    function Cn(XX, RX) {
      return [`Deposit Seed (${XX})`, {
        item: AC[`${XX} Deposit`],
        amount: RX
      }]
    }
    const fn = Object.fromEntries([Cn("Coal", 8), Cn("Iron", 8), Cn("Copper", 8), Cn("Gold", 6), Cn("Voltite", 4), Cn("Uranium", 4)]),
      an = "Relay Coil",
      nn = new Map;

    function An(XX) {
      let RX = nn.get(XX);
      if (!RX) {
        const CX = Math.max(1, XX);
        RX = Rn.filter((XX => {
          var RX;
          return CX >= XX.fromTier && CX <= (null !== (RX = XX.untilTier) && void 0 !== RX ? RX : 1 / 0)
        })).map((XX => XX.later && CX >= XX.later.tier ? {
          ...XX,
          weight: XX.later.weight
        } : XX)), nn.set(XX, RX)
      }
      return RX
    }

    function Ln(XX) {
      return An(XX).some((XX => {
        let {
          item: RX
        } = XX;
        return RX === an
      }))
    }

    function cn(XX) {
      return XX.startsWith("Deposit Seed (")
    }

    function dn(XX, RX) {
      const CX = An(XX);
      return RX ? CX.filter((XX => RX(XX.item))) : CX
    }

    function hn(XX) {
      return XX.reduce(((XX, RX) => XX + RX.weight), 0)
    }

    function Pn(XX, RX) {
      const CX = dn(XX, RX),
        fX = hn(CX);
      return CX.map((XX => ({
        find: XX,
        chance: XX.weight / fX
      })))
    }
    const Gn = 6e4,
      Nn = new Intl.NumberFormat("en-US");

    function en(XX, RX) {
      const CX = XX >= 10 ? Math.round(XX) : Math.round(10 * XX) / 10;
      return 0 === CX ? "0" : `${RX}${Nn.format(CX)}`
    }

    function bn(XX) {
      return XX < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Nn.format(XX) : XX < 1e6 ? `${XX<1e5?Math.floor(XX/100)/10:Math.floor(XX/1e3)}k` : Math.floor(XX / 1e5) / 10 + "M"
    }

    function Qn(XX) {
      return XX < 0 ? "\u2212" + -XX : String(XX)
    }

    function Tn(XX, RX) {
      const CX = Math.max(1, Math.round(RX));
      if (CX < 60) return XX("buildAFactory2Game:durationSeconds", {
        seconds: String(CX)
      });
      const fX = Math.round(CX / 60);
      if (fX < 60) return XX("buildAFactory2Game:durationMinutes", {
        minutes: String(fX)
      });
      const aX = String(Math.floor(fX / 60));
      return fX % 60 === 0 ? XX("buildAFactory2Game:durationWholeHours", {
        hours: aX
      }) : XX("buildAFactory2Game:durationHours", {
        hours: aX,
        minutes: String(fX % 60)
      })
    }
    var un = CX(40016),
      jn = CX(1373);

    function Sn(XX, RX) {
      return null !== XX && XX > RX + 1
    }

    function zn(XX) {
      const RX = 100 * XX;
      return String(RX <= 0 || RX >= 1 ? Math.round(RX) : Math.max(.1, Math.round(10 * RX) / 10))
    }

    function Wn(XX) {
      let {
        item: RX,
        amount: CX
      } = XX;
      return (0, jn.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, jn.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), CX > 1 && (0, jn.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", CX]
        })]
      })
    }

    function Zn(XX) {
      let {
        label: RX,
        names: CX
      } = XX;
      const [aX, nX] = (0, fX.useState)(!1), AX = CX.join(" / ");
      return (0, jn.jsxs)(jn.Fragment, {
        children: [(0, jn.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: AX,
          "aria-expanded": aX,
          onClick: () => {
            nX(!aX)
          },
          children: RX
        }), aX && (0, jn.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: AX
        })]
      })
    }

    function Jn(XX) {
      let {
        tier: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), {
        key: fX,
        params: aX
      } = PX(RX, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), nX = CX(`buildAFactory2Game:${fX}`, aX);
      return (0, jn.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, jn.jsx)(pa.c, {
          name: "lock"
        }), nX]
      })
    }
    const pn = (0, fX.createContext)(null);

    function Bn() {
      const {
        t: XX
      } = (0, Ja.E)(), RX = (0, fX.useContext)(pn);
      return (0, fX.useEffect)((() => null === RX || void 0 === RX ? void 0 : RX()), [RX]), (0, jn.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: XX("buildAFactory2Game:recipeForQuest"),
        "aria-label": XX("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Vn(XX) {
      let {
        title: RX,
        count: CX,
        children: aX,
        startOpen: nX = !0
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), [oX, iX] = (0, fX.useState)((() => nX && !(0, un.e)())), [LX, cX] = (0, fX.useState)(0), dX = (0, fX.useCallback)((() => (cX((XX => XX + 1)), () => {
        cX((XX => XX - 1))
      })), []);
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2Recipes", {
          Open: oX
        }),
        children: [(0, jn.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            iX(!oX)
          },
          "aria-expanded": oX,
          children: [AX("buildAFactory2Game:recipesToggle", {
            title: RX,
            count: String(CX)
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: oX ? "\u25be" : "\u25b8"
          })]
        }), oX && (0, jn.jsxs)(pn.Provider, {
          value: dX,
          children: [(0, jn.jsx)("ul", {
            className: "Baf2RecipeList",
            children: aX
          }), LX > 0 && (0, jn.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, jn.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), AX("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Mn = "buildAFactory2Game:",
      Un = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Fn = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      xn = {
        "Uranium Grit": nX,
        "Raw Uranium": nX
      };

    function yn(XX) {
      var RX;
      return null !== (RX = xn[XX]) && void 0 !== RX ? RX : Math.max(gX(XX), Fn[XX] ? gX(Fn[XX]) : 1, function(XX) {
        const RX = aX.findIndex((RX => RX.cost.some((RX => RX.item === XX))));
        return RX > nX ? RX : 1
      }(XX))
    }

    function kn(XX, RX) {
      return mn(RX) ? yn(RX) : function(XX) {
        if (Un.has(XX)) return 1;
        const RX = aX.findIndex((RX => RX.newDeposits.some((RX => {
          let {
            block: CX
          } = RX;
          return CX === XX
        }))));
        return RX < 0 ? 1 : RX + 1
      }(XX)
    }

    function mn(XX) {
      return XX in xn || dX(yn(XX)) > 0
    }

    function vn(XX, RX) {
      return ER(XX, {
        coupled: !1,
        taught: null,
        atomic: oX() && RX >= 11
      }).recipes
    }

    function Kn(XX, RX) {
      const CX = hX(XX, RX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dX(XX) > 0);
      return "open" === CX || "locked" === CX
    }

    function qn(XX, RX) {
      return XX.map(((XX, CX) => ({
        value: XX,
        idx: CX,
        tier: RX(XX)
      }))).sort(((XX, RX) => XX.tier - RX.tier || XX.idx - RX.idx)).map((XX => {
        let {
          value: RX
        } = XX;
        return RX
      }))
    }

    function Yn(XX, RX, CX) {
      const fX = hX(XX, RX);
      if ("hidden" === fX || "open" === fX) return null;
      if ("teaser" === fX) return {
        tag: {
          translationKey: `${Mn}${CX?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Mn}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const aX = PX(XX, {
          tier: CX ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        nX = PX(XX, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Mn}${aX.key}`,
          params: aX.params
        },
        reason: {
          translationKey: `${Mn}${nX.key}`,
          params: nX.params
        }
      }
    }

    function Dn(XX) {
      return !cn(XX)
    }

    function In(XX) {
      let {
        seconds: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)();
      return (0, jn.jsx)(Vn, {
        title: CX("buildAFactory2Game:recipesCuts", {
          seconds: RX
        }),
        count: 1,
        children: (0, jn.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jn.jsx)(Wn, {
            item: "Maple Sapling",
            amount: 1
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jn.jsx)(Wn, {
            item: "Maple Log",
            amount: 1
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipeName",
            children: CX("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function wn(XX) {
      let {
        fertilised: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)();
      return (0, jn.jsxs)(Vn, {
        title: CX("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, jn.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jn.jsx)(Wn, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jn.jsx)(Wn, {
            item: "Wheat",
            amount: 1
          }), (0, jn.jsx)(Wn, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipeName",
            children: CX("buildAFactory2Game:recipeField")
          })]
        }), (0, jn.jsxs)("li", {
          className: Sa()("Baf2Recipe", {
            InUse: RX
          }),
          children: [(0, jn.jsx)(Wn, {
            item: "Fertiliser",
            amount: 1
          }), (0, jn.jsx)("span", {
            className: "Baf2RecipeName",
            children: CX("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Hn(XX) {
      let {
        tier: RX,
        seconds: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = function(XX) {
        return XX >= 5 ? SR : jR
      }(RX);
      return (0, jn.jsx)(Vn, {
        title: fX("buildAFactory2Game:recipesBringsUp", {
          seconds: CX
        }),
        count: aX.length,
        children: aX.map((XX => {
          let {
            item: RX,
            chance: CX
          } = XX;
          return (0, jn.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jn.jsx)(Wn, {
              item: RX,
              amount: 1
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(fX, RX)
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: fX("buildAFactory2Game:recipeChance", {
                percent: zn(CX)
              })
            })]
          }, RX)
        }))
      })
    }

    function sn(XX) {
      let {
        tier: RX,
        seconds: CX,
        noSeeds: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), nX = ra(), AX = Pn(RX, fX ? Dn : void 0), oX = fX && Pn(RX).length > AX.length, iX = Ln(RX);
      return (0, jn.jsxs)(Vn, {
        title: aX("buildAFactory2Game:recipesRecycles", {
          seconds: CX
        }),
        count: AX.length,
        children: [AX.map((XX => {
          let {
            find: RX,
            chance: CX
          } = XX;
          return (0, jn.jsxs)("li", {
            className: "Baf2Recipe",
            children: [nX.has(RX.item) && (0, jn.jsx)(Bn, {}), (0, jn.jsx)(Wn, {
              item: RX.item,
              amount: RX.amount
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(aX, RX.item)
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aX("buildAFactory2Game:recipeChance", {
                percent: zn(CX)
              })
            })]
          }, RX.item)
        })), oX && (0, jn.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jn.jsx)("span", {
            className: "Baf2RecipeName",
            children: aX("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), iX && (0, jn.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jn.jsx)("span", {
            className: "Baf2RecipeName",
            children: aX("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function On(XX) {
      let {
        tier: RX,
        seconds: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = Object.entries(fn).filter((XX => {
        let [, {
          item: CX
        }] = XX;
        return Kn(yn(CX), RX, mn(CX))
      }));
      return (0, jn.jsx)(Vn, {
        title: fX("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: CX
        }),
        count: aX.length,
        children: aX.map((XX => {
          let [RX, {
            item: CX,
            amount: aX
          }] = XX;
          return (0, jn.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jn.jsx)(Wn, {
              item: RX,
              amount: 1
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jn.jsx)(Wn, {
              item: CX,
              amount: aX
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(fX, CX)
            })]
          }, RX)
        }))
      })
    }

    function gn(XX) {
      let {
        tier: RX,
        seconds: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = ra(), nX = qn(Object.entries(AC).filter((XX => {
        let [CX, fX] = XX;
        return Kn(kn(CX, fX), RX, mn(fX))
      })), (XX => {
        let [RX, CX] = XX;
        return kn(RX, CX)
      }));
      return (0, jn.jsx)(Vn, {
        title: fX("buildAFactory2Game:recipesDigs", {
          seconds: CX
        }),
        count: nX.length,
        children: nX.map((XX => {
          let [CX, nX] = XX;
          const AX = kn(CX, nX),
            oX = AX > RX ? AX : null,
            iX = oC[CX],
            LX = null === oX && aX.has(nX);
          return (0, jn.jsxs)("li", {
            className: Sa()("Baf2Recipe", {
              Locked: null !== oX,
              Far: Sn(oX, RX)
            }),
            children: [LX && (0, jn.jsx)(Bn, {}), (0, jn.jsx)(Wn, {
              item: CX,
              amount: 1
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jn.jsx)(Wn, {
              item: nX,
              amount: 1
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(fX, nX)
            }), void 0 !== iX && (0, jn.jsx)("span", {
              className: "Baf2RecipeMore",
              children: fX("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / iX)
              })
            }), null !== oX && (0, jn.jsx)(Jn, {
              tier: oX
            })]
          }, CX)
        }))
      })
    }

    function En(XX) {
      var RX;
      let {
        def: CX,
        seconds: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)();
      return (0, jn.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jn.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (RX = CX.fuels) && void 0 !== RX ? RX : []).map((XX => (0, jn.jsx)(Wn, {
            item: XX,
            amount: 1
          }, XX))), (0, jn.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jn.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jn.jsx)(pa.c, {
              name: "bolt"
            }), aX("buildAFactory2Game:recipePower", {
              power: EX(CX.powerMade),
              seconds: fX
            })]
          })]
        })
      })
    }

    function tn(XX) {
      let {
        def: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)();
      return (0, jn.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jn.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jn.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jn.jsx)(pa.c, {
              name: "bolt"
            }), CX("buildAFactory2Game:recipeMixer", {
              cryo: en((0, tX.C)(RX, RX.cryoMade), "")
            })]
          })
        })
      })
    }

    function rn(XX) {
      let {
        def: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)();
      return (0, jn.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jn.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jn.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jn.jsx)(pa.c, {
              name: "bolt"
            }), CX("buildAFactory2Game:recipeCondenser", {
              power: en((0, tX.C)(RX, RX.powerPerOp), ""),
              water: en((0, tX.C)(RX, RX.fluidMade), "")
            })]
          })
        })
      })
    }

    function XA(XX) {
      let {
        kind: RX,
        def: CX,
        input: fX,
        tier: aX,
        noSeeds: nX = !1
      } = XX;
      const AX = String(CX.opMs / 1e3);
      return CC(CX) ? (0, jn.jsx)(In, {
        seconds: AX
      }) : CX.field ? (0, jn.jsx)(wn, {
        fertilised: null !== fX
      }) : CX.table ? (0, jn.jsx)(Hn, {
        tier: aX,
        seconds: AX
      }) : CX.recycles ? (0, jn.jsxs)(jn.Fragment, {
        children: [(0, jn.jsx)(sn, {
          tier: aX,
          seconds: AX,
          noSeeds: nX
        }), (0, jn.jsx)(On, {
          tier: aX,
          seconds: AX
        })]
      }) : RC(CX) ? (0, jn.jsx)(gn, {
        tier: aX,
        seconds: AX
      }) : void 0 !== CX.fluidMade ? (0, jn.jsx)(rn, {
        def: CX
      }) : void 0 !== CX.cryoMade ? (0, jn.jsx)(tn, {
        def: CX
      }) : void 0 !== CX.powerMade ? (0, jn.jsx)(En, {
        def: CX,
        seconds: AX
      }) : (0, jn.jsx)(RA, {
        kind: RX,
        input: fX,
        tier: aX,
        seconds: AX
      })
    }

    function RA(XX) {
      let {
        kind: RX,
        input: CX,
        tier: fX,
        seconds: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), AX = ra(), oX = qn(function(XX) {
        const RX = new Map;
        for (const aX of XX) {
          var CX, fX;
          const XX = [aX.output, aX.outputAmount, aX.inputAmount, null === (CX = aX.bonus) || void 0 === CX ? void 0 : CX.item, null === (fX = aX.bonus) || void 0 === fX ? void 0 : fX.chance].join("|"),
            nX = RX.get(XX);
          nX ? nX.inputs.push(aX.input) : RX.set(XX, {
            inputs: [aX.input],
            inputAmount: aX.inputAmount,
            output: aX.output,
            outputAmount: aX.outputAmount,
            bonus: aX.bonus
          })
        }
        return [...RX.values()]
      }(vn(RX, fX).filter(cC)), (XX => yn(XX.output))).filter((XX => Kn(yn(XX.output), fX, mn(XX.output))));
      return (0, jn.jsx)(Vn, {
        title: nX("buildAFactory2Game:recipesEach", {
          seconds: aX
        }),
        count: oX.length,
        children: oX.map((XX => {
          const RX = null !== CX && XX.inputs.includes(CX),
            aX = XX.inputs.length > 3 ? [RX ? CX : XX.inputs[0]] : XX.inputs,
            oX = yn(XX.output) > fX ? yn(XX.output) : null,
            iX = null === oX && AX.has(XX.output);
          return (0, jn.jsxs)("li", {
            className: Sa()("Baf2Recipe", {
              InUse: RX,
              Locked: null !== oX,
              Far: Sn(oX, fX)
            }),
            children: [iX && (0, jn.jsx)(Bn, {}), aX.map(((RX, CX) => (0, jn.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [CX > 0 && (0, jn.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, jn.jsx)(Wn, {
                item: RX,
                amount: XX.inputAmount
              })]
            }, RX))), aX.length < XX.inputs.length && (0, jn.jsx)(Zn, {
              label: nX("buildAFactory2Game:recipeMore", {
                count: String(XX.inputs.length - aX.length)
              }),
              names: XX.inputs.filter((XX => !aX.includes(XX))).map((XX => (0, Xn.g)(nX, XX)))
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jn.jsx)(Wn, {
              item: XX.output,
              amount: XX.outputAmount
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(nX, XX.output)
            }), XX.bonus && (0, jn.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [nX("buildAFactory2Game:recipeBonus", {
                percent: zn(XX.bonus.chance)
              }), (0, jn.jsx)(Wn, {
                item: XX.bonus.item,
                amount: 1
              })]
            }), null !== oX && (0, jn.jsx)(Jn, {
              tier: oX
            })]
          }, `${XX.output}|${XX.inputs[0]}`)
        }))
      })
    }

    function CA(XX) {
      let {
        taught: RX,
        tier: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = ra(), nX = qn(Object.values(OR), (XX => XX.tier)).filter((XX => Kn(XX.tier, CX)));
      return (0, jn.jsx)(Vn, {
        title: fX("buildAFactory2Game:benchCanMake"),
        count: nX.length,
        startOpen: !1,
        children: nX.map((XX => {
          const nX = XX.tier > CX,
            AX = !nX && aX.has(XX.output);
          return (0, jn.jsxs)("li", {
            className: Sa()("Baf2Recipe", {
              InUse: XX.output === RX,
              Locked: nX,
              Far: Sn(nX ? XX.tier : null, CX)
            }),
            children: [AX && (0, jn.jsx)(Bn, {}), (0, jn.jsx)(Wn, {
              item: XX.output,
              amount: XX.outputAmount
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(fX, XX.output)
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), XX.inputs.map((XX => (0, jn.jsx)(Wn, {
              item: XX.item,
              amount: XX.amount
            }, XX.item))), nX && (0, jn.jsx)(Jn, {
              tier: XX.tier
            })]
          }, XX.output)
        }))
      })
    }
    var fA, aA, nA, AA, oA;
    const iA = xR.Generator,
      LA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      cA = 1e3 * (null !== (fA = iA.powerMade) && void 0 !== fA ? fA : 0) / iA.opMs,
      dA = Math.min(...(null !== (aA = iA.fuels) && void 0 !== aA ? aA : []).map((XX => nC[XX]))) / 1e3,
      hA = xR["Volt Engine"],
      PA = 1e3 * (null !== (nA = hA.powerMade) && void 0 !== nA ? nA : 0) / hA.opMs,
      GA = nC[null !== (AA = null === (oA = hA.fuels) || void 0 === oA ? void 0 : oA[0]) && void 0 !== AA ? AA : ""] / 1e3;

    function NA(XX) {
      let {
        item: RX,
        label: CX,
        value: fX,
        note: aX,
        dim: nX
      } = XX;
      return (0, jn.jsxs)("li", {
        className: Sa()("Baf2PowerRow", {
          Dim: nX
        }),
        children: [(0, jn.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), (0, jn.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, jn.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: CX
          }), aX && (0, jn.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: aX
          })]
        }), (0, jn.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: fX
        })]
      })
    }

    function eA(XX, RX, CX, fX) {
      var aX;
      const nX = void 0 === fX ? xR[XX] : function(XX, RX) {
          if (null === RX) return XX;
          let CX = HX.get(RX);
          return CX || (CX = {
            ...XX,
            powerPerOp: wX(XX, RX),
            farmMob: RX
          }, HX.set(RX, CX)), CX
        }(xR[XX], fX),
        AX = RX && nX.couplable ? YR(nX, CX) : nX;
      return 1e3 * (null !== (aX = AX.powerPerOp) && void 0 !== aX ? aX : 0) / AX.opMs
    }

    function bA(XX) {
      var RX, CX, fX, aX, nX, AX, oX, iX;
      let {
        message: LX
      } = XX;
      const {
        t: cX
      } = (0, Ja.E)(), dX = (XX, RX) => cX("buildAFactory2Game:powerPerSecond", {
        rate: en(XX, RX)
      }), [hX, PX] = LX.baf2PowerGenerators, GX = LX.baf2PowerGeneratorFuel, NX = LX.baf2PowerSunPanels, eX = null !== (RX = LX.baf2PowerSunShare) && void 0 !== RX ? RX : 1, bX = LX.baf2PowerVaults, QX = LX.baf2PowerUsers, [TX, uX] = null !== (CX = LX.baf2PowerEngines) && void 0 !== CX ? CX : [0, 0], jX = null !== (fX = LX.baf2PowerEngineCells) && void 0 !== fX ? fX : 0, SX = null !== (aX = LX.baf2PowerPads) && void 0 !== aX ? aX : 0, zX = null !== (nX = LX.baf2PowerCharge) && void 0 !== nX ? nX : 0, [WX, ZX] = null !== (AX = LX.baf2PowerReactors) && void 0 !== AX ? AX : [0, 0], [JX, pX] = null !== (oX = LX.baf2PowerBatteries) && void 0 !== oX ? oX : [0, 0];
      let BX = cX("buildAFactory2Game:powerEngineCells", {
        amount: String(jX)
      });
      jX > 0 && uX > 0 && (BX = cX("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(jX),
        time: Tn(cX, jX * GA / uX)
      }));
      let VX = cX("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(GX)
      });
      GX > 0 && PX > 0 && (VX = cX("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(GX),
        time: Tn(cX, GX * dA / PX)
      }));
      const MX = hX + TX + NX + WX;
      return (0, jn.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, jn.jsxs)("section", {
          children: [(0, jn.jsxs)("h3", {
            children: [cX("buildAFactory2Game:powerMaking"), (0, jn.jsx)("span", {
              children: dX(LX.baf2PowerMadePerS, "+")
            })]
          }), (0, jn.jsxs)("ul", {
            children: [0 === MX && (0, jn.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: cX("buildAFactory2Game:powerNoMakers")
            }), hX > 0 && (0, jn.jsx)(NA, {
              item: "Generator",
              label: `${(0,Xn.g)(cX,"Generator")} \xd7${hX}`,
              note: `${cX("buildAFactory2Game:powerRunning",{amount:String(PX)})} \xb7 ${VX}`,
              value: dX(PX * cA, "+"),
              dim: 0 === PX
            }), TX > 0 && (0, jn.jsx)(NA, {
              item: "Volt Engine",
              label: `${(0,Xn.g)(cX,"Volt Engine")} \xd7${TX}`,
              note: `${cX("buildAFactory2Game:powerRunning",{amount:String(uX)})} \xb7 ${BX}`,
              value: dX(uX * PA, "+"),
              dim: 0 === uX
            }), NX > 0 && (0, jn.jsx)(NA, {
              item: "Solar Panel",
              label: `${(0,Xn.g)(cX,"Solar Panel")} \xd7${NX}`,
              note: cX(eX < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: dX(4 * NX * eX, "+")
            }), WX > 0 && (0, jn.jsx)(NA, {
              item: "Reactor Frame",
              label: `${cX("buildAFactory2Game:powerReactors")} \xd7${WX}`,
              note: cX("buildAFactory2Game:powerRunning", {
                amount: String(ZX)
              }),
              value: dX(null !== (iX = LX.baf2PowerReactorPerS) && void 0 !== iX ? iX : 0, "+"),
              dim: 0 === ZX
            })]
          })]
        }), (0, jn.jsxs)("section", {
          children: [(0, jn.jsxs)("h3", {
            children: [cX("buildAFactory2Game:powerStorage"), (0, jn.jsx)("span", {
              children: EX(LX.baf2PowerCap)
            })]
          }), (bX > 0 || JX > 0) && (0, jn.jsxs)("ul", {
            children: [bX > 0 && (0, jn.jsx)(NA, {
              item: "Charge Vault",
              label: `${(0,Xn.g)(cX,"Charge Vault")} \xd7${bX}`,
              value: `+${EX(8e3*bX)}`
            }), JX > 0 && (0, jn.jsx)(NA, {
              item: "Battery Cell",
              label: `${cX("buildAFactory2Game:powerBatteries")} \xd7${JX}`,
              value: `+${EX(pX)}`
            })]
          })]
        }), (0, jn.jsxs)("section", {
          children: [(0, jn.jsxs)("h3", {
            children: [cX("buildAFactory2Game:powerUsing"), (0, jn.jsx)("span", {
              children: dX(LX.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, jn.jsxs)("ul", {
            children: [0 === QX.length && 0 === SX && 0 === zX && (0, jn.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: cX("buildAFactory2Game:powerNoUsers")
            }), QX.map((XX => {
              let [RX, CX, fX, aX, nX = 1, AX] = XX, oX = CX ? cX(LA[nX - 1], {
                name: (0, Xn.g)(cX, RX)
              }) : (0, Xn.g)(cX, RX);
              return void 0 !== AX && (oX = cX("buildAFactory2Game:powerFarmName", {
                name: oX,
                mob: cX(YX(AX))
              })), (0, jn.jsx)(NA, {
                item: RX,
                label: `${oX} \xd7${fX}`,
                note: cX("buildAFactory2Game:powerRunning", {
                  amount: String(aX)
                }),
                value: aX > 0 ? dX(aX * eA(RX, CX, nX, AX), "\u2212") : cX("buildAFactory2Game:powerIdle"),
                dim: 0 === aX
              }, `${RX}|${CX}|${nX}|${AX}`)
            })), SX > 0 && (0, jn.jsx)(NA, {
              item: "Charging Pad",
              label: `${(0,Xn.g)(cX,"Charging Pad")} \xd7${SX}`,
              value: cX("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), zX > 0 && (0, jn.jsx)(NA, {
              item: "Homestead Core",
              label: cX("buildAFactory2Game:powerCharge"),
              value: dX(zX, "\u2212")
            }), LX.baf2PowerStarved > 0 && (0, jn.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, jn.jsx)(pa.c, {
                name: "triangle-exclamation"
              }), cX("buildAFactory2Game:powerStarved", {
                amount: String(LX.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var QA = CX(5233),
      TA = CX(1590);
    class uA {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(XX) {
        this.message = XX;
        for (const RX of this.listeners) RX()
      }
      get() {
        return this.message
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
    }
    class jA extends uA {}

    function SA(XX, RX) {
      const CX = () => {
          const CX = XX.get();
          if (!CX || !RX) return CX;
          const [fX, aX, nX] = CX.baf2PowerAt;
          return fX === RX[0] && aX === RX[1] && nX === RX[2] ? CX : null
        },
        [aX, nX] = (0, fX.useState)(CX);
      return (0, fX.useEffect)((() => (nX(CX()), XX.subscribe((() => {
        nX(CX())
      })))), [XX, ...null !== RX && void 0 !== RX ? RX : []]), aX
    }

    function zA(XX) {
      return {
        stored: XX.baf2PowerStored,
        cap: XX.baf2PowerCap,
        madePerS: XX.baf2PowerMadePerS,
        usedPerS: XX.baf2PowerUsedPerS
      }
    }

    function WA(XX) {
      let {
        stored: RX,
        cap: CX
      } = XX;
      return (0, jn.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, jn.jsx)("div", {
          style: {
            width: `${Math.min(100,100*RX/Math.max(1,CX))}%`
          }
        })
      })
    }

    function ZA(XX) {
      let {
        figures: RX,
        labelled: CX = !1
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = RX.madePerS - RX.usedPerS, {
        text: nX,
        draining: AX
      } = function(XX, RX) {
        let {
          stored: CX,
          cap: fX,
          madePerS: aX,
          usedPerS: nX
        } = RX;
        const AX = aX - nX;
        return CX >= fX ? {
          text: XX("buildAFactory2Game:powerFull"),
          draining: !1
        } : AX > .05 ? {
          text: XX("buildAFactory2Game:powerFullIn", {
            time: Tn(XX, (fX - CX) / AX)
          }),
          draining: !1
        } : AX < -.05 ? {
          text: XX("buildAFactory2Game:powerEmptyIn", {
            time: Tn(XX, CX / -AX)
          }),
          draining: !0
        } : {
          text: XX("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(fX, RX);
      return (0, jn.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, jn.jsx)(WA, {
          stored: RX.stored,
          cap: RX.cap
        }), (0, jn.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, jn.jsx)("span", {
            children: fX(CX ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: EX(RX.stored),
              cap: EX(RX.cap)
            })
          }), (0, jn.jsxs)("span", {
            className: Sa()("Baf2PowerNet", {
              Draining: AX
            }),
            children: [fX("buildAFactory2Game:powerPerSecond", {
              rate: en(Math.abs(aX), aX < 0 ? "\u2212" : "+")
            }), " \xb7 ", nX]
          })]
        })]
      })
    }

    function JA(XX) {
      let {
        stored: RX,
        cap: CX,
        rates: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)();
      return fX ? (0, jn.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jn.jsx)(ZA, {
          figures: {
            stored: RX,
            cap: CX,
            madePerS: fX[0],
            usedPerS: fX[1]
          },
          labelled: !0
        })
      }) : (0, jn.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jn.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, jn.jsx)(WA, {
            stored: RX,
            cap: CX
          }), (0, jn.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, jn.jsx)("span", {
              children: aX("buildAFactory2Game:powerStoredLabelled", {
                stored: EX(RX),
                cap: EX(CX)
              })
            })
          })]
        })
      })
    }

    function pA(XX) {
      let {
        store: RX,
        close: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = SA(RX);
      return (0, jn.jsx)(QA.b, {
        close: CX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2PowerTitle",
                children: fX("buildAFactory2Game:powerTitle")
              }), (0, jn.jsx)("p", {
                children: fX("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, jn.jsx)(TA.j, {
              onClick: CX
            })]
          }), aX && (0, jn.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, jn.jsx)(ZA, {
              figures: zA(aX)
            }), (0, jn.jsx)(bA, {
              message: aX
            })]
          })]
        })
      })
    }

    function BA(XX) {
      var RX;
      let {
        kind: CX,
        def: aX,
        Ya: nX,
        power: AX,
        stored: oX,
        cap: iX
      } = XX;
      const {
        t: LX
      } = (0, Ja.E)(), cX = SA(AX, nX), [dX, hX] = (0, fX.useState)(!1);
      return (0, jn.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, jn.jsx)(XA, {
          kind: CX,
          def: aX,
          input: null,
          tier: null !== (RX = null === cX || void 0 === cX ? void 0 : cX.baf2PowerTier) && void 0 !== RX ? RX : 1
        }), (0, jn.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: LX("buildAFactory2Game:powerTitle")
        }), cX && (0, jn.jsx)(ZA, {
          figures: zA(cX)
        }), !cX && (0, jn.jsx)(JA, {
          stored: oX,
          cap: iX,
          rates: null
        }), cX && (0, jn.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            hX(!dX)
          },
          "aria-expanded": dX,
          children: LX(dX ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), cX && dX && (0, jn.jsx)(bA, {
          message: cX
        })]
      })
    }
    const VA = 2500,
      MA = 17500,
      UA = `${jX} `;
    const FA = ["plan", "throttle"];

    function xA(XX) {
      if (XX.startsWith(`${JR} `)) return XX.slice(0, XX.lastIndexOf(" "));
      const RX = XX.split(" ");
      return RX[0] === cR && FA.includes(RX[4]) ? RX.slice(0, 5).join(" ") : null
    }
    class yA {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = XX, this.now = RX, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.GnX = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = RX()
      }
      enqueue(XX) {
        this.queue(XX, this.nextTicket());
        const RX = this.GnX + this.pending.length;
        return this.flush(), RX
      }
      track(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = this.nextTicket();
        if (!RX.urgent) return this.queue(XX, CX), this.flush(), CX;
        const {
          supersedes: fX
        } = RX;
        for (let nX = this.pending.length - 1; nX >= this.urgent; nX--) {
          const RX = this.pending[nX];
          (RX.command === XX || null !== fX && void 0 !== fX && fX(RX.command)) && (this.pending.splice(nX, 1), this.markLeft(RX.tickets))
        }
        const aX = this.pending.findIndex((RX => {
          let {
            command: CX
          } = RX;
          return CX === XX
        }));
        return -1 !== aX ? this.pending[aX].tickets.push(CX) : (this.pending.splice(this.urgent, 0, {
          command: XX,
          tickets: [CX]
        }), this.urgent += 1), this.flush(), CX
      }
      leftAt(XX) {
        const RX = this.leftTimes.get(XX);
        return void 0 !== RX ? RX : this.pending.some((RX => {
          let {
            tickets: CX
          } = RX;
          return CX.includes(XX)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let XX = !0;
        return () => {
          XX && (XX = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(XX) {
        var RX;
        return (null === (RX = this.pending.at(-1)) || void 0 === RX ? void 0 : RX.command) === XX
      }
      sent() {
        return this.GnX
      }
      clear() {
        for (const {
            tickets: XX
          }
          of this.pending) this.markLeft(XX);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(XX) {
        const RX = this.now();
        for (const CX of XX) this.leftTimes.set(CX, RX);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(XX, RX) {
        const CX = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === CX || void 0 === CX ? void 0 : CX.command) === XX) return void(! function(XX) {
          return XX === SX || XX.startsWith(`${uX} `) || XX.startsWith(`${KX} `)
        }(XX) ? CX.tickets.push(RX) : (this.pending.pop(), this.markLeft([...CX.tickets, RX])));
        const fX = void 0 === CX ? null : LR(CX.command, XX);
        if (null !== fX && void 0 !== CX) return CX.command = fX, void CX.tickets.push(RX);
        const aX = xA(XX);
        if (null !== aX && void 0 !== CX && xA(CX.command) === aX) return CX.command = XX, void CX.tickets.push(RX);
        if (null !== CX && void 0 !== CX && CX.command.startsWith(UA) && XX.startsWith(UA)) {
          const fX = XX.slice(UA.length);
          if (CX.command.slice(UA.length).split(",").includes(fX)) return void CX.tickets.push(RX);
          const aX = `${CX.command},${fX}`;
          if (aX.length <= 119) return CX.command = aX, void CX.tickets.push(RX)
        }
        this.pending.push({
          command: XX,
          tickets: [RX]
        })
      }
      flush() {
        const XX = this.now();
        for (this.tokens = Math.min(5, this.tokens + (XX - this.refilledAt) / VA), this.refilledAt = XX; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.GnX += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: XX,
            tickets: RX
          } = this.pending.shift();
          this.markLeft(RX), this.send(XX)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * VA)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class kA {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new yA(XX, RX)
      }
      send(XX) {
        return this.queue.enqueue(XX)
      }
      sent() {
        return this.queue.sent()
      }
      track(XX, RX) {
        return this.queue.track(XX, RX)
      }
      leftAt(XX) {
        return this.queue.leftAt(XX)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(XX) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = RX, this.send(XX), this.islandEdits.count
      }
      syncIslandEdits(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: CX
        } = this, fX = RX - CX.lastAtMs < MA;
        CX.count = fX ? Math.max(CX.count, XX) : XX
      }
      clear() {
        this.queue.clear()
      }
    }
    const mA = (0, fX.createContext)(null);

    function vA() {
      const XX = (0, fX.useContext)(mA);
      if (!XX) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return XX
    }

    function KA(XX, RX) {
      return null !== RX && void 0 !== RX ? RX : 1 === XX
    }

    function qA(XX, RX) {
      return XX.every((XX => {
        var CX;
        let [fX, , aX] = XX;
        return !KA(aX, null === (CX = RX.get(fX)) || void 0 === CX ? void 0 : CX.Td)
      }))
    }

    function lA(XX, RX, CX) {
      if (0 === XX.size) return XX;
      const fX = new Map(XX);
      for (const [aX, nX] of XX) {
        const XX = RX.find((XX => {
          let [RX] = XX;
          return RX === aX
        }));
        (!XX || nX.Td === (1 === XX[2]) || nX.atMs < CX) && fX.delete(aX)
      }
      return fX
    }

    function YA(XX) {
      var RX;
      let {
        Ya: CX,
        input: aX,
        drops: nX,
        seconds: AX
      } = XX;
      const {
        t: oX
      } = (0, Ja.E)(), iX = vA(), [LX, cX] = (0, fX.useState)(new Map);
      (0, fX.useEffect)((() => {
        nX && cX((XX => lA(XX, nX, Date.now() - MA)))
      }), [nX]), (0, fX.useEffect)((() => {
        const XX = function(XX, RX) {
          let CX = null;
          for (const {
              atMs: fX
            }
            of XX.values()) CX = null === CX ? fX : Math.min(CX, fX);
          return null === CX ? null : CX + RX
        }(LX, MA);
        if (null === XX || !nX) return;
        const RX = setTimeout((() => {
          cX((XX => lA(XX, nX, Date.now() - MA)))
        }), Math.max(0, XX - Date.now()) + 1);
        return () => {
          clearTimeout(RX)
        }
      }), [LX, nX]);
      const dX = DX(aX),
        hX = null !== dX && null !== nX && qA(nX, LX),
        PX = function(XX, RX, CX) {
          return null === XX || null === RX || qA(RX, CX) ? 0 : vX[kX[XX]]
        }(dX, nX, LX);
      return (0, jn.jsxs)(Vn, {
        title: oX("buildAFactory2Game:farmDropsTitle", {
          seconds: AX
        }),
        count: null !== (RX = null === nX || void 0 === nX ? void 0 : nX.length) && void 0 !== RX ? RX : 0,
        children: [PX > 0 && (0, jn.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: oX("buildAFactory2Game:farmDropsPower", {
            power: String(PX)
          })
        }), (null === dX || !nX) && (0, jn.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: oX("buildAFactory2Game:farmDropsEmpty")
        }), hX && (0, jn.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: oX("buildAFactory2Game:farmDropsAllVoided")
        }), null !== dX && (null === nX || void 0 === nX ? void 0 : nX.map((XX => {
          var RX;
          let [fX, aX, nX] = XX;
          const AX = aX < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            dX = KA(nX, null === (RX = LX.get(fX)) || void 0 === RX ? void 0 : RX.Td);
          return (0, jn.jsxs)("li", {
            className: Sa()("Baf2Recipe Baf2FarmDrop", {
              Voided: !dX
            }),
            children: [(0, jn.jsx)(Wn, {
              item: fX,
              amount: 1
            }), (0, jn.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Xn.g)(oX, fX)
            }), (0, jn.jsx)("span", {
              className: "Baf2FarmRate",
              children: oX(AX, {
                amount: String(aX)
              })
            }), (0, jn.jsx)("button", {
              type: "button",
              className: Sa()("Baf2FarmToggle SmallTextBold", {
                Kept: dX
              }),
              "aria-pressed": dX,
              onClick: () => {
                cX(new Map(LX).set(fX, {
                  Td: !dX,
                  atMs: Date.now()
                })), iX.send(function(XX, RX, CX, fX) {
                  return `${KX} ${XX} ${RX} ${CX} ${fX}`
                }(CX[0], CX[1], CX[2], fX))
              },
              children: oX(dX ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, fX)
        })))]
      })
    }
    var DA;
    const IA = String(null !== (DA = xR.Synthesizer.waterPerOp) && void 0 !== DA ? DA : 0);

    function wA(XX) {
      let {
        Ya: RX,
        taught: CX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), nX = vA(), [AX, oX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        null !== AX && CX === AX && oX(null)
      }), [AX, CX]);
      const iX = null !== AX && void 0 !== AX ? AX : CX;
      let LX = aX("buildAFactory2Game:synthPick");
      return null !== iX && (LX = aX("buildAFactory2Game:synthGrows", {
        name: (0, Xn.g)(aX, iX),
        input: (0, Xn.g)(aX, zR),
        water: IA
      })), (0, jn.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, jn.jsx)("div", {
          className: Sa()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === iX
          }),
          children: LX
        }), (0, jn.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: WR.map(((XX, CX) => {
            const fX = (0, Xn.g)(aX, XX),
              AX = XX === iX;
            return (0, jn.jsx)("li", {
              children: (0, jn.jsx)("button", {
                type: "button",
                className: Sa()("Baf2SynthTile", {
                  Selected: AX
                }),
                title: fX,
                "aria-label": fX,
                "aria-pressed": AX,
                onClick: () => {
                  AX || (oX(XX), nX.send(`${JR} ${RX[0]} ${RX[1]} ${RX[2]} ${CX}`))
                },
                children: (0, jn.jsx)(Ba.b, {
                  itemName: XX,
                  amount: 0
                })
              })
            }, XX)
          }))
        })]
      })
    }
    const HA = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function sA(XX) {
      let {
        kind: RX,
        tier: CX,
        coupled: fX,
        level: aX,
        slot: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), iX = gX(kR);
      if (!fX && null !== CX && CX < iX) return (0, jn.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, jn.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, jn.jsx)(pa.c, {
            name: "lock"
          })
        }), (0, jn.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: AX("buildAFactory2Game:upgradeLocked")
        }), (0, jn.jsx)("span", {
          className: "Baf2TierTag",
          children: AX("buildAFactory2Game:tierTag", {
            tier: String(iX)
          })
        })]
      });
      const LX = function(XX, RX) {
          if (oX() && "Crusher" !== XX && null !== RX) {
            if (OA(vR, RX)) return {
              item: vR,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (OA(mR, RX)) return {
              item: mR,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: kR,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(RX, CX),
        cX = AX(fX ? HA[aX - 1] : LX.emptyKey),
        dX = null !== CX ? function(XX, RX, CX, fX) {
          if (!oX() || !CX || "Crusher" === XX || RX < 10) return null;
          const aX = gX(vR);
          if (fX < 3 && aX > 1 && (2 === fX || RX >= aX)) return {
            tier: aX,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const nX = gX(mR);
          if (1 === fX && nX > 1) return {
            tier: nX,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(RX, CX, fX, aX) : null;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2UpgradeSocket", {
          Fitted: fX
        }),
        children: [(0, jn.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [fX && nX, !fX && (0, jn.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, jn.jsx)(Ba.b, {
              itemName: LX.item,
              amount: 0
            })
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, jn.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: AX("buildAFactory2Game:upgradeTitle")
          }), (0, jn.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: cX
          }), fX && aX >= 2 && "Crusher" === RX && (0, jn.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: AX("buildAFactory2Game:couplerCrusherHint")
          }), dX && null !== CX && CX < dX.tier && (0, jn.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, jn.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, jn.jsx)(pa.c, {
                name: "lock"
              })
            }), AX(dX.lockedKey), (0, jn.jsx)("span", {
              className: "Baf2TierTag",
              children: AX("buildAFactory2Game:tierTag", {
                tier: String(dX.tier)
              })
            })]
          }), dX && null !== CX && CX >= dX.tier && (0, jn.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: AX(dX.nextKey)
          })]
        })]
      })
    }

    function OA(XX, RX) {
      const CX = gX(XX);
      return CX > 1 && RX >= CX
    }
    var gA = CX(38496);
    const EA = (0, tX.C)(xR.Condenser, xR.Condenser.fluidMade),
      tA = .05;
    class rA extends uA {}

    function Xo(XX) {
      return en(XX, "")
    }

    function Ro(XX, RX, CX) {
      return XX(RX ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: CX
      })
    }

    function Co(XX, RX, CX, fX) {
      return CX <= tA && fX <= tA ? null : fX <= tA || CX <= tA ? Ro(XX, RX, fX <= tA ? en(CX, "+") : en(fX, "\u2212")) : XX(RX ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Xo(CX),
        used: Xo(fX)
      })
    }

    function fo(XX, RX) {
      return Math.min(100, 100 * XX / Math.max(1, RX))
    }

    function ao(XX) {
      let {
        stored: RX,
        cap: CX,
        netPerS: fX,
        rates: aX,
        cryo: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), oX = function(XX, RX, CX, fX) {
        return CX <= 0 ? XX("buildAFactory2Game:waterNoStorage") : RX >= CX ? XX("buildAFactory2Game:powerFull") : fX > tA ? XX("buildAFactory2Game:powerFullIn", {
          time: Tn(XX, (CX - RX) / fX)
        }) : fX < -.05 ? RX <= 0 ? XX("buildAFactory2Game:waterEmpty") : XX("buildAFactory2Game:powerEmptyIn", {
          time: Tn(XX, RX / -fX)
        }) : XX("buildAFactory2Game:powerSteady")
      }(AX, RX, CX, fX), iX = CX > 0 && RX < CX && Math.abs(fX) <= tA, LX = AX(nX ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), cX = null !== aX ? `${aX} \xb7 ${oX}` : iX ? LX : `${LX} \xb7 ${oX}`;
      return (0, jn.jsxs)(jn.Fragment, {
        children: [(0, jn.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, jn.jsx)("div", {
            style: {
              width: `${fo(RX,CX)}%`
            }
          })
        }), (0, jn.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, jn.jsx)("span", {
            children: CX > 0 && AX("buildAFactory2Game:powerStored", {
              stored: (0, tX.O)(RX),
              cap: (0, tX.O)(CX)
            })
          }), (0, jn.jsx)("span", {
            className: Sa()("Baf2WaterNet", {
              Draining: fX < -.05
            }),
            children: cX
          })]
        })]
      })
    }

    function no(XX) {
      let {
        water: RX,
        at: CX,
        side: fX = null
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), nX = vA(), [AX, oX, iX] = RX;
      return (0, jn.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, jn.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: aX(null === fX ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${fX}`)
          }), (0, jn.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              nX.send(`${tX.w} ${CX[0]} ${CX[1]} ${CX[2]}${"cryoOut"===fX?" cryo":""}`)
            },
            children: aX("buildAFactory2Game:waterDetails")
          })]
        }), (0, jn.jsx)(ao, {
          stored: AX,
          cap: oX,
          netPerS: iX,
          rates: Ro(aX, "cryoOut" === fX, en(Math.abs(iX), iX < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === fX
        })]
      })
    }

    function Ao(XX, RX) {
      var CX, fX, aX;
      const nX = !0 === RX.baf2WaterCryo,
        AX = null !== (CX = null === (fX = RX.baf2WaterMakers.find((XX => XX[0] === (nX ? tX.b : "Condenser")))) || void 0 === fX ? void 0 : fX[1]) && void 0 !== CX ? CX : 0,
        oX = [],
        iX = (RX, CX, fX) => {
          RX > 0 && oX.push(XX(1 === RX ? CX : fX, {
            count: String(RX)
          }))
        };
      return nX ? iX(AX, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : iX(AX, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), iX(null !== (aX = RX.baf2WaterPipes) && void 0 !== aX ? aX : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), iX(RX.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), oX.join(" \xb7 ")
    }

    function oo(XX, RX) {
      if (!0 === RX.baf2WaterCryo) return function(XX, RX) {
        const CX = xR[tX.b];
        switch (RX.baf2WaterThis) {
          case "pipe":
            return {
              text: XX("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: XX("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var fX;
            const [aX, nX] = null !== (fX = RX.baf2WaterThisRates) && void 0 !== fX ? fX : [(0, tX.C)(CX, CX.cryoMade), (0, tX.C)(CX, CX.powerPerOp)];
            return !0 === RX.baf2WaterDriven ? {
              text: XX("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Xo(aX)
              }),
              bad: !1
            } : {
              text: XX("buildAFactory2Game:cryoThisMixer", {
                rate: Xo(aX),
                power: Xo(nX)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: XX("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(XX, RX);
      const CX = !0 === RX.baf2WaterDriven,
        fX = xR.Condenser;
      switch (RX.baf2WaterThis) {
        case "pipe":
          return {
            text: XX("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: XX("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: XX("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: XX("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: XX("buildAFactory2Game:waterThisTank", {
              tank: (0, tX.O)(tX.l),
              cap: (0, tX.O)(RX.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var aX;
          const [nX, AX] = null !== (aX = RX.baf2WaterThisRates) && void 0 !== aX ? aX : [EA, (0, tX.C)(fX, fX.powerPerOp)];
          return CX ? {
            text: XX("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Xo(nX)
            }),
            bad: !1
          } : {
            text: XX("buildAFactory2Game:waterThisCondenser", {
              rate: Xo(nX),
              power: Xo(AX)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: XX("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function io(XX, RX) {
      const CX = RX.baf2WaterMakers.some((XX => !0 === XX[5]));
      if (!0 === RX.baf2WaterCryo) {
        const fX = RX.baf2WaterUsedPerS - RX.baf2WaterMadePerS,
          aX = CX || fX <= tA ? 0 : (0, tX.A)(fX);
        return 0 === aX ? null : aX > 1 ? XX("buildAFactory2Game:cryoNextMixers", {
          mixers: String(aX)
        }) : XX("buildAFactory2Game:cryoNextOne")
      }
      const fX = CX ? null : function(XX, RX) {
        const CX = RX - XX;
        return CX <= tA ? null : Math.ceil(CX / EA)
      }(RX.baf2WaterMadePerS, RX.baf2WaterUsedPerS);
      return null === fX ? null : fX > 1 ? XX("buildAFactory2Game:waterNextCondensers", {
        condensers: String(fX)
      }) : XX("buildAFactory2Game:waterNextOne")
    }

    function Lo(XX) {
      let {
        item: RX,
        label: CX,
        note: fX,
        value: aX,
        dim: nX,
        bad: AX
      } = XX;
      return (0, jn.jsxs)("li", {
        className: Sa()("Baf2WaterRow", {
          Dim: nX,
          Bad: AX
        }),
        children: [(0, jn.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), (0, jn.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, jn.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: CX
          }), fX && (0, jn.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: fX
          })]
        }), (0, jn.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: aX
        })]
      })
    }

    function co(XX) {
      return gA.s[XX] ? XX : "Reactor Port"
    }

    function ho(XX) {
      let {
        message: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), fX = !0 === RX.baf2WaterCryo, aX = (XX, RX) => Ro(CX, fX, en(XX, RX));
      return (0, jn.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, jn.jsxs)("section", {
          children: [(0, jn.jsxs)("h3", {
            children: [CX("buildAFactory2Game:waterMakes"), (0, jn.jsx)("span", {
              children: aX(RX.baf2WaterMadePerS, "+")
            })]
          }), (0, jn.jsxs)("ul", {
            children: [0 === RX.baf2WaterMakers.length && (0, jn.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: CX(fX ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), RX.baf2WaterMakers.map((XX => {
              let [RX, fX, nX, AX, oX, iX] = XX;
              const LX = CX("buildAFactory2Game:powerRunning", {
                amount: String(nX)
              });
              let cX = oX > 0 ? CX("buildAFactory2Game:waterMakerPower", {
                running: LX,
                power: Xo(oX)
              }) : LX;
              return iX && (cX = CX(0 === nX && AX <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, jn.jsx)(Lo, {
                item: RX,
                label: `${(0,Xn.g)(CX,RX)} \xd7${fX}`,
                note: cX,
                value: nX > 0 || iX && AX > 0 ? aX(AX, "+") : CX("buildAFactory2Game:powerIdle"),
                dim: 0 === nX && !iX,
                bad: iX
              }, RX)
            }))]
          })]
        }), (0, jn.jsxs)("section", {
          children: [(0, jn.jsxs)("h3", {
            children: [CX("buildAFactory2Game:waterUses"), (0, jn.jsx)("span", {
              children: aX(RX.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, jn.jsxs)("ul", {
            children: [0 === RX.baf2WaterUsers.length && (0, jn.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: CX(fX ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), RX.baf2WaterUsers.map((XX => {
              let [RX, fX, nX, AX] = XX;
              const oX = gA.s[RX] ? (0, Xn.g)(CX, RX) : RX;
              return (0, jn.jsx)(Lo, {
                item: co(RX),
                label: fX > 1 ? `${oX} \xd7${fX}` : oX,
                note: AX ? CX("buildAFactory2Game:waterPortFirst") : void 0,
                value: nX > 0 ? aX(nX, "\u2212") : CX("buildAFactory2Game:powerIdle"),
                dim: 0 === nX
              }, RX)
            }))]
          })]
        })]
      })
    }

    function Po(XX) {
      var RX, CX, aX, nX, AX;
      let {
        store: oX,
        close: iX
      } = XX;
      const {
        t: LX
      } = (0, Ja.E)(), cX = function(XX) {
        const [RX, CX] = (0, fX.useState)((() => XX.get()));
        return (0, fX.useEffect)((() => (CX(XX.get()), XX.subscribe((() => {
          CX(XX.get())
        })))), [XX]), RX
      }(oX), dX = null !== (RX = null === cX || void 0 === cX ? void 0 : cX.baf2WaterStored) && void 0 !== RX ? RX : 0, hX = null !== (CX = null === cX || void 0 === cX ? void 0 : cX.baf2WaterCap) && void 0 !== CX ? CX : 0, PX = null !== (aX = null === cX || void 0 === cX ? void 0 : cX.baf2WaterMadePerS) && void 0 !== aX ? aX : 0, GX = null !== (nX = null === cX || void 0 === cX ? void 0 : cX.baf2WaterUsedPerS) && void 0 !== nX ? nX : 0, NX = null !== (AX = null === cX || void 0 === cX ? void 0 : cX.baf2WaterNetPerS) && void 0 !== AX ? AX : PX - GX, eX = cX && oo(LX, cX), bX = cX && io(LX, cX), QX = !0 === (null === cX || void 0 === cX ? void 0 : cX.baf2WaterCryo);
      return (0, jn.jsx)(QA.b, {
        close: iX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== cX && hX <= 0 ? (0, jn.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, jn.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, jn.jsx)(Ba.b, {
                  itemName: QX ? GC.f : tX.f,
                  amount: 0
                })
              }), (0, jn.jsxs)("div", {
                children: [(0, jn.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: LX(QX ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), cX && (0, jn.jsx)("p", {
                  children: Ao(LX, cX)
                })]
              })]
            }), (0, jn.jsx)(TA.j, {
              onClick: iX
            })]
          }), cX && eX && (0, jn.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, jn.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, jn.jsx)(ao, {
                stored: dX,
                cap: hX,
                netPerS: NX,
                cryo: QX,
                rates: Co(LX, QX, PX, GX)
              })
            }), (0, jn.jsx)("div", {
              className: Sa()("Baf2WaterThis", {
                Bad: eX.bad
              }),
              children: eX.text
            }), cX.baf2WaterDriven && (0, jn.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, jn.jsx)(pa.c, {
                name: "bolt"
              }), LX(QX ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), bX && (0, jn.jsx)("p", {
              className: "Baf2WaterNext",
              children: bX
            }), (0, jn.jsx)(ho, {
              message: cX
            })]
          })]
        })
      })
    }
    class Go {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(XX, RX) {
        const CX = this.get(XX);
        CX && null === RX.opLeftMs && null === RX.fuelLeftMs && RX.status === CX.status ? RX = {
          ...RX,
          opLeftMs: CX.opLeftMs,
          fuelLeftMs: CX.fuelLeftMs,
          burning: CX.burning
        } : this.updates++, this.pos = XX, this.view = RX;
        for (const fX of this.listeners) fX()
      }
      get(XX) {
        return null !== this.pos && this.pos[0] === XX[0] && this.pos[1] === XX[1] && this.pos[2] === XX[2] ? this.view : null
      }
      forget(XX) {
        null !== this.get(XX) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
    }

    function No(XX, RX, CX, fX) {
      return "noFuel" === RX && fX && !aC(xR[XX]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === RX && !0 === (null === CX || void 0 === CX ? void 0 : CX.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === RX && !0 === (null === CX || void 0 === CX ? void 0 : CX.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === RX && !0 === (null === CX || void 0 === CX ? void 0 : CX.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === RX && !0 === (null === CX || void 0 === CX ? void 0 : CX.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : eo(RX, CX) ? "buildAFactory2Game:machineStatus_noInputShort" : function(XX, RX) {
        const CX = xR[XX];
        if ("noFuel" === RX && void 0 !== CX.fuels) return aC(CX) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (CX.mobFarm && ("noInput" === RX || "badInput" === RX)) return `buildAFactory2Game:machineStatus_${RX}MobFarm`;
        if ("outputFull" === RX && (void 0 !== CX.table || CX.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === RX && HR(CX)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== CX.cryoMade && ("noInput" === RX || "noOutlet" === RX || "fluidFull" === RX)) return `buildAFactory2Game:machineStatus_${RX}Mixer`;
        return `buildAFactory2Game:machineStatus_${RX}`
      }(XX, RX)
    }

    function eo(XX, RX) {
      return "noInput" === XX && null !== RX && void 0 !== RX && RX.input && RX.inputShort ? {
        input: RX.input,
        short: RX.inputShort
      } : null
    }

    function bo(XX) {
      return za(XX) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== XX.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Qo(XX) {
      const RX = (0, xX.df)(XX);
      return `Baf2Pane Baf2Pane${RX.charAt(0).toUpperCase()}${RX.slice(1)}`
    }

    function To(XX, RX) {
      const [CX, aX] = (0, fX.useState)((() => XX.get(RX)));
      return (0, fX.useEffect)((() => {
        aX(XX.get(RX));
        const CX = XX.subscribe((() => {
          aX(XX.get(RX))
        }));
        return () => {
          CX(), XX.forget(RX)
        }
      }), [XX, ...RX]), CX
    }

    function uo(XX, RX, CX, fX) {
      const aX = xR[XX],
        nX = RX && aX.couplable ? YR(aX, CX) : aX,
        AX = null !== fX && RC(nX) ? function(XX, RX) {
          var CX;
          return null !== (CX = null !== RX && RC(XX) ? oC[RX] : void 0) && void 0 !== CX ? CX : XX.opMs
        }(nX, iC(fX)) : nX.opMs;
      return AX === nX.opMs ? nX : {
        ...nX,
        opMs: AX
      }
    }

    function jo(XX) {
      let {
        running: RX,
        opMs: CX,
        opLeftMs: fX,
        updateCount: aX
      } = XX;
      return (0, jn.jsx)("div", {
        className: Sa()("Baf2MachineProgress", {
          Running: RX
        }),
        children: (0, jn.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: CX / 1e3 + "s",
            animationDelay: null === fX ? void 0 : (fX - CX) / 1e3 + "s"
          }
        }, aX)
      })
    }

    function So(XX) {
      let {
        running: RX,
        leftMs: CX,
        periodMs: fX,
        updateCount: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), AX = Math.min(Math.max(null !== CX && void 0 !== CX ? CX : 0, 0), fX), oX = RX && AX > 0, iX = nX("buildAFactory2Game:machineBarFuel");
      return (0, jn.jsx)("div", {
        className: Sa()("Baf2FuelBurn", {
          Draining: oX
        }),
        role: "img",
        title: iX,
        "aria-label": iX,
        children: (0, jn.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: oX ? {
            animationDuration: fX / 1e3 + "s",
            animationDelay: (AX - fX) / 1e3 + "s"
          } : {
            transform: `scaleY(${AX/fX})`
          }
        }, aX)
      })
    }

    function zo(XX, RX, CX) {
      let [fX, aX] = CX;
      const nX = 1 !== fX ? Za(RX) : null;
      return {
        amount: fX,
        have: aX,
        item: XX(nX || (0, Xn.e)(RX))
      }
    }

    function Wo(XX) {
      return RC(XX) ? "buildAFactory2Game:machineBarMining" : CC(XX) ? "buildAFactory2Game:machineBarCutting" : void 0 !== XX.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Zo(XX) {
      var RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX;
      let {
        kind: uX,
        Ya: jX,
        store: SX,
        power: zX,
        renderSlot: WX
      } = XX;
      const {
        t: ZX
      } = (0, Ja.E)(), JX = To(SX, jX), pX = xR[uX], BX = null !== (RX = null === JX || void 0 === JX ? void 0 : JX.coupled) && void 0 !== RX && RX, VX = null !== (CX = null === JX || void 0 === JX ? void 0 : JX.couplerLevel) && void 0 !== CX ? CX : 1, MX = uo(uX, BX, VX, null !== (fX = null === JX || void 0 === JX || null === (aX = JX.dug) || void 0 === aX ? void 0 : aX.item) && void 0 !== fX ? fX : null), UX = null !== (nX = null === JX || void 0 === JX ? void 0 : JX.status) && void 0 !== nX ? nX : null, FX = null !== (AX = null === JX || void 0 === JX ? void 0 : JX.power) && void 0 !== AX ? AX : null, xX = null !== (oX = null === JX || void 0 === JX ? void 0 : JX.opLeftMs) && void 0 !== oX ? oX : null, yX = null !== (iX = null === JX || void 0 === JX ? void 0 : JX.dug) && void 0 !== iX ? iX : null, kX = null !== yX && RC(pX) ? oC[null !== (LX = iC(yX.item)) && void 0 !== LX ? LX : ""] : void 0, mX = void 0 === kX ? null : 6e4 / kX, vX = null !== (cX = null === JX || void 0 === JX ? void 0 : JX.powerCap) && void 0 !== cX ? cX : 4e3, KX = null !== (dX = null === JX || void 0 === JX ? void 0 : JX.tier) && void 0 !== dX ? dX : null, qX = void 0 !== MX.powerMade, lX = null !== pX.fuelSlot ? WX(pX.fuelSlot) : null, YX = lR(pX), DX = !BX && !0 === (null === JX || void 0 === JX ? void 0 : JX.fuelFed), wX = !BX && !0 === (null === JX || void 0 === JX ? void 0 : JX.fuelFeeds), HX = null !== pX.fuelSlot && !BX, sX = null !== (hX = null === JX || void 0 === JX ? void 0 : JX.fuelLeftMs) && void 0 !== hX ? hX : null, OX = function(XX, RX, CX) {
        var fX;
        const aX = null === RX ? void 0 : nC[RX];
        return Math.max(null !== (fX = null !== aX && void 0 !== aX ? aX : CX) && void 0 !== fX ? fX : 0, XX.opMs)
      }(MX, null !== (PX = null === JX || void 0 === JX ? void 0 : JX.burning) && void 0 !== PX ? PX : null, sX), gX = null !== (GX = null === JX || void 0 === JX ? void 0 : JX.fuelKeep) && void 0 !== GX ? GX : null, EX = null === UX ? null : No(uX, UX, JX, DX), tX = null === UX ? null : eo(UX, JX);
      return (0, jn.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jn.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ZX((0, Xn.e)(uX))
          }), yX && (0, jn.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ZX("Tree Cutter" === uX ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, jn.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jn.jsx)(Ba.b, {
                itemName: yX.item,
                amount: 0
              })
            }), (0, jn.jsx)(Va.e, {
              text: yX.name
            })]
          }), null !== mX && (0, jn.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ZX("buildAFactory2Game:machineDigsFixed", {
              perMin: String(mX)
            })
          }), (null === JX || void 0 === JX ? void 0 : JX.field) && (0, jn.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, jn.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jn.jsx)(Ba.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), ZX("buildAFactory2Game:machineField", {
              planted: String(JX.field[0]),
              ripe: String(JX.field[1])
            })]
          }), (0, jn.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jn.jsxs)("div", {
              className: Sa()("Baf2MachineColumn", {
                Baf2Burns: HX
              }),
              children: [null !== MX.inputSlot && (0, jn.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, jn.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZX(bo(MX))
                }), WX(MX.inputSlot)]
              }), null !== pX.fuelSlot && !BX && (0, jn.jsxs)("div", {
                className: Sa()("Baf2MachineSlot", {
                  Baf2FuelFed: DX
                }),
                children: [(0, jn.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [DX && (0, jn.jsx)(pa.c, {
                    name: "fire"
                  }), ZX("buildAFactory2Game:machineFuel")]
                }), (0, jn.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, jn.jsx)(So, {
                    running: "running" === UX,
                    leftMs: sX,
                    periodMs: OX,
                    updateCount: SX.updateCount
                  }), lX]
                })]
              }), null !== pX.fuelSlot && BX && (0, jn.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, jn.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZX("buildAFactory2Game:machineFuel")
                }), (0, jn.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ZX("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ZX("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, jn.jsx)(pa.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, jn.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, jn.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZX(Wo(MX))
              }), (0, jn.jsx)(jo, {
                running: "running" === UX,
                opMs: MX.opMs,
                opLeftMs: xX,
                updateCount: SX.updateCount
              })]
            }), MX.outputSlots.length > 0 && (0, jn.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jn.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZX("buildAFactory2Game:machineOutput")
              }), (0, jn.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: MX.outputSlots.map((XX => (0, jn.jsx)("div", {
                  children: WX(XX)
                }, XX)))
              })]
            }), null !== FX && qX && (0, jn.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, jn.jsx)("div", {
                style: {
                  height: 100 * FX / vX + "%"
                }
              })
            })]
          }), HX && null !== gX && (0, jn.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jn.jsx)(pa.c, {
              name: "arrows-rotate"
            }), ZX(CC(MX) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(gX)
            })]
          }), (DX || wX) && (0, jn.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jn.jsx)(pa.c, {
              name: "fire"
            }), ZX(DX ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), pX.couplable && (0, jn.jsx)(sA, {
            kind: uX,
            tier: KX,
            coupled: BX,
            level: VX,
            slot: YX === pX.fuelSlot ? lX : null !== YX ? WX(YX) : null
          }), null !== FX && !qX && !0 === (null === JX || void 0 === JX ? void 0 : JX.reactorPowered) && (0, jn.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ZX("buildAFactory2Game:machineReactorPowered")
          }), null !== FX && !qX && !0 !== (null === JX || void 0 === JX ? void 0 : JX.reactorPowered) && (0, jn.jsx)(JA, {
            stored: FX,
            cap: vX,
            rates: null !== (NX = null === JX || void 0 === JX ? void 0 : JX.powerRates) && void 0 !== NX ? NX : null
          }), (null === JX || void 0 === JX ? void 0 : JX.water) && (0, jn.jsx)(no, {
            water: JX.water,
            at: jX,
            side: JX.cryo ? "waterIn" : null
          }), (null === JX || void 0 === JX ? void 0 : JX.cryo) && (0, jn.jsx)(no, {
            water: JX.cryo,
            at: jX,
            side: "cryoOut"
          }), null !== JX && void 0 !== JX && JX.inertCoupler ? (0, jn.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ZX("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Xn.g)(ZX, JX.inertCoupler)
            })
          }) : null !== EX && (0, jn.jsx)("div", {
            className: Sa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== UX
            }),
            children: ZX(EX, tX ? zo(ZX, tX.input, tX.short) : void 0)
          })]
        }), (0, jn.jsxs)("div", {
          className: Sa()("Baf2MachineSide", {
            Baf2SynthSide: HR(pX)
          }),
          children: [HR(pX) && (0, jn.jsx)(wA, {
            Ya: jX,
            taught: null !== (eX = null === JX || void 0 === JX ? void 0 : JX.taught) && void 0 !== eX ? eX : null
          }, jX.join(",")), qX && (0, jn.jsx)(BA, {
            kind: uX,
            def: MX,
            Ya: jX,
            power: zX,
            stored: null !== FX && void 0 !== FX ? FX : 0,
            cap: vX
          }), IX(pX) && (0, jn.jsx)(YA, {
            Ya: jX,
            input: null !== (bX = null === JX || void 0 === JX ? void 0 : JX.input) && void 0 !== bX ? bX : null,
            drops: null !== (QX = null === JX || void 0 === JX ? void 0 : JX.farm) && void 0 !== QX ? QX : null,
            seconds: String(MX.opMs / 1e3)
          }), !qX && !IX(pX) && !HR(pX) && (0, jn.jsx)(XA, {
            kind: uX,
            def: MX,
            input: null !== (TX = null === JX || void 0 === JX ? void 0 : JX.input) && void 0 !== TX ? TX : null,
            tier: null !== KX && void 0 !== KX ? KX : 1,
            noSeeds: !0 === (null === JX || void 0 === JX ? void 0 : JX.noSeeds)
          })]
        })]
      })
    }

    function Jo(XX, RX, CX, fX) {
      var aX;
      const nX = xR[XX],
        AX = [nX.inputSlot, nX.fuelSlot, ...null !== (aX = nX.inputSlots) && void 0 !== aX ? aX : []].filter((XX => null !== XX));
      return {
        render: aX => {
          let {
            Ya: nX,
            renderSlot: AX
          } = aX;
          return (0, jn.jsx)(mA.Provider, {
            value: fX,
            children: (0, jn.jsx)(Zo, {
              kind: XX,
              Ya: nX,
              store: RX,
              power: CX,
              renderSlot: AX
            })
          })
        },
        quickMoveRange: AX.length > 0 ? [Math.min(...AX), Math.max(...AX) + 1] : [0, 0],
        className: Qo(XX)
      }
    }
    const po = "Assembler";

    function Bo(XX) {
      var RX, CX, fX, aX, nX, AX, oX, iX, LX;
      let {
        Ya: cX,
        store: dX,
        renderSlot: hX
      } = XX;
      const {
        t: PX
      } = (0, Ja.E)(), GX = To(dX, cX), NX = null !== (RX = null === GX || void 0 === GX ? void 0 : GX.tier) && void 0 !== RX ? RX : 1, eX = null !== (CX = null === GX || void 0 === GX ? void 0 : GX.taught) && void 0 !== CX ? CX : null, bX = ER(po, {
        coupled: !1,
        taught: eX
      }), QX = null !== (fX = bX.bench) && void 0 !== fX ? fX : null, TX = null !== (aX = null === GX || void 0 === GX ? void 0 : GX.status) && void 0 !== aX ? aX : null, uX = null !== (nX = null === GX || void 0 === GX ? void 0 : GX.power) && void 0 !== nX ? nX : null, jX = null !== (AX = null === GX || void 0 === GX ? void 0 : GX.powerCap) && void 0 !== AX ? AX : 4e3;
      return (0, jn.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jn.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: PX((0, Xn.e)(po))
          }), QX && (0, jn.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [PX("buildAFactory2Game:benchMakes"), (0, jn.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, jn.jsx)(Ba.b, {
                itemName: QX.output,
                amount: 0
              })
            }), (null === GX || void 0 === GX ? void 0 : GX.taughtName) && (0, jn.jsx)(Va.e, {
              text: GX.taughtName
            }), QX.outputAmount > 1 && (0, jn.jsxs)("span", {
              children: ["\xd7", QX.outputAmount]
            })]
          }), !QX && (0, jn.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: PX("buildAFactory2Game:benchTeachHint")
          }), (0, jn.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jn.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (oX = bX.inputSlots) && void 0 !== oX ? oX : []).map(((XX, RX) => {
                const CX = null === QX || void 0 === QX ? void 0 : QX.inputs[RX];
                return (0, jn.jsxs)("div", {
                  className: Sa()("Baf2BenchInput", {
                    Spare: !CX
                  }),
                  children: [(0, jn.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [hX(XX), CX && (0, jn.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, jn.jsx)(Ba.b, {
                        itemName: CX.item,
                        amount: 0
                      })
                    })]
                  }), (0, jn.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: CX ? `\xd7${CX.amount}` : "\xa0"
                  })]
                }, XX)
              }))
            }), (0, jn.jsx)(jo, {
              running: "running" === TX,
              opMs: bX.opMs,
              opLeftMs: null !== (iX = null === GX || void 0 === GX ? void 0 : GX.opLeftMs) && void 0 !== iX ? iX : null,
              updateCount: dX.updateCount
            }), (0, jn.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jn.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: PX("buildAFactory2Game:machineOutput")
              }), (0, jn.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bX.outputSlots.map((XX => (0, jn.jsx)("div", {
                  children: hX(XX)
                }, XX)))
              })]
            })]
          }), null !== uX && (0, jn.jsx)(JA, {
            stored: uX,
            cap: jX,
            rates: null !== (LX = null === GX || void 0 === GX ? void 0 : GX.powerRates) && void 0 !== LX ? LX : null
          }), null !== TX && (0, jn.jsx)("div", {
            className: Sa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== TX
            }),
            children: PX(No(po, TX, GX, !1))
          }), QX && QX.inputs.length > 1 && (0, jn.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: PX("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, jn.jsx)(CA, {
            taught: eX,
            tier: NX
          }), QX && (0, jn.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: PX("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Vo(XX) {
      var RX;
      const CX = null !== (RX = xR[po].inputSlots) && void 0 !== RX ? RX : [];
      return {
        render: RX => {
          let {
            Ya: CX,
            renderSlot: fX
          } = RX;
          return (0, jn.jsx)(Bo, {
            Ya: CX,
            store: XX,
            renderSlot: fX
          })
        },
        quickMoveRange: [Math.min(...CX), Math.max(...CX) + 1],
        className: Qo(po)
      }
    }
    var Mo = CX(104),
      Uo = CX(1213),
      Fo = CX(3047);
    const xo = 600,
      yo = .5,
      ko = 4,
      mo = 1200,
      vo = 140,
      Ko = 100,
      qo = 32,
      Yo = 16,
      Do = 100.5,
      Io = 90,
      wo = 1.5,
      Ho = 50;

    function so(XX) {
      switch (MC(XX)) {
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
    const Oo = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function go(XX) {
      const RX = Math.ceil(60 * XX / Ko);
      return {
        fuel: Math.max(qo, RX),
        waste: Math.max(Yo, RX)
      }
    }

    function Eo(XX, RX, CX) {
      const [fX, aX, nX] = [XX - 2, RX - 2, CX - 2];
      return 2 * (fX * aX + aX * nX + nX * fX) * vo
    }

    function to(XX, RX, CX) {
      return Math.max(0, XX - 2) * Math.max(0, RX - 2) * Math.max(0, CX - 2)
    }

    function ro(XX, RX) {
      const [CX, fX, aX] = XX, nX = CX * fX * aX, AX = new Float32Array(nX);
      let oX = 0,
        iX = 0,
        LX = 0,
        cX = 0,
        dX = 0;
      const hX = (XX, nX, AX) => XX < 0 || XX >= CX || nX < 0 || nX >= fX || AX < 0 || AX >= aX ? 0 : RX[(nX * aX + AX) * CX + XX];
      for (let eX = 0; eX < fX; eX++)
        for (let XX = 0; XX < aX; XX++)
          for (let fX = 0; fX < CX; fX++) {
            const nX = (eX * aX + XX) * CX + fX,
              PX = RX[nX];
            if (1 === PX) {
              oX++;
              let RX = 0;
              for (const [CX, aX, nX] of Oo) {
                const AX = hX(fX + CX, eX + aX, XX + nX);
                1 !== AX && 2 !== AX || RX++
              }
              AX[nX] = xo * (1 + yo * Math.min(RX, ko)), cX += AX[nX]
            } else if (2 === PX) iX++;
            else if (3 === PX) {
              LX++;
              Oo.some((RX => {
                let [CX, aX, nX] = RX;
                return 1 === hX(fX + CX, eX + aX, XX + nX)
              })) && (dX += mo)
            }
          }
      const PX = Eo(CX + 2, fX + 2, aX + 2),
        GX = Math.min(cX, dX, PX),
        NX = oX > 0 ? cX * Ko / oX : 0;
      return {
        rods: oX,
        graphite: iX,
        channels: LX,
        fuelHeat: cX,
        cooling: dX,
        size: PX,
        max: GX,
        vol: nX,
        powerPerUnit: NX,
        pelletsPerMin: NX > 0 ? GX / NX * 60 : 0,
        waterPerS: GX * tX.k,
        rodHeat: AX
      }
    }
    const Xi = 0,
      Ri = 1,
      Ci = 6,
      fi = 7,
      ai = 8;

    function ni(XX, RX) {
      const [CX, fX, aX] = XX, nX = new Uint8Array(CX * fX * aX), AX = (XX, nX, AX) => XX < 0 || XX >= CX || nX < 0 || nX >= fX || AX < 0 || AX >= aX ? 0 : RX[(nX * aX + AX) * CX + XX];
      for (let oX = 0; oX < fX; oX++)
        for (let XX = 0; XX < aX; XX++)
          for (let fX = 0; fX < CX; fX++) {
            const iX = (oX * aX + XX) * CX + fX,
              LX = RX[iX];
            if (1 === LX) {
              let RX = 0;
              for (const [CX, aX, nX] of Oo) {
                const iX = AX(fX + CX, oX + aX, XX + nX);
                RX += 1 === iX || 2 === iX ? 1 : 0
              }
              nX[iX] = Ri + Math.min(RX, ko)
            } else if (3 === LX) {
              const RX = Oo.some((RX => {
                let [CX, aX, nX] = RX;
                return 1 === AX(fX + CX, oX + aX, XX + nX)
              }));
              nX[iX] = RX ? Ci : fi
            } else 2 === LX && (nX[iX] = ai)
          }
      return nX
    }

    function Ai(XX) {
      return XX.fuelHeat <= XX.cooling && XX.fuelHeat <= XX.size ? "fuel" : XX.cooling <= XX.size ? "cooling" : "size"
    }
    const oi = Io;

    function ii(XX, RX, CX) {
      return Math.round(XX * RX * CX * 25e3 * (1 + .25 * (Math.min(XX, RX, CX) - 2)))
    }

    function Li(XX) {
      return Math.max(0, Math.min(tX.c, XX))
    }

    function ci(XX, RX, CX) {
      const fX = RX * Li(CX);
      return XX <= 0 ? 0 : fX > 0 ? Math.min(200, 100 * XX / fX) : 200
    }

    function di(XX, RX) {
      const CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? wo : 1;
      return Math.min(XX.fuelHeat * CX, XX.cooling * Li(RX), XX.size * CX)
    }

    function Pi(XX) {
      return 2 + XX / 10
    }
    const Gi = "buildAFactory2Game:";

    function Ni(XX) {
      var RX;
      return null !== (RX = XX.baf2RxMood) && void 0 !== RX ? RX : function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const CX = [
          ["calm", 50],
          ["warm", oi],
          ["hot", Do]
        ];
        for (const [fX, aX] of CX)
          if (XX < aX + (fX === RX ? 3 : 0)) return fX;
        return "alarm"
      }(XX.baf2RxHeat)
    }
    const ei = 120;

    function bi(XX) {
      const RX = XX.baf2RxState;
      if ("running" === RX && XX.baf2RxHeat > Do) return {
        label: `${Gi}rxState_tooHot`,
        tone: "bad",
        fix: `${Gi}rxFix_tooHot`
      };
      switch (RX) {
        case "running":
          return {
            label: `${Gi}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Gi}rxState_idle`, tone: "off", fix: `${Gi}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Gi}rxState_scram`, tone: "off", fix: XX.baf2RxHeat < Ho ? `${Gi}rxFix_scramCool` : `${Gi}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Gi}rxState_${RX}`, tone: "off", fix: `${Gi}rxFix_${RX}`
          };
        case "melted":
          return {
            label: `${Gi}rxState_melted`, tone: "bad", fix: `${Gi}rxFix_melted`
          };
        default:
          return {
            label: `${Gi}rxState_${RX}`, tone: "warn", fix: `${Gi}rxFix_${RX}`
          }
      }
    }

    function Qi(XX) {
      const [RX, CX, fX] = XX.baf2RxStats;
      return {
        fuelHeat: RX,
        cooling: CX * (XX.baf2RxCryo ? Math.max(1, Li(XX.baf2RxWater / 100)) : 1),
        size: fX
      }
    }

    function Ti(XX) {
      var RX;
      const CX = "idle" === XX.baf2RxState || "running" === XX.baf2RxState && XX.baf2RxHeat <= Do || "scram" === XX.baf2RxState && XX.baf2RxHeat < Ho;
      if (0 === (XX.baf2RxFlags & uR) || !XX.baf2RxFormed || !CX) return null;
      const {
        fuelHeat: fX,
        cooling: aX,
        size: nX
      } = Qi(XX), AX = Math.min(fX, aX, nX), oX = Ai({
        fuelHeat: fX,
        cooling: aX,
        size: nX
      }), iX = "cooling" === oX && !0 === XX.baf2RxCryoOpen && !XX.baf2RxCryo, LX = null !== (RX = XX.baf2RxCells) && void 0 !== RX ? RX : "", cX = ("fuel" === oX || "cooling" === oX && !0 === XX.baf2RxCryo) && LX.length > 0 && !LX.includes(String(0)), dX = iX ? "Cryo" : "scram" === XX.baf2RxState ? "Off" : "";
      return AX < 12e3 ? {
        key: `${Gi}rxGrow_${cX?"full":oX}${dX}`,
        amount: AX
      } : null
    }

    function ui(XX, RX) {
      return XX[0] === RX[0] && XX[1] === RX[1] && XX[2] === RX[2]
    }

    function ji(XX) {
      return [...XX].sort(((XX, RX) => Number(RX[2] < RX[1]) - Number(XX[2] < XX[1])))
    }

    function Si(XX, RX) {
      return RX.some((RX => {
        let [CX, fX] = RX;
        return !(fX <= 0) && ["edge", "cap", "wall", "inside"].some((RX => CX === nf(XX, RX)))
      }))
    }

    function zi(XX, RX, CX) {
      const fX = XX.baf2RxFuel - XX.baf2RxPu > 0 ? CX : 0;
      return {
        full: XX.baf2RxWaste > RX - 3,
        fullInS: fX > 0 ? Math.max(0, RX - XX.baf2RxWaste) / fX : null
      }
    }
    const Wi = {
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

    function Zi(XX) {
      return Ji[XX]
    }
    const Ji = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Bi(XX) {
      let [RX, CX, fX] = XX;
      return Math.ceil(Eo(RX, CX, fX) * tX.k)
    }

    function Vi(XX, RX) {
      return "battery" === XX ? RX[0] * RX[1] * RX[2] : function(XX) {
        let [RX, CX, fX] = XX;
        return RX * CX * fX - Math.max(0, RX - 2) * Math.max(0, CX - 2) * Math.max(0, fX - 2)
      }(RX) - 1
    }

    function Mi(XX) {
      const RX = Math.max(0, XX);
      if (RX < 10) return String(Math.round(10 * RX) / 10);
      if (RX < 1e4) return Math.round(RX).toLocaleString("en-US");
      if (RX < 1e6) return `${RX<1e5?(Math.floor(RX/100)/10).toFixed(1):Math.floor(RX/1e3)}k`;
      const CX = RX / 1e6;
      return `${CX<10?(Math.floor(100*CX)/100).toFixed(2):CX<100?(Math.floor(10*CX)/10).toFixed(1):Math.floor(CX)}M`
    }

    function Ui(XX) {
      return XX <= 0 ? "0" : XX >= 10 ? String(Math.round(XX)) : XX.toFixed(XX >= 1 ? 1 : 2)
    }

    function Fi(XX) {
      const RX = tC(XX, 0),
        CX = tC(XX, sC(XX) - 1);
      return {
        lo: [Math.min(RX[0], CX[0]), Math.min(RX[1], CX[1]), Math.min(RX[2], CX[2])],
        hi: [Math.max(RX[0], CX[0]) + 1, Math.max(RX[1], CX[1]) + 1, Math.max(RX[2], CX[2]) + 1]
      }
    }

    function xi(XX, RX, CX) {
      const fX = [RX[0] - XX[0], RX[1] - XX[1], RX[2] - XX[2]],
        aX = [(XX[0] + RX[0]) / 2, (XX[1] + RX[1]) / 2, (XX[2] + RX[2]) / 2],
        nX = [];
      for (let AX = 0; AX < 3; AX++) {
        const oX = (AX + 1) % 3,
          iX = (AX + 2) % 3;
        for (const LX of [XX[oX], RX[oX]])
          for (const cX of [XX[iX], RX[iX]]) {
            const XX = [0, 0, 0],
              RX = [CX, CX, CX];
            XX[AX] = aX[AX], RX[AX] = fX[AX] + CX, XX[oX] = LX, XX[iX] = cX, nX.push([XX, RX])
          }
      }
      return nX
    }
    const yi = "buildAFactory2Game:",
      ki = [`${yi}colNorth`, `${yi}colEast`, `${yi}colSouth`, `${yi}colWest`];

    function mi(XX, RX) {
      const [CX, fX, aX] = XX.baf2ColAt;
      return `baf2col ${CX} ${fX} ${aX} ${RX}`
    }

    function vi(XX) {
      return function(XX) {
        if (!Number.isFinite(XX)) return "";
        const RX = Math.max(1, Math.round(XX));
        if (RX < 60) return `${RX}s`;
        const CX = RX % 60;
        return 0 === CX ? RX / 60 + "m" : `${Math.floor(RX/60)}m ${CX}s`
      }(function(XX) {
        const RX = Af.FOCUS_BY_LASERS[Math.max(0, Math.min(4, XX))];
        return RX > 0 ? Af.NOVA_FOCUS / RX : 1 / 0
      }(XX))
    }

    function Ki(XX) {
      const RX = Math.abs(Math.round(XX));
      return RX < 1e3 ? Math.round(XX).toLocaleString("en-US") : RX < 1e6 ? `${RX<1e5?(XX/1e3).toFixed(1).replace(/\.0$/,""):Math.round(XX/1e3)}k` : `${(XX/1e6).toFixed(RX<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function qi(XX, RX, CX) {
      if (Gf(RX) >= 0) {
        const RX = function(XX, RX) {
          return XX.find((XX => {
            let {
              focus: CX
            } = XX;
            return CX[0] === RX[0] && CX[2] === RX[2] && (RX[1] === CX[1] || RX[1] === CX[1] - 1)
          }))
        }(XX, CX);
        if (!RX) return null;
        const aX = function(XX) {
          let RX = 0,
            CX = 0;
          for (let fX = 0; fX < 4; fX++) RX += XX.laser[fX] ? 1 : 0, CX += XX.live[fX] ? 1 : 0;
          return {
            lasers: RX,
            live: CX,
            focusPerS: Af.FOCUS_BY_LASERS[CX],
            drawPerS: Af.LASER_DRAW * CX
          }
        }({
          laser: RX.lasers,
          live: RX.live
        });
        if (0 === aX.lasers || "noLasers" === RX.state) return {
          key: `${yi}lookColNoLasers`
        };
        if (0 === aX.live) return {
          key: `${yi}lookColOff_blocked`
        };
        if (!(RX.on && aX.live > 0) && ("running" !== (fX = RX.state) && "slowed" !== fX)) return {
          key: `${yi}lookColOff_${RX.state}`
        };
        if (aX.live < aX.lasers) return {
          key: `${yi}lookColLasersSome`,
          params: {
            lasers: String(aX.lasers),
            live: String(aX.live)
          }
        };
        const nX = RX.open.filter(Boolean).length;
        return nX < 4 ? {
          key: `${yi}lookColLasersSpots`,
          params: {
            live: String(aX.live),
            spots: String(nX),
            time: vi(aX.live)
          }
        } : {
          key: `${yi}lookColLasers`,
          params: {
            live: String(aX.live),
            time: vi(aX.live)
          }
        }
      }
      var fX;
      if (!Nf(RX)) return null;
      const aX = function(XX, RX) {
        for (const CX of XX) {
          const XX = Tf(CX.focus, [RX[0], RX[1], RX[2]]);
          if (XX && XX.FA === Af.LASER_D && CX.lasers[XX.dir]) return {
            entry: CX,
            dir: XX.dir
          }
        }
        return null
      }(XX, CX);
      if (!aX) return {
        key: `${yi}lookLaserNoCollider`
      };
      const {
        entry: nX,
        dir: AX
      } = aX;
      return nX.open[AX] ? nX.live[AX] ? {
        key: nX.on ? `${yi}lookLaserFiring` : `${yi}lookLaserReady`
      } : {
        key: `${yi}lookLaserBlocked`
      } : {
        key: `${yi}lookLaserClosed`
      }
    }

    function li(XX, RX) {
      const CX = [];
      for (let fX = 1; fX < Af.LASER_D; fX++) XX & 1 << RX * (Af.LASER_D - 1) + fX - 1 && CX.push(fX);
      return CX
    }
    const Yi = {
      firing: `${yi}colSlotFiring`,
      ready: `${yi}colSlotReady`,
      blocked: `${yi}colSlotBlocked`,
      empty: `${yi}colSlotEmpty`,
      closed: `${yi}colSlotClosed`
    };

    function Di(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const nX = na(XX),
        AX = na(RX),
        oX = na(CX),
        iX = oX.filter(Boolean).length,
        LX = nX.filter(Boolean).length,
        cX = [0, 1, 2, 3].map((XX => AX[XX] ? nX[XX] ? oX[XX] ? fX ? "firing" : "ready" : "blocked" : (XX => li(aX, XX).length > 0)(XX) ? "blocked" : "empty" : "closed")),
        dX = cX.indexOf("blocked"),
        hX = dX < 0 && LX > 0 ? cX.indexOf("empty") : -1;
      return cX.map(((XX, RX) => {
        const CX = RX === dX ? {
          key: `${yi}colSlotClear`
        } : RX === hX ? {
          key: `${yi}colSlotAdd`,
          params: {
            time: vi(Math.min(4, iX + 1))
          }
        } : null;
        return {
          dir: RX,
          tone: XX,
          title: {
            key: "blocked" !== XX || nX[RX] ? Yi[XX] : `${yi}colSlotGap`,
            keys: {
              dir: ki[RX]
            }
          },
          hint: CX
        }
      }))
    }

    function Ii(XX) {
      var RX;
      return "noPower" === XX.baf2ColState && XX.baf2ColRxState ? bi({
        baf2RxState: XX.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (RX = XX.baf2ColRxHeat) && void 0 !== RX ? RX : 0
      }) : null
    }

    function wi(XX) {
      const RX = na(XX.baf2ColSpots).filter(Boolean).length,
        CX = na(XX.baf2ColLive);
      let fX = 0,
        aX = 0;
      return na(XX.baf2ColLasers).forEach(((XX, RX) => {
        XX && (fX++, aX += CX[RX] ? 0 : 1)
      })), aX > 0 ? {
        key: `${yi}colSubSome`,
        params: {
          blocked: String(aX),
          lasers: String(fX)
        }
      } : RX < 4 ? {
        key: `${yi}colSubSpots`,
        params: {
          lasers: String(fX),
          spots: String(RX)
        }
      } : {
        key: `${yi}colSub`,
        params: {
          lasers: String(fX)
        }
      }
    }

    function Hi(XX) {
      const RX = Ii(XX);
      if ("idle" === XX.baf2ColRxState && RX) return {
        key: `${yi}colState_noPowerIdle`
      };
      if (RX) return {
        key: `${yi}colState_noPowerReactor`,
        keys: {
          state: RX.label
        }
      };
      if ("noInput" !== XX.baf2ColState) return {
        key: `${yi}colState_${XX.baf2ColState}`
      };
      const CX = String(Math.max(0, Af.NOVA_SA - XX.baf2ColSa)),
        fX = String(Math.max(0, Af.NOVA_GD - XX.baf2ColGd));
      return "0" !== CX && "0" !== fX ? {
        key: `${yi}colState_noInput`,
        params: {
          sa: CX,
          gd: fX
        }
      } : "0" !== CX ? {
        key: `${yi}colState_noStarAlloy`,
        params: {
          sa: CX
        }
      } : "0" !== fX ? {
        key: `${yi}colState_noGlowDust`,
        params: {
          gd: fX
        }
      } : {
        key: `${yi}colState_running`
      }
    }

    function si(XX) {
      return XX.baf2ColP < 0 ? `${yi}colNext` : function(XX) {
        const RX = XX.baf2ColState;
        return XX.baf2ColP >= 0 && ("blocked" === RX || "noLasers" === RX || "noPower" === RX)
      }(XX) ? `${yi}colStalled` : null === Oi(XX) ? `${yi}colMaking` : `${yi}colNovaIn`
    }

    function Oi(XX) {
      if (XX.baf2ColP < 0 || XX.baf2ColWant <= 0) return null;
      const RX = XX.baf2ColFocusPerS * Math.min(1, XX.baf2ColDraw / XX.baf2ColWant);
      return RX > 0 ? Math.max(0, Af.NOVA_FOCUS - XX.baf2ColP) / RX : null
    }

    function gi(XX, RX) {
      const CX = [];
      for (let fX = 1; fX <= 3; fX++) {
        const aX = [XX[0], XX[1] - fX, XX[2]];
        if (!RX(aX)) return CX;
        CX.push(aX)
      }
      return []
    }

    function Ei(XX, RX) {
      const CX = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let fX = 0; fX < 4; fX++) {
        const aX = fX,
          nX = Qf(XX.focus, aX, Af.LASER_D);
        if (XX.lasers[fX] || !XX.open[fX] || !RX(nX)) continue;
        const AX = [];
        for (let CX = 1; CX < Af.LASER_D; CX++) {
          const fX = Qf(XX.focus, aX, CX);
          RX(fX) || AX.push(fX)
        }
        CX.supports.push(...gi(nX, RX)), 0 === AX.length ? CX.free.push(nX) : (CX.blocked.push(nX), CX.gaps.push(...AX))
      }
      return CX
    }
    const ti = Af.LASER_D - .25,
      ri = 4,
      XL = 2,
      RL = 16;
    const CL = {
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
        blendMode: Fo.g.Standard,
        soft: !0
      },
      fL = {
        green: CL,
        pink: {
          ...CL,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function aL(XX, RX) {
      const CX = {
        ...RX.params
      };
      for (const [aX, nX] of Object.entries(null !== (fX = RX.keys) && void 0 !== fX ? fX : {})) {
        var fX;
        CX[aX] = XX(nX)
      }
      return CX
    }
    const nL = "buildAFactory2Game:",
      AL = 2 * Af.LASER_D + 1,
      oL = Af.LASER_D;

    function iL(XX) {
      return XX(`${nL}colFocusTip`, {
        need: Ki(Af.NOVA_FOCUS)
      })
    }

    function LL(XX, RX) {
      return XX(RX.key, aL(XX, RX))
    }

    function cL(XX) {
      const RX = XX.getStatus();
      return {
        status: RX,
        entry: RX ? XX.entryAtRoot(RX.baf2ColAt) : void 0
      }
    }

    function dL(XX, RX) {
      return {
        left: 100 * (oL + XX) / AL + "%",
        top: 100 * (oL + RX) / AL + "%"
      }
    }

    function hL(XX) {
      let {
        status: RX,
        entry: CX
      } = XX;
      const fX = na(RX.baf2ColLasers),
        aX = na(RX.baf2ColSpots),
        nX = na(RX.baf2ColLive),
        AX = !0 === (null === CX || void 0 === CX ? void 0 : CX.on),
        oX = Af.LASER_D,
        iX = [];
      for (let PX = 0; PX < 4; PX++) {
        const [XX, , RX] = bf[PX];
        if (nX[PX]) {
          const CX = 100 * (oX - 1) / AL,
            fX = XX + RX > 0 ? 100 * (oL + 1) / AL : 100 * (oL - (oX - 1)) / AL,
            aX = 100 * (oL + .35) / AL,
            nX = 30 / AL,
            LX = 0 !== XX ? {
              left: `${fX}%`,
              width: `${CX}%`,
              top: `${aX}%`,
              height: `${nX}%`
            } : {
              top: `${fX}%`,
              height: `${CX}%`,
              left: `${aX}%`,
              width: `${nX}%`
            };
          iX.push((0, jn.jsx)("i", {
            className: Sa()("Baf2ColDiagramBeam", {
              Off: !AX
            }),
            style: LX
          }, `beam${PX}`))
        }
        const CX = fX[PX] ? "Baf2ColDiagramLaser" : aX[PX] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        iX.push((0, jn.jsx)("i", {
          className: CX,
          style: dL(XX * oX, RX * oX)
        }, `spot${PX}`))
      }
      for (let PX = 0; PX < 4; PX++) {
        if (fX[PX] || !aX[PX]) continue;
        const [XX, , CX] = bf[PX];
        for (const fX of li(null !== (LX = RX.baf2ColGaps) && void 0 !== LX ? LX : 0, PX)) {
          var LX;
          iX.push((0, jn.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: dL(XX * fX, CX * fX)
          }, `gap${PX},${fX}`))
        }
      }
      for (const [PX, , GX] of null !== (cX = null === CX || void 0 === CX ? void 0 : CX.blockers) && void 0 !== cX ? cX : []) {
        var cX, dX, hX;
        const XX = PX - (null !== (dX = null === CX || void 0 === CX ? void 0 : CX.focus[0]) && void 0 !== dX ? dX : 0),
          RX = GX - (null !== (hX = null === CX || void 0 === CX ? void 0 : CX.focus[2]) && void 0 !== hX ? hX : 0);
        iX.push((0, jn.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: dL(XX, RX)
        }, `block${XX},${RX}`))
      }
      return (0, jn.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [iX, (0, jn.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function PL(XX) {
      let {
        status: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), fX = na(RX.baf2ColLive).filter(Boolean).length;
      return (0, jn.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, jn.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: iL(CX),
          children: CX(`${nL}colLadder`)
        }), (0, jn.jsx)("ul", {
          children: [1, 2, 3, 4].map((XX => (0, jn.jsx)("li", {
            className: Sa()({
              On: XX === fX
            }),
            children: CX(`${nL}colLadderChip`, {
              lasers: String(XX),
              time: vi(XX)
            })
          }, XX)))
        })]
      })
    }

    function GL(XX) {
      let {
        item: RX,
        ii: CX,
        need: fX,
        cap: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), AX = Math.min(CX, fX);
      return (0, jn.jsxs)("li", {
        className: Sa()("Baf2ColTile", {
          Short: CX < fX
        }),
        children: [(0, jn.jsx)(NL, {
          item: RX
        }), (0, jn.jsx)("b", {
          className: "Baf2ColTileValue",
          children: nX(`${nL}colOutOf`, {
            amount: String(AX),
            cap: String(fX)
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, jn.jsx)("i", {
            style: {
              width: 100 * AX / fX + "%"
            }
          })
        }), CX > fX && (0, jn.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: nX(`${nL}colIntakeHeld`, {
            amount: String(CX),
            cap: String(aX)
          })
        })]
      })
    }

    function NL(XX) {
      let {
        item: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)();
      return (0, jn.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, jn.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Xn.g)(CX, RX)
        })]
      })
    }

    function eL(XX) {
      switch (XX.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function bL(XX) {
      var RX, CX, aX;
      let {
        store: nX,
        close: AX
      } = XX;
      const {
        t: oX
      } = (0, Ja.E)(), iX = vA(), {
        status: LX,
        entry: cX
      } = function(XX) {
        const [RX, CX] = (0, fX.useState)((() => cL(XX)));
        return (0, fX.useEffect)((() => (CX(cL(XX)), XX.subscribe((() => {
          CX(cL(XX))
        })))), [XX]), RX
      }(nX), [dX, hX] = (0, fX.useState)(null), PX = null === LX || void 0 === LX ? void 0 : LX.baf2ColHold;
      (0, fX.useEffect)((() => {
        hX(null)
      }), [PX]);
      const GX = (0, fX.useRef)({
          p: -1,
          n: 0
        }),
        NX = null !== (RX = null === LX || void 0 === LX ? void 0 : LX.baf2ColP) && void 0 !== RX ? RX : -1;
      NX < GX.current.p && GX.current.n++, GX.current.p = NX;
      const eX = (0, fX.useRef)(null),
        [bX] = (0, fX.useState)((() => {
          return (XX = nX.heldAtOpen()) === df || XX === hf ? {
            key: `${yi}colBeltItIn`,
            item: XX
          } : null;
          var XX
        }));
      if (!LX) return null;
      const QX = LX.baf2ColMember,
        TX = LX.baf2ColP >= 0,
        uX = function(XX, RX) {
          if (XX.baf2ColP >= 0 && XX.baf2ColDraw > 0) {
            const RX = XX.baf2ColWant > 0 ? Math.min(1, XX.baf2ColDraw / XX.baf2ColWant) : 0;
            return {
              focus: XX.baf2ColFocusPerS * RX,
              draw: XX.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === XX.baf2ColState && RX && RX.draw > 0 ? {
            ...RX,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(LX, eX.current);
      eX.current = uX.draw > 0 ? uX : null;
      const jX = "slowed" === LX.baf2ColState || "noPower" === LX.baf2ColState,
        SX = Oi(LX),
        zX = null !== dX && void 0 !== dX ? dX : LX.baf2ColHold,
        WX = function(XX) {
          var RX, CX;
          return "idle" === XX.baf2ColRxState ? null : null !== (RX = null === (CX = Ii(XX)) || void 0 === CX ? void 0 : CX.fix) && void 0 !== RX ? RX : null
        }(LX),
        ZX = null === WX && null === bX ? function(XX) {
          var RX;
          const CX = XX.baf2ColSentTo;
          if (!CX) return null;
          const fX = null !== (RX = XX.baf2ColSentHeld) && void 0 !== RX ? RX : null;
          return {
            key: null === fX ? `${yi}colNovaSentToMachine` : `${yi}colNovaSentTo`,
            target: CX,
            ii: fX
          }
        }(LX) : null,
        JX = TX ? oX(`${nL}colFocusOf`, {
          focus: Ki(LX.baf2ColP),
          need: Ki(Af.NOVA_FOCUS)
        }) : null;
      return (0, jn.jsx)(QA.b, {
        close: AX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, jn.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jn.jsx)(Ba.b, {
                  itemName: of,
                  amount: 0
                })
              }), (0, jn.jsxs)("div", {
                children: [(0, jn.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Xn.g)(oX, of)
                }), (0, jn.jsx)("p", {
                  children: LL(oX, wi(LX))
                })]
              })]
            }), (0, jn.jsx)(TA.j, {
              onClick: AX
            })]
          }), (0, jn.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, jn.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, jn.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, jn.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: oX(si(LX), {
                    time: null === SX ? "" : Tn(oX, SX)
                  })
                }), (0, jn.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, jn.jsx)("i", {
                    style: {
                      width: (TX ? 100 * LX.baf2ColP / Af.NOVA_FOCUS : 0) + "%"
                    }
                  }, GX.current.n)
                }), (0, jn.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, jn.jsxs)("span", {
                    title: iL(oX),
                    children: [(0, jn.jsx)("b", {
                      children: Ki(uX.focus)
                    }), " ", oX(`${nL}colFocusPerS`)]
                  }), (0, jn.jsxs)("span", {
                    className: Sa()("Baf2ColDraw", {
                      Short: jX
                    }),
                    children: [(0, jn.jsx)(pa.c, {
                      name: "bolt"
                    }), jX ? oX(`${nL}colDrawOf`, {
                      draw: Ki(LX.baf2ColDraw),
                      want: Ki(LX.baf2ColWant)
                    }) : oX(`${nL}colPowerPerS`, {
                      rate: Ki(uX.draw)
                    })]
                  }), null !== JX && (0, jn.jsx)("span", {
                    className: "Soft",
                    children: JX
                  })]
                })]
              }), (0, jn.jsx)("p", {
                className: Sa()("Baf2ColState", eL(LX)),
                children: LL(oX, Hi(LX))
              }), null !== WX && (0, jn.jsx)("p", {
                className: "Baf2ColStateFix",
                children: oX(WX)
              }), null === WX && null !== bX && (0, jn.jsx)("p", {
                className: "Baf2ColStateFix",
                children: oX(bX.key, {
                  item: (0, Xn.g)(oX, bX.item)
                })
              }), ZX && (0, jn.jsx)("p", {
                className: "Baf2ColStateFix",
                children: oX(ZX.key, {
                  target: (0, Xn.g)(oX, ZX.target),
                  amount: String(null !== (CX = ZX.ii) && void 0 !== CX ? CX : 0)
                })
              }), (0, jn.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, jn.jsx)(GL, {
                  item: df,
                  ii: LX.baf2ColSa,
                  need: Af.NOVA_SA,
                  cap: Af.SA_CAP
                }), (0, jn.jsx)(GL, {
                  item: hf,
                  ii: LX.baf2ColGd,
                  need: Af.NOVA_GD,
                  cap: Af.GD_CAP
                }), (0, jn.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, jn.jsx)(NL, {
                    item: "Nova Matter"
                  }), (0, jn.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: oX(`${nL}colNovaHeld`, {
                      amount: String(LX.baf2ColOut),
                      cap: String(Af.OUT_CAP)
                    })
                  }), QX && (0, jn.jsx)(TA.n, {
                    className: "Baf2ColTake",
                    disabled: 0 === LX.baf2ColOut,
                    onClick: () => {
                      iX.send(mi(LX, "take"))
                    },
                    children: oX(`${nL}colTake`)
                  })]
                })]
              }), QX && (0, jn.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": zX,
                className: Sa()("Baf2ColHold", {
                  On: zX
                }),
                onClick: XX => {
                  XX.detail > 0 && XX.currentTarget.blur(), hX(!zX), iX.send(mi(LX, "hold " + (zX ? 0 : 1)))
                },
                children: [(0, jn.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, jn.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, jn.jsx)("b", {
                    children: oX(`${nL}colHold`)
                  }), (0, jn.jsx)("span", {
                    children: oX(`${nL}colHoldNote`)
                  })]
                })]
              })]
            }), (0, jn.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, jn.jsx)(hL, {
                status: LX,
                entry: cX
              }), (0, jn.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Di(LX.baf2ColLasers, LX.baf2ColSpots, LX.baf2ColLive, uX.beamsOn, null !== (aX = LX.baf2ColGaps) && void 0 !== aX ? aX : 0).map((XX => (0, jn.jsxs)("li", {
                  className: XX.tone,
                  children: [(0, jn.jsx)("b", {
                    children: LL(oX, XX.title)
                  }), null !== XX.hint && (0, jn.jsx)("span", {
                    children: LL(oX, XX.hint)
                  })]
                }, XX.dir)))
              }), (0, jn.jsx)(PL, {
                status: LX
              })]
            })]
          })]
        })
      })
    }
    const QL = "buildAFactory2Game:",
      TL = 36e5,
      uL = 864e5;

    function jL(XX, RX, CX) {
      return Math.max(0, Math.ceil((XX + RX - Math.max(CX, XX)) / 1e3))
    }

    function SL(XX) {
      return XX.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function zL(XX) {
      return "Homestead" === XX
    }

    function WL(XX) {
      return function(XX) {
        let RX = 0;
        for (const CX of XX) {
          const XX = /^Island ([1-9]\d{0,5})$/.exec(CX);
          XX && (RX = Math.max(RX, Number(XX[1])))
        }
        return `Island ${RX+1}`
      }(XX.map((XX => XX.baf2IslandName)))
    }

    function ZL(XX, RX) {
      return function(XX) {
        return `${QL}islandsBlocked${XX[0].toUpperCase()}${XX.slice(1)}`
      }("degraded" === XX && 0 === RX ? "stuck" : XX)
    }

    function JL(XX) {
      return XX.filter((XX => {
        var RX;
        return !XX.baf2IslandActive && void 0 === XX.baf2IslandUnreadable && void 0 === (null === (RX = XX.baf2IslandCoop) || void 0 === RX ? void 0 : RX.baf2CoopState)
      })).length
    }

    function pL(XX) {
      return "coopMoving" === XX || "coopUnreachable" === XX
    }

    function BL(XX, RX) {
      const CX = RX > 0;
      return {
        change: null === XX && !CX,
        switch: (null === XX || "degraded" === XX || pL(XX)) && !CX,
        rename: "loading" !== XX && "degraded" !== XX && "stuck" !== XX
      }
    }

    function VL(XX, RX) {
      return void 0 === XX || "corrupt" === XX && RX
    }
    const ML = MA;

    function UL(XX, RX, CX) {
      if (null !== XX && void 0 !== XX && XX.untilGone) {
        var fX;
        return !("dismiss" === XX.untilGone && void 0 === (null === (fX = RX.baf2IslandCoop) || void 0 === fX ? void 0 : fX.baf2CoopState)) && CX - XX.atMs < 32500
      }
      return void 0 !== XX && CX - XX.atMs < ML && RX.baf2IslandName === XX.from
    }
    const FL = MA;

    function xL(XX) {
      return "core" === (null === XX || void 0 === XX ? void 0 : XX.kind) ? XX.core : "islands" === (null === XX || void 0 === XX ? void 0 : XX.kind) ? XX.backToCore : void 0
    }

    function yL(XX) {
      return `\0${XX}\0`
    }

    function kL(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fX = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const nX of Object.keys(CX)) fX[nX] = yL(nX);
      let aX = Object.keys(fX).length > 0 ? XX(RX, fX) : XX(RX);
      for (const [nX, AX] of Object.entries(CX)) aX = aX.split(yL(nX)).join(AX);
      return aX
    }

    function mL(XX, RX) {
      return XX ? RX ? "enabled" : "disabled" : "hidden"
    }
    const vL = {
      removed: `${QL}islandsCoopRemoved`,
      deleted: `${QL}islandsCoopDeleted`,
      notReady: `${QL}islandsCoopNotReady`,
      gone: `${QL}islandsCoopGone`
    };

    function KL(XX) {
      var RX;
      return "member" !== (null === (RX = XX.baf2IslandCoop) || void 0 === RX ? void 0 : RX.baf2CoopRole) && "newer" !== XX.baf2IslandUnreadable
    }

    function qL(XX, RX, CX, fX, aX, nX) {
      const AX = XX.baf2IslandActive,
        oX = XX.baf2IslandUnreadable,
        iX = XX.baf2IslandCoop,
        LX = function(XX, RX, CX) {
          return {
            switch: XX.switch && void 0 === RX,
            delete: XX.change && VL(RX, CX)
          }
        }(RX, oX, fX),
        cX = AX && void 0 !== iX && void 0 === iX.baf2CoopState && "coopUnreachable" === nX,
        dX = {
          switch: mL((!AX || cX) && void 0 === oX, cX || LX.switch),
          switchLabel: cX ? "tryAgain" : "switch",
          rename: mL(!0, RX.rename),
          delete: mL(!AX, LX.delete),
          deleteWaits: !AX && VL(oX, fX),
          people: mL(void 0 !== XX.baf2IslandInvitable || aX && AX && void 0 === oX && void 0 === iX, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        hX = !AX && LX.delete;
      if (void 0 === iX) return CX ? {
        ...dX,
        delete: mL(!AX, !1),
        deleteWaits: !1,
        note: hX ? {
          key: `${QL}islandsCoopKeepOwn`
        } : null
      } : dX;
      const PX = iX.baf2CoopState,
        GX = iX.baf2CoopMembers.length > 1,
        NX = {
          ...dX,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== PX && "member" === iX.baf2CoopRole) return {
        ...NX,
        dismiss: mL(!0, RX.rename),
        note: {
          key: vL[PX],
          names: {
            owner: iX.baf2CoopOwner
          }
        }
      };
      if (void 0 !== PX) {
        let XX = {
          key: `${QL}islandsCoopOwnLost`
        };
        return hX && GX ? XX = {
          key: `${QL}islandsCoopDeleteMembers`
        } : hX && CX && (XX = {
          key: `${QL}islandsCoopKeepOwn`
        }), {
          ...NX,
          delete: mL(!AX, LX.delete && !GX && !CX),
          deleteWaits: dX.deleteWaits && !GX && !CX,
          note: XX
        }
      }
      if ("member" === iX.baf2CoopRole) return {
        ...dX,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: mL(!0, AX ? RX.switch : RX.rename)
      };
      const eX = iX.baf2CoopManageHere;
      let bX = null;
      var QX;
      eX || AX ? hX && GX ? bX = {
        key: `${QL}islandsCoopDeleteMembers`
      } : hX && CX && (bX = {
        key: `${QL}islandsCoopKeepOwn`
      }) : bX = {
        key: null !== (QX = iX.baf2CoopLeft) && void 0 !== QX && QX.length ? `${QL}islandsCoopManageThereClaim` : `${QL}islandsCoopManageThere`
      };
      return {
        ...dX,
        rename: mL(!0, RX.rename && eX),
        delete: mL(!AX, LX.delete && !GX && !CX),
        deleteWaits: dX.deleteWaits && !GX && !CX,
        people: "enabled",
        peopleLabel: "players",
        unshare: mL(eX && AX && !GX, RX.change),
        remove: eX,
        note: bX
      }
    }

    function lL(XX) {
      var RX;
      const CX = XX.baf2IslandCoop;
      if ("owner" !== (null === CX || void 0 === CX ? void 0 : CX.baf2CoopRole) || void 0 !== CX.baf2CoopState || null === (RX = CX.baf2CoopLeft) || void 0 === RX || !RX.length) return null;
      const fX = XX.baf2IslandActive && CX.baf2CoopManageHere;
      return {
        left: CX.baf2CoopLeft,
        claim: fX,
        goThere: !fX && CX.baf2CoopManageHere
      }
    }

    function YL(XX) {
      return XX.baf2CoopMembers.length >= XX.baf2CoopMax
    }

    function DL(XX, RX, CX) {
      return void 0 !== XX && RX < XX.answer && CX - XX.atMs < ML
    }
    const IL = "buildAFactory2Game:";

    function wL(XX, RX) {
      return {
        onKeyDown: CX => {
          CX.stopPropagation(), CX.nativeEvent.isComposing || 229 === CX.nativeEvent.keyCode || ("Enter" === CX.key ? (CX.preventDefault(), XX()) : "Escape" === CX.key && (CX.preventDefault(), RX()))
        }
      }
    }

    function HL(XX) {
      return {
        onKeyDown: RX => {
          "Escape" !== RX.key || RX.nativeEvent.isComposing || (RX.preventDefault(), RX.stopPropagation(), XX())
        }
      }
    }

    function sL(XX) {
      XX.currentTarget.select()
    }

    function OL(XX, RX) {
      (0, fX.useEffect)((() => {
        var CX;
        XX && (null === (CX = RX.current) || void 0 === CX || CX.scrollIntoView({
          block: "nearest"
        }))
      }), [XX, RX])
    }

    function gL(XX) {
      const [RX, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        const RX = document.querySelector(".UiRequests"),
          fX = XX.current;
        if (!RX || !fX || "undefined" === typeof ResizeObserver) return;
        const aX = () => {
          const XX = RX.getBoundingClientRect(),
            aX = fX.getBoundingClientRect(),
            nX = fX.parentElement,
            AX = nX && parseFloat(getComputedStyle(nX).paddingTop) || 0,
            oX = function(XX, RX, CX, fX) {
              if (!XX || XX.height <= 0 || XX.right <= RX.left || XX.left >= RX.right) return null;
              const aX = Math.max(fX, XX.bottom + 8);
              return {
                marginTop: Math.round(aX - fX),
                maxHeight: Math.max(0, Math.floor(CX - aX - fX))
              }
            }(XX, aX, window.innerHeight, AX);
          CX((XX => (null === XX || void 0 === XX ? void 0 : XX.marginTop) === (null === oX || void 0 === oX ? void 0 : oX.marginTop) && (null === XX || void 0 === XX ? void 0 : XX.maxHeight) === (null === oX || void 0 === oX ? void 0 : oX.maxHeight) ? XX : oX))
        };
        aX();
        const nX = new ResizeObserver(aX);
        return nX.observe(RX), window.addEventListener("resize", aX), () => {
          nX.disconnect(), window.removeEventListener("resize", aX)
        }
      }), [XX]), RX
    }

    function EL() {
      (0, fX.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function tL(XX) {
      (0, fX.useEffect)((() => {
        var RX;
        null === (RX = XX.current) || void 0 === RX || RX.focus()
      }), [XX])
    }

    function rL(XX) {
      const [RX, CX] = (0, fX.useState)(Date.now);
      return (0, fX.useEffect)((() => {
        const RX = window.setInterval((() => {
          CX(Date.now())
        }), XX);
        return () => {
          window.clearInterval(RX)
        }
      }), [XX]), RX
    }

    function Xc(XX) {
      let {
        tier: RX,
        t: CX
      } = XX;
      const {
        kind: fX,
        short: aX
      } = eX(RX), nX = PX(RX, GX), AX = CX(`${IL}${nX.key}`, {
        ...nX.params,
        name: CX(`${IL}${bX(RX).nameKey}`)
      });
      return (0, jn.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, jn.jsx)("span", {
          className: Sa()("Baf2IslandTierPip", {
            Stage: "tier" !== fX
          }),
          "aria-hidden": "true",
          children: aX
        }), AX]
      })
    }

    function Rc(XX) {
      let {
        note: RX,
        className: CX,
        t: fX
      } = XX;
      return (0, jn.jsx)("p", {
        className: Sa()("Baf2IslandNote", CX),
        children: kL(fX, RX.key, RX.names, RX.params)
      })
    }
    const Cc = "buildAFactory2Game:";

    function fc(XX) {
      let {
        message: RX,
        arrivedAtMs: CX,
        close: aX,
        leave: nX
      } = XX;
      const AX = vA(),
        {
          t: oX
        } = (0, Ja.E)(),
        iX = rL(1e3),
        LX = (0, fX.useRef)(null);
      EL(), (0, fX.useEffect)((() => {
        var XX;
        null === (XX = LX.current) || void 0 === XX || XX.focus()
      }), []);
      const cX = jL(CX, RX.baf2TransferInMs, iX),
        dX = CX + RX.baf2TransferInMs - 1e3,
        [hX, PX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        const XX = window.setTimeout((() => {
          PX(dX)
        }), Math.max(0, dX - Date.now()));
        return () => {
          window.clearTimeout(XX)
        }
      }), [dX]);
      const GX = hX === dX || iX >= dX,
        NX = RX.baf2TransferIsland,
        eX = RX.baf2TransferOwner;
      return (0, jn.jsx)(QA.b, {
        close: aX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jn.jsxs)("section", {
          ref: LX,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === eX ? kL(oX, `${Cc}islandsTransferOwn`, {
                  island: NX
                }) : kL(oX, `${Cc}islandsTransfer`, {
                  island: NX,
                  owner: eX
                })
              }), (0, jn.jsx)("p", {
                children: GX ? oX(`${Cc}islandsTransferNow`) : oX(`${Cc}islandsTransferIn`, {
                  time: Tn(oX, cX)
                })
              })]
            }), (0, jn.jsx)(TA.j, {
              ariaLabel: oX(`${Cc}islandsClose`),
              onClick: aX
            })]
          }), !GX && (0, jn.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, jn.jsx)("p", {
              className: "Baf2TransferNote",
              children: oX(`${Cc}islandsTransferNote`)
            }), (0, jn.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, jn.jsx)(TA.d, {
                onClick: () => {
                  AX.send("baf2coopstay"), nX()
                },
                children: oX(`${Cc}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var ac = CX(1585),
      nc = CX(1218),
      Ac = CX.n(nc);
    const oc = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const ic = "buildAFactory2Game:",
      Lc = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function cc(XX, RX, CX) {
      return void 0 === RX ? CX : "string" === typeof RX ? RX : Array.isArray(RX) ? RX.map((RX => "string" === typeof RX ? RX : "translationKey" in RX ? XX(RX.translationKey) : "")).join("") : XX(RX.translationKey)
    }

    function dc(XX) {
      const RX = {};
      for (const [CX, fX] of Object.entries(null !== XX && void 0 !== XX ? XX : {})) RX[CX] = fX < 0 ? Qn(fX) : fX.toLocaleString("en-US");
      return RX
    }

    function hc(XX, RX) {
      const CX = RX ? "touch" : "mouse";
      return {
        use: XX(`${ic}lookUse_${CX}`),
        Use: XX(`${ic}lookUseStart_${CX}`)
      }
    }
    const Pc = (0, fX.memo)((function(XX) {
      let {
        item: RX
      } = XX;
      return (0, jn.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, jn.jsx)(Ba.b, {
          itemName: RX,
          amount: 0
        })
      })
    }));

    function Gc(XX) {
      let {
        label: RX,
        percent: CX,
        progress: fX
      } = XX;
      return (0, jn.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, jn.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${RX}: ${fX}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": CX,
          children: (0, jn.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${CX}%`
            }
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: fX
        })]
      })
    }

    function Nc(XX) {
      let {
        chips: RX
      } = XX;
      return (0, jn.jsx)("span", {
        className: "Baf2QuestChips",
        children: RX.map((XX => {
          let [RX, CX, fX] = XX;
          const aX = CX >= fX;
          return (0, jn.jsxs)("span", {
            className: Sa()("Baf2QuestChip", {
              Met: aX
            }),
            children: [(0, jn.jsx)(Pc, {
              item: RX
            }), (0, jn.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: aX ? `\u2713${fX}` : `${CX}/${fX}`
            })]
          }, RX)
        }))
      })
    }

    function ec(XX, RX) {
      const {
        key: CX,
        params: fX
      } = PX(RX, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return XX(`${ic}${CX}`, {
        ...fX,
        name: XX(`${ic}${bX(RX).nameKey}`)
      })
    }

    function bc(XX) {
      let {
        core: RX,
        t: CX
      } = XX;
      const [fX, aX] = RX, nX = aX > 0 ? Math.floor(100 * fX / aX) : 100;
      return (0, jn.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": CX(`${ic}questCoreLabel`, {
          have: String(fX),
          need: String(aX)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": nX,
        children: [(0, jn.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: CX(`${ic}questCore`, {
            percent: String(nX)
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, jn.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${nX}%`
            }
          })
        })]
      })
    }

    function Qc(XX) {
      let {
        rows: RX,
        t: CX
      } = XX;
      const fX = RX.filter((XX => XX.done)).length;
      return (0, jn.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": CX(`${ic}questStepsProgress`, {
          done: String(fX),
          total: String(RX.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": RX.length,
        "aria-valuenow": fX,
        children: RX.map((XX => (0, jn.jsx)("span", {
          className: Sa()("Baf2QuestSegment", {
            Done: XX.done,
            Current: XX.current
          })
        }, XX.id)))
      })
    }
    const Tc = (0, fX.memo)(jc, uc);

    function uc(XX, RX) {
      const CX = CX => XX.view.itemNames[CX] === RX.view.itemNames[CX];
      return XX.t === RX.t && XX.extra === RX.extra && (null === XX.row.item || CX(XX.row.item)) && XX.row.madeFor.every(CX) && XX.row.also.every(CX) && Ac()(XX.row, RX.row)
    }

    function jc(XX) {
      let {
        row: RX,
        view: CX,
        t: fX,
        extra: aX
      } = XX;
      const {
        isTouchScreen: nX
      } = (0, Ta.n)(["isTouchScreen"]), AX = RX.item ? function(XX, RX, CX) {
        return 1 !== CX && oc.has(XX) ? Za(RX) : null
      }(RX.key, RX.item, RX.total) : null, oX = AX ? fX(AX) : RX.item ? cc(fX, CX.itemNames[RX.item], RX.item) : "", iX = RX.also.map((XX => cc(fX, CX.itemNames[XX], XX))), LX = iX.join(", "), cX = function(XX, RX) {
        var CX;
        return RX.length < 2 ? null !== (CX = RX[0]) && void 0 !== CX ? CX : "" : XX(`${ic}listAnd`, {
          rest: RX.slice(0, -1).join(XX(`${ic}listComma`)),
          last: RX[RX.length - 1]
        })
      }(fX, [oX, ...iX]), dX = fX(`${ic}${RX.key}`, {
        ...hc(fX, nX),
        ...dc(RX.params),
        item: oX,
        also: LX,
        itemList: cX,
        total: String(RX.total)
      }), [hX, ...PX] = dX.split("\n"), GX = RX.total > 1 && !RX.done && !RX.away;
      return (0, jn.jsxs)("li", {
        className: Sa()("Baf2QuestStep", {
          Done: RX.done,
          Current: RX.current,
          JustFinished: RX.justFinished,
          Away: RX.away
        }),
        children: [!RX.done && null !== RX.item && (0, jn.jsx)(Pc, {
          item: RX.item
        }), (RX.done || null === RX.item) && (0, jn.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: RX.done ? "\u2713" : "\u25cb"
        }), (0, jn.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jn.jsx)("strong", {
            children: hX
          }), PX.length > 0 && (0, jn.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: PX.join(" ")
          }), !RX.done && RX.madeFor.length > 0 && (0, jn.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: fX("buildAFactory2Game:questRowFor", {
              items: RX.madeFor.map((XX => cc(fX, CX.itemNames[XX], XX))).join(" \u2192 ")
            })
          }), GX && (0, jn.jsx)(Gc, {
            label: hX,
            percent: Math.round(100 * RX.amount / RX.total),
            progress: `${RX.amount.toLocaleString("en-US")}/${RX.total.toLocaleString("en-US")}`
          }), !RX.done && !RX.away && RX.chips && RX.chips.length > 0 && (0, jn.jsx)(Nc, {
            chips: RX.chips
          }), aX]
        })]
      })
    }
    const Sc = "buildAFactory2Game:",
      zc = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Wc = {
        on: `${Sc}tutorialButtonOn`,
        hud: `${Sc}tutorialButtonHud`,
        off: `${Sc}tutorialButtonOff`
      },
      Zc = {
        on: `${Sc}tutorialPickedOn`,
        hud: `${Sc}tutorialPickedHud`,
        off: `${Sc}tutorialPickedOff`
      };
    class Jc {
      constructor(XX, RX, CX) {
        this.commands = XX, this.quests = RX, this.toasts = CX
      }
      next() {
        const XX = function(XX) {
            return UX[(UX.indexOf(XX) + 1) % UX.length]
          }(this.quests.get().tutorial),
          RX = this.quests.setTutorial(XX);
        this.commands.send(`baf2tutorial ${XX} ${RX}`), this.toasts.show({
          baf2ToastText: [(0, xX.He)({
            translationKey: Zc[XX]
          }, xX.T.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function pc(XX, RX) {
      let [CX, fX] = RX;
      return XX(`${ic}${CX}`, dc(fX))
    }

    function Bc(XX) {
      let [RX, CX] = XX;
      return RX + JSON.stringify(CX)
    }

    function Vc(XX) {
      let {
        goal: RX,
        t: CX
      } = XX;
      return RX ? (0, jn.jsx)("span", {
        className: "Baf2BookGoal",
        children: CX(`${ic}${RX}`)
      }) : null
    }

    function Mc(XX) {
      let {
        view: RX,
        t: CX
      } = XX;
      if (!RX.name) return null;
      const fX = Ya(RX.rows);
      return (0, jn.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, jn.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: CX(`${ic}currentQuest`)
        }), (0, jn.jsx)("strong", {
          className: "Baf2BookTitle",
          children: pc(CX, RX.name)
        }), (0, jn.jsx)(Vc, {
          goal: RX.goal,
          t: CX
        }), fX.length > 1 && (0, jn.jsx)(Qc, {
          rows: fX,
          t: CX
        }), (0, jn.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: RX.rows.map((XX => (0, jn.jsx)(Tc, {
            row: XX,
            view: RX,
            t: CX
          }, XX.id)))
        }), RX.reward && (0, jn.jsxs)("span", {
          className: "Baf2BookReward",
          children: [CX(`${ic}questReward`), (0, jn.jsx)(Pc, {
            item: RX.reward
          }), cc(CX, RX.itemNames[RX.reward], RX.reward)]
        })]
      })
    }

    function Uc(XX) {
      let {
        quest: RX,
        upcoming: CX,
        t: fX
      } = XX;
      return (0, jn.jsxs)("li", {
        className: Sa()("Baf2BookQuest", {
          Done: RX[3],
          Upcoming: CX
        }),
        children: [(0, jn.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: RX[3] ? "\u2713" : "\u25cb"
        }), (0, jn.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, jn.jsx)("strong", {
            className: "Baf2BookTitle",
            children: pc(fX, RX)
          }), (0, jn.jsx)(Vc, {
            goal: RX[2],
            t: fX
          })]
        })]
      })
    }

    function Fc(XX) {
      let {
        done: RX,
        total: CX,
        t: fX
      } = XX;
      const aX = CX > 0 ? Math.round(100 * RX / CX) : 0,
        nX = fX(`${ic}questBookChapterProgress`, {
          done: String(RX),
          total: String(CX)
        });
      return (0, jn.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, jn.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": nX,
          "aria-valuemin": 0,
          "aria-valuemax": CX,
          "aria-valuenow": RX,
          children: (0, jn.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${aX}%`
            }
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2BookProgressText",
          children: nX
        })]
      })
    }

    function xc(XX) {
      let {
        view: RX,
        tier: CX,
        quests: fX,
        t: aX
      } = XX;
      const nX = CX === RX.tier,
        AX = (null !== fX && void 0 !== fX ? fX : []).filter((XX => !XX[4])),
        oX = (null !== fX && void 0 !== fX ? fX : []).filter((XX => XX[4])),
        iX = AX.filter((XX => XX[3])).length,
        LX = nX && RX.name ? Bc(RX.name) : null,
        cX = AX.findIndex((XX => !XX[3] && Bc(XX) === LX));
      return (0, jn.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, jn.jsx)("h3", {
            children: ec(aX, CX)
          }), AX.length > 0 && (0, jn.jsx)(Fc, {
            done: iX,
            total: AX.length,
            t: aX
          }), nX && RX.core && (0, jn.jsx)(bc, {
            core: RX.core,
            t: aX
          })]
        }), (0, jn.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === fX && nX && (0, jn.jsx)(Mc, {
            view: RX,
            t: aX
          }), AX.map(((XX, CX) => CX === cX ? (0, jn.jsx)(Mc, {
            view: RX,
            t: aX
          }, Bc(XX)) : (0, jn.jsx)(Uc, {
            quest: XX,
            upcoming: !XX[3],
            t: aX
          }, Bc(XX))))]
        }), nX && RX.side && (0, jn.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, jn.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: aX(`${ic}questSide`)
          }), (0, jn.jsx)("strong", {
            className: "Baf2BookTitle",
            children: pc(aX, RX.side.name)
          }), (0, jn.jsx)(Vc, {
            goal: RX.side.goal,
            t: aX
          }), (0, jn.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, jn.jsx)(Tc, {
              row: RX.side.row,
              view: RX,
              t: aX
            })
          })]
        }), oX.length > 0 && (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: aX(`${ic}questBookSidesDone`)
          }), (0, jn.jsx)("ol", {
            className: "Baf2BookQuests",
            children: oX.map((XX => (0, jn.jsx)(Uc, {
              quest: XX,
              upcoming: !1,
              t: aX
            }, Bc(XX))))
          })]
        })]
      })
    }

    function yc(XX) {
      var RX, CX, nX;
      let {
        store: AX,
        tutorial: oX,
        close: iX
      } = XX;
      const {
        t: LX
      } = (0, Ja.E)(), dX = (0, ac.d)(ya, AX.get()), hX = null !== (RX = dX.tier) && void 0 !== RX ? RX : 1, [PX, GX] = (0, fX.useState)(null), bX = (null === PX || void 0 === PX ? void 0 : PX.at) === hX ? PX.tier : hX, QX = (0, fX.useRef)(null), TX = null !== dX.chapters;
      (0, fX.useEffect)((() => {
        var XX;
        QX.current && (QX.current.scrollTop = 0);
        const RX = null === (XX = QX.current) || void 0 === XX ? void 0 : XX.querySelector(".Baf2BookQuest.Current");
        if (QX.current && RX) {
          const XX = RX.getBoundingClientRect().bottom - QX.current.getBoundingClientRect().bottom;
          XX > 0 && (QX.current.scrollTop += Math.min(XX, RX.getBoundingClientRect().top - QX.current.getBoundingClientRect().top))
        }
      }), [bX, TX]);
      const uX = null === (CX = dX.chapters) || void 0 === CX ? void 0 : CX.find((XX => {
        let [RX] = XX;
        return RX === bX
      }));
      return (0, jn.jsx)(QA.b, {
        close: iX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Lc,
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: LX(`${ic}questBookTitle`)
            }), (0, jn.jsx)(TA.n, {
              className: "Baf2BookTutorialButton",
              disabled: !dX.tutorialKnown,
              ariaLabel: LX(Wc[dX.tutorial]),
              title: LX(Wc[dX.tutorial]),
              onClick: () => {
                oX.next()
              },
              children: (0, jn.jsx)(pa.c, {
                name: zc[dX.tutorial]
              })
            }), (0, jn.jsx)(TA.j, {
              onClick: iX
            })]
          }), (0, jn.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": LX(`${ic}questBookChapters`),
            "data-pad-initial-area": !0,
            children: aX.slice(0, cX()).map(((XX, RX) => {
              const CX = RX + 1,
                {
                  kind: fX,
                  short: aX
                } = eX(CX),
                nX = NX(CX, hX),
                AX = nX ? LX(`${ic}coreAtomicHidden`) : ec(LX, CX);
              return (0, jn.jsx)("li", {
                children: (0, jn.jsx)("button", {
                  type: "button",
                  className: Sa()({
                    Stage: "tier" !== fX,
                    Atomic: "atomic" === fX,
                    Current: CX === hX,
                    Selected: CX === bX
                  }),
                  disabled: CX > hX,
                  "aria-pressed": CX === bX,
                  "aria-label": AX,
                  title: nX ? void 0 : AX,
                  onClick: () => {
                    GX({
                      tier: CX,
                      at: hX
                    })
                  },
                  children: nX ? "?" : aX
                })
              }, XX.nameKey)
            }))
          }), (0, jn.jsxs)("div", {
            ref: QX,
            className: "Baf2BookBody",
            children: [qa(dX) && bX === hX && (0, jn.jsx)("p", {
              className: "Baf2BookEmpty",
              children: LX(`${ic}questBookAllDone`)
            }), (0, jn.jsx)(xc, {
              view: dX,
              tier: bX,
              quests: null !== (nX = null === uX || void 0 === uX ? void 0 : uX[1]) && void 0 !== nX ? nX : null,
              t: LX
            })]
          })]
        })
      })
    }
    const kc = "buildAFactory2Game:";

    function mc(XX) {
      let {
        tiers: RX,
        from: CX,
        tier: fX,
        shown: aX,
        UP: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), oX = RX.map(((XX, RX) => {
        const oX = CX + RX,
          {
            kind: iX,
            short: LX
          } = eX(oX),
          cX = NX(oX, fX);
        return (0, jn.jsx)("li", {
          children: (0, jn.jsx)("button", {
            type: "button",
            className: Sa()({
              Stage: "tier" !== iX,
              Silhouette: cX,
              Reached: oX <= fX,
              Current: oX === fX,
              Next: oX === fX + 1,
              Selected: oX === aX
            }),
            disabled: cX,
            "aria-pressed": oX === aX,
            "aria-label": cX ? AX(`${kc}coreAtomicHidden`) : void 0,
            title: cX ? void 0 : AX(`${kc}${XX.nameKey}`),
            onClick: () => {
              nX(oX)
            },
            children: cX ? "?" : LX
          })
        }, XX.nameKey)
      }));
      return (0, jn.jsx)(jn.Fragment, {
        children: oX
      })
    }

    function vc(XX) {
      let {
        id: RX,
        label: CX,
        tiers: fX,
        from: aX,
        ...nX
      } = XX;
      return (0, jn.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, jn.jsx)("span", {
          id: RX,
          className: "Baf2CoreLadderLabel",
          children: CX
        }), (0, jn.jsx)("ol", {
          "aria-labelledby": RX,
          children: (0, jn.jsx)(mc, {
            ...nX,
            tiers: fX,
            from: aX
          })
        })]
      })
    }

    function Kc(XX) {
      const {
        t: RX
      } = (0, Ja.E)(), CX = aX.findIndex((XX => void 0 !== XX.stage)), fX = aX.findIndex((XX => void 0 !== XX.reactorTier)), nX = CX < 0 ? aX : aX.slice(0, CX), AX = CX < 0 ? [] : aX.slice(CX, fX < 0 ? void 0 : fX), iX = fX < 0 || !oX() ? [] : aX.slice(fX);
      return (0, jn.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, jn.jsx)(vc, {
          ...XX,
          id: "baf2CoreTiersLabel",
          label: RX(`${kc}coreTiersLabel`),
          tiers: nX,
          from: 1
        }), AX.length > 0 && (0, jn.jsx)(vc, {
          ...XX,
          id: "baf2CoreStagesLabel",
          label: RX(`${kc}coreStagesLabel`),
          tiers: AX,
          from: CX + 1
        }), iX.length > 0 && (0, jn.jsx)(vc, {
          ...XX,
          id: "baf2CoreAtomicLabel",
          label: RX(`${kc}coreAtomicLabel`),
          tiers: iX,
          from: fX + 1
        })]
      })
    }
    const qc = "buildAFactory2Game:";

    function lc(XX) {
      let {
        item: RX,
        itemNames: CX,
        children: fX
      } = XX;
      return (0, jn.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jn.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), (0, jn.jsx)(Va.e, {
          text: CX[RX]
        }), fX]
      })
    }

    function Yc(XX) {
      const RX = new Map;
      for (const {
          block: fX
        }
        of XX.newDeposits) {
        var CX;
        RX.set(fX, (null !== (CX = RX.get(fX)) && void 0 !== CX ? CX : 0) + 1)
      }
      return [...RX]
    }

    function Dc(XX) {
      let {
        value: RX,
        label: CX,
        more: fX
      } = XX;
      return (0, jn.jsxs)("li", {
        children: [(0, jn.jsx)("strong", {
          children: RX
        }), (0, jn.jsx)("span", {
          children: CX
        }), fX > 0 && (0, jn.jsxs)("em", {
          children: ["+", fX]
        })]
      })
    }

    function Ic(XX) {
      let {
        items: RX,
        itemNames: CX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), [nX, AX] = (0, fX.useState)(null), oX = null !== nX && RX.includes(nX) ? nX : null;
      return (0, jn.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, jn.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: aX(`${qc}coreRewardUnlocks`)
        }), (0, jn.jsx)("ul", {
          children: RX.map((XX => (0, jn.jsx)("li", {
            children: (0, jn.jsx)("button", {
              type: "button",
              className: Sa()("Baf2PanelIcon", {
                Picked: XX === oX
              }),
              title: (0, Xn.g)(aX, XX),
              "aria-label": (0, Xn.g)(aX, XX),
              "aria-pressed": XX === oX,
              onClick: () => {
                AX(XX === oX ? null : XX)
              },
              children: (0, jn.jsx)(Ba.b, {
                itemName: XX,
                amount: 0
              })
            })
          }, XX)))
        }), (0, jn.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== oX && (0, jn.jsxs)(jn.Fragment, {
            children: [(0, jn.jsx)(Va.e, {
              text: CX[oX]
            }), " \xb7 ", (0, jn.jsx)(Va.e, {
              text: CX[VX(oX)]
            })]
          }), null === oX && aX(`${qc}coreRecipeTap`)]
        })]
      })
    }

    function wc(XX) {
      var RX, CX;
      let {
        def: fX,
        tier: aX,
        itemNames: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), oX = aX > 1 ? bX(aX - 1) : void 0, iX = Math.round(2 * fX.islandRadius), LX = oX ? Math.round(2 * oX.islandRadius) : iX, cX = aX >= 3 ? zf(aX) : null;
      return (0, jn.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, jn.jsxs)("ul", {
          className: Sa()("Baf2CoreStats", {
            Four: null !== cX
          }),
          children: [(0, jn.jsx)(Dc, {
            value: `${iX}\xd7${iX}`,
            label: AX(`${qc}coreStatIsland`),
            more: iX - LX
          }), (0, jn.jsx)(Dc, {
            value: String(fX.machineAllowance),
            label: AX(`${qc}coreStatMachines`),
            more: fX.machineAllowance - (null !== (RX = null === oX || void 0 === oX ? void 0 : oX.machineAllowance) && void 0 !== RX ? RX : fX.machineAllowance)
          }), (0, jn.jsx)(Dc, {
            value: String(fX.beltAllowance),
            label: AX(`${qc}coreStatBelts`),
            more: fX.beltAllowance - (null !== (CX = null === oX || void 0 === oX ? void 0 : oX.beltAllowance) && void 0 !== CX ? CX : fX.beltAllowance)
          }), null !== cX && (0, jn.jsx)(Dc, {
            value: String(cX),
            label: AX(`${qc}coreStatStorage`),
            more: cX - (oX ? zf(aX - 1) : cX)
          })]
        }), fX.reward && (0, jn.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jn.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: AX(`${qc}coreRewardItem`)
          }), (0, jn.jsx)(lc, {
            item: fX.reward,
            itemNames: nX
          })]
        }), fX.newDeposits.length > 0 && (0, jn.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jn.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: AX(fX.newDeposits.length > 1 ? `${qc}coreRewardDeposits` : `${qc}coreRewardDeposit`)
          }), Yc(fX).map((XX => {
            let [RX, CX] = XX;
            return (0, jn.jsx)(lc, {
              item: RX,
              itemNames: nX,
              children: CX > 1 && ` \xd7${CX}`
            }, RX)
          }))]
        }), fX.unlocks.length > 0 && (0, jn.jsx)(Ic, {
          items: fX.unlocks,
          itemNames: nX
        }), (0, jn.jsx)(Hc, {
          tier: aX
        })]
      })
    }

    function Hc(XX) {
      let {
        tier: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), fX = Na[RX];
      if (!fX) return null;
      const aX = Ga(RX, 0, 0).barrierMax !== Ga(RX - 1, 0, 0).barrierMax;
      return (0, jn.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jn.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: aX ? ia.Chestplate : oa,
            amount: 0
          })
        }), CX(`${qc}gearPerkLine`, {
          perk: CX(`${qc}${fX}`)
        })]
      })
    }

    function sc(XX, RX) {
      return null === XX ? RX : XX.value
    }

    function Oc(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === XX || CX - XX.atMs >= fX ? null : aX(XX.value, RX) ? XX.armed ? null : XX : XX.armed ? XX : {
        ...XX,
        armed: !0
      }
    }

    function gc(XX, RX) {
      const CX = RX.filter((RX => {
        var CX;
        return !1 !== (null === (CX = XX.get(RX)) || void 0 === CX ? void 0 : CX.value)
      }));
      for (const [fX, aX] of XX) aX.value && !RX.includes(fX) && CX.push(fX);
      return CX
    }

    function Ec(XX, RX, CX, aX) {
      const [nX, AX] = (0, fX.useState)((() => new Map)), oX = () => {
        AX((RX => function(XX, RX, CX, fX) {
          var aX;
          let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            AX = null;
          for (const [oX, iX] of XX) {
            const aX = Oc(iX, RX(oX), CX, fX, nX);
            aX !== iX && (AX ??= new Map(XX), null === aX ? AX.delete(oX) : AX.set(oX, aX))
          }
          return null !== (aX = AX) && void 0 !== aX ? aX : XX
        }(RX, XX, Date.now(), CX, aX)))
      };
      (0, fX.useEffect)((() => {
        oX()
      }), [RX, CX]), (0, fX.useEffect)((() => {
        if (0 === nX.size) return;
        const XX = Math.min(...[...nX.values()].map((XX => XX.atMs))),
          RX = setTimeout(oX, Math.max(0, XX + CX - Date.now()) + 1);
        return () => {
          clearTimeout(RX)
        }
      }), [nX, RX, CX]);
      return [nX, (RX, CX) => {
        AX((fX => {
          const nX = new Map(fX);
          return nX.set(RX, function(XX, RX, CX) {
            return {
              value: XX,
              atMs: CX,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(XX, RX)
            }
          }(CX, XX(RX), Date.now(), aX)), nX
        }))
      }]
    }
    const tc = "buildAFactory2Game:";

    function rc(XX) {
      let {
        message: RX,
        itemNames: CX
      } = XX;
      const aX = vA(),
        {
          t: nX
        } = (0, Ja.E)(),
        [AX, oX] = (0, fX.useState)(!1),
        [iX, LX] = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MA;
          const [CX, fX] = Ec((RX => XX.includes(RX)), XX, RX, Object.is);
          return [gc(CX, XX), fX]
        }(RX.baf2CoreBankPaused),
        cX = new Set(iX),
        dX = [...RX.baf2CoreBanked];
      for (const fX of cX) dX.some((XX => {
        let [RX] = XX;
        return RX === fX
      })) || dX.push([fX, 0]);
      return 0 === dX.length ? null : (0, jn.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, jn.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": AX,
          onClick: () => {
            oX(!AX)
          },
          children: [(0, jn.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: nX(`${tc}coreBankedLater`)
          }), (0, jn.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: dX.map((XX => {
              let [RX, CX] = XX;
              const fX = cX.has(RX);
              return (0, jn.jsxs)("span", {
                className: Sa()({
                  Paused: fX
                }),
                title: fX ? nX(`${tc}coreBankPausedTag`) : void 0,
                children: [(0, jn.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, jn.jsx)(Ba.b, {
                    itemName: RX,
                    amount: 0
                  })
                }), CX, fX && (0, jn.jsx)(pa.c, {
                  name: "pause"
                })]
              }, RX)
            }))
          }), (0, jn.jsx)(pa.c, {
            name: AX ? "angle-up" : "angle-down"
          })]
        }), AX && (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)("ul", {
            children: dX.map((XX => {
              let [RX, fX] = XX;
              const AX = cX.has(RX);
              return (0, jn.jsxs)("li", {
                children: [(0, jn.jsxs)(lc, {
                  item: RX,
                  itemNames: CX,
                  children: [(0, jn.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: fX
                  }), AX && (0, jn.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: nX(`${tc}coreBankPausedTag`)
                  })]
                }), (0, jn.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, jn.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === fX,
                    onClick: () => {
                      aX.send(`baf2corewithdraw ${fX} ${RX}`)
                    },
                    children: nX(`${tc}coreTake`)
                  }), (0, jn.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      aX.send(`${uX} ${RX}`), LX(RX, !AX)
                    },
                    children: nX(AX ? `${tc}coreBankResume` : `${tc}coreBankStop`)
                  })]
                })]
              }, RX)
            }))
          }), (0, jn.jsx)("p", {
            className: "Baf2CoreHint",
            children: nX(`${tc}coreBankNote`)
          })]
        })]
      })
    }
    const Xd = "buildAFactory2Game:";

    function Rd(XX) {
      const RX = Math.max(0, Math.floor(XX));
      return `${Math.floor(RX/60)}:${String(RX%60).padStart(2,"0")}`
    }

    function Cd(XX) {
      let {
        item: RX
      } = XX;
      return (0, jn.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, jn.jsx)(Ba.b, {
          itemName: RX,
          amount: 0
        })
      })
    }

    function fd() {
      return (0, jn.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, jn.jsx)(pa.c, {
          name: "bolt"
        })
      })
    }

    function nd(XX) {
      let {
        charge: RX,
        hint: CX,
        itemNames: fX
      } = XX;
      const aX = vA(),
        {
          t: nX
        } = (0, Ja.E)(),
        [AX, oX, iX, LX, cX, dX, hX] = RX,
        [PX, GX] = function(XX) {
          var RX;
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MA,
            fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [aX, nX] = Ec((() => XX), XX, CX, fX);
          return [sc(null !== (RX = aX.get("")) && void 0 !== RX ? RX : null, XX), XX => {
            nX("", XX)
          }]
        }(hX),
        NX = PX === hX ? dX : !PX,
        eX = LX >= cX,
        bX = AX.find((XX => {
          let [, RX, CX] = XX;
          return CX < .9 * RX
        }));
      let QX = `${Xd}coreChargeWaiting`,
        TX = {};
      return eX ? QX = `${Xd}coreChargeDone` : PX ? QX = `${Xd}coreChargeStopped` : NX && CX ? (QX = `${Xd}${CX[0]}`, TX = {
        item: (0, Xn.g)(nX, CX[1])
      }) : NX && bX ? (QX = `${Xd}coreChargeShort`, TX = {
        item: (0, Xn.g)(nX, bX[0])
      }) : NX && oX > 0 && !iX ? QX = `${Xd}coreChargePower` : NX && (QX = `${Xd}coreChargeRunning`), (0, jn.jsxs)("div", {
        className: Sa()("Baf2CoreCharge", {
          Waiting: !NX && !eX,
          Done: eX
        }),
        children: [(0, jn.jsxs)("h4", {
          children: [nX(`${Xd}coreChargeTitle`), (0, jn.jsx)("span", {
            children: nX(`${Xd}coreChargeProgress`, {
              done: Rd(LX),
              need: Rd(cX)
            })
          })]
        }), (0, jn.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, jn.jsx)("div", {
            style: {
              width: 100 * Math.min(LX, cX) / cX + "%"
            }
          })
        }), (0, jn.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [AX.map((XX => {
            var RX;
            let [CX, aX, AX] = XX;
            const oX = AX >= .9 * aX;
            return (0, jn.jsxs)("li", {
              className: Sa()({
                Done: oX,
                Short: NX && !oX
              }),
              children: [(0, jn.jsx)(Cd, {
                item: CX
              }), (0, jn.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, jn.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jn.jsx)(Va.e, {
                    text: null !== (RX = fX[CX]) && void 0 !== RX ? RX : CX
                  }), (0, jn.jsx)("span", {
                    children: nX(`${Xd}coreChargeItem`, {
                      now: String(AX),
                      need: String(aX)
                    })
                  })]
                }), (0, jn.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, jn.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*AX/aX)}%`
                    }
                  })
                })]
              })]
            }, CX)
          })), oX > 0 && (0, jn.jsxs)("li", {
            className: Sa()("Baf2CoreChargePower", {
              Short: NX && !iX
            }),
            children: [(0, jn.jsx)(fd, {}), (0, jn.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jn.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jn.jsx)("span", {
                  children: nX(`${Xd}coreChargePowerRow`, {
                    power: EX(oX)
                  })
                })
              })
            })]
          })]
        }), (0, jn.jsx)("p", {
          className: "Baf2CoreHint",
          children: nX(QX, TX)
        }), !eX && (NX || PX) && (0, jn.jsx)("button", {
          type: "button",
          className: Sa()("Baf2CoreChargeToggle", {
            Stopped: PX
          }),
          onClick: () => {
            aX.send(SX), GX(!PX)
          },
          children: nX(PX ? `${Xd}coreChargeRestart` : `${Xd}coreChargeStop`)
        })]
      })
    }

    function Ad(XX) {
      let {
        charge: RX,
        reached: CX,
        itemNames: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)();
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2CoreCharge", {
          Done: CX
        }),
        children: [(0, jn.jsxs)("h4", {
          children: [aX(`${Xd}coreChargeTitle`), (0, jn.jsx)("span", {
            children: aX(`${Xd}coreChargeSpecTime`, {
              time: Rd(RX.seconds)
            })
          })]
        }), (0, jn.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [RX.items.map((XX => {
            var RX;
            let {
              item: nX,
              amount: AX
            } = XX;
            return (0, jn.jsxs)("li", {
              className: Sa()({
                Done: CX
              }),
              children: [(0, jn.jsx)(Cd, {
                item: nX
              }), (0, jn.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, jn.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jn.jsx)(Va.e, {
                    text: null !== (RX = fX[nX]) && void 0 !== RX ? RX : nX
                  }), (0, jn.jsx)("span", {
                    children: aX(`${Xd}coreChargeSpecItem`, {
                      need: String(AX)
                    })
                  })]
                })
              })]
            }, nX)
          })), RX.powerPerS > 0 && (0, jn.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, jn.jsx)(fd, {}), (0, jn.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jn.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jn.jsx)("span", {
                  children: aX(`${Xd}coreChargePowerRow`, {
                    power: EX(RX.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const od = "buildAFactory2Game:";

    function Ld(XX) {
      let {
        def: RX,
        reached: CX,
        banked: fX,
        itemNames: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)();
      return (0, jn.jsx)("ul", {
        className: "Baf2CoreCost",
        children: RX.cost.map((XX => {
          let {
            item: RX,
            amount: AX
          } = XX;
          const oX = CX ? 0 : fX(RX);
          return (0, jn.jsx)("li", {
            children: (0, jn.jsx)(lc, {
              item: RX,
              itemNames: aX,
              children: (0, jn.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: oX > 0 ? nX(`${od}coreBankedFor`, {
                  amount: String(oX),
                  total: String(AX)
                }) : `\xd7${AX}`
              })
            })
          }, RX)
        }))
      })
    }

    function cd(XX, RX) {
      if (RX >= cX()) return XX(`${od}coreMaxTier`);
      const CX = LX[RX + 1];
      return CX && !CX.startsWith("upgradeCore") ? XX(`${od}coreGateQuest`, {
        quest: XX(`${od}quest_${CX}`)
      }) : XX(`${od}coreGateClosed`)
    }

    function dd() {
      const {
        t: XX
      } = (0, Ja.E)(), RX = vA(), CX = (0, fX.useRef)(null), aX = (0, fX.useRef)(Date.now());
      return OL(!0, CX), (0, jn.jsx)("div", {
        ref: CX,
        className: "Baf2CoreGrow",
        children: (0, jn.jsx)(TA.n, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - aX.current >= 600 && RX.send(TX)
          },
          children: XX(`${od}coreGrow`)
        })
      })
    }

    function hd(XX) {
      let {
        message: RX,
        itemNames: CX,
        next: fX
      } = XX;
      const aX = vA(),
        {
          t: nX
        } = (0, Ja.E)(),
        AX = RX.baf2CoreTier,
        oX = RX.baf2CoreReady,
        iX = RX.baf2CoreNeeds.filter((XX => {
          let [, RX, CX, fX] = XX;
          return fX > 0 && RX < CX
        })),
        LX = RX.baf2CoreNeeds.every((XX => {
          let [, RX, CX] = XX;
          return RX >= CX
        })),
        cX = RX.baf2CoreKeep;
      return (0, jn.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [oX && (0, jn.jsx)(dd, {}), (0, jn.jsx)("h3", {
            children: nX(`${od}coreBring`)
          }), (0, jn.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: RX.baf2CoreNeeds.map((XX => {
              let [RX, fX, AX, oX] = XX;
              return (0, jn.jsxs)("li", {
                className: Sa()({
                  Done: fX >= AX
                }),
                children: [(0, jn.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, jn.jsx)(Ba.b, {
                    itemName: RX,
                    amount: 0
                  })
                }), (0, jn.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, jn.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, jn.jsx)(Va.e, {
                      text: CX[RX]
                    }), (0, jn.jsxs)("span", {
                      children: [fX, "/", AX]
                    })]
                  }), (0, jn.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, jn.jsx)("div", {
                      style: {
                        width: 100 * fX / AX + "%"
                      }
                    }), oX > 0 && (0, jn.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * oX / AX + "%"
                      }
                    })]
                  })]
                }), oX > 0 && fX < AX && (0, jn.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    aX.send(`${jX} ${RX}`)
                  },
                  children: nX(`${od}coreDeposit`, {
                    amount: String(oX)
                  })
                })]
              }, RX)
            }))
          }), RX.baf2CoreCharge && (0, jn.jsx)(nd, {
            charge: RX.baf2CoreCharge,
            hint: RX.baf2CoreChargeHint,
            itemNames: CX
          }), !oX && iX.length > 1 && (0, jn.jsx)(TA.n, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              aX.send(TX)
            },
            children: nX(`${od}coreHandOver`)
          }), !oX && void 0 !== cX && (0, jn.jsx)("p", {
            className: "Baf2CoreHint",
            children: nX(`${od}coreKeepRest`, {
              item: (0, Xn.g)(nX, cX)
            })
          }), !oX && !LX && 0 === iX.length && void 0 === cX && (0, jn.jsx)("p", {
            className: "Baf2CoreHint",
            children: nX(`${od}coreNothingHeld`)
          }), (0, jn.jsx)(rc, {
            message: RX,
            itemNames: CX
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jn.jsx)("h3", {
            children: nX(`${od}coreRewards`)
          }), (0, jn.jsx)(wc, {
            def: fX,
            tier: AX + 1,
            itemNames: CX
          })]
        })]
      })
    }

    function Pd(XX) {
      let {
        message: RX,
        itemNames: CX,
        shown: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), nX = RX.baf2CoreTier, AX = bX(fX), oX = fX <= nX, iX = new Map(RX.baf2CoreBanked), LX = !QX(nX, zX(RX)) && fX === nX;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2CoreBody", {
          Locked: !oX
        }),
        children: [(0, jn.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jn.jsx)("h3", {
            children: aX(oX ? `${od}coreItTook` : `${od}coreItNeeds`)
          }), 0 === AX.cost.length && (0, jn.jsx)("p", {
            className: "Baf2CoreHint",
            children: aX(`${od}coreTierStart`)
          }), AX.cost.length > 0 && (0, jn.jsx)(Ld, {
            def: AX,
            reached: oX,
            banked: XX => {
              var RX;
              return function(XX, RX, CX, fX) {
                let aX = XX;
                for (let AX = RX + 2; AX <= CX; AX++) {
                  var nX;
                  const XX = bX(AX).cost.find((XX => XX.item === fX)),
                    RX = Math.min(aX, null !== (nX = null === XX || void 0 === XX ? void 0 : XX.amount) && void 0 !== nX ? nX : 0);
                  if (AX === CX) return RX;
                  aX -= RX
                }
                return 0
              }(null !== (RX = iX.get(XX)) && void 0 !== RX ? RX : 0, nX, fX, XX)
            },
            itemNames: CX
          }), AX.charge && (0, jn.jsx)(Ad, {
            charge: AX.charge,
            reached: oX,
            itemNames: CX
          }), LX && (0, jn.jsxs)(jn.Fragment, {
            children: [(0, jn.jsx)("p", {
              className: "Baf2CoreHint",
              children: cd(aX, nX)
            }), (0, jn.jsx)(rc, {
              message: RX,
              itemNames: CX
            })]
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jn.jsx)("h3", {
            children: aX(oX ? `${od}coreGave` : `${od}coreLockedRewards`)
          }), (0, jn.jsx)(wc, {
            def: AX,
            tier: fX,
            itemNames: CX
          })]
        })]
      })
    }

    function Gd(XX, RX) {
      const {
        key: CX,
        params: fX
      } = PX(RX - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return XX(`${od}${CX}`, fX)
    }
    const Nd = "buildAFactory2Game:",
      ed = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      bd = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Qd(XX) {
      let {
        view: RX,
        close: CX,
        askIslands: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), [AX, oX] = (0, fX.useState)(!1);
      (0, fX.useEffect)((() => {
        if (!AX) return;
        const XX = window.setTimeout((() => {
          oX(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(XX)
        }
      }), [AX]);
      const {
        message: iX,
        itemNames: LX
      } = RX, cX = iX.baf2CoreTier, dX = bX(cX), hX = QX(cX, zX(iX)), [NX, eX] = iX.baf2CoreMachines, [TX, uX] = iX.baf2CoreBelts, jX = iX.baf2CoreStorage, SX = iX.baf2CoreReady, [WX, ZX] = (0, fX.useState)(null), JX = (null === WX || void 0 === WX ? void 0 : WX.at) === cX && WX.ready === SX ? WX.tier : hX ? cX + 1 : cX;
      let pX = "coreTierLocked";
      JX <= cX ? pX = "coreTierReached" : JX === cX + 1 && (pX = "coreTierNext");
      const BX = nX(`${Nd}${bX(JX).nameKey}`),
        VX = JX === cX + 1 ? hX : null,
        MX = PX(JX, {
          tier: pX,
          stage: ed[pX],
          atomic: bd[pX]
        }),
        UX = nX(`${Nd}${MX.key}`, {
          ...MX.params,
          name: BX
        }),
        FX = PX(cX, GX),
        xX = nX(`${Nd}${FX.key}`, {
          ...FX.params,
          name: nX(`${Nd}${dX.nameKey}`)
        });
      return (0, jn.jsx)(QA.b, {
        close: CX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2CoreTitle",
                children: nX(`${Nd}coreTitle`)
              }), void 0 !== iX.baf2CoreIslandName && (0, jn.jsx)("p", {
                className: "Baf2CoreIsland",
                children: iX.baf2CoreIslandName
              }), (0, jn.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, jn.jsx)("span", {
                  children: xX
                }), (0, jn.jsx)("span", {
                  className: Sa()({
                    Full: NX >= eX
                  }),
                  children: nX(`${Nd}coreMachineCount`, {
                    amount: String(NX),
                    total: String(eX)
                  })
                }), (0, jn.jsx)("span", {
                  className: Sa()({
                    Full: TX >= uX
                  }),
                  children: nX(`${Nd}coreBeltCount`, {
                    amount: String(TX),
                    total: String(uX)
                  })
                }), void 0 !== jX && (0, jn.jsx)("span", {
                  className: Sa()({
                    Full: jX[0] >= jX[1]
                  }),
                  children: nX(`${Nd}coreStorageCount`, {
                    amount: String(jX[0]),
                    total: String(jX[1])
                  })
                })]
              })]
            }), (0, jn.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [iX.baf2CoreIslands && (0, jn.jsx)(TA.d, {
                className: "Baf2CoreIslandsButton",
                disabled: AX,
                onClick: () => {
                  oX(!0), aX()
                },
                children: nX(`${Nd}islandsOpenButton`)
              }), (0, jn.jsx)(TA.j, {
                onClick: CX
              })]
            })]
          }), (0, jn.jsx)(Kc, {
            tier: cX,
            shown: JX,
            UP: XX => {
              ZX({
                tier: XX,
                at: cX,
                ready: SX
              })
            }
          }), (0, jn.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [UX, JX > cX + 1 && (0, jn.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Gd(nX, JX)
            })]
          }), 6 === JX && JX > cX && (0, jn.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: nX(`${Nd}coreStagesNote`)
          }), 11 === JX && JX > cX && (0, jn.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: nX(`${Nd}coreAtomicNote`)
          }), VX && (0, jn.jsx)(hd, {
            message: iX,
            itemNames: LX,
            next: VX
          }), !VX && (0, jn.jsx)(Pd, {
            message: iX,
            itemNames: LX,
            shown: JX
          })]
        })
      })
    }
    const Td = {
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
    const ud = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: an,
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

    function jd(XX) {
      return XX.baf2DropCometOreOnly ? "dropCometOre" : XX.baf2DropCometIsotope ? "seed" === XX.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Sd(XX) {
      let {
        message: RX,
        quests: CX,
        close: aX,
        leave: nX
      } = XX;
      const AX = vA(),
        {
          t: oX
        } = (0, Ja.E)(),
        iX = (0, ac.d)(ya, CX.get()),
        LX = function(XX) {
          var RX;
          if (!FX(XX.tutorial)) return null;
          const CX = XX.rows.find((XX => XX.current)),
            fX = CX ? Td[CX.key] : void 0;
          return null !== (RX = null !== fX && void 0 !== fX ? fX : XX.side ? Td[XX.side.row.key] : void 0) && void 0 !== RX ? RX : null
        }(iX),
        cX = null === iX.tier || Ln(iX.tier),
        dX = cX ? ud : ud.filter((XX => {
          let {
            item: RX
          } = XX;
          return RX !== an
        })),
        [hX, PX] = (0, fX.useState)(null),
        GX = null !== hX && void 0 !== hX ? hX : !RX.baf2DropFoundSalvage && cX,
        NX = RX.baf2DropRuinDistance,
        eX = RX.baf2DropComet,
        bX = RX.baf2DropOldWorks,
        QX = RX.baf2DropGrove,
        TX = function(XX) {
          return 2 + Number(void 0 !== XX.baf2DropComet) + Number(!!XX.baf2DropOwedComet || void 0 !== XX.baf2DropOwedWaitMinutes) + Number(void 0 !== XX.baf2DropDigDistance) + Number(void 0 !== XX.baf2DropOldWorks) + Number(void 0 !== XX.baf2DropGrove)
        }(RX),
        uX = XX => {
          AX.send(function(XX) {
            return `baf2drop ${XX}`
          }(XX)), nX()
        };
      let jX = oX("buildAFactory2Game:dropRuinNone");
      if (null !== NX) {
        let XX = RX.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        RX.baf2DropRuinOldWorks && (XX = "dropRuinOldWorks");
        const CX = void 0 === RX.baf2DropRuinCluster ? oX("buildAFactory2Game:dropRuinOpen") : oX("buildAFactory2Game:dropRuinCluster", {
          count: String(RX.baf2DropRuinCluster)
        });
        jX = `${oX(`buildAFactory2Game:${XX}`,{distance:String(NX)})} ${CX}`
      }
      let SX = oX("buildAFactory2Game:dropBelowDescription");
      void 0 !== RX.baf2DropBelowLook && (SX = oX("buildAFactory2Game:dropBelowLook", {
        look: oX(RX.baf2DropBelowLook)
      }));
      const zX = "buildAFactory2Game:wildsRegion_survivorGrove" === RX.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        WX = Tn(oX, 60 * function(XX) {
          const [RX, CX] = (0, fX.useState)((() => Date.now())), [aX, nX] = (0, fX.useState)(RX);
          return (0, fX.useEffect)((() => {
            const XX = Date.now();
            CX(XX), nX(XX)
          }), [XX]), (0, fX.useEffect)((() => {
            const XX = window.setInterval((() => {
              nX(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(XX)
            }
          }), []), Math.max(1, XX.baf2DropRenewMinutes - Math.floor((aX - RX) / 6e4))
        }(RX)),
        ZX = function(XX, RX, CX) {
          return "ruin" === XX && !CX || "owed" === XX && !RX.baf2DropOwedComet ? null : XX
        }(LX, RX, null !== NX),
        JX = function(XX) {
          for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
          return Sa()("Baf2DropTile", ...CX, {
            Wanted: ZX === XX
          })
        };
      return (0, jn.jsx)(QA.b, {
        close: aX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jn.jsxs)("section", {
          className: Sa()("Baf2Panel Baf2DropMap", {
            Many: TX >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: oX("buildAFactory2Game:dropMapTitle")
              }), (0, jn.jsx)("p", {
                children: oX("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, jn.jsx)(TA.j, {
              onClick: aX
            })]
          }), (0, jn.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== eX && (0, jn.jsxs)(TA.y, {
              className: JX("comet", "Baf2DropComet"),
              onClick: () => {
                uX("comet")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropComet")
              }), (0, jn.jsx)("span", {
                children: oX(`buildAFactory2Game:${jd(RX)}`, {
                  distance: String(eX)
                })
              })]
            }), RX.baf2DropOwedComet && (0, jn.jsxs)(TA.y, {
              className: JX("owed", "Baf2DropComet"),
              onClick: () => {
                uX("owed")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropOwedComet")
              }), (0, jn.jsx)("span", {
                children: RX.baf2DropOwedIsotope ? oX("buildAFactory2Game:dropOwedIsotopeDescription") : oX("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== RX.baf2DropOwedWaitMinutes && (0, jn.jsxs)(TA.y, {
              className: JX("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropOwedComet")
              }), (0, jn.jsx)("span", {
                children: oX("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(RX.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, jn.jsxs)(TA.d, {
              className: JX("below"),
              onClick: () => {
                uX("below")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropBelow")
              }), (0, jn.jsx)("span", {
                children: SX
              })]
            }), void 0 !== RX.baf2DropDigDistance && (0, jn.jsxs)(TA.r, {
              className: JX("dig"),
              onClick: () => {
                uX("dig")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropDig")
              }), (0, jn.jsx)("span", {
                children: oX("buildAFactory2Game:dropDigDescription", {
                  distance: String(RX.baf2DropDigDistance),
                  y: Qn(RX.baf2DropDigY)
                })
              })]
            }), void 0 !== QX && (0, jn.jsxs)(TA.r, {
              className: JX("grove", "Baf2DropGrove"),
              onClick: () => {
                uX("grove")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropGrove")
              }), (0, jn.jsx)("span", {
                children: oX(`buildAFactory2Game:${zX}`, {
                  distance: String(QX)
                })
              })]
            }), (0, jn.jsxs)(TA.n, {
              className: JX("ruin"),
              disabled: null === NX,
              onClick: () => {
                uX("ruin")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropRuin")
              }), (0, jn.jsx)("span", {
                children: jX
              })]
            }), void 0 !== bX && (0, jn.jsxs)(TA.I, {
              className: JX("works"),
              onClick: () => {
                uX("works")
              },
              children: [(0, jn.jsx)("strong", {
                children: oX("buildAFactory2Game:dropOldWorks")
              }), (0, jn.jsx)("span", {
                children: oX("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(bX)
                })
              })]
            })]
          }), (0, jn.jsx)("p", {
            className: "Baf2DropRenew",
            children: oX("buildAFactory2Game:dropRenew", {
              time: WX
            })
          }), (0, jn.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: GX,
            onToggle: XX => {
              XX.currentTarget.open !== GX && PX(XX.currentTarget.open)
            },
            children: [(0, jn.jsx)("summary", {
              children: oX("buildAFactory2Game:dropSalvageWhat")
            }), (0, jn.jsx)("p", {
              children: oX("buildAFactory2Game:dropSalvageIntro")
            }), (0, jn.jsx)("ul", {
              children: dX.map((XX => {
                let {
                  item: RX,
                  nameKey: CX,
                  useKey: fX,
                  params: aX
                } = XX;
                return (0, jn.jsxs)("li", {
                  children: [(0, jn.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, jn.jsx)(Ba.b, {
                      itemName: RX,
                      amount: 0
                    })
                  }), (0, jn.jsxs)("span", {
                    children: [(0, jn.jsx)("strong", {
                      children: oX(CX)
                    }), ": ", oX(fX, aX)]
                  })]
                }, RX)
              }))
            })]
          })]
        })
      })
    }
    const zd = "buildAFactory2Game:";

    function Wd(XX, RX) {
      return XX.sendIslandEdit(`baf2coopleave ${RX.baf2IslandId}`)
    }

    function Zd(XX) {
      let {
        card: RX,
        canRename: CX,
        done: aX,
        t: nX
      } = XX;
      const AX = vA(),
        [oX, iX] = (0, fX.useState)(RX.baf2IslandName),
        LX = SL(oX),
        cX = "" === LX || zL(LX),
        dX = () => {
          !cX && CX && (LX !== RX.baf2IslandName ? aX(AX.sendIslandEdit(`baf2islandrename ${RX.baf2IslandId} ${LX}`)) : aX(null))
        },
        hX = () => {
          aX(null)
        };
      return (0, jn.jsxs)("div", {
        className: "Baf2IslandForm",
        ...HL(hX),
        children: [(0, jn.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [nX(`${zd}islandsRenameLabel`), (0, jn.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: oX,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: sL,
            onChange: XX => {
              iX(XX.target.value)
            },
            ...wL(dX, hX)
          })]
        }), "" === LX && (0, jn.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: nX(`${zd}islandsRenameEmpty`)
        }), zL(LX) && (0, jn.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: nX(`${zd}islandsNameReserved`)
        }), (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jn.jsx)(TA.r, {
            disabled: cX || !CX,
            onClick: dX,
            children: nX(`${zd}islandsRenameSave`)
          }), (0, jn.jsx)(TA.d, {
            onClick: hX,
            children: nX(`${zd}islandsCancel`)
          })]
        })]
      })
    }

    function Jd(XX) {
      let {
        card: RX,
        canDelete: CX,
        done: aX,
        t: nX
      } = XX;
      const AX = vA(),
        [oX, iX] = (0, fX.useState)(""),
        LX = function(XX, RX) {
          return SL(XX).toLowerCase() === SL(RX).toLowerCase()
        }(oX, RX.baf2IslandName),
        cX = () => {
          LX && CX && aX(AX.sendIslandEdit(`baf2islanddelete ${RX.baf2IslandId}`))
        },
        dX = () => {
          aX(null)
        },
        hX = yL("name"),
        [PX, GX = ""] = nX(`${zd}islandsDeleteConfirm`, {
          name: hX
        }).split(hX);
      return (0, jn.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...HL(dX),
        children: [(0, jn.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, jn.jsxs)("span", {
            children: [PX, (0, jn.jsx)("strong", {
              children: RX.baf2IslandName
            }), GX]
          }), (0, jn.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: oX,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: sL,
            onChange: XX => {
              iX(XX.target.value)
            },
            ...wL(cX, dX)
          })]
        }), lL(RX) && (0, jn.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nX(`${zd}islandsDeleteLeftBack`)
        }), (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jn.jsx)(TA.I, {
            disabled: !LX || !CX,
            onClick: cX,
            children: nX(`${zd}islandsDeleteForGood`)
          }), (0, jn.jsx)(TA.d, {
            onClick: dX,
            children: nX(`${zd}islandsCancel`)
          })]
        })]
      })
    }

    function pd(XX) {
      let {
        members: RX,
        t: CX
      } = XX;
      const fX = RX.length;
      return (0, jn.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, jn.jsxs)("span", {
          children: [1 === fX ? CX(`${zd}islandsPlayersOne`) : CX(`${zd}islandsPlayers`, {
            count: String(fX)
          }), " "]
        }), RX.map(((XX, RX) => (0, jn.jsxs)("span", {
          className: Sa()("Baf2IslandMember", {
            Here: XX.baf2MemberHere
          }),
          title: XX.baf2MemberHere ? CX(`${zd}islandsPlayerHere`) : void 0,
          children: [XX.baf2MemberName, RX < fX - 1 ? ", " : ""]
        }, XX.baf2MemberKey)))]
      })
    }

    function Bd(XX) {
      let {
        card: RX,
        answered: CX,
        nowMs: aX,
        t: nX
      } = XX;
      const AX = vA(),
        [oX, iX] = (0, fX.useState)(new Map),
        LX = lL(RX);
      if (!LX) return null;
      return (0, jn.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, jn.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: nX(`${zd}islandsLeftTitle`)
        }), (0, jn.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: LX.left.map((XX => {
            const fX = XX.baf2LeftKey,
              cX = DL(oX.get(fX), CX, aX),
              dX = function(XX) {
                return 1 === XX ? [`${QL}islandsLeftItemsOne`] : [`${QL}islandsLeftItems`, {
                  count: String(XX)
                }]
              }(XX.baf2LeftItems);
            return (0, jn.jsx)("li", {
              className: Sa()("Baf2IslandPerson", {
                Pending: cX
              }),
              children: (0, jn.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jn.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: XX.baf2LeftName
                }), (0, jn.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: nX(dX[0], dX[1])
                }), LX.claim && (0, jn.jsx)(TA.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: cX,
                  onClick: () => {
                    (XX => {
                      const CX = AX.sendIslandEdit(`baf2coopclaim ${RX.baf2IslandId} ${XX}`);
                      iX((RX => new Map(RX).set(XX, {
                        atMs: Date.now(),
                        answer: CX
                      })))
                    })(fX)
                  },
                  children: nX(`${zd}islandsClaim`)
                })]
              })
            }, fX)
          }))
        }), LX.goThere && (0, jn.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nX(`${zd}islandsClaimGoThere`)
        })]
      })
    }

    function Vd(XX) {
      let {
        card: RX,
        view: CX,
        blocked: aX,
        maxIslands: nX,
        answered: AX,
        nowMs: oX,
        done: iX,
        openSocial: LX,
        t: cX
      } = XX;
      const dX = vA(),
        [hX, PX] = (0, fX.useState)(new Map),
        [GX, NX] = (0, fX.useState)(new Map),
        [eX, bX] = (0, fX.useState)(null),
        QX = (0, fX.useRef)(null);
      tL(QX);
      const TX = RX.baf2IslandId,
        uX = RX.baf2IslandCoop,
        jX = null !== uX && void 0 !== uX && uX.baf2CoopMembers.some((XX => XX.baf2MemberKey === eX)) ? eX : null,
        SX = function(XX, RX) {
          const CX = XX.baf2IslandCoop;
          return CX && YL(CX) || null !== RX ? void 0 : XX.baf2IslandInvitable
        }(RX, aX),
        zX = function(XX, RX) {
          const CX = XX.baf2IslandCoop;
          return CX && YL(CX) ? {
            key: `${QL}islandsCoopFull`,
            params: {
              max: String(CX.baf2CoopMax)
            }
          } : void 0 !== XX.baf2IslandInvitable && null === RX || CX && !CX.baf2CoopManageHere ? null : "degraded" === RX || "stuck" === RX ? {
            key: `${QL}islandsInviteNotLoaded`
          } : null === RX || function(XX) {
            return "notHome" === XX || "wilds" === XX || "visiting" === XX
          }(RX) || pL(RX) ? {
            key: `${QL}islandsInviteGoThere`
          } : {
            key: `${QL}islandsInviteBusy`
          }
        }(RX, aX),
        WX = () => {
          var XX;
          bX(null), null === (XX = QX.current) || void 0 === XX || XX.focus()
        };
      return (0, jn.jsxs)("div", {
        ref: QX,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...HL(null === jX ? iX : WX),
        children: [uX && (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: cX(`${zd}islandsPlayersTitle`, {
              count: String(uX.baf2CoopMembers.length),
              max: String(uX.baf2CoopMax)
            })
          }), (0, jn.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: uX.baf2CoopMembers.map(((XX, RX) => {
              const fX = XX.baf2MemberKey,
                aX = DL(hX.get(fX), AX, oX);
              return (0, jn.jsxs)("li", {
                className: Sa()("Baf2IslandPerson", {
                  Pending: aX
                }),
                children: [(0, jn.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, jn.jsx)("span", {
                    className: Sa()("Baf2IslandPersonName", {
                      Here: XX.baf2MemberHere
                    }),
                    children: XX.baf2MemberName
                  }), XX.baf2MemberHere && (0, jn.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: cX(`${zd}islandsPlayerHere`)
                  }), 0 === RX && (0, jn.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: cX(`${zd}islandsPlayerOwner`)
                  }), CX.remove && RX > 0 && !aX && jX !== fX && (0, jn.jsx)(TA.K, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var XX;
                      bX(fX), null === (XX = QX.current) || void 0 === XX || XX.focus()
                    },
                    children: cX(`${zd}islandsRemove`)
                  })]
                }), jX === fX && (0, jn.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, jn.jsx)("p", {
                    children: kL(cX, `${zd}islandsRemoveConfirm`, {
                      player: XX.baf2MemberName
                    })
                  }), (0, jn.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, jn.jsx)(TA.I, {
                      onClick: () => {
                        (XX => {
                          const RX = dX.sendIslandEdit(`baf2coopremove ${TX} ${XX.baf2MemberKey}`);
                          PX((CX => new Map(CX).set(XX.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: RX
                          }))), WX()
                        })(XX)
                      },
                      children: cX(`${zd}islandsRemoveYes`)
                    }), (0, jn.jsx)(TA.d, {
                      onClick: WX,
                      children: cX(`${zd}islandsCancel`)
                    })]
                  })]
                })]
              }, fX)
            }))
          })]
        }), (void 0 !== SX || null !== zX) && (0, jn.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: cX(`${zd}islandsInviteTitle`)
        }), !uX && (void 0 !== SX || null !== zX) && (0, jn.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cX(`${zd}islandsInviteShareNote`)
        }), 0 === (null === SX || void 0 === SX ? void 0 : SX.length) && (0, jn.jsx)(Md, {
          openSocial: LX,
          t: cX
        }), void 0 !== SX && SX.length > 0 && (0, jn.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: SX.map((XX => {
            const RX = !0 === XX.baf2InvitableSent || DL(GX.get(XX.baf2InvitableId), AX, oX);
            return (0, jn.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, jn.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jn.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: XX.baf2InvitableName
                }), XX.baf2InvitableFull && !RX && (0, jn.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: cX(`${zd}islandsInviteTheirFull`, {
                    max: String(nX)
                  })
                }), (RX || !XX.baf2InvitableFull) && (0, jn.jsx)(TA.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: RX,
                  onClick: () => {
                    (XX => {
                      const RX = dX.sendIslandEdit(`baf2coopinvite ${TX} ${XX}`);
                      NX((CX => new Map(CX).set(XX, {
                        atMs: Date.now(),
                        answer: RX
                      })))
                    })(XX.baf2InvitableId)
                  },
                  children: cX(RX ? `${zd}islandsInvited` : `${zd}islandsInvite`)
                })]
              })
            }, XX.baf2InvitableId)
          }))
        }), zX && (0, jn.jsx)(Rc, {
          note: zX,
          t: cX
        }), (0, jn.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jn.jsx)(TA.d, {
            onClick: iX,
            children: cX(`${zd}islandsDone`)
          })
        })]
      })
    }

    function Md(XX) {
      let {
        openSocial: RX,
        t: CX
      } = XX;
      return (0, jn.jsxs)(jn.Fragment, {
        children: [(0, jn.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: CX(RX ? `${zd}islandsInviteNobody` : `${zd}islandsInviteNobodyGuest`)
        }), RX && (0, jn.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jn.jsx)(TA.d, {
            onClick: RX,
            children: CX("socialBar:social")
          })
        })]
      })
    }

    function Ud(XX) {
      let {
        className: RX,
        text: CX,
        ConfirmButton: aX,
        confirmLabel: nX,
        canConfirm: AX,
        send: oX,
        done: iX,
        t: LX
      } = XX;
      const cX = (0, fX.useRef)(null);
      tL(cX);
      const dX = () => {
        iX(null)
      };
      return (0, jn.jsxs)("div", {
        ref: cX,
        tabIndex: -1,
        className: Sa()("Baf2IslandForm", RX),
        ...HL(dX),
        children: [(0, jn.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: CX
        }), (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jn.jsx)(aX, {
            disabled: !AX,
            onClick: () => {
              AX && iX(oX())
            },
            children: nX
          }), (0, jn.jsx)(TA.d, {
            onClick: dX,
            children: LX(`${zd}islandsCancel`)
          })]
        })]
      })
    }

    function Fd(XX) {
      return "hidden" !== XX
    }

    function xd(XX) {
      var RX, CX;
      let {
        card: aX,
        keepOwn: nX,
        blocked: AX,
        maxIslands: oX,
        serverNowMs: iX,
        nowMs: LX,
        actions: cX,
        full: dX,
        waits: hX,
        answered: PX,
        mode: GX,
        setMode: NX,
        pending: eX,
        onSent: bX,
        switchTo: QX,
        leave: TX,
        coopOn: uX,
        openSocial: jX,
        t: SX
      } = XX;
      const zX = vA(),
        WX = aX.baf2IslandActive,
        ZX = WX ? null : function(XX, RX) {
          if (XX <= 0) return null;
          const CX = RX - XX;
          if (CX < Gn) return [`${QL}islandsPlayedJustNow`];
          if (CX < TL) return [`${QL}islandsPlayedMinutes`, {
            minutes: String(Math.floor(CX / Gn))
          }];
          if (CX < uL) return [`${QL}islandsPlayedHours`, {
            hours: String(Math.floor(CX / TL))
          }];
          const fX = Math.floor(CX / uL);
          return 1 === fX ? [`${QL}islandsPlayedDay`] : [`${QL}islandsPlayedDays`, {
            days: String(fX)
          }]
        }(aX.baf2IslandLastPlayedMs, iX),
        JX = void 0 === (pX = aX.baf2IslandItems) ? null : 0 === pX ? [`${QL}islandsItemsNone`] : 1 === pX ? [`${QL}islandsItemsOne`] : [`${QL}islandsItems`, {
          count: String(pX)
        }];
      var pX;
      const BX = function(XX) {
          return XX ? 1 === XX ? [`${QL}islandsWaitingOne`] : [`${QL}islandsWaiting`, {
            count: String(XX)
          }] : null
        }(aX.baf2IslandWaiting),
        VX = aX.baf2IslandUnreadable,
        MX = aX.baf2IslandCoop,
        UX = qL(aX, cX, nX, dX, uX, AX),
        FX = (0, fX.useRef)(null);
      OL(null !== GX, FX);
      const xX = () => {
          var XX;
          NX(null), null === (XX = FX.current) || void 0 === XX || XX.focus()
        },
        yX = (XX, RX) => {
          xX(), null !== XX && bX(XX, RX)
        },
        kX = (XX, RX) => SX(`${zd}${XX}`, {
          time: Tn(SX, RX)
        });
      return (0, jn.jsxs)("li", {
        ref: FX,
        tabIndex: -1,
        className: Sa()("Baf2IslandCard", {
          Active: WX,
          Pending: eX,
          Shared: void 0 !== MX
        }),
        children: [(0, jn.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, jn.jsx)("strong", {
            className: "Baf2IslandName",
            children: aX.baf2IslandName
          }), WX && (0, jn.jsx)("span", {
            className: "Baf2IslandBadge",
            children: SX(`${zd}islandsOnThis`)
          }), MX && (0, jn.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: SX(`${zd}islandsShared`)
          })]
        }), "member" === (null === MX || void 0 === MX ? void 0 : MX.baf2CoopRole) && (0, jn.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: kL(SX, `${zd}islandsSharedBy`, {
            owner: MX.baf2CoopOwner
          })
        }), void 0 !== VX && (0, jn.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: SX("newer" === VX ? `${zd}islandsUnreadable` : `${zd}islandsDamaged`)
        }), "corrupt" === VX && dX && (0, jn.jsx)("p", {
          className: "Baf2IslandStats",
          children: SX(`${zd}islandsDamagedFull`)
        }), void 0 === VX && (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)(Xc, {
            tier: aX.baf2IslandTier,
            t: SX
          }), (0, jn.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, jn.jsx)("span", {
              children: 1 === aX.baf2IslandQuestsDone ? SX(`${zd}islandsQuestsDoneOne`) : SX(`${zd}islandsQuestsDone`, {
                count: String(aX.baf2IslandQuestsDone)
              })
            }), (0, jn.jsx)("span", {
              children: 1 === aX.baf2IslandMachines ? SX(`${zd}islandsMachinesOne`) : SX(`${zd}islandsMachines`, {
                count: String(aX.baf2IslandMachines)
              })
            }), JX && (0, jn.jsx)("span", {
              children: SX(JX[0], JX[1])
            }), BX && (0, jn.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: SX(BX[0], BX[1])
            }), ZX && (0, jn.jsx)("span", {
              children: SX(ZX[0], ZX[1])
            })]
          })]
        }), MX && void 0 === MX.baf2CoopState && "people" !== GX && (0, jn.jsx)(pd, {
          members: MX.baf2CoopMembers,
          t: SX
        }), null === GX && (0, jn.jsx)(Bd, {
          card: aX,
          answered: PX,
          nowMs: LX,
          t: SX
        }), UX.note && (0, jn.jsx)(Rc, {
          note: UX.note,
          className: Sa()({
            Unreachable: void 0 !== (null === MX || void 0 === MX ? void 0 : MX.baf2CoopState)
          }),
          t: SX
        }), "rename" === GX && (0, jn.jsx)(Zd, {
          card: aX,
          canRename: "enabled" === UX.rename,
          done: yX,
          t: SX
        }), "delete" === GX && (0, jn.jsx)(Jd, {
          card: aX,
          canDelete: "enabled" === UX.delete,
          done: XX => {
            yX(XX, MX ? "delete" : void 0)
          },
          t: SX
        }), "people" === GX && (0, jn.jsx)(Vd, {
          card: aX,
          view: UX,
          blocked: AX,
          maxIslands: oX,
          answered: PX,
          nowMs: LX,
          done: xX,
          openSocial: jX,
          t: SX
        }), "leave" === GX && (0, jn.jsx)(Ud, {
          className: "Leave",
          text: kL(SX, `${zd}islandsLeaveConfirm`, {
            island: aX.baf2IslandName,
            owner: null !== (RX = null === (CX = aX.baf2IslandCoop) || void 0 === CX ? void 0 : CX.baf2CoopOwner) && void 0 !== RX ? RX : ""
          }),
          ConfirmButton: TA.I,
          confirmLabel: SX(`${zd}islandsLeaveYes`),
          canConfirm: "enabled" === UX.leave,
          send: () => Wd(zX, aX),
          done: XX => {
            yX(XX, "leave"), null !== XX && WX && TX()
          },
          t: SX
        }), "unshare" === GX && (0, jn.jsx)(Ud, {
          className: "Unshare",
          text: kL(SX, `${zd}islandsStopSharingConfirm`, {
            island: aX.baf2IslandName
          }),
          ConfirmButton: TA.r,
          confirmLabel: SX(`${zd}islandsStopSharing`),
          canConfirm: "enabled" === UX.unshare,
          send: () => zX.sendIslandEdit(`baf2coopunshare ${aX.baf2IslandId}`),
          done: XX => {
            yX(XX), null !== XX && TX()
          },
          t: SX
        }), null === GX && !eX && (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": aX.baf2IslandName,
          children: [Fd(UX.switch) && (0, jn.jsx)(TA.r, {
            disabled: "enabled" !== UX.switch,
            onClick: QX,
            children: "tryAgain" === UX.switchLabel ? SX(`${zd}islandsTryAgain`) : hX.switch > 0 ? kX("islandsSwitchIn", hX.switch) : SX(`${zd}islandsSwitch`)
          }), Fd(UX.rename) && (0, jn.jsx)(TA.d, {
            disabled: "enabled" !== UX.rename,
            onClick: () => {
              NX("rename")
            },
            children: SX(`${zd}islandsRename`)
          }), Fd(UX.people) && (0, jn.jsx)(TA.d, {
            disabled: "enabled" !== UX.people,
            onClick: () => {
              NX("people")
            },
            children: SX("players" === UX.peopleLabel ? `${zd}islandsPlayersButton` : `${zd}islandsInviteButton`)
          }), Fd(UX.unshare) && (0, jn.jsx)(TA.d, {
            disabled: "enabled" !== UX.unshare,
            onClick: () => {
              NX("unshare")
            },
            children: SX(`${zd}islandsStopSharing`)
          }), Fd(UX.dismiss) && (0, jn.jsx)(TA.d, {
            disabled: "enabled" !== UX.dismiss,
            onClick: () => {
              bX(Wd(zX, aX), "dismiss"), WX && TX()
            },
            children: SX(`${zd}islandsDismiss`)
          }), Fd(UX.leave) && (0, jn.jsx)(TA.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== UX.leave,
            onClick: () => {
              NX("leave")
            },
            children: WX && hX.switch > 0 ? kX("islandsLeaveIn", hX.switch) : SX(`${zd}islandsLeave`)
          }), Fd(UX.delete) && (0, jn.jsx)(TA.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== UX.delete,
            onClick: () => {
              NX("delete")
            },
            children: hX.change > 0 && UX.deleteWaits ? kX("islandsDeleteIn", hX.change) : SX(`${zd}islandsDelete`)
          })]
        })]
      })
    }
    const yd = "buildAFactory2Game:";

    function kd(XX) {
      let {
        invite: RX,
        actions: CX,
        full: aX,
        maxIslands: nX,
        waitSeconds: AX,
        focus: oX,
        focused: iX,
        join: LX,
        decline: cX,
        t: dX
      } = XX;
      const [hX, PX] = (0, fX.useState)(!1), GX = (0, fX.useRef)(null);
      OL(hX, GX), (0, fX.useEffect)((() => {
        var XX;
        oX && (PX(!0), null === (XX = GX.current) || void 0 === XX || XX.focus(), iX())
      }), [oX, iX]);
      const NX = function(XX, RX, CX, fX, aX) {
          return CX ? {
            join: !1,
            note: {
              key: `${QL}islandsJoinTooMany`,
              params: {
                max: String(fX)
              }
            }
          } : XX.baf2InvitePlayers >= aX ? {
            join: !1,
            note: {
              key: `${QL}islandsJoinFull`
            }
          } : {
            join: RX.switch,
            note: null
          }
        }(RX, CX, aX, nX, 10),
        eX = RX.baf2InviteIsland,
        bX = RX.baf2InvitePlayers,
        QX = () => {
          var XX;
          PX(!1), null === (XX = GX.current) || void 0 === XX || XX.focus()
        },
        TX = AX > 0 && null === NX.note ? dX(`${yd}islandsJoinIn`, {
          time: Tn(dX, AX)
        }) : dX(`${yd}islandsJoin`);
      return (0, jn.jsxs)("li", {
        ref: GX,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...hX ? HL(QX) : {},
        children: [(0, jn.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, jn.jsx)("strong", {
            className: "Baf2IslandName",
            children: eX
          })
        }), (0, jn.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: kL(dX, `${yd}islandsInvitedBy`, {
            owner: RX.baf2InviteOwner
          })
        }), (0, jn.jsx)(Xc, {
          tier: RX.baf2InviteTier,
          t: dX
        }), (0, jn.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, jn.jsx)("span", {
            children: 1 === bX ? dX(`${yd}islandsPlayersCountOne`) : dX(`${yd}islandsPlayersCount`, {
              count: String(bX)
            })
          })
        }), NX.note && (0, jn.jsx)(Rc, {
          note: NX.note,
          t: dX
        }), hX && (0, jn.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: kL(dX, `${yd}islandsJoinConfirm`, {
            island: eX
          })
        }), !hX && (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": eX,
          children: [(0, jn.jsx)(TA.r, {
            disabled: !NX.join,
            onClick: () => {
              var XX;
              PX(!0), null === (XX = GX.current) || void 0 === XX || XX.focus()
            },
            children: TX
          }), (0, jn.jsx)(TA.d, {
            onClick: cX,
            children: dX(`${yd}islandsDecline`)
          })]
        }), hX && (0, jn.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jn.jsx)(TA.r, {
            disabled: !NX.join,
            onClick: LX,
            children: dX(`${yd}islandsJoinYes`)
          }), (0, jn.jsx)(TA.d, {
            onClick: QX,
            children: dX(`${yd}islandsCancel`)
          })]
        })]
      })
    }

    function md(XX) {
      let {
        invites: RX,
        actions: CX,
        full: fX,
        maxIslands: aX,
        waitSeconds: nX,
        focus: AX,
        focused: oX,
        leave: iX,
        declined: LX,
        t: cX
      } = XX;
      const dX = vA();
      return (0, jn.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, jn.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: cX(`${yd}islandsInvitesTitle`)
        }), (0, jn.jsx)("ul", {
          className: "Baf2IslandCards",
          children: RX.map((XX => {
            const RX = XX.baf2InviteId;
            return (0, jn.jsx)(kd, {
              invite: XX,
              actions: CX,
              full: fX,
              maxIslands: aX,
              waitSeconds: nX,
              focus: AX === RX,
              focused: oX,
              join: () => {
                dX.send(`baf2coopaccept ${RX}`), iX()
              },
              decline: () => {
                dX.send(`baf2coopdecline ${RX}`), LX(RX)
              },
              t: cX
            }, RX)
          }))
        })]
      })
    }
    const vd = "buildAFactory2Game:";

    function Kd(XX) {
      let {
        cards: RX,
        activeName: CX,
        canStart: aX,
        waitSeconds: nX,
        leave: AX,
        t: oX
      } = XX;
      const iX = vA(),
        [LX, cX] = (0, fX.useState)(!1),
        [dX, hX] = (0, fX.useState)(""),
        PX = (0, fX.useRef)(null);
      OL(LX, PX), (0, fX.useEffect)((() => {
        var XX;
        LX && (null === (XX = PX.current) || void 0 === XX || XX.focus())
      }), [LX]);
      const GX = WL(RX),
        NX = SL(dX),
        eX = zL(NX),
        bX = () => {
          aX && !eX && (iX.send("" === NX || NX === GX ? OX : `${OX} ${NX}`), AX())
        },
        QX = () => {
          var XX;
          cX(!1), null === (XX = PX.current) || void 0 === XX || XX.focus()
        };
      return (0, jn.jsxs)("li", {
        ref: PX,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...LX ? HL(QX) : {},
        children: [(0, jn.jsx)("strong", {
          className: "Baf2IslandName",
          children: oX(`${vd}islandsNewTitle`)
        }), !LX && (0, jn.jsx)("p", {
          className: "Baf2IslandStats",
          children: oX(`${vd}islandsNewNote`)
        }), LX && (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: kL(oX, `${vd}islandsNewConfirm`, {
              name: CX
            })
          }), (0, jn.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [oX(`${vd}islandsNewNameLabel`), (0, jn.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: dX,
              placeholder: GX,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: sL,
              onChange: XX => {
                hX(XX.target.value)
              },
              ...wL(bX, QX)
            })]
          }), eX && (0, jn.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: oX(`${vd}islandsNameReserved`)
          })]
        }), (0, jn.jsxs)("div", {
          className: Sa()("Baf2IslandButtons", {
            Stacked: LX
          }),
          children: [(0, jn.jsx)(TA.r, {
            disabled: !aX || LX && eX,
            onClick: () => {
              if (!LX) return hX(GX), void cX(!0);
              bX()
            },
            children: nX > 0 ? oX(`${vd}islandsNewIn`, {
              time: Tn(oX, nX)
            }) : oX(LX ? `${vd}islandsNewConfirmButton` : `${vd}islandsNew`)
          }), LX && (0, jn.jsx)(TA.d, {
            onClick: QX,
            children: oX(`${vd}islandsCancel`)
          })]
        })]
      })
    }

    function qd(XX) {
      var RX, CX;
      let {
        message: aX,
        arrivedAtMs: nX,
        close: AX,
        leave: oX,
        openSocial: iX
      } = XX;
      const LX = vA(),
        {
          t: cX
        } = (0, Ja.E)(),
        dX = rL(1e3),
        [hX, PX] = (0, fX.useState)(null),
        [GX, NX] = (0, fX.useState)(new Map),
        [eX, bX] = (0, fX.useState)(new Set),
        QX = aX.baf2IslandCards,
        TX = function(XX, RX, CX, fX) {
          return (null !== XX && void 0 !== XX ? XX : []).filter((XX => RX + XX.baf2InviteLeftMs > CX && !fX.has(XX.baf2InviteId)))
        }(aX.baf2IslandsInvites, nX, dX, eX),
        uX = TX.map((XX => XX.baf2InviteId)).join(" "),
        jX = (0, fX.useRef)(null),
        SX = gL(jX);
      EL(), (0, fX.useEffect)((() => {
        var XX, RX;
        null !== (XX = jX.current) && void 0 !== XX && XX.contains(document.activeElement) || (null === (RX = jX.current) || void 0 === RX || RX.focus())
      }), [aX, uX]), (0, fX.useEffect)((() => {
        NX((XX => function(XX, RX, CX, fX) {
          const aX = new Map;
          for (const nX of RX) {
            const RX = XX.get(nX.baf2IslandId);
            RX && (void 0 !== RX.untilGone || fX < RX.answer) && UL(RX, nX, CX) && aX.set(nX.baf2IslandId, RX)
          }
          return aX.size === XX.size ? XX : aX
        }(XX, aX.baf2IslandCards, Date.now(), aX.baf2IslandsAnswered)))
      }), [aX]);
      const zX = jL(nX, aX.baf2IslandsWaitMs, dX),
        WX = aX.baf2IslandsBlocked,
        ZX = BL(WX, zX),
        JX = function(XX, RX) {
          const CX = BL(XX, 0);
          return {
            switch: CX.switch ? RX : 0,
            change: CX.change ? RX : 0
          }
        }(WX, zX),
        pX = QX.length >= aX.baf2IslandsMax,
        BX = QX.length > 0,
        VX = function(XX, RX, CX) {
          return XX + Math.max(0, CX - RX)
        }(aX.baf2IslandsNowMs, nX, dX),
        MX = null !== (RX = null === (CX = QX.find((XX => XX.baf2IslandActive))) || void 0 === CX ? void 0 : CX.baf2IslandName) && void 0 !== RX ? RX : "",
        UX = function(XX) {
          const RX = XX.filter(KL).length;
          return RX <= 1 && RX < XX.length
        }(QX),
        FX = !0 === aX.baf2IslandsCoop,
        xX = function(XX, RX) {
          const CX = XX.find((XX => XX.baf2IslandActive)),
            fX = null === CX || void 0 === CX ? void 0 : CX.baf2IslandCoop;
          return CX && "member" === (null === fX || void 0 === fX ? void 0 : fX.baf2CoopRole) ? {
            key: `${QL}islandsKeepOwnMember`,
            names: {
              owner: fX.baf2CoopOwner,
              island: CX.baf2IslandName
            }
          } : {
            key: RX ? `${QL}islandsKeepOwn` : `${QL}islandsKeepOwnSolo`
          }
        }(QX, FX),
        [yX, kX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        void 0 !== aX.baf2IslandsFocusInvite && kX(aX.baf2IslandsFocusInvite)
      }), [aX]);
      const mX = (0, fX.useCallback)((() => {
          kX(null)
        }), []),
        vX = hX ? QX.find((XX => XX.baf2IslandId === hX.id)) : void 0,
        KX = hX && vX && "hidden" !== qL(vX, ZX, UX, pX, FX, WX)[hX.mode] ? hX : null;
      return (0, jn.jsx)(QA.b, {
        close: AX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jn.jsxs)("section", {
          ref: jX,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: SX ? {
            marginTop: `${SX.marginTop}px`,
            maxHeight: `${SX.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: cX(`${vd}islandsTitle`)
              }), BX && (0, jn.jsx)("p", {
                children: cX(`${vd}islandsSubtitle`, {
                  count: String(QX.length),
                  max: String(aX.baf2IslandsMax)
                })
              })]
            }), (0, jn.jsx)(TA.j, {
              ariaLabel: cX(`${vd}islandsClose`),
              onClick: AX
            })]
          }), (0, jn.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== WX && (0, jn.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: kL(cX, ZL(WX, JL(QX)), {
                island: MX
              })
            }), BX && TX.length > 0 && (0, jn.jsx)(md, {
              invites: TX,
              actions: ZX,
              full: pX,
              maxIslands: aX.baf2IslandsMax,
              waitSeconds: JX.switch,
              focus: yX,
              focused: mX,
              leave: oX,
              declined: XX => {
                bX((RX => new Set(RX).add(XX)))
              },
              t: cX
            }), BX && (0, jn.jsxs)(jn.Fragment, {
              children: [pX && (0, jn.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: cX(`${vd}islandsFull`, {
                  max: String(aX.baf2IslandsMax)
                })
              }), (0, jn.jsx)("p", {
                className: "Baf2IslandsNote",
                children: kL(cX, xX.key, xX.names)
              }), (0, jn.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [QX.map((XX => {
                  const RX = XX.baf2IslandId;
                  return (0, jn.jsx)(xd, {
                    card: XX,
                    keepOwn: UX,
                    coopOn: FX,
                    openSocial: iX,
                    blocked: WX,
                    maxIslands: aX.baf2IslandsMax,
                    serverNowMs: VX,
                    nowMs: dX,
                    actions: ZX,
                    full: pX,
                    waits: JX,
                    answered: aX.baf2IslandsAnswered,
                    mode: (null === KX || void 0 === KX ? void 0 : KX.id) === RX ? KX.mode : null,
                    setMode: XX => {
                      PX(null === XX ? null : {
                        id: RX,
                        mode: XX
                      })
                    },
                    pending: UL(GX.get(RX), XX, dX),
                    onSent: (CX, fX) => {
                      NX((aX => {
                        const nX = {
                          atMs: Date.now(),
                          from: XX.baf2IslandName,
                          answer: CX
                        };
                        return new Map(aX).set(RX, fX ? {
                          ...nX,
                          untilGone: fX
                        } : nX)
                      }))
                    },
                    leave: oX,
                    switchTo: () => {
                      LX.send(`baf2islandswitch ${RX}`), oX()
                    },
                    t: cX
                  }, RX)
                })), !pX && (0, jn.jsx)(Kd, {
                  cards: QX,
                  activeName: MX,
                  canStart: ZX.change,
                  waitSeconds: JX.change,
                  leave: oX,
                  t: cX
                })]
              })]
            })]
          })]
        })
      })
    }
    var ld = CX(4226);
    const Yd = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Df: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Dd = Object.keys(Yd),
      Id = new Set([...Object.keys(OR), ...[...xR.Press.recipes, ...xR["Wire Mill"].recipes].map((XX => XX.output))]),
      wd = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Hd = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      sd = / Bar$|Alloy$/,
      Od = /Porkchop|Beef|Mutton|Venison|Steak/,
      gd = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Ed = (0, fX.memo)((function(XX) {
      let {
        item: RX,
        name: CX,
        amount: fX,
        selected: aX,
        small: nX,
        onPick: AX
      } = XX;
      return (0, jn.jsxs)("button", {
        type: "button",
        className: Sa()("Baf2TermTile", {
          On: aX,
          Small: nX
        }),
        "aria-label": `${CX}: ${fX}`,
        "aria-pressed": aX,
        onClick: () => {
          AX(RX)
        },
        children: [(0, jn.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2TermCount",
          children: bn(fX, 1e4)
        }), !nX && (0, jn.jsx)("span", {
          className: "Baf2TermName",
          children: CX
        })]
      })
    }));

    function td(XX) {
      let {
        store: RX,
        close: CX,
        send: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), {
        isTouchScreen: AX
      } = (0, Ta.n)(["isTouchScreen"]);
      ! function(XX) {
        const [RX, CX] = (0, fX.useState)(XX.version);
        (0, fX.useEffect)((() => (CX(XX.version), XX.subscribe((() => {
          CX(XX.version)
        })))), [XX])
      }(RX);
      const [oX, iX] = (0, fX.useState)("all"), [LX, cX] = (0, fX.useState)(!1), [dX, hX] = (0, fX.useState)(""), [PX, GX] = (0, fX.useState)(""), [NX, eX] = (0, fX.useState)(null), [bX, QX] = (0, fX.useState)(!1), [TX, uX, jX] = function() {
        const XX = (0, fX.useRef)(null),
          [RX, CX] = (0, fX.useState)(!1),
          aX = () => {
            const RX = XX.current;
            CX(null !== RX && RX.scrollLeft + RX.clientWidth < RX.scrollWidth - 1)
          };
        return (0, fX.useEffect)(aX), (0, fX.useEffect)((() => {
          const RX = XX.current;
          if (!RX) return;
          const CX = new ResizeObserver(aX);
          return CX.observe(RX), () => {
            CX.disconnect()
          }
        }), []), [XX, RX, aX]
      }(), SX = (0, fX.useMemo)((() => new Map), [nX]), zX = XX => {
        let RX = SX.get(XX);
        return void 0 === RX && (RX = function(XX, RX) {
          const CX = /^(.+) \((.+)\)$/.exec(XX);
          return CX ? RX(CX[2], CX[1]) : XX
        }((0, Xn.g)(nX, XX), ((XX, RX) => nX("buildAFactory2Game:terminalTileKind", {
          kind: XX,
          base: RX
        }))), SX.set(XX, RX)), RX
      }, WX = RX.isReadOnly(), ZX = bX && !WX, JX = RX.recent(), pX = RX.items(), BX = PX.trim().toLowerCase(), VX = ZX ? RX.heldItems(NX) : ("recent" === oX ? JX : pX).filter((XX => {
        const RX = zX(XX);
        return ("all" === oX || "recent" === oX || function(XX) {
          return cn(XX) ? "farm" : wd.test(XX) ? "nuclear" : sd.test(XX) ? "bars" : Od.test(XX) ? "farm" : Hd.test(XX) ? "Df" : Id.has(XX) ? "parts" : gd.test(XX) ? "farm" : "other"
        }(XX) === oX) && ("" === BX || RX.toLowerCase().includes(BX)) && ("" === dX || RX.toUpperCase().startsWith(dX))
      })), MX = new Set(pX.map((XX => zX(XX).charAt(0).toUpperCase()))), UX = XX => ZX ? RX.heldAmount(XX) : RX.amount(XX), FX = !ZX && "recent" !== oX && JX.length > 0, xX = function(XX, RX) {
        return null !== XX && RX.includes(XX) ? XX : null
      }(NX, FX ? [...VX, ...JX] : VX), yX = null === xX ? 0 : RX.amount(xX), kX = null === xX ? 0 : UX(xX), mX = (0, fX.useCallback)((XX => {
        eX((RX => RX === XX ? null : XX))
      }), []), vX = XX => kX > 0 || ZX && null === xX && "fill" === XX && VX.length > 0, KX = ZX ? [
        ["one", nX("buildAFactory2Game:terminalStoreOne")],
        ["stack", nX("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", nX(null === xX ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", nX("buildAFactory2Game:terminalTakeOne")],
        ["stack", nX("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", nX("buildAFactory2Game:terminalFill")]
      ], qX = ZX ? nX("buildAFactory2Game:terminalStoreEmpty") : "" !== dX ? nX("buildAFactory2Game:terminalEmptyLetter", {
        letter: dX
      }) : "" !== BX ? nX("buildAFactory2Game:terminalEmptySearch", {
        query: PX
      }) : nX("buildAFactory2Game:terminalEmpty");
      return (0, jn.jsx)(QA.b, {
        close: CX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              children: [(0, jn.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: nX(RX.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, jn.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, jn.jsx)("span", {
                  className: Sa()({
                    Off: ZX
                  }),
                  children: nX("buildAFactory2Game:terminalSubtitle", {
                    count: String(RX.siloCount())
                  })
                }), !WX && (0, jn.jsx)("span", {
                  className: Sa()({
                    Off: !ZX
                  }),
                  children: nX("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !WX && (0, jn.jsx)(ld.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: nX("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: nX("buildAFactory2Game:terminalModeStore")
              }],
              value: ZX ? "store" : "take",
              onChange: XX => {
                QX("store" === XX), eX(null)
              },
              ariaLabel: nX("buildAFactory2Game:terminalModes")
            }), (0, jn.jsx)(TA.j, {
              onClick: CX
            })]
          }), (0, jn.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, jn.jsxs)("div", {
              className: Sa()("Baf2TermTools", {
                Hidden: ZX
              }),
              children: [(0, jn.jsx)("div", {
                ref: TX,
                className: Sa()("Baf2TermChips", {
                  MoreRight: uX
                }),
                onScroll: jX,
                children: LX ? (0, jn.jsxs)(jn.Fragment, {
                  children: [(0, jn.jsx)("button", {
                    type: "button",
                    "aria-label": nX("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      cX(!1), hX("")
                    },
                    children: "\u2190"
                  }), [...MX].sort().map((XX => (0, jn.jsx)("button", {
                    type: "button",
                    className: Sa()({
                      On: dX === XX
                    }),
                    onClick: () => {
                      hX(dX === XX ? "" : XX)
                    },
                    children: XX
                  }, XX)))]
                }) : (0, jn.jsxs)(jn.Fragment, {
                  children: [(0, jn.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      cX(!0)
                    },
                    children: nX("buildAFactory2Game:terminalLetters")
                  }), Dd.map((XX => (0, jn.jsx)("button", {
                    type: "button",
                    className: Sa()({
                      On: oX === XX
                    }),
                    onClick: () => {
                      iX(XX)
                    },
                    children: nX(Yd[XX])
                  }, XX)))]
                })
              }), !AX && (0, jn.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: PX,
                placeholder: nX("buildAFactory2Game:terminalSearch"),
                "aria-label": nX("buildAFactory2Game:terminalSearch"),
                onChange: XX => {
                  GX(XX.target.value)
                },
                onKeyDown: XX => {
                  XX.stopPropagation()
                }
              }), (0, jn.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": nX("buildAFactory2Game:terminalResort"),
                title: nX("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  RX.resort()
                },
                children: "\u21c5"
              })]
            }), FX && (0, jn.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, jn.jsx)("span", {
                children: nX(Yd.recent)
              }), JX.map((XX => (0, jn.jsx)(Ed, {
                item: XX,
                name: zX(XX),
                amount: RX.amount(XX),
                selected: xX === XX,
                small: !0,
                onPick: mX
              }, XX)))]
            }), (0, jn.jsx)("div", {
              className: "Baf2TermTiles",
              children: VX.length > 0 ? VX.map((XX => (0, jn.jsx)(Ed, {
                item: XX,
                name: zX(XX),
                amount: UX(XX),
                selected: xX === XX,
                onPick: mX
              }, XX))) : (0, jn.jsx)("p", {
                className: "Baf2TermEmpty",
                children: qX
              })
            }), (0, jn.jsxs)("div", {
              className: Sa()("Baf2TermActions", {
                Hidden: ZX && 0 === VX.length
              }),
              children: [(0, jn.jsx)("span", {
                className: "Baf2TermPicked",
                children: WX ? (0, jn.jsxs)(jn.Fragment, {
                  children: [null !== xX && yX > 0 ? zX(xX) : nX("buildAFactory2Game:terminalVisiting"), (0, jn.jsx)("small", {
                    children: nX("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== xX ? (0, jn.jsxs)(jn.Fragment, {
                  children: [zX(xX), (0, jn.jsx)("small", {
                    children: nX("buildAFactory2Game:terminalStored", {
                      amount: yX.toLocaleString()
                    })
                  })]
                }) : nX(ZX ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !WX && KX.map((XX => {
                let [CX, fX] = XX;
                const nX = "fill" === CX ? TA.n : TA.d;
                return (0, jn.jsx)(nX, {
                  className: "Baf2TermTake",
                  disabled: !vX(CX),
                  onClick: () => {
                    (XX => {
                      vX(XX) && aX(null === xX ? RX.putAll() : ZX ? RX.put(XX, xX) : RX.take(XX, xX))
                    })(CX)
                  },
                  children: fX
                }, CX)
              }))]
            })]
          })]
        })
      })
    }

    function rd(XX) {
      let {
        kind: RX,
        icon: CX,
        label: fX,
        number: aX,
        preview: nX,
        note: AX,
        tone: oX = null,
        share: iX,
        onExplain: LX
      } = XX;
      return (0, jn.jsxs)("button", {
        type: "button",
        className: Sa()("NxLane", RX, {
          Warn: "warn" === oX,
          Danger: "danger" === oX
        }),
        onClick: LX,
        children: [(0, jn.jsxs)("span", {
          className: "NxLaneHead",
          children: [CX, (0, jn.jsx)("span", {
            className: "NxLaneLabel",
            children: fX
          })]
        }), (0, jn.jsxs)("span", {
          className: "NxLaneNum",
          children: [aX, nX && (0, jn.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", nX]
          })]
        }), (0, jn.jsx)("span", {
          className: "NxLaneNote",
          children: AX
        }), void 0 !== iX && (0, jn.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, iX)) + "%"
          }
        })]
      })
    }

    function Xh(XX) {
      let {
        kind: RX,
        step: CX,
        short: fX,
        planned: aX
      } = XX;
      return (0, jn.jsx)("i", {
        className: Sa()("NxPipe", RX, `Step${CX}`, {
          Short: fX,
          Planned: aX
        }),
        "aria-hidden": "true"
      })
    }

    function Rh(XX) {
      let {
        max: RX,
        bands: CX,
        ticks: fX,
        now: aX,
        settle: nX,
        settleTone: AX,
        onExplain: oX
      } = XX;
      const iX = XX => Math.max(0, Math.min(RX, XX)) / RX * 100 + "%";
      let LX = 0;
      return (0, jn.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: oX,
        children: [(0, jn.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [CX.map((XX => {
            const RX = {
              bottom: iX(LX),
              height: `calc(${iX(XX.upTo)} - ${iX(LX)})`
            };
            return LX = XX.upTo, (0, jn.jsx)("i", {
              className: Sa()("NxGaugeBand", XX.kind),
              style: RX
            }, XX.kind)
          })), null !== aX && (0, jn.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: iX(aX)
            }
          }), void 0 !== nX && null !== nX && (0, jn.jsx)("i", {
            className: Sa()("NxGaugeSettle", {
              Bad: "bad" === AX
            }),
            style: {
              bottom: iX(nX)
            }
          })]
        }), (0, jn.jsx)("span", {
          className: "NxGaugeTicks",
          children: fX.map((XX => (0, jn.jsx)("small", {
            style: {
              bottom: iX(XX)
            },
            children: XX
          }, XX)))
        })]
      })
    }

    function Ch(XX) {
      const [RX, CX] = (0, fX.useState)(null), [aX, nX] = (0, fX.useState)((() => {
        try {
          return null === window.localStorage.getItem(XX)
        } catch {
          return !1
        }
      })), AX = (0, fX.useRef)(null);
      (0, fX.useEffect)((() => () => {
        null !== AX.current && clearTimeout(AX.current)
      }), []);
      const oX = (0, fX.useCallback)((RX => {
          CX(RX), nX(!1);
          try {
            window.localStorage.setItem(XX, "1")
          } catch {}
          null !== AX.current && clearTimeout(AX.current), AX.current = setTimeout((() => {
            AX.current = null, CX(null)
          }), 5e3)
        }), [XX]),
        iX = (0, fX.useCallback)(((RX, CX) => {
          const fX = `${XX}:${RX}`;
          try {
            if (null !== window.localStorage.getItem(fX)) return;
            window.localStorage.setItem(fX, "1")
          } catch {
            return
          }
          oX(CX)
        }), [oX, XX]);
      return {
        explained: RX,
        hinting: aX,
        explain: oX,
        explainOnce: iX
      }
    }

    function fh(XX) {
      let {
        text: RX,
        tone: CX,
        explained: fX
      } = XX;
      return (0, jn.jsxs)("p", {
        className: Sa()("NxStatus", null === fX ? CX : "Explain"),
        "aria-live": "polite",
        children: [null !== fX && (0, jn.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== fX && void 0 !== fX ? fX : RX]
      })
    }
    const ah = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function nh(XX, RX) {
      const CX = Number(XX[RX]);
      return 1 === CX || 2 === CX || 3 === CX ? CX : 0
    }

    function Ah(XX) {
      return !!Si("reactor", XX.baf2RxNeed) || void 0 !== XX.baf2RxLayout && XX.baf2RxNeed.some((XX => {
        let [RX, CX] = XX;
        return CX > 0 && ah.includes(RX)
      }))
    }
    const oh = "buildAFactory2Game:";

    function ih(XX) {
      let {
        status: RX,
        store: CX,
        busy: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)();
      return function(XX) {
        return 0 !== (XX.baf2RxFlags & NR) && (!XX.baf2RxFormed || void 0 !== XX.baf2RxLayout)
      }(RX) ? (0, jn.jsx)(TA.n, {
        disabled: !Ah(RX) || fX,
        onClick: () => {
          CX.tap("fill", (() => {
            CX.send("fill")
          }))
        },
        children: aX(void 0 !== RX.baf2RxLayout ? `${oh}rxFillLayout` : `${oh}rxFill`)
      }) : null
    }

    function Lh(XX) {
      let {
        status: RX,
        store: CX,
        readOnly: aX,
        bare: nX = !1
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), oX = RX.baf2RxLayout, [iX, LX, cX] = RX.baf2RxDims, dX = (0, fX.useMemo)((() => {
        if (void 0 === oX) return 0;
        const XX = Uint8Array.from(oX, ((XX, RX) => nh(oX, RX)));
        return ro([iX - 2, LX - 2, cX - 2], XX).max
      }), [oX, iX, LX, cX]);
      return void 0 === oX ? null : (0, jn.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!nX && (0, jn.jsx)("span", {
          className: "Baf2RxHint",
          children: AX(`${oh}rxLayoutLine`, {
            amount: Mi(dX)
          })
        }), !aX && (0, jn.jsx)(TA.d, {
          onClick: () => {
            CX.send("layout", 0)
          },
          children: AX(`${oh}rxLayoutHide`)
        })]
      })
    }
    const ch = "buildAFactory2Game:",
      dh = {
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

    function hh(XX) {
      let {
        id: RX,
        title: CX,
        body: fX,
        bodyParams: aX,
        yes: nX,
        cancel: AX,
        confirm: oX
      } = XX;
      const {
        t: iX
      } = (0, Ja.E)();
      return (0, jn.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": RX,
        children: [(0, jn.jsx)("h3", {
          id: RX,
          children: iX(CX)
        }), (0, jn.jsx)("p", {
          children: iX(fX, aX)
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, jn.jsx)(TA.h, {
            onClick: AX,
            children: iX(`${ch}rxCancel`)
          }), (0, jn.jsx)(TA.I, {
            onClick: oX,
            children: iX(nX)
          })]
        })]
      })
    }

    function Ph(XX) {
      const [RX, CX] = (0, fX.useState)((() => XX.get()));
      return (0, fX.useEffect)((() => (CX(XX.get()), XX.subscribe((() => {
        CX(XX.get())
      })))), [XX]), RX
    }

    function Gh(XX) {
      let {
        kind: RX,
        cap: CX,
        busy: aX = !1,
        whyNot: nX = null,
        apart: AX
      } = XX;
      const {
        t: oX
      } = (0, Ja.E)(), [iX, LX] = (0, fX.useState)(!1), cX = null !== nX, dX = (0, fX.useRef)(null);
      if ((0, fX.useEffect)((() => {
          cX && LX(!1)
        }), [cX]), (0, fX.useLayoutEffect)((() => {
          var XX;
          const RX = null === (XX = dX.current) || void 0 === XX ? void 0 : XX.firstElementChild;
          cX ? null === RX || void 0 === RX || RX.setAttribute("aria-disabled", "true") : aX || null === RX || void 0 === RX || RX.removeAttribute("aria-disabled")
        })), !iX || cX) return (0, jn.jsx)("span", {
        ref: dX,
        className: "Baf2RxApartWrap",
        children: (0, jn.jsx)(TA.h, {
          disabled: aX,
          className: Sa()({
            Baf2RxNotYet: cX
          }),
          onClick: () => {
            nX ? nX() : LX(!0)
          },
          children: oX(`${ch}rxApart`)
        })
      });
      const hX = "battery" === RX,
        PX = void 0 === CX ? `${ch}batApartConfirmBodyPlan` : `${ch}batApartConfirmBody`;
      return (0, jn.jsx)(hh, {
        id: `baf2ApartTitle_${RX}`,
        title: hX ? `${ch}batApartConfirmTitle` : `${ch}rxApartConfirmTitle`,
        body: hX ? PX : `${ch}rxApartConfirmBody`,
        bodyParams: void 0 === CX ? void 0 : {
          cap: CX
        },
        yes: `${ch}rxApart`,
        cancel: () => {
          LX(!1)
        },
        confirm: () => {
          LX(!1), AX()
        }
      })
    }

    function Nh(XX) {
      let {
        mood: RX,
        big: CX
      } = XX;
      const fX = dh[RX],
        aX = [];
      return fX.rows.forEach(((XX, RX) => {
        for (let CX = 0; CX < XX.length; CX++) "." !== XX[CX] && aX.push((0, jn.jsx)("rect", {
          x: CX + 1,
          y: RX + 1,
          width: 1,
          height: 1,
          fill: "w" === XX[CX] ? "#8fd3ff" : fX.colour
        }, `${CX},${RX}`))
      })), (0, jn.jsxs)("svg", {
        className: Sa()("Baf2RxFace", {
          Big: CX,
          Alarm: "alarm" === RX
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, jn.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, jn.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), aX]
      })
    }

    function eh(XX) {
      return en(XX, "+").replace("+", "")
    }

    function bh(XX) {
      let {
        kind: RX,
        dims: CX,
        cap: fX,
        disabled: aX,
        compact: nX,
        resize: AX
      } = XX;
      const {
        t: oX
      } = (0, Ja.E)(), {
        min: iX,
        max: LX
      } = KC(RX), cX = Math.min(fX, LX), dX = [`${ch}rxWide`, `${ch}rxTall`, `${ch}rxDeep`], hX = {
        w: String(CX[0]),
        h: String(CX[1]),
        d: String(CX[2]),
        blocks: String(Vi(RX, CX))
      };
      return (0, jn.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, jn.jsx)("div", {
          className: "Baf2RxSteppers",
          children: CX.map(((XX, RX) => {
            const nX = fX => {
                const aX = [CX[0], CX[1], CX[2]];
                aX[RX] = XX + fX, AX(aX)
              },
              hX = XX >= cX;
            return (0, jn.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, jn.jsx)("button", {
                type: "button",
                "aria-label": oX(`${ch}rxSmaller`),
                disabled: aX || XX <= iX,
                onClick: () => {
                  nX(-1)
                },
                children: "\u2212"
              }), (0, jn.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [XX, (0, jn.jsx)("small", {
                  children: oX(dX[RX])
                })]
              }), (0, jn.jsx)("button", {
                type: "button",
                "aria-label": oX(`${ch}rxBigger`),
                disabled: aX || hX,
                onClick: () => {
                  nX(1)
                },
                children: hX && fX < LX ? "\ud83d\udd12" : "+"
              })]
            }, dX[RX])
          }))
        }), !nX && (0, jn.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === RX ? oX(`${ch}rxSizeLine`, {
            ...hX,
            water: String(Bi(CX))
          }) : oX(`${ch}batSizeLine`, hX)
        })]
      })
    }

    function Qh(XX) {
      let {
        on: RX,
        label: CX,
        disabled: fX,
        locked: aX,
        pending: nX,
        toggle: AX
      } = XX;
      return (0, jn.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": RX,
        disabled: fX,
        "aria-disabled": aX || void 0,
        className: Sa()("Baf2RxSwitch", {
          On: RX,
          Locked: aX,
          Pending: nX
        }),
        onClick: AX,
        children: [(0, jn.jsx)("span", {
          className: "Baf2RxKnob"
        }), CX]
      })
    }
    const Th = "buildAFactory2Game:",
      uh = .95;

    function jh(XX, RX) {
      return 0 !== (XX.baf2RxFlags & RX)
    }

    function Sh(XX) {
      return "cryo" === XX ? tX.i : tX.k
    }

    function zh(XX) {
      var RX, CX, fX, aX, nX, AX, oX, iX, LX;
      return XX.baf2RxCryo ? {
        DP: "cryo",
        usePerS: null !== (aX = XX.baf2RxCryoUse) && void 0 !== aX ? aX : 0,
        needPerS: null !== (nX = XX.baf2RxCryoNeed) && void 0 !== nX ? nX : 0,
        inPerS: null !== (AX = XX.baf2RxCryoIn) && void 0 !== AX ? AX : 0,
        stored: null !== (oX = XX.baf2RxCryoStored) && void 0 !== oX ? oX : 0,
        makersShort: null !== (iX = XX.baf2RxMixersShort) && void 0 !== iX ? iX : 0,
        waterBeside: null !== (LX = XX.baf2RxWaterUse) && void 0 !== LX ? LX : 0,
        pct: XX.baf2RxWater
      } : {
        DP: "water",
        usePerS: null !== (RX = XX.baf2RxWaterUse) && void 0 !== RX ? RX : 0,
        needPerS: null !== (CX = XX.baf2RxWaterNeed) && void 0 !== CX ? CX : 0,
        inPerS: XX.baf2RxWaterIn,
        stored: XX.baf2RxWaterStored,
        makersShort: null !== (fX = XX.baf2RxCondensersShort) && void 0 !== fX ? fX : 0,
        waterBeside: 0,
        pct: XX.baf2RxWater
      }
    }

    function Wh(XX) {
      const RX = "running" === XX.baf2RxState || "idle" === XX.baf2RxState;
      return XX.baf2RxFormed && XX.baf2RxTarget !== XX.baf2RxThrottle && RX ? Zh(XX, XX.baf2RxTarget) : null
    }

    function Zh(XX, RX) {
      const [CX, fX, aX, , , , nX, , AX] = XX.baf2RxStats, oX = jh(XX, PR), iX = zh(XX), LX = iX.pct / 100, {
        gen: cX,
        out: dX,
        load: hX
      } = function(XX, RX, CX, fX) {
        const aX = CX ? wo : 1,
          nX = Math.min(XX.fuelHeat * aX * Math.max(0, Math.min(1, RX)), XX.size * aX);
        return {
          gen: nX,
          out: nX,
          load: ci(nX, XX.cooling, fX)
        }
      }({
        fuelHeat: CX,
        cooling: fX,
        size: aX
      }, RX / 100, oX, LX), PX = Pi(nX || to(...XX.baf2RxDims)), GX = XX.baf2RxHeat, NX = Math.abs(hX - GX), eX = function(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tX.k;
        const nX = CX ? wo : 1,
          AX = Math.min(XX.fuelHeat * nX * RX / 100, XX.size * nX),
          oX = AX,
          iX = XX.fuelHeat * nX,
          LX = XX.cooling * Li(fX.pct / 100),
          cX = iX > 0 && LX < XX.size * nX ? Math.floor(100 * LX / iX) : 100,
          dX = AX * aX - fX.inPerS;
        return {
          out: oX,
          hotAbove: cX >= 100 ? null : Math.max(0, cX),
          waterSecs: fX.pct >= 100 && dX > 1e-6 ? Math.max(0, fX.stored) / dX : null
        }
      }({
        fuelHeat: CX,
        cooling: fX,
        size: aX
      }, RX, oX, {
        pct: iX.pct,
        inPerS: iX.inPerS,
        stored: iX.stored
      }, Sh(iX.DP));
      return {
        pct: RX,
        out: dX,
        coolPerS: cX * Sh(iX.DP),
        pelletsPerMin: AX > 0 ? dX / AX * 60 : 0,
        settle: hX,
        settleS: NX > 2 ? PX * Math.log(NX / 2) : 0,
        overheatS: hX > 100 && GX < 100 ? PX * Math.log((hX - GX) / (hX - 100)) : null,
        hotAbove: eX.hotAbove,
        coolantSecs: eX.waterSecs
      }
    }

    function Jh(XX) {
      return XX.baf2RxThrottle <= 0 && "running" !== XX.baf2RxState ? 0 : Zh(XX, XX.baf2RxTarget).pelletsPerMin / 60
    }

    function ph(XX, RX) {
      if (XX <= 0 || RX <= 0) return 0;
      const CX = XX / RX;
      return CX < .25 ? 1 : CX < .5 ? 2 : CX < .8 ? 3 : 4
    }

    function Bh(XX, RX) {
      const CX = {};
      for (const [fX, aX] of Object.entries(RX.params)) CX[fX] = "time" === fX ? Tn(XX, aX) : "amount" === fX ? Mi(aX) : String(Math.round(aX));
      return XX(RX.key, CX)
    }

    function Vh(XX, RX) {
      return {
        key: `${Th}${XX}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: RX
      }
    }

    function Mh(XX) {
      var RX;
      const CX = jh(XX, PR),
        fX = "running" === XX.baf2RxState,
        aX = bi(XX),
        nX = XX.baf2RxHeat;
      var AX;
      if (fX && nX > Do) return {
        key: null !== (AX = aX.fix) && void 0 !== AX ? AX : `${Th}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const oX = fX ? Zh(XX, XX.baf2RxTarget).coolantSecs : null,
        iX = "cryo" === zh(XX).DP;
      if (null !== oX && oX >= 1 && oX <= 30) return Vh(iX ? "rxWarnCryo" : "rxWarnWater", "bad");
      const LX = go(to(...XX.baf2RxDims)).waste,
        cX = fX ? zi(XX, LX, Jh(XX)).fullInS : null;
      if (null !== cX && cX <= 120 && XX.baf2RxWaste >= .5 * LX) return Vh("rxWarnWaste", "warn");
      if (null !== oX && oX >= 1) return Vh(iX ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: oX
      });
      const dX = "noWater" === XX.baf2RxState && nX > Do;
      if (XX.baf2RxDamage >= 1 && !dX) return Vh("rxDamagedHeals", "warn", {
        pct: XX.baf2RxDamage
      });
      if (XX.baf2RxCryoCut) return Vh("rxFix_cryoCut", "warn");
      const hX = zh(XX);
      if ("noWater" === XX.baf2RxState && "cryo" === hX.DP) return Vh("noWater" === XX.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const PX = aX.fix === `${Th}rxFix_scramCool` || "idle" === XX.baf2RxState && XX.baf2RxTarget <= 0;
      if (PX && XX.baf2RxFuel <= 0) return Vh("rxFix_noFuel", "warn");
      if (PX && XX.baf2RxWaterIn <= 0 && (null !== (RX = XX.baf2RxCryoIn) && void 0 !== RX ? RX : 0) <= 0) return Vh("rxFix_noWater", "warn");
      const GX = aX.fix === `${Th}rxFix_scramCool` ? Ti(XX) : null;
      if (null !== GX) return {
        key: GX.key,
        params: {
          amount: GX.amount
        },
        tone: "info"
      };
      if ("running" !== XX.baf2RxState && "idle" !== XX.baf2RxState && null !== aX.fix) return {
        key: aX.fix,
        params: {},
        tone: "scram" === XX.baf2RxState ? "info" : dX ? "bad" : "warn"
      };
      var NX;
      if ("idle" === XX.baf2RxState && XX.baf2RxTarget <= 0) return {
        key: null !== (NX = aX.fix) && void 0 !== NX ? NX : `${Th}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const eX = XX.baf2RxCryoStarved;
      if ("cryo" === hX.DP && eX && hX.needPerS > 0 && hX.usePerS < uh * hX.needPerS) return Vh("noWater" === eX ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const bX = "cryo" === hX.DP,
        QX = hX.needPerS > 0 && hX.usePerS < uh * hX.needPerS;
      if (bX ? QX || hX.makersShort > 0 && hX.pct < 100 : hX.pct < 100) {
        const RX = bX && QX ? Math.floor(100 * hX.usePerS / hX.needPerS) : Math.min(100, hX.pct);
        if (hX.makersShort > 0) {
          return Vh(`${bX?"rxCryoShortLine":"rxWaterShortLine"}${1===hX.makersShort?"One":""}${!bX&&XX.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: RX,
            count: hX.makersShort
          })
        }
        return Vh(bX ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: RX
        })
      }
      const TX = function(XX) {
        const [RX, CX, fX] = XX.baf2RxStats, aX = zh(XX), nX = di({
          fuelHeat: RX,
          cooling: CX,
          size: fX
        }, "cryo" === aX.DP ? tX.c : 1, !0);
        return Math.max(0, nX * Sh(aX.DP) - aX.inPerS)
      }(XX);
      if (CX && TX > 0) return Vh("cryo" === hX.DP ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(TX)
      });
      if (nX >= oi) return Vh("rxHotLine", "warn");
      const uX = Zh(XX, XX.baf2RxTarget);
      var jX;
      if (null !== uX.overheatS) return Vh("rxWillOverheat", "bad", {
        pct: XX.baf2RxTarget,
        time: uX.overheatS,
        safe: null !== (jX = uX.hotAbove) && void 0 !== jX ? jX : 100
      });
      if (Math.abs(uX.settle - nX) >= 3) return Vh("rxSettling", "info", {
        pct: XX.baf2RxTarget,
        heat: Math.round(uX.settle),
        time: uX.settleS
      });
      const SX = Ti(XX);
      if (null !== SX) return {
        key: SX.key,
        params: {
          amount: SX.amount
        },
        tone: "info"
      };
      const zX = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== RX && ("running" !== RX || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === XX.rods ? `${Gi}rxLimitNoRods` : `${Gi}rxLimit_${Ai(XX)}`
      }({
        rods: XX.baf2RxStats[3],
        ...Qi(XX)
      }, XX.baf2RxState, XX.baf2RxOut >= uh * XX.baf2RxMaxNow, !1);
      if (zX === `${Th}rxLimit_size`) {
        const [RX, , CX, fX] = XX.baf2RxStats, aX = fX > 0 && RX > 0 ? Math.ceil(CX / (RX / fX) - 1e-9) : fX, nX = XX.baf2RxDims.every((XX => XX >= KC("reactor").max));
        if (aX < fX) return Vh(nX ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: aX,
          have: fX
        });
        if (nX) return Vh("rxLimit_sizeMax", "info")
      }
      return null !== zX ? {
        key: zX,
        params: {},
        tone: "info"
      } : Vh("rxSteady", "ok", {
        pct: XX.baf2RxTarget
      })
    }

    function Uh(XX) {
      var RX;
      if (XX.melted) return Vh("rxMeltedBody", "bad");
      if (-1 === XX.bad) return Vh("rxFix_noRoom", "warn");
      if (XX.bad > 0) return Vh(1 === XX.bad ? "rxBadOne" : "rxBad", "warn", {
        count: XX.bad
      });
      if (XX.left > 0) {
        const RX = 1 === XX.left ? "One" : "";
        return Vh(XX.canFill ? `rxPlanLeft${RX}` : `rxPlanLeftNoFill${RX}`, "info", {
          count: XX.left
        })
      }
      if (0 === XX.rods) return Vh("rxLimitNoRods", "warn");
      const CX = null !== (RX = XX.idle) && void 0 !== RX ? RX : 0;
      return CX > 0 ? Vh(1 === CX ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: CX
      }) : Vh("rxPlanReady", "ok")
    }

    function Fh(XX) {
      return Math.floor(Math.max(0, XX[1] - 1) / 2)
    }

    function xh(XX) {
      if (XX >= Ri && XX < Ci) {
        const RX = XX - Ri;
        return {
          key: 0 === RX ? `${Th}rxWhy_rodAlone` : 1 === RX ? `${Th}rxWhy_rodOne` : `${Th}rxWhy_rod`,
          params: {
            count: String(RX),
            heat: String(xo * (1 + yo * RX))
          }
        }
      }
      return XX === Ci ? {
        key: `${Th}rxWhy_channel`,
        params: {
          amount: String(mo)
        }
      } : XX === fi ? {
        key: `${Th}rxWhy_deadChannel`,
        params: {}
      } : XX === ai ? {
        key: `${Th}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Th}rxWhy_core`,
        params: {}
      }
    }
    const yh = "buildAFactory2Game:";

    function kh(XX, RX) {
      return 0 !== (XX.baf2RxFlags & RX)
    }

    function mh(XX) {
      let {
        status: RX,
        pending: CX,
        store: fX,
        explain: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), AX = kh(RX, hR), oX = RX.baf2RxTarget, iX = RX.baf2RxThrottle, LX = function(XX) {
        return {
          press: () => {
            XX.throttlePress()
          },
          drag: RX => {
            XX.throttleDrag(RX)
          },
          release: () => {
            XX.throttleRelease()
          }
        }
      }(fX), cX = null === (dX = Zh(RX, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, dX - 10),
        red: dX
      };
      var dX;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2RxThrottle", {
          Off: AX
        }),
        onClick: () => {
          AX && aX(`${yh}rxWhy_startFirst`)
        },
        children: [(0, jn.jsx)("span", {
          className: "HideNarrow",
          children: nX(`${yh}rxThrottle`)
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, jn.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: oX,
            disabled: AX,
            style: AX ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": nX(`${yh}rxThrottle`),
            onPointerDown: () => {
              LX.press();
              const XX = () => {
                window.removeEventListener("pointerup", XX), window.removeEventListener("pointercancel", XX), LX.release()
              };
              window.addEventListener("pointerup", XX), window.addEventListener("pointercancel", XX)
            },
            onKeyUp: LX.release,
            onChange: XX => {
              LX.drag(Number(XX.target.value))
            }
          }), (0, jn.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${cX.amber}%, #ffb020 ${cX.amber}% ${cX.red}%, #ff3b30 ${cX.red}%)`
            },
            "aria-hidden": "true"
          }), (0, jn.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${iX}% + ${8*(1-iX/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, jn.jsxs)("b", {
          children: [`${oX}%`, (0, jn.jsx)("i", {
            className: Sa()("Baf2RxPendingDot", {
              On: CX
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function vh(XX) {
      let {
        status: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), fX = Zh(RX, RX.baf2RxTarget), aX = zh(RX).DP, nX = CX("cryo" === aX ? `${yh}rxRateCryo` : `${yh}rxRateWater`, {
        rate: eh(fX.coolPerS)
      }), AX = CX(`${yh}rxChain`, {
        pct: String(RX.baf2RxTarget),
        out: Mi(fX.out),
        heat: String(Math.round(fX.settle)),
        coolant: nX
      }), oX = null !== fX.coolantSecs ? fX.coolantSecs >= 1 ? CX("cryo" === aX ? `${yh}rxThrottleCryoOut` : `${yh}rxThrottleWaterOut`, {
        time: Tn(CX, fX.coolantSecs)
      }) : CX("cryo" === aX ? `${yh}rxThrottleCryoDry` : `${yh}rxThrottleWaterDry`) : null;
      return (0, jn.jsxs)("p", {
        className: "Baf2RxChain",
        children: [AX, null !== oX ? (0, jn.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", oX]
        }) : (0, jn.jsxs)("span", {
          children: [" \xb7 ", CX(`${yh}rxChainPellets`, {
            amount: Ui(fX.pelletsPerMin)
          })]
        })]
      })
    }

    function Kh(XX) {
      let {
        view: RX,
        store: CX,
        explain: aX,
        explainOnce: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), {
        status: oX
      } = RX, [iX, LX] = (0, fX.useState)(!1), cX = kh(oX, hR), hX = kh(oX, PR), PX = !kh(oX, eR), GX = oX.baf2RxHeat > 100;
      return (0, jn.jsxs)(jn.Fragment, {
        children: [(0, jn.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, jn.jsx)(mh, {
            status: oX,
            pending: RX.throttlePending,
            store: CX,
            explain: aX
          }), (0, jn.jsx)(Qh, {
            on: hX,
            label: hX ? AX(`${yh}rxOdLeft`, {
              time: Tn(AX, oX.baf2RxOdLeft)
            }) : AX(`${yh}rxOverdrive`),
            locked: PX,
            pending: 0 !== (RX.pendingFlags & PR),
            toggle: () => {
              PX ? aX(`${yh}rxOverdriveTier`, {
                amount: String(dX(13))
              }) : hX ? CX.setFlag(PR, !1) : RX.odConfirmed ? CX.setFlag(PR, !0) : LX(!0)
            }
          }), cX || RX.startGuard ? (0, jn.jsx)(TA.r, {
            disabled: RX.busy.has("start") || RX.startGuard,
            onClick: () => {
              CX.tap("start", (() => {
                CX.setFlag(hR, !1)
              }))
            },
            children: AX(RX.startGuard ? `${yh}rxStarting` : `${yh}rxStart`)
          }) : (0, jn.jsx)("span", {
            className: Sa()("Baf2RxScram", {
              Pulse: GX
            }),
            children: (0, jn.jsx)(TA.I, {
              onClick: () => {
                CX.shutDown()
              },
              children: AX(`${yh}rxScram`)
            })
          })]
        }), (0, jn.jsx)(vh, {
          status: oX
        }), iX && (0, jn.jsx)(hh, {
          id: "baf2RxOdTitle",
          title: `${yh}rxOdConfirmTitle`,
          body: `${yh}rxOdConfirmBody`,
          yes: `${yh}rxOdConfirm`,
          cancel: () => {
            LX(!1)
          },
          confirm: () => {
            LX(!1), CX.tap("odConfirm", (() => {
              CX.confirmOverdrive(), CX.setFlag(PR, !0)
            })), nX(`${yh}rxWhy_overdrive`)
          }
        })]
      })
    }

    function qh(XX) {
      let {
        view: RX,
        store: CX,
        keepSize: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), {
        status: nX
      } = RX;
      return (0, jn.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, jn.jsx)(bh, {
          kind: "reactor",
          dims: RX.dims,
          cap: nX.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: XX => {
            CX.resize(XX)
          }
        }), fX ? (0, jn.jsx)(TA.h, {
          onClick: fX,
          children: aX(`${yh}rxKeepSize`)
        }) : (0, jn.jsxs)(jn.Fragment, {
          children: [(0, jn.jsx)(Qh, {
            on: RX.guide,
            label: aX(`${yh}rxGuide`),
            toggle: () => {
              CX.toggleGuide()
            }
          }), kh(nX, QR) && (0, jn.jsx)(Qh, {
            on: RX.starter,
            label: aX(`${yh}rxStarter`),
            toggle: () => {
              CX.toggleStarter()
            }
          }), (0, jn.jsx)(ih, {
            status: nX,
            store: CX,
            busy: RX.busy.has("fill")
          })]
        })]
      })
    }

    function lh(XX) {
      let {
        need: RX,
        kind: CX = "reactor",
        explain: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), nX = RX.length <= 3, AX = RX.reduce(((XX, RX) => {
        let [, CX] = RX;
        return XX + CX
      }), 0);
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2RxParts", {
          Compact: !nX
        }),
        onClick: () => {
          fX("battery" === CX ? `${yh}batWhy_store` : `${yh}rxShellHint`)
        },
        children: [AX > 0 && (0, jn.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === AX ? aX(`${yh}rxBlocksOne`) : aX(`${yh}rxBlocks`, {
            blocks: String(AX)
          })
        }), 0 === RX.length ? (0, jn.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: aX("battery" === CX ? `${yh}batPartsDone` : `${yh}rxShellDone`)
        }) : ji(RX).map((XX => {
          let [RX, CX, fX] = XX;
          const AX = function(XX) {
            const RX = Ji[XX];
            if (void 0 === RX) return null;
            const [CX, fX, aX] = Wi[RX].colour.map((XX => Math.round(255 * XX)));
            return `rgb(${CX}, ${fX}, ${aX})`
          }(RX);
          return (0, jn.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Xn.g)(aX, RX),
            children: [(0, jn.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === AX ? {
                visibility: "hidden"
              } : {
                background: AX
              },
              title: aX(`${yh}rxShopGhost`)
            }), (0, jn.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, jn.jsx)(Ba.b, {
                itemName: RX,
                amount: 0
              })
            }), (0, jn.jsx)("span", {
              className: "Baf2RxChipName",
              children: nX ? `${CX} ${oX=(0,Xn.g)(aX,RX),oX.replace(/^(Reactor|Battery) (?=\S)/,"")}` : CX
            }), fX >= CX ? (0, jn.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, jn.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: nX ? aX(`${yh}rxShopShort`, {
                count: String(CX - fX)
              }) : "\u2212" + (CX - fX)
            })]
          }, RX);
          var oX
        }))]
      })
    }
    const Yh = "buildAFactory2Game:";

    function Dh(XX) {
      var RX, CX, aX, nX, AX, oX, iX;
      let {
        store: LX,
        close: cX
      } = XX;
      const {
        t: dX
      } = (0, Ja.E)(), hX = vA(), PX = Ph(LX), {
        explained: GX,
        explain: NX
      } = Ch("baf2RxExplained"), eX = (0, fX.useCallback)(((XX, RX) => {
        NX(dX(XX, RX))
      }), [NX, dX]), bX = null === PX || void 0 === PX ? void 0 : PX.status, QX = !0 === (null === bX || void 0 === bX ? void 0 : bX.baf2BatReadOnly), TX = XX => {
        bX && hX.send(dR(bX.baf2BatAt, XX))
      }, [uX, jX, SX] = null !== (RX = null === PX || void 0 === PX ? void 0 : PX.dims) && void 0 !== RX ? RX : [0, 0, 0], zX = Mi(null !== (CX = null === PX || void 0 === PX ? void 0 : PX.dh) && void 0 !== CX ? CX : 0), WX = !0 === (null === bX || void 0 === bX ? void 0 : bX.baf2BatFormed), ZX = null !== (aX = null === bX || void 0 === bX ? void 0 : bX.baf2BatStored) && void 0 !== aX ? aX : 0, JX = Math.max(1, null !== (nX = null === bX || void 0 === bX ? void 0 : bX.baf2BatIslandCap) && void 0 !== nX ? nX : 1), pX = Math.min(100, 100 * ZX / JX), BX = null === bX || void 0 === bX ? void 0 : bX.baf2BatNetPerS, VX = function(XX, RX, CX) {
        return CX > 0 && RX >= CX ? "full" : void 0 !== XX && XX >= .05 ? "charging" : void 0 !== XX && XX <= -.05 && RX > 0 ? "draining" : "steady"
      }(BX, ZX, null !== (AX = null === bX || void 0 === bX ? void 0 : bX.baf2BatIslandCap) && void 0 !== AX ? AX : 0), MX = null !== (oX = null === bX || void 0 === bX ? void 0 : bX.baf2BatMadePerS) && void 0 !== oX ? oX : 0, UX = null !== (iX = null === bX || void 0 === bX ? void 0 : bX.baf2BatUsedPerS) && void 0 !== iX ? iX : 0;
      let FX, xX = {},
        yX = "info";
      if (bX)
        if (WX) "charging" === VX ? (FX = `${Yh}batLine_charging`, xX = {
          time: Tn(dX, (JX - ZX) / Math.max(.05, null !== BX && void 0 !== BX ? BX : 0))
        }, yX = "ok") : "draining" === VX ? (FX = `${Yh}batLine_draining`, xX = {
          time: Tn(dX, ZX / Math.max(.05, -(null !== BX && void 0 !== BX ? BX : 0)))
        }, yX = "warn") : FX = "full" === VX ? `${Yh}batLine_full` : ZX <= 0 && UX > 0 ? `${Yh}batLine_empty` : `${Yh}batLine_steady`;
        else {
          var kX;
          const XX = Uh({
            left: bX.baf2BatNeed.reduce(((XX, RX) => {
              let [, CX] = RX;
              return XX + CX
            }), 0),
            bad: bX.baf2BatBad,
            rods: 1,
            canFill: !0 === bX.baf2BatCanFill,
            melted: !1
          });
          FX = XX.key, xX = {
            count: String(null !== (kX = XX.params.count) && void 0 !== kX ? kX : 0)
          }, yX = XX.tone
        }
      else FX = `${Yh}batLine_steady`;
      const mX = Math.max(MX, UX, 1);
      return (0, jn.jsx)(QA.b, {
        close: cX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jn.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jn.jsx)(Ba.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, jn.jsxs)("div", {
                children: [(0, jn.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: dX(`${Yh}batTitle`)
                }), bX && (0, jn.jsxs)("p", {
                  className: Sa()("Baf2RxSubtitle", {
                    good: WX && "charging" === VX,
                    warn: WX && "draining" === VX
                  }),
                  children: [uX, "\xd7", jX, "\xd7", SX, " \xb7 ", dX(WX ? `${Yh}batState_${VX}` : `${Yh}rxSubPlanShort`)]
                })]
              })]
            }), (0, jn.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [bX && !QX && (0, jn.jsx)(Gh, {
                kind: "battery",
                cap: WX ? zX : void 0,
                busy: null === PX || void 0 === PX ? void 0 : PX.busy.has("apart"),
                apart: () => {
                  LX.tap("apart", (() => {
                    TX("apart")
                  }))
                }
              }), (0, jn.jsx)(TA.j, {
                onClick: cX
              })]
            })]
          }), PX && bX && (0, jn.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, jn.jsxs)("div", {
              className: Sa()("Baf2RxFlow Baf2BatFlow", {
                Plan: !WX
              }),
              children: [(0, jn.jsx)(rd, {
                kind: "Power",
                label: dX(`${Yh}batMade`),
                number: WX ? `\u26a1 ${Mi(MX)}/s` : "\u2014",
                note: dX(`${Yh}batMadeNote`),
                share: WX ? MX / mX : void 0,
                onExplain: () => {
                  eX(`${Yh}batWhy_made`)
                }
              }), (0, jn.jsx)(Xh, {
                kind: "Power",
                step: WX ? ph(MX, mX) : 0,
                planned: !WX
              }), (0, jn.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  eX(`${Yh}batWhy_store`)
                },
                children: [(0, jn.jsx)(Rh, {
                  max: 100,
                  bands: [{
                    upTo: WX ? pX : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, jn.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, jn.jsx)("b", {
                    className: "Baf2BatStored",
                    children: WX ? dX(`${Yh}batStoredOf`, {
                      amount: Mi(ZX),
                      cap: Mi(bX.baf2BatIslandCap)
                    }) : dX(`${Yh}batWillHold`, {
                      cap: zX
                    })
                  }), (0, jn.jsx)("span", {
                    children: dX(`${Yh}batAdds`, {
                      cap: zX
                    })
                  }), WX && (0, jn.jsx)("small", {
                    children: dX(`${Yh}batBreakNote`, {
                      cap: zX
                    })
                  })]
                })]
              }), (0, jn.jsx)(Xh, {
                kind: "Power",
                step: WX ? ph(UX, mX) : 0,
                planned: !WX
              }), (0, jn.jsx)(rd, {
                kind: "Power",
                label: dX(`${Yh}batUsed`),
                number: WX ? `\u26a1 ${Mi(UX)}/s` : "\u2014",
                note: dX(`${Yh}batUsedNote`),
                share: WX ? UX / mX : void 0,
                onExplain: () => {
                  eX(`${Yh}batWhy_used`)
                }
              })]
            }), (0, jn.jsx)(fh, {
              text: dX(FX, xX),
              tone: yX,
              explained: GX
            }), QX ? (0, jn.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: dX(`${Yh}rxNotYours`)
            }) : !WX && (0, jn.jsxs)(jn.Fragment, {
              children: [(0, jn.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, jn.jsx)(bh, {
                  kind: "battery",
                  dims: PX.dims,
                  cap: bX.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: XX => {
                    LX.resize(XX)
                  }
                }), (0, jn.jsx)(Qh, {
                  on: PX.guide,
                  label: dX(`${Yh}rxGuide`),
                  toggle: () => {
                    LX.toggleGuide()
                  }
                }), bX.baf2BatCanFill && (0, jn.jsx)(TA.n, {
                  disabled: !Si("battery", bX.baf2BatNeed) || PX.busy.has("fill"),
                  onClick: () => {
                    LX.tap("fill", (() => {
                      TX("fill")
                    }))
                  },
                  children: dX(`${Yh}rxFill`)
                })]
              }), (0, jn.jsx)(lh, {
                need: bX.baf2BatNeed,
                kind: "battery",
                explain: eX
              })]
            })]
          })]
        })
      })
    }
    const Ih = "buildAFactory2Game:",
      wh = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Hh(XX, RX) {
      return XX === Xi ? null : RX ? "#4a4440" : XX < Ci ? wh[XX - Ri] : XX === Ci ? "#3fd0f0" : XX === fi ? "#2c3e4c" : "#55585e"
    }

    function sh(XX) {
      let {
        inner: RX,
        looks: CX,
        layer: fX,
        setLayer: aX,
        glow: nX,
        melted: AX,
        explain: oX
      } = XX;
      const {
        t: iX
      } = (0, Ja.E)(), [LX, cX, dX] = RX, hX = Math.max(0, Math.min(cX - 1, fX)), PX = [];
      for (let NX = 0; NX < dX; NX++)
        for (let XX = 0; XX < LX; XX++) {
          var GX;
          const RX = null !== (GX = CX[(hX * dX + NX) * LX + XX]) && void 0 !== GX ? GX : Xi,
            fX = Hh(RX, AX),
            aX = RX >= Ri && RX < Ci;
          PX.push(null === fX ? (0, jn.jsx)("circle", {
            cx: XX + .5,
            cy: NX + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${XX},${NX}`) : (0, jn.jsx)("rect", {
            x: XX + .06,
            y: NX + .06,
            width: .88,
            height: .88,
            fill: fX,
            opacity: aX && !AX ? .5 + .5 * nX : 1,
            onClick: XX => {
              XX.stopPropagation();
              const CX = xh(RX);
              oX(CX.key, CX.params)
            }
          }, `${XX},${NX}`))
        }
      return (0, jn.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, jn.jsx)("svg", {
          className: Sa()("Baf2RxMapGrid", {
            Melted: AX
          }),
          viewBox: `0 0 ${Math.max(1,LX)} ${Math.max(1,dX)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": iX(`${Ih}rxWhy_core`),
          onClick: () => {
            oX(`${Ih}rxWhy_core`, {})
          },
          children: PX
        }), cX > 1 && (0, jn.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, jn.jsx)("button", {
            type: "button",
            "aria-label": iX(`${Ih}rxLayerDown`),
            disabled: hX <= 0,
            onClick: () => {
              aX(hX - 1)
            },
            children: "\u25bc"
          }), (0, jn.jsxs)("span", {
            children: [(0, jn.jsx)("span", {
              className: "HideNarrow",
              children: iX(`${Ih}rxLayer`, {
                n: String(hX + 1),
                of: String(cX)
              })
            }), (0, jn.jsx)("span", {
              className: "ShowNarrow",
              children: iX(`${Ih}rxLayerShort`, {
                n: String(hX + 1),
                of: String(cX)
              })
            })]
          }), (0, jn.jsx)("button", {
            type: "button",
            "aria-label": iX(`${Ih}rxLayerUp`),
            disabled: hX >= cX - 1,
            onClick: () => {
              aX(hX + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Oh = "buildAFactory2Game:",
      gh = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Io,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: ei,
        kind: "red"
      }],
      Eh = [50, Io, 100];

    function th(XX) {
      let {
        stats: RX,
        t: CX,
        explain: fX
      } = XX;
      const aX = Ai(RX),
        nX = Math.max(1, RX.fuelHeat, RX.cooling, RX.size),
        AX = [
          ["fuel", `${Oh}rxBarRods`, RX.fuelHeat],
          ["cooling", `${Oh}rxBarCooling`, RX.cooling],
          ["size", `${Oh}rxBarSize`, RX.size]
        ];
      return (0, jn.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          fX(`${Oh}rxWhy_bars`)
        },
        children: [(0, jn.jsx)("span", {
          className: "Baf2RxMostLine",
          children: CX(`${Oh}rxMost`, {
            amount: Mi(Math.min(RX.fuelHeat, RX.cooling, RX.size))
          })
        }), (0, jn.jsx)("span", {
          className: "Baf2RxMostBars",
          children: AX.map((XX => {
            let [RX, fX, AX] = XX;
            return (0, jn.jsxs)("span", {
              className: Sa()("Baf2RxMostBar", RX, {
                Low: RX === aX
              }),
              children: [(0, jn.jsx)("small", {
                children: CX(fX)
              }), (0, jn.jsx)("i", {
                children: (0, jn.jsx)("b", {
                  style: {
                    width: 100 * AX / nX + "%"
                  }
                })
              })]
            }, RX)
          }))
        })]
      })
    }

    function rh(XX) {
      var RX;
      let {
        view: CX,
        heat: aX,
        settle: nX,
        settleLine: AX,
        settleBad: oX,
        explain: iX
      } = XX;
      const {
        t: LX
      } = (0, Ja.E)(), {
        status: cX
      } = CX, dX = cX.baf2RxAt.join(","), [hX, PX] = (0, fX.useState)((() => Fh(CX.inner)));
      (0, fX.useEffect)((() => {
        PX(Fh(CX.inner))
      }), [dX, CX.inner[1]]);
      const GX = null !== (RX = CX.plan) && void 0 !== RX ? RX : Qi(cX),
        NX = CX.plan ? CX.plan.powerPerUnit : cX.baf2RxStats[8],
        eX = null === aX ? null : "alarm" === (bX = Ni(cX)) ? "red" : "hot" === bX ? "hot" : "warm" === bX ? "warm" : "cold";
      var bX;
      const QX = !cX.baf2RxFormed && function(XX, RX) {
          return 0 !== (XX.baf2RxFlags & RX)
        }(cX, GR),
        TX = cX.baf2RxDamage,
        uX = cX.baf2RxDamageTrend;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2RxCore", null !== eX && void 0 !== eX ? eX : "plan"),
        children: [(0, jn.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, jn.jsx)(sh, {
            inner: CX.inner,
            looks: CX.looks,
            layer: hX,
            setLayer: PX,
            glow: cX.baf2RxFormed ? cX.baf2RxThrottle / 100 : 1,
            melted: QX,
            explain: iX
          }), (0, jn.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              iX(`${Oh}rxWhy_heat`)
            },
            children: [null !== aX ? (0, jn.jsxs)(jn.Fragment, {
              children: [(0, jn.jsx)("b", {
                children: LX(`${Oh}rxHeatPct`, {
                  pct: String(aX)
                })
              }), (0, jn.jsx)("span", {
                className: Sa()("Baf2RxBand", eX),
                children: LX(`${Oh}rxBand_${eX}`)
              })]
            }) : (0, jn.jsx)("b", {
              children: LX(`${Oh}rxHeat`)
            }), null !== AX && (0, jn.jsx)("span", {
              className: Sa()("Baf2RxSettle", {
                Bad: oX
              }),
              children: AX
            }), TX >= 1 && (0, jn.jsxs)("span", {
              className: Sa()("Baf2RxDamage", uX),
              children: [LX(`${Oh}rxDamageLine`, {
                pct: String(TX)
              }), " \xb7 ", LX(`${Oh}rxDamage_${uX}`), (0, jn.jsx)("i", {
                children: (0, jn.jsx)("b", {
                  style: {
                    width: `${Math.min(100,TX)}%`
                  }
                })
              })]
            })]
          }), (0, jn.jsx)(Rh, {
            max: ei,
            bands: gh,
            ticks: Eh,
            now: aX,
            settle: nX,
            settleTone: oX ? "bad" : null,
            onExplain: () => {
              iX(`${Oh}rxWhy_heat`)
            }
          })]
        }), (0, jn.jsx)(th, {
          stats: GX,
          t: LX,
          explain: iX
        }), NX > 0 && (0, jn.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            iX(`${Oh}rxWhy_perPellet`)
          },
          children: LX(`${Oh}rxPerPellet`, {
            amount: Mi(NX)
          })
        })]
      })
    }

    function XP(XX, RX) {
      var CX;
      if (!XX.baf2RxStore) return {
        note: RX(`${Oh}rxUpTo`, {
          amount: Mi(XX.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [fX, aX] = XX.baf2RxStore, nX = aX > 0 ? fX / aX : 0, AX = String(Math.floor(100 * nX)), oX = null !== (CX = XX.baf2RxStoreNetPerS) && void 0 !== CX ? CX : 0, iX = function(XX) {
        var RX, CX;
        const [fX, aX] = null !== (RX = XX.baf2RxStore) && void 0 !== RX ? RX : [0, 0], nX = null !== (CX = XX.baf2RxStoreNetPerS) && void 0 !== CX ? CX : 0;
        return aX > 0 && fX >= aX - 1 ? "running" === XX.baf2RxState ? `${Th}rxStoreFull` : `${Th}rxStoreFullOnly` : nX > .05 ? `${Th}rxStoreLine` : nX < -.05 ? "running" === XX.baf2RxState ? `${Th}rxStoreUsesMore` : `${Th}rxStoreDraining` : `${Th}rxStorePct`
      }(XX);
      return {
        note: RX(iX, iX === `${Oh}rxStoreLine` ? {
          pct: AX,
          time: Tn(RX, (aX - fX) / oX)
        } : {
          pct: AX
        }),
        share: nX
      }
    }

    function RP(XX) {
      let {
        view: RX,
        explain: CX,
        preview: fX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), {
        status: nX
      } = RX, AX = go(to(...RX.dims)), oX = Jh(nX), iX = Math.min(Math.round(nX.baf2RxFuel), AX.fuel), LX = "running" === nX.baf2RxState, cX = LX ? ph(nX.baf2RxOut, nX.baf2RxMaxNow) : 0, dX = function(XX, RX, CX) {
        const fX = zh(XX),
          aX = "cryo" === fX.DP,
          nX = CX ? CX.coolantSecs : fX.pct >= 100 && XX.baf2RxOut >= 1 ? Zh(XX, XX.baf2RxThrottle).coolantSecs : null;
        let AX, oX = !1;
        if (fX.pct < 100) {
          const CX = 1 === fX.makersShort,
            nX = !aX && XX.baf2RxCryoOpen ? "OrCryo" : "";
          AX = fX.makersShort > 0 ? RX(aX ? `${Oh}rxCryoAddMixer${CX?"":"s"}` : `${Oh}rxWaterAddCondenser${CX?"":"s"}${nX}`, {
            count: String(fX.makersShort)
          }) : RX(`${Oh}rxWaterNeeds`, {
            rate: eh(fX.needPerS)
          })
        } else if (null !== nX) AX = RX(`${Oh}rxWaterRunsOut`, {
          time: Tn(RX, nX)
        });
        else if (fX.waterBeside > 0) AX = RX(`${Oh}rxCryoPlusWater`, {
          rate: eh(fX.waterBeside)
        });
        else {
          const XX = function(XX) {
            return XX.inPerS <= 0 ? "rxWaterNoSupply" : XX.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(fX);
          oX = "rxWaterNoSupply" === XX, AX = RX(`${Oh}${XX}`, {
            amount: Mi(fX.stored)
          })
        }
        return {
          kind: aX ? "Cryo" : "Water",
          label: RX(aX ? `${Oh}rxCryo` : `${Oh}rxWater`),
          number: `${eh(fX.usePerS)}/s`,
          preview: CX ? `${eh(CX.coolPerS)}/s` : null,
          note: AX,
          tone: "noWater" === XX.baf2RxState ? "danger" : oX ? "warn" : (iX = fX.pct, LX = nX, iX < 100 ? "danger" : null === LX ? null : LX < 300 ? "danger" : "warn"),
          share: fX.pct / 100,
          why: aX ? `${Oh}rxWhy_cryo` : `${Oh}rxWhy_water`,
          short: fX.pct < 100
        };
        var iX, LX
      }(nX, aX, fX), hX = zi(nX, AX.waste, oX), PX = XP(nX, aX), GX = Zh(nX, nX.baf2RxTarget), NX = LX && Math.abs(GX.settle - nX.baf2RxHeat) >= 3, eX = fX ? fX.pelletsPerMin / 60 : null;
      return (0, jn.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jn.jsx)(rd, {
            kind: "Fuel",
            label: aX(`${Oh}rxFuel`),
            number: String(iX),
            preview: null !== eX && eX > 0 && nX.baf2RxFuel > 0 ? Tn(aX, nX.baf2RxFuel / eX) : null,
            note: nX.baf2RxFuel <= 0 ? aX(`${Oh}rxFuelEmpty`) : oX > 0 ? aX(`${Oh}rxFuelLeft`, {
              time: Tn(aX, nX.baf2RxFuel / oX)
            }) : aX(1 === iX ? `${Oh}rxFuelPellet` : `${Oh}rxFuelPellets`),
            tone: "noFuel" === nX.baf2RxState ? "danger" : nX.baf2RxFuel < 2 ? "warn" : null,
            share: nX.baf2RxFuel / AX.fuel,
            onExplain: () => {
              CX(`${Oh}rxWhy_fuel`)
            }
          }), (0, jn.jsx)(rd, {
            kind: dX.kind,
            label: dX.label,
            number: dX.number,
            preview: dX.preview,
            note: dX.note,
            tone: dX.tone,
            share: dX.share,
            onExplain: () => {
              CX(dX.why)
            }
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jn.jsx)(Xh, {
            kind: "Fuel",
            step: cX,
            short: "noFuel" === nX.baf2RxState
          }), (0, jn.jsx)(Xh, {
            kind: dX.kind,
            step: cX,
            short: dX.short || "noWater" === nX.baf2RxState
          })]
        }), (0, jn.jsx)(rh, {
          view: RX,
          heat: nX.baf2RxHeat,
          settle: Math.min(ei, GX.settle),
          settleLine: NX ? aX(`${Oh}rxHeatSettles`, {
            pct: String(Math.round(GX.settle)),
            time: Tn(aX, GX.settleS)
          }) : null,
          settleBad: GX.settle > 100,
          explain: CX
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jn.jsx)(Xh, {
            kind: "Power",
            step: cX
          }), (0, jn.jsx)(Xh, {
            kind: "Waste",
            step: LX && nX.baf2RxFuel - nX.baf2RxPu > 0 ? cX : 0,
            short: hX.full
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jn.jsx)(rd, {
            kind: "Power",
            label: aX(`${Oh}rxPowerOut`),
            number: `\u26a1 ${Mi(nX.baf2RxOut)}/s`,
            preview: fX ? Mi(fX.out) : null,
            note: PX.note,
            share: PX.share,
            onExplain: () => {
              CX(`${Oh}rxWhy_power`)
            }
          }), (0, jn.jsx)(rd, {
            kind: "Waste",
            label: aX(`${Oh}rxWaste`),
            number: `${Math.floor(nX.baf2RxWaste)}/${AX.waste}`,
            note: hX.full ? aX(`${Oh}rxWasteFull`) : null !== hX.fullInS ? aX(`${Oh}rxWasteFullIn`, {
              time: Tn(aX, hX.fullInS)
            }) : aX(`${Oh}rxWasteSpent`),
            tone: "wasteFull" === nX.baf2RxState ? "danger" : hX.full ? "warn" : null,
            share: nX.baf2RxWaste / AX.waste,
            onExplain: () => {
              CX(`${Oh}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function CP(XX) {
      let {
        view: RX,
        explain: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = RX.plan;
      if (!aX) return null;
      const nX = aX.fuelHeat <= 0 ? null : aX.cooling > 0 ? Math.min(ei, 100 * aX.fuelHeat / aX.cooling) : ei,
        AX = fX(`${Oh}rxPlanAtFull`);
      return (0, jn.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, jn.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jn.jsx)(rd, {
            kind: "Fuel",
            label: fX(`${Oh}rxFuel`),
            number: fX(`${Oh}rxPlanPerMin`, {
              amount: Ui(aX.pelletsPerMin)
            }),
            note: fX(`${Oh}rxPlanPellets`),
            onExplain: () => {
              CX(`${Oh}rxWhy_fuel`)
            }
          }), (0, jn.jsx)(rd, {
            kind: "Water",
            label: fX(`${Oh}rxWater`),
            number: `${eh(aX.waterPerS)}/s`,
            note: RX.status.baf2RxCryoOpen && aX.waterPerS > 0 ? fX(`${Oh}rxPlanOrCryo`, {
              rate: eh(di(aX, tX.c) * tX.i)
            }) : AX,
            onExplain: () => {
              CX(`${Oh}rxWhy_water`)
            }
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jn.jsx)(Xh, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, jn.jsx)(Xh, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, jn.jsx)(rh, {
          view: RX,
          heat: null,
          settle: nX,
          settleLine: null === nX ? null : fX(`${Oh}rxPlanHeat`, {
            pct: String(Math.round(nX))
          }),
          settleBad: null !== nX && nX > 100,
          explain: CX
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jn.jsx)(Xh, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, jn.jsx)(Xh, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, jn.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jn.jsx)(rd, {
            kind: "Power",
            label: fX(`${Oh}rxPowerOut`),
            number: `\u26a1 ${Mi(aX.max)}/s`,
            note: AX,
            onExplain: () => {
              CX(`${Oh}rxWhy_power`)
            }
          }), (0, jn.jsx)(rd, {
            kind: "Waste",
            label: fX(`${Oh}rxWaste`),
            number: fX(`${Oh}rxPlanPerMin`, {
              amount: Ui(aX.pelletsPerMin)
            }),
            note: fX(`${Oh}rxWasteSpent`),
            onExplain: () => {
              CX(`${Oh}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const fP = "buildAFactory2Game:",
      aP = {
        key: `${fP}rxWaiting`,
        params: {},
        tone: "info"
      };

    function nP(XX, RX) {
      return 0 !== (XX.baf2RxFlags & RX)
    }

    function AP(XX) {
      var RX, CX;
      let {
        store: aX,
        close: nX
      } = XX;
      const {
        t: AX
      } = (0, Ja.E)(), oX = Ph(aX), {
        explained: iX,
        hinting: LX,
        explain: cX,
        explainOnce: dX
      } = Ch("baf2RxExplained"), hX = (0, fX.useCallback)(((XX, RX) => {
        cX(AX(XX, RX))
      }), [cX, AX]), PX = (0, fX.useCallback)(((XX, RX) => {
        dX(XX, AX(XX, RX))
      }), [dX, AX]), [GX, NX] = (0, fX.useState)(!1), [eX, bX] = (0, fX.useState)(!1), QX = null === oX || void 0 === oX ? void 0 : oX.status, TX = null === QX || void 0 === QX ? void 0 : QX.baf2RxAt.join(","), uX = !0 === (null === QX || void 0 === QX ? void 0 : QX.baf2RxFormed);
      (0, fX.useEffect)((() => {
        bX(!1), NX(!1)
      }), [TX, uX]), (0, fX.useEffect)((() => (aX.opened(), () => {
        aX.closed()
      })), [aX]);
      const jX = void 0 !== QX && nP(QX, bR),
        SX = QX ? uX ? Ni(QX) : null !== oX && void 0 !== oX && oX.plan ? function(XX, RX) {
          if (XX <= 0) return "off";
          if (RX <= 0) return "alarm";
          const CX = 100 * XX / RX;
          return CX < 50 ? "calm" : CX < oi ? "warm" : CX <= 100 ? "hot" : "alarm"
        }(oX.plan.fuelHeat, oX.plan.cooling) : "off" : "off",
        zX = QX ? bi(QX) : null,
        WX = oX ? oX.waiting ? aP : uX ? Mh(oX.status) : function(XX) {
          var RX, CX;
          const {
            status: fX
          } = XX;
          return Uh({
            left: fX.baf2RxNeed.reduce(((XX, RX) => {
              let [, CX] = RX;
              return XX + CX
            }), 0),
            bad: fX.baf2RxBad,
            rods: null !== (RX = null === (CX = XX.plan) || void 0 === CX ? void 0 : CX.rods) && void 0 !== RX ? RX : 0,
            canFill: nP(fX, NR),
            melted: nP(fX, GR),
            idle: XX.looks.reduce(((XX, RX) => XX + (RX === fi ? 1 : 0)), 0)
          })
        }(oX) : null,
        ZX = LX && null !== WX && ("ok" === WX.tone || "info" === WX.tone),
        JX = QX ? function(XX) {
          const RX = 0 !== (XX.baf2RxFlags & hR),
            CX = XX.baf2RxHeat < Ho;
          return 0 !== (XX.baf2RxFlags & GR) || CX && (RX || !XX.baf2RxFormed) ? null : XX.baf2RxFormed && !RX ? {
            key: `${Gi}rxApartScram`,
            params: {}
          } : {
            key: `${Gi}rxApartCooling`,
            params: {
              pct: String(Ho)
            }
          }
        }(QX) : null,
        [pX, BX, VX] = null !== (RX = null === oX || void 0 === oX ? void 0 : oX.dims) && void 0 !== RX ? RX : [0, 0, 0],
        MX = `${pX}\xd7${BX}\xd7${VX}`;
      return (0, jn.jsx)(QA.b, {
        close: nX,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jn.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, jn.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jn.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jn.jsx)(Nh, {
                mood: SX
              }), (0, jn.jsxs)("div", {
                children: [(0, jn.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: AX(`${fP}rxTitle`)
                }), oX && (0, jn.jsxs)("p", {
                  className: Sa()("Baf2RxSubtitle", uX && (null === zX || void 0 === zX ? void 0 : zX.tone)),
                  children: [uX && !jX ? (0, jn.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": AX(`${fP}rxChangeSize`),
                    onClick: () => {
                      if (!QX) return;
                      const XX = nP(QX, hR);
                      var RX;
                      (RX = {
                        scram: XX,
                        heat: QX.baf2RxHeat
                      }).scram && RX.heat < Ho ? NX(!0) : hX(XX ? `${fP}rxResizeCooling` : `${fP}rxResizeHot`, {
                        pct: String(Ho)
                      })
                    },
                    children: [MX, " \u270e"]
                  }) : MX, " \xb7 ", AX(uX ? null !== (CX = null === zX || void 0 === zX ? void 0 : zX.label) && void 0 !== CX ? CX : `${fP}rxState_running` : `${fP}rxSubPlanShort`)]
                })]
              })]
            }), (0, jn.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [oX && !jX && (0, jn.jsx)(Gh, {
                kind: "reactor",
                busy: oX.busy.has("apart"),
                whyNot: JX ? () => {
                  hX(JX.key, JX.params)
                } : null,
                apart: () => {
                  aX.tap("apart", (() => {
                    aX.send("apart")
                  }))
                }
              }), (0, jn.jsx)(TA.j, {
                onClick: nX
              })]
            })]
          }), oX && WX && (0, jn.jsxs)("div", {
            className: "Baf2RxBody",
            children: [uX ? (0, jn.jsx)(RP, {
              view: oX,
              explain: hX,
              preview: Wh(oX.status)
            }) : (0, jn.jsx)(CP, {
              view: oX,
              explain: hX
            }), (0, jn.jsx)(fh, {
              text: ZX ? `${Bh(AX,WX)} ${AX(`${fP}rxTapHint`)}` : Bh(AX, WX),
              tone: WX.tone,
              explained: iX
            }), jX ? (0, jn.jsxs)(jn.Fragment, {
              children: [(0, jn.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: AX(`${fP}rxNotYours`)
              }), (0, jn.jsx)(Lh, {
                status: oX.status,
                store: aX,
                readOnly: !0
              })]
            }) : uX && !eX ? (0, jn.jsxs)(jn.Fragment, {
              children: [(0, jn.jsx)(Kh, {
                view: oX,
                store: aX,
                explain: hX,
                explainOnce: PX
              }), void 0 !== oX.status.baf2RxLayout && Ah(oX.status) && (0, jn.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, jn.jsx)(Lh, {
                  status: oX.status,
                  store: aX,
                  readOnly: !1,
                  bare: !0
                }), (0, jn.jsx)(ih, {
                  status: oX.status,
                  store: aX,
                  busy: oX.busy.has("fill")
                })]
              })]
            }) : (0, jn.jsxs)(jn.Fragment, {
              children: [(0, jn.jsx)(qh, {
                view: oX,
                store: aX,
                keepSize: uX ? () => {
                  bX(!1)
                } : void 0
              }), ui(oX.dims, oX.status.baf2RxDims) && (0, jn.jsx)(lh, {
                need: oX.status.baf2RxNeed,
                explain: hX
              }), (0, jn.jsx)(Lh, {
                status: oX.status,
                store: aX,
                readOnly: !1
              })]
            }), GX && (0, jn.jsx)(hh, {
              id: "baf2ResizeTitle",
              title: `${fP}rxResizeConfirmTitle`,
              body: `${fP}rxResizeConfirmBody`,
              yes: `${fP}rxChangeSize`,
              cancel: () => {
                NX(!1)
              },
              confirm: () => {
                NX(!1), bX(!0)
              }
            })]
          })]
        })
      })
    }
    class oP {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(XX) {
        this.view = XX;
        for (const RX of this.listeners) RX()
      }
      get() {
        return this.view
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
    }

    function iP(XX) {
      let {
        commands: RX,
        store: CX,
        power: aX,
        water: nX,
        reactor: AX,
        battery: oX,
        collider: iX,
        terminal: LX,
        quests: cX,
        tutorial: dX,
        close: hX,
        leave: PX,
        askIslands: GX,
        showCore: NX,
        openSocial: eX
      } = XX;
      const {
        userContext: bX
      } = (0, Uo.e)(), QX = Mo.featureFlags.useSocialFeatures && bX.isLoggedIn(), [TX, uX] = (0, fX.useState)((() => CX.get()));
      (0, fX.useEffect)((() => CX.subscribe((() => {
        uX(CX.get())
      }))), [CX]);
      const jX = "islands" === (null === TX || void 0 === TX ? void 0 : TX.kind) ? TX.backToCore : void 0;
      return (0, jn.jsxs)(mA.Provider, {
        value: RX,
        children: ["core" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(Qd, {
          view: TX.core,
          close: hX,
          askIslands: GX
        }), "dropMap" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(Sd, {
          message: TX.dropMap,
          quests: cX,
          close: hX,
          leave: PX
        }), "islands" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(qd, {
          message: TX.islands,
          arrivedAtMs: TX.arrivedAtMs,
          close: jX ? () => {
            NX(jX)
          } : hX,
          leave: PX,
          openSocial: QX ? eX : null
        }), "quests" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(yc, {
          store: cX,
          tutorial: dX,
          close: hX
        }), "transfer" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(fc, {
          message: TX.transfer,
          arrivedAtMs: TX.arrivedAtMs,
          close: hX,
          leave: PX
        }), "power" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(pA, {
          store: aX,
          close: hX
        }), "water" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(Po, {
          store: nX,
          close: hX
        }), "reactor" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(AP, {
          store: AX,
          close: hX
        }), "battery" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(Dh, {
          store: oX,
          close: hX
        }), "collider" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(bL, {
          store: iX,
          close: hX
        }), "terminal" === (null === TX || void 0 === TX ? void 0 : TX.kind) && (0, jn.jsx)(td, {
          store: LX,
          close: hX,
          send: XX => {
            RX.send(XX)
          }
        })]
      })
    }
    var LP = CX(40023);

    function cP(XX, RX) {
      return XX.distSq - RX.distSq
    }
    class dP {
      constructor() {
        this.list = [], this.pool = []
      }
      add(XX, RX, CX, fX) {
        let aX = this.pool[this.list.length];
        aX || (aX = {
          x: 0,
          y: 0,
          distSq: 0,
          element: RX,
          liftRem: CX,
          dot: fX
        }, this.pool.push(aX)), aX.x = XX.x, aX.y = XX.y, aX.distSq = XX.distSq, aX.element = RX, aX.liftRem = CX, aX.dot = fX, this.list.push(aX)
      }
    }
    class hP {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = XX, this.sizes = new WeakMap, this.observer = new ResizeObserver((XX => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const RX of XX) {
            const XX = RX.borderBoxSize[0];
            "dot" !== RX.target.dataset.crowded && 0 !== XX.inlineSize && 0 !== XX.blockSize && this.sizes.set(RX.target, {
              width: XX.inlineSize,
              height: XX.blockSize
            })
          }
        })), this.remPx = 16, this.Td = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.kS = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.kS)
      }
      observe(XX) {
        this.observer.observe(XX)
      }
      unobserve(XX) {
        this.observer.unobserve(XX)
      }
      run(XX) {
        const RX = XX.list;
        RX.sort(cP);
        const CX = this.pxPerVw,
          fX = this.pxPerVh;
        this.Td.length = 0, this.hud && this.Td.push(...this.hud.boxes(performance.now()));
        for (const nX of RX) {
          var aX;
          const XX = this.sizes.get(nX.element);
          let RX = "no";
          if (XX && XX.width > 0) {
            const aX = nX.x * CX,
              AX = nX.y * fX - nX.liftRem * this.remPx;
            this.fit(aX, AX, XX.width, XX.height) || (RX = nX.dot && this.fit(aX, AX, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (aX = nX.element.dataset.crowded) && void 0 !== aX ? aX : "no") !== RX && ("no" === RX ? delete nX.element.dataset.crowded : nX.element.dataset.crowded = RX), "hidden" !== RX && (0, LP.e)(nX.element, nX.x, nX.y)
        }
        RX.length = 0
      }
      fit(XX, RX, CX, fX) {
        const aX = XX - CX / 2,
          nX = XX + CX / 2,
          AX = RX - fX,
          oX = this.Td;
        for (let iX = 0; iX < oX.length; iX += 4)
          if (aX < oX[iX + 1] - 2 && nX > oX[iX] + 2 && AX < oX[iX + 3] - 2 && RX > oX[iX + 2] + 2) return !1;
        return oX.push(aX, nX, AX, RX), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.kS)
      }
    }
    const PP = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class GP {
      constructor() {
        this.cards = PP.map((XX => document.getElementsByClassName(XX))), this.watched = PP.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(XX) {
        XX - this.refreshedAt > 1e3 && (this.refreshedAt = XX, this.stale = !0);
        for (let CX = 0; CX < this.cards.length; CX++) {
          var RX;
          const XX = null !== (RX = this.cards[CX][0]) && void 0 !== RX ? RX : null;
          XX !== this.watched[CX] && this.watch(CX, XX)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let XX = 0; XX < this.watched.length; XX++) this.watch(XX, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const XX = this.list;
        XX.length = 0;
        for (const RX of this.watched) {
          if (!RX || RX.closest(".NoRoom")) continue;
          const CX = RX.getBoundingClientRect();
          let fX = CX.top,
            aX = CX.bottom;
          if (RX === this.watched[0] && this.hud) {
            const XX = this.hud.getBoundingClientRect();
            fX = Math.max(fX, XX.top), aX = Math.min(aX, XX.bottom)
          }
          CX.width > 0 && aX > fX && XX.push(CX.left, CX.right, fX, aX)
        }
      }
      watch(XX, RX) {
        const CX = this.watched[XX];
        var fX, aX;
        (CX && this.sizes.unobserve(CX), this.watched[XX] = RX, this.stale = !0, RX && this.sizes.observe(RX), 0 === XX) && (null === (fX = this.hud) || void 0 === fX || fX.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (aX = null === RX || void 0 === RX ? void 0 : RX.closest(".Baf2QuestHud")) && void 0 !== aX ? aX : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var NP = CX(40029);
    class eP {
      constructor(XX) {
        this.onElement = XX, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(XX) {
        const RX = [];
        for (let CX = 0; CX + 4 < XX.length; CX += 5) {
          const fX = [XX[CX], XX[CX + 1], XX[CX + 2]];
          RX.push({
            key: fX.join(","),
            pos: fX,
            status: fa[XX[CX + 3]],
            kind: pR[XX[CX + 4]]
          })
        }
        this.markers = RX, this.keys = new Set(RX.map((XX => {
          let {
            key: RX
          } = XX;
          return RX
        }))), this.notify()
      }
      covers(XX) {
        return this.keys.has(XX)
      }
      get() {
        return this.markers
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      bind(XX) {
        let RX = this.refs.get(XX);
        return RX || (RX = RX => {
          const CX = this.elements.get(XX);
          var fX, aX;
          CX && (null === (fX = this.onElement) || void 0 === fX || fX.call(this, CX, !1));
          RX ? (this.elements.set(XX, RX), null === (aX = this.onElement) || void 0 === aX || aX.call(this, RX, !0)) : (this.elements.delete(XX), this.refs.delete(XX))
        }, this.refs.set(XX, RX)), RX
      }
      onAfterRender(XX, RX, CX) {
        for (const fX of this.markers) {
          const aX = this.elements.get(fX.key);
          if (!aX) continue;
          const nX = (0, NP.b)(aX, XX, RX, fX.pos, 1.05, 24);
          nX && CX.add(nX, aX, .45, !0)
        }
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
    }
    const bP = {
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
    const QP = (0, fX.memo)((function(XX) {
        let {
          status: RX,
          kind: CX,
          bindRef: fX
        } = XX;
        const {
          t: aX
        } = (0, Ja.E)(), nX = function(XX, RX) {
          var CX;
          if ("noFuel" === XX) {
            var fX, aX;
            const XX = null === (fX = xR[RX]) || void 0 === fX || null === (aX = fX.fuels) || void 0 === aX ? void 0 : aX.find((XX => fC.includes(XX)));
            return null !== XX && void 0 !== XX ? XX : bP.noFuel
          }
          return void 0 !== (null === (CX = xR[RX]) || void 0 === CX ? void 0 : CX.cryoMade) ? "noOutlet" === XX ? "Fluid Pipe" : "noInput" === XX ? "Biomass" : bP[XX] : bP[XX]
        }(RX, CX);
        return (0, jn.jsxs)("div", {
          className: Sa()("Baf2StallMarker", RX),
          ref: fX,
          hidden: !0,
          children: [nX && (0, jn.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, jn.jsx)(Ba.b, {
              itemName: nX,
              amount: 0
            })
          }), (0, jn.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === RX ? "?" : "!"
          }), (0, jn.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: aX(`buildAFactory2Game:stallTag_${RX}`)
          })]
        })
      })),
      TP = (0, fX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        const [CX, aX] = (0, fX.useState)((() => RX.get()));
        return (0, fX.useEffect)((() => (aX(RX.get()), RX.subscribe((() => {
          aX(RX.get())
        })))), [RX]), (0, jn.jsx)("div", {
          className: "Baf2StallMarkers",
          children: CX.map((XX => (0, jn.jsx)(QP, {
            status: XX.status,
            kind: XX.kind,
            bindRef: RX.bind(XX.key)
          }, XX.key)))
        })
      })),
      uP = NC.o + 150;
    class jP {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(XX, RX) {
        const CX = RX - XX;
        null === this.offset || CX < this.offset ? this.offset = CX : this.offset = Math.min(CX, this.offset + .02 * (RX - this.sampledAt)), this.sampledAt = RX
      }
      toLocal(XX) {
        var RX;
        return XX + (null !== (RX = this.offset) && void 0 !== RX ? RX : 0) + uP
      }
    }
    var SP = CX(40032);
    const zP = 15 * Math.PI / 180,
      WP = Math.SQRT2,
      ZP = [4, 2];

    function JP(XX, RX) {
      const CX = [1 / 0, 1 / 0, 1 / 0],
        fX = [-1 / 0, -1 / 0, -1 / 0];
      for (const iX of XX)
        for (let XX = 0; XX < 3; XX++) CX[XX] = Math.min(CX[XX], iX[XX]), fX[XX] = Math.max(fX[XX], iX[XX]);
      const aX = (CX[0] + fX[0]) / 2,
        nX = (CX[1] + fX[1]) / 2,
        AX = (CX[2] + fX[2]) / 2;
      let oX = 0;
      for (const iX of XX) oX = Math.max(oX, Math.hypot(iX[0] - aX, iX[1] - nX, iX[2] - AX));
      return {
        x: aX,
        y: nX,
        z: AX,
        r: oX + RX
      }
    }

    function pP(XX, RX, CX) {
      const fX = RX.x - XX.x,
        aX = RX.y - XX.y,
        nX = RX.z - XX.z,
        AX = Math.sqrt(fX * fX + aX * aX + nX * nX);
      if (AX <= RX.r + 8) return 1;
      const oX = RX.r / AX,
        iX = Math.sqrt(1 - oX * oX),
        LX = iX < -XX.cosHalf,
        cX = (fX * XX.dx + aX * XX.dy + nX * XX.dz) / AX;
      if (!LX && cX < XX.cosHalf * iX - XX.sinHalf * oX) return 0;
      const dX = CX * WP * XX.frameMs * XX.pxPerBlock / (AX - RX.r);
      for (let hX = 0; hX < ZP.length; hX++)
        if (dX * ZP[hX] <= 1) return ZP[hX];
      return 1
    }

    function BP(XX, RX) {
      return {
        name: XX,
        at: RX,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const VP = [0, 0, 0];

    function MP(XX, RX, CX) {
      let [, fX, aX, nX, AX, oX] = RX;
      const iX = NC.g * (null !== AX && void 0 !== AX ? AX : 1),
        LX = [];
      for (let PX = 0; PX < fX.length; PX += 3) LX.push([fX[PX] + .5, fX[PX + 1] + .65, fX[PX + 2] + .5]);
      const cX = [];
      for (let PX = 0; PX < LX.length - 1; PX++) {
        const [XX, RX] = [LX[PX], LX[PX + 1]];
        cX.push([(XX[0] + RX[0]) / 2, (XX[1] + RX[1]) / 2, (XX[2] + RX[2]) / 2])
      }
      const dX = LX.slice(1, -1),
        hX = new Uint8Array(dX.length);
      for (const PX of null !== oX && void 0 !== oX ? oX : []) hX[PX >> 1] |= 1 & PX ? 2 : 1;
      return {
        island: XX,
        length: dX.length,
        loop: nX,
        cellsPerMs: iX,
        edges: cX,
        Te: dX,
        bounds: JP([...cX, ...dX], .3),
        changed: !0,
        culled: !1,
        hide: hX,
        items: aX.map((XX => {
          let [RX, fX] = XX;
          return BP(RX, (0, NC.F)(RX, fX, CX, iX).at)
        }))
      }
    }

    function UP(XX, RX) {
      const {
        items: CX
      } = XX;
      if (0 === CX.length) return;
      const fX = XX.length / XX.cellsPerMs,
        aX = Math.floor((RX - CX[0].at) / fX) - 1;
      if (aX > 0)
        for (const nX of CX) nX.at += aX * fX
    }

    function FP(XX, RX) {
      const CX = Math.min(Math.floor(RX), XX.length - 1),
        fX = XX.hide[CX];
      return 0 !== fX && 0 !== (fX & (RX - CX < .5 ? 1 : 2))
    }

    function xP(XX, RX) {
      const CX = Math.min(Math.floor(RX), XX.length - 1),
        fX = RX - CX,
        aX = fX < .5,
        nX = aX ? XX.edges[CX] : XX.Te[CX],
        AX = aX ? XX.Te[CX] : XX.edges[CX + 1],
        oX = aX ? 2 * fX : 2 * fX - 1;
      VP[0] = nX[0] + (AX[0] - nX[0]) * oX, VP[1] = nX[1] + (AX[1] - nX[1]) * oX, VP[2] = nX[2] + (AX[2] - nX[2]) * oX
    }
    const yP = Math.PI / 4;
    class kP {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new jP, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.kS = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(XX) {
        const RX = performance.now();
        this.clock.sample(XX.baf2BeltLinesAt, RX), this.queue(XX.baf2BeltLinesAt, XX, 0, null, null, 0), this.applyDue(RX)
      }
      onMoves(XX) {
        const RX = performance.now(),
          CX = XX.baf2BeltMovesAt;
        this.clock.sample(CX, RX);
        for (const [fX, aX, nX, AX] of XX.baf2BeltMoveList) null === aX ? this.queue(CX - nX, null, fX, null, null, null !== AX && void 0 !== AX ? AX : 0) : this.queue(CX - nX, null, fX, aX, null !== AX && void 0 !== AX ? AX : null, 0);
        this.applyDue(RX)
      }
      start(XX) {
        this.pool = new SP.e(XX, {
          scale: .3,
          yaw: yP
        }, 64), this.kS(), window.addEventListener("resize", this.kS)
      }
      onAfterRender(XX) {
        const {
          pool: RX
        } = this;
        if (!RX) return;
        const CX = performance.now(),
          fX = CX - this.lastRenderAt;
        this.lastRenderAt = CX, fX < 100 && (this.frameMs += .1 * (fX - this.frameMs));
        const aX = CX + this.frameMs;
        this.applyDue(aX);
        const nX = XX.cameraPosition,
          AX = RX.follow(nX);
        this.setView(XX, nX);
        const oX = this.frame++;
        for (let iX = 0; iX < this.shown.length; iX++) {
          const XX = this.shown[iX],
            CX = pP(this.view, XX.bounds, XX.cellsPerMs),
            fX = XX.culled && 0 !== CX;
          if (XX.culled = 0 === CX, !AX && !XX.changed && !fX && (0 === CX || (oX + iX) % CX !== 0)) continue;
          XX.changed = !1, XX.loop && (UP(XX, aX), (0, NC.z)(XX.items, XX.length, aX, XX.cellsPerMs));
          let nX = XX.length;
          for (let oX = 0; oX < XX.items.length; oX++) {
            const CX = XX.items[oX],
              fX = (0, NC.G)(CX.at, nX, aX, XX.cellsPerMs);
            if (nX = fX - NC.r, FP(XX, fX)) {
              null === CX.kind || CX.hidden || (CX.kind.hide(CX.slot), CX.hidden = !0);
              continue
            }
            let iX = CX.kind;
            if (null === iX) {
              if (iX = RX.kindOf(CX.name), null === iX) continue;
              CX.kind = iX, CX.slot = iX.take(), CX.hidden = !0, CX.drawn = NaN
            } else if (fX === CX.drawn && !CX.hidden && !AX) continue;
            xP(XX, fX), iX.write(CX.slot, VP[0], VP[1], VP[2]), CX.hidden = !1, CX.drawn = fX
          }
        }
        RX.commit()
      }
      dispose() {
        var XX;
        window.removeEventListener("resize", this.kS), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (XX = this.pool) || void 0 === XX || XX.dispose(), this.pool = null
      }
      setView(XX, RX) {
        const {
          cameraDir: CX,
          lastDir: fX
        } = this, aX = XX.cameraDirection;
        for (let cX = 0; cX < 3; cX++) fX[cX] = CX[cX], CX[cX] = aX[cX];
        const nX = CX[0] * fX[0] + CX[1] * fX[1] + CX[2] * fX[2],
          AX = Number.isNaN(nX) ? 0 : Math.acos(Math.min(1, Math.max(-1, nX))),
          {
            width: oX,
            height: iX
          } = this,
          LX = XX.tanHalfFovX;
        ! function(XX, RX, CX, fX, aX, nX, AX) {
          let oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          XX.x = RX[0], XX.y = RX[1], XX.z = RX[2], XX.dx = CX[0], XX.dy = CX[1], XX.dz = CX[2];
          const iX = Math.min(Math.PI, Math.atan(Math.sqrt(fX * fX + aX * aX)) + zP + oX);
          XX.cosHalf = Math.cos(iX), XX.sinHalf = Math.sin(iX), XX.pxPerBlock = nX / (2 * aX), XX.frameMs = AX
        }(this.view, RX, CX, LX, LX * iX / oX, iX * window.devicePixelRatio, this.frameMs, AX)
      }
      queue(XX, RX, CX, fX, aX, nX) {
        const AX = Math.max(this.clock.toLocal(XX), this.lastPendingAt);
        this.lastPendingAt = AX, this.pending.push({
          at: AX,
          lines: RX,
          line: CX,
          name: fX,
          pos: aX,
          idx: nX
        })
      }
      applyDue(XX) {
        const {
          pending: RX
        } = this;
        for (; this.pendingHead < RX.length && RX[this.pendingHead].at <= XX;) {
          const XX = RX[this.pendingHead++];
          if (XX.lines) this.applyLines(XX.lines, XX.at), XX.lines = null;
          else {
            const RX = this.lines.get(XX.line);
            RX && this.applyMove(RX, XX, XX.at)
          }
        }
        this.pendingHead === RX.length ? (RX.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > RX.length && (RX.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(XX, RX) {
        this.clearIsland(XX.baf2BeltIsland);
        for (const CX of XX.baf2BeltLineList) this.lines.set(CX[0], MP(XX.baf2BeltIsland, CX, RX));
        this.shown = [...this.lines.values()]
      }
      applyMove(XX, RX, CX) {
        let {
          name: fX,
          pos: aX,
          idx: nX
        } = RX;
        XX.changed = !0, XX.loop && (UP(XX, CX), (0, NC.z)(XX.items, XX.length, CX, XX.cellsPerMs)), null !== fX && null !== aX ? (0, NC.B)(XX.items, XX.length, BP(fX, CX), aX, CX, XX.cellsPerMs) : null !== fX ? XX.items.push(BP(fX, CX)) : XX.items.length > nX && this.release((0, NC.H)(XX.items, XX.length, CX, XX.cellsPerMs, nX))
      }
      clearIsland(XX) {
        for (const [RX, CX] of this.lines)
          if (CX.island === XX) {
            for (const XX of CX.items) this.release(XX);
            this.lines.delete(RX)
          }
      }
      release(XX) {
        null !== XX.kind && (XX.kind.release(XX.slot), XX.kind = null, XX.slot = -1, XX.hidden = !0, XX.drawn = NaN)
      }
    }
    var mP = CX(38128),
      vP = CX(40047);

    function KP(XX) {
      let {
        depth: RX,
        store: CX,
        t: aX
      } = XX;
      const nX = function(XX) {
        const [RX, CX] = (0, fX.useState)(XX.lastPlayerY());
        return (0, ac.c)(ka, CX), (0, fX.useEffect)((() => {
          CX(XX.lastPlayerY())
        }), [XX]), RX
      }(CX);
      if (null === nX) return null;
      const [AX, oX] = RX, iX = nX > AX ? AX : null !== oX && nX < oX ? oX : null, LX = {
        y: Qn(nX),
        target: null === iX ? "" : Qn(iX)
      };
      return (0, jn.jsx)("span", {
        className: Sa()("Baf2QuestDepth", {
          Reached: null === iX
        }),
        children: aX(`${ic}${null===iX?"questDepthReached":"questDepth"}`, LX)
      })
    }

    function qP(XX) {
      let {
        also: RX,
        view: CX,
        t: fX
      } = XX;
      return (0, jn.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, jn.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, jn.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jn.jsx)("strong", {
            children: fX(`${ic}questAlsoDownHere`)
          }), (0, jn.jsx)("span", {
            className: "Baf2QuestChips",
            children: RX.map((XX => {
              let [RX, aX, nX, AX] = XX;
              return (0, jn.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": fX(`${ic}questAlsoItem`, {
                  item: cc(fX, CX.itemNames[RX], RX),
                  have: String(aX),
                  need: String(nX)
                }),
                children: [(0, jn.jsx)(Pc, {
                  item: RX
                }), (0, jn.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${aX}/${nX}`
                }), null !== AX && (0, jn.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: fX(`${ic}questAlsoDepth`, {
                    y: Qn(AX)
                  })
                })]
              }, RX)
            }))
          })]
        })]
      })
    }
    var lP = CX(4641);

    function YP(XX) {
      let {
        expanded: RX,
        inventoryOpen: CX,
        children: aX
      } = XX;
      const nX = (0, fX.useRef)(null);
      return (0, fX.useEffect)((() => {
        const XX = nX.current,
          RX = null === XX || void 0 === XX ? void 0 : XX.closest(".RightElements"),
          fX = null === XX || void 0 === XX ? void 0 : XX.firstElementChild;
        if (!XX || !RX || !fX) return;
        return (0, vP.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [RX, fX], (() => {
          const aX = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === aX.length) return;
          const nX = Math.max(...aX.map((XX => XX.getBoundingClientRect().bottom))),
            AX = RX.getBoundingClientRect(),
            oX = CX ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (oX) {
            const RX = parseFloat(getComputedStyle(fX).marginLeft) + parseFloat(getComputedStyle(fX).marginRight),
              CX = AX.right - oX.getBoundingClientRect().right - 8 - RX;
            XX.style.setProperty("--baf2-quest-room", `${CX}px`), XX.classList.toggle("NoRoom", CX < 150)
          } else XX.style.removeProperty("--baf2-quest-room"), XX.classList.remove("NoRoom");
          const iX = nX - AX.top + 8,
            LX = function(XX, RX, CX) {
              const fX = RX.getBoundingClientRect(),
                aX = XX.getBoundingClientRect(),
                nX = (0, lP.f)(aX.left, aX.right, fX.top + CX);
              if (null !== nX && nX < fX.bottom) return nX - fX.top;
              return fX.height - (parseFloat(getComputedStyle(RX).paddingBottom) || 0)
            }(XX, RX, iX) - 8,
            cX = window.innerHeight / 2 - AX.top,
            {
              top: dX,
              maxHeight: hX
            } = function(XX, RX, CX, fX, aX) {
              const nX = Math.min(CX, Math.max(0, RX - XX)),
                AX = aX ? XX : Math.max(XX, Math.min(fX - nX / 2, RX - nX));
              return {
                top: AX,
                maxHeight: Math.max(0, RX - AX)
              }
            }(iX, LX, function(XX) {
              const RX = XX.firstElementChild,
                CX = RX ? RX.scrollHeight - RX.clientHeight : 0;
              return XX.getBoundingClientRect().height + Math.max(0, CX)
            }(fX), cX, (0, un.e)());
          XX.style.top = `${dX}px`, XX.style.maxHeight = `${hX}px`
        }))
      }), [CX]), (0, jn.jsx)("div", {
        ref: nX,
        className: Sa()("Baf2QuestHud", {
          Expanded: RX
        }),
        children: aX
      })
    }

    function DP(XX) {
      let {
        amount: RX,
        t: CX
      } = XX;
      return (0, jn.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, jn.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, jn.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: CX(`${ic}questStepsDone`, {
            amount: String(RX)
          })
        })]
      })
    }

    function IP(XX) {
      let {
        pulse: RX
      } = XX;
      return 0 === RX ? null : (0, jn.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, RX)
    }

    function wP(XX) {
      var RX;
      let {
        store: CX
      } = XX;
      const aX = (0, ac.d)(ya, CX.get()),
        [nX, AX] = (0, fX.useState)(!1),
        {
          t: oX
        } = (0, Ja.E)(),
        iX = (0, un.f)(),
        {
          openInGameMenuName: LX,
          openEverythingMenuName: cX
        } = (0, Ta.n)(["openInGameMenuName", "openEverythingMenuName"]),
        dX = "inventory" === LX && null === cX,
        hX = null !== LX && !dX || null !== cX;
      if (! function(XX) {
          return null !== XX.name || null !== XX.side
        }(aX) || hX || "off" === aX.tutorial) return null;
      const PX = Ya(aX.rows),
        GX = PX.filter((XX => XX.done)).length,
        NX = function(XX, RX) {
          const CX = wa(XX);
          let fX = 0;
          return XX.filter(((XX, aX) => !!XX.justFinished || !(XX.done || aX < CX || fX > RX) && (fX++, !0)))
        }(aX.rows, iX ? 0 : 2),
        eX = iX ? NX : function(XX, RX) {
          const CX = RX.filter((XX => !XX.justFinished));
          if (CX.length < 2) return [...RX];
          const fX = XX.indexOf(CX[0]),
            aX = XX.indexOf(CX[CX.length - 1]),
            nX = new Set(Ya(XX));
          return XX.filter(((XX, CX) => RX.includes(XX) || XX.done && nX.has(XX) && CX > fX && CX < aX))
        }(aX.rows, NX),
        bX = nX ? aX.rows : eX,
        QX = nX || iX ? [] : function(XX, RX) {
          const CX = new Array(RX.length + 1).fill(0),
            fX = new Set(Ya(XX));
          let aX = 0;
          for (const nX of XX) aX < RX.length && nX === RX[aX] ? aX++ : nX.done && fX.has(nX) && CX[aX]++;
          return CX
        }(aX.rows, eX),
        TX = nX || eX.length < aX.rows.length || null !== aX.reward,
        uX = la(aX),
        jX = uX ? oX(`${ic}questLineComplete`) : aX.tier ? ec(oX, aX.tier) : oX(`${ic}currentQuest`),
        SX = function(XX) {
          var RX, CX;
          if (la(XX)) return null;
          const fX = null === (RX = XX.chapters) || void 0 === RX ? void 0 : RX.find((RX => {
            let [CX] = RX;
            return CX === XX.tier
          }));
          if (!fX) return null;
          const aX = fX[1].filter((XX => !XX[4]));
          if (0 === aX.length) return null;
          const nX = null === (CX = XX.name) || void 0 === CX ? void 0 : CX[0],
            AX = XX => aX.findIndex((RX => RX[0] === nX && (!XX || !RX[3]))),
            oX = AX(!0),
            iX = oX >= 0 ? oX : AX(!1);
          if (iX >= 0) return [iX + 1, aX.length];
          const LX = aX.filter((XX => XX[3])).length;
          return [Math.min(LX + 1, aX.length), aX.length]
        }(aX);
      return (0, jn.jsx)(mP.c, {
        placement: "topRight",
        children: (0, jn.jsx)(YP, {
          expanded: nX,
          inventoryOpen: dX,
          children: (0, jn.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Lc,
            children: [null !== aX.name && (0, jn.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, jn.jsx)(IP, {
                pulse: aX.pulse
              }), (0, jn.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, jn.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [jX, SX && (0, jn.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": oX(`${ic}questPlaceLabel`, {
                      n: String(SX[0]),
                      total: String(SX[1])
                    }),
                    children: oX(`${ic}questPlace`, {
                      n: String(SX[0]),
                      total: String(SX[1])
                    })
                  }), aX.tier && aX.core && !uX && (0, jn.jsx)(bc, {
                    core: aX.core,
                    t: oX
                  })]
                })
              }), (0, jn.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: oX(`${ic}${aX.name[0]}`, dc(aX.name[1]))
              }), (PX.length > 1 || TX) && (0, jn.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [PX.length > 1 && (0, jn.jsx)(Qc, {
                  rows: PX,
                  t: oX
                }), TX && (0, jn.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": nX,
                  onClick: () => {
                    AX(!nX)
                  },
                  children: [(0, jn.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: oX(`${ic}questStepsToggle`, {
                      done: String(GX),
                      total: String(PX.length)
                    })
                  }), (0, jn.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: nX ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, jn.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [bX.map(((XX, RX) => {
                  var nX;
                  const AX = XX.current && aX.depth;
                  return (0, jn.jsxs)(fX.Fragment, {
                    children: [(null !== (nX = QX[RX]) && void 0 !== nX ? nX : 0) > 0 && (0, jn.jsx)(DP, {
                      amount: QX[RX],
                      t: oX
                    }), (0, jn.jsx)(Tc, {
                      row: XX,
                      view: aX,
                      t: oX,
                      extra: AX && (0, jn.jsx)(KP, {
                        depth: AX,
                        store: CX,
                        t: oX
                      })
                    })]
                  }, XX.id)
                })), (null !== (RX = QX[bX.length]) && void 0 !== RX ? RX : 0) > 0 && (0, jn.jsx)(DP, {
                  amount: QX[bX.length],
                  t: oX
                }), aX.also.length > 0 && (0, jn.jsx)(qP, {
                  also: aX.also,
                  view: aX,
                  t: oX
                })]
              }), nX && aX.reward && (0, jn.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [oX(`${ic}questReward`), (0, jn.jsx)(Pc, {
                  item: aX.reward
                }), cc(oX, aX.itemNames[aX.reward], aX.reward)]
              })]
            }), aX.side && (0, jn.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ka(aX, Date.now()) && (0, jn.jsx)(IP, {
                pulse: aX.sideCameUpAt
              }), (0, jn.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: oX(`${ic}questSide`)
              }), (0, jn.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: oX(`${ic}${aX.side.name[0]}`, dc(aX.side.name[1]))
              }), (0, jn.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, jn.jsx)(Tc, {
                  row: aX.side.row,
                  view: aX,
                  t: oX
                })
              })]
            })]
          })
        })
      })
    }
    const HP = "baf2ToastView";
    class sP {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = XX, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: XX,
          holdMs: RX
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const XX = this.dropCovered();
          XX && this.show(XX.message, XX.holdMs)
        }), 250));
        const CX = this.dropCovered();
        null !== CX && (CX.holdMs > 0 || "baf2ToastCelebrate" === CX.message.baf2ToastStyle) && "baf2ToastCelebrate" !== XX.baf2ToastStyle && this.show(CX.message, CX.holdMs);
        const fX = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== XX.baf2ToastStyle && fX > 0) return this.pending = {
          message: XX,
          holdMs: RX
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const XX = this.pending;
          this.pending = null, XX && this.present(XX.message, XX.holdMs)
        }), fX));
        this.present(XX, RX)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(XX, RX) {
        this.clearTimers(), this.pending = null;
        const CX = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: XX.baf2ToastText,
          style: XX.baf2ToastStyle,
          swapped: CX,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === XX.baf2ToastStyle ? 1500 : RX), this.ed();
        const fX = Math.min(8e3, Math.max(1e3, XX.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), fX)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.ed(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ed()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const XX = this.covering;
        return this.covering = null, XX
      }
      ed() {
        Fa.j.ed(HP, this.view, !0)
      }
    }
    var OP = CX(82);
    const gP = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function EP(XX) {
      let {
        store: RX
      } = XX;
      const CX = (0, ac.d)(HP, RX.get()),
        {
          openInGameMenuName: fX,
          openEverythingMenuName: aX
        } = (0, Ta.n)(["openInGameMenuName", "openEverythingMenuName"]),
        nX = CX && (0, jn.jsxs)("div", {
          className: Sa()("Baf2Toast", gP[CX.style], {
            Swapped: CX.swapped,
            Leaving: CX.leaving
          }),
          role: "status",
          children: ["baf2ToastCelebrate" === CX.style && (0, jn.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, jn.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, jn.jsx)(Va.e, {
              text: CX.text
            })
          })]
        }, CX.id);
      return null !== fX && null === aX ? (0, OP.createPortal)((0, jn.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: nX
      }), document.body) : (0, jn.jsx)(mP.c, {
        children: nX
      })
    }
    const tP = "baf2AreaView";
    class rP {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.ii = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.ii = null
      }
      arrive(XX, RX) {
        RX && function(XX) {
          return "home" === XX.baf2AreaPlace && void 0 !== XX.baf2AreaNameText
        }(XX) ? this.ii = XX : this.show(XX)
      }
      release() {
        const XX = this.ii;
        null !== XX && this.show(XX)
      }
      show(XX) {
        this.clearTimer(), this.ii = null;
        const RX = void 0 === XX.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: XX,
          ms: RX
        }, this.ed(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ed()
        }), RX)
      }
      dispose() {
        this.clearTimer(), this.ii = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ed() {
        Fa.j.ed(tP, this.view, !0)
      }
    }

    function XG(XX) {
      var RX;
      let {
        store: CX
      } = XX;
      const {
        t: fX
      } = (0, Ja.E)(), aX = (0, ac.d)(tP, CX.get());
      if (!aX) return null;
      const {
        area: nX
      } = aX, AX = nX.baf2AreaResetMinutes;
      return (0, jn.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": nX.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${aX.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jn.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), nX.baf2AreaHeading && (0, jn.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: fX(nX.baf2AreaHeading)
        }), (0, jn.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (RX = nX.baf2AreaNameText) && void 0 !== RX ? RX : fX(nX.baf2AreaName)
        }), nX.baf2AreaNote && (0, jn.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: fX(nX.baf2AreaNote)
        }), void 0 !== AX && (0, jn.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: fX("buildAFactory2Game:areaWildsReset", {
            time: Tn(fX, 60 * AX)
          })
        })]
      }, aX.id)
    }
    const RG = "baf2GearGauge";
    class CG {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      dW(XX) {
        var RX;
        if (this.clearLinger(), null === XX.gearPowerKind) return void this.set(null);
        const CX = "jetpack" === XX.gearPowerKind && (fX = XX.gearChargeState, aX = XX.gearCharge, "flying" === fX || "charging" === fX || "outOfCharge" === fX || "ceiling" === fX || "offPlot" === fX || "noPower" === fX && aX <= 0);
        var fX, aX;
        const nX = !0 === (null === (RX = this.view) || void 0 === RX ? void 0 : RX.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          AX = CX || "jetpack" === XX.gearPowerKind && nX;
        this.set({
          gauge: XX,
          jetShown: AX
        }), AX && !CX && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(XX) {
        this.view = XX, Fa.j.ed(RG, XX, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const fG = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function aG(XX) {
      let {
        store: RX
      } = XX;
      const CX = (0, ac.d)(RG, RX.get());
      return CX ? "jetpack" === CX.gauge.gearPowerKind ? (0, jn.jsx)(nG, {
        view: CX
      }) : (0, jn.jsx)(AG, {
        gauge: CX.gauge
      }) : null
    }

    function nG(XX) {
      let {
        view: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), {
        gauge: fX
      } = RX, aX = fX.gearChargeMax > 0 ? Math.max(0, Math.min(1, fX.gearCharge / fX.gearChargeMax)) : 0, nX = fG[fX.gearChargeState], AX = nX ? CX(nX) : null;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2JetArc", {
          Shown: RX.jetShown,
          Low: aX < .2,
          Warm: aX >= .2 && aX < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - aX)
        },
        "aria-hidden": !RX.jetShown,
        children: [(0, jn.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, jn.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: oG,
            pathLength: 100
          }), (0, jn.jsx)("path", {
            className: "Baf2JetArcFill",
            d: oG,
            pathLength: 100
          })]
        }), (0, jn.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * aX), "%"]
        }), AX && (0, jn.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: AX
        })]
      })
    }

    function AG(XX) {
      let {
        gauge: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), fX = function(XX, RX) {
        switch (RX.gearPowerKind) {
          case "skyPack":
            return XX("buildAFactory2Game:gearSkyPack", {
              charge: RX.gearCharge,
              max: RX.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return XX("buildAFactory2Game:gearIslandDraw", {
              power: EX(RX.gearIslandPower),
              cost: EX(RX.gearCostPerUse)
            });
          case "barrier":
            return XX("buildAFactory2Game:gearBarrier", {
              shield: Math.round(RX.gearCharge),
              max: RX.gearChargeMax,
              power: EX(RX.gearIslandPower)
            });
          default:
            return null
        }
      }(CX, RX);
      return null === fX ? null : (0, jn.jsx)(mP.c, {
        children: (0, jn.jsx)("div", {
          className: Sa()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === RX.gearChargeState || "outOfCharge" === RX.gearChargeState
          }),
          role: "status",
          children: fX
        })
      })
    }
    const oG = (() => {
      const XX = XX => {
        const RX = XX * Math.PI / 180;
        return `${(40*Math.cos(RX)).toFixed(2)} ${(40*Math.sin(RX)).toFixed(2)}`
      };
      return `M ${XX(160)} A 40 40 0 1 1 ${XX(380)}`
    })();
    class iG {
      constructor(XX) {
        this.onElement = XX, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      dW(XX) {
        let RX = XX.baf2LabelsReset || XX.baf2LabelsIsland !== this.island;
        RX && (this.labels.clear(), this.island = XX.baf2LabelsIsland);
        for (const [CX, fX, aX, nX, AX] of XX.baf2LabelsList) {
          const XX = `${CX},${fX},${aX}`,
            oX = this.labels.get(XX);
          null === nX ? RX = this.labels.delete(XX) || RX : oX && oX.item === nX && (oX.count === AX || oX.count >= 0 && AX >= 0) ? oX.count !== AX && (oX.count = AX, this.writeCount(XX, AX)) : (this.labels.set(XX, {
            key: XX,
            pos: [CX, fX, aX],
            item: nX,
            count: AX
          }), this.writeCount(XX, AX), RX = !0)
        }
        if (this.changes++, RX) {
          this.snapshot = [...this.labels.values()];
          for (const XX of this.listeners) XX()
        }
      }
      bindCount(XX) {
        const RX = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${XX}`;
        let CX = this.countRefs.get(RX);
        return CX || (CX = CX => {
          var fX, aX;
          CX ? (this.countElements.set(RX, CX), this.writeCount(XX, null !== (fX = null === (aX = this.labels.get(XX)) || void 0 === aX ? void 0 : aX.count) && void 0 !== fX ? fX : -1)) : (this.countElements.delete(RX), this.countRefs.delete(RX))
        }, this.countRefs.set(RX, CX)), CX
      }
      setCountWords(XX) {
        this.countWords = XX;
        for (const [RX, CX] of this.labels) this.writePart(`words|${RX}`, XX(CX.count), CX.count)
      }
      writeCount(XX, RX) {
        this.writePart(`bare|${XX}`, bn(RX), RX), this.countElements.has(`words|${XX}`) && this.writePart(`words|${XX}`, this.countWords(RX), RX)
      }
      writePart(XX, RX, CX) {
        const fX = this.countElements.get(XX);
        if (!fX || CX < 0) return;
        const aX = fX.firstChild;
        aX && 3 === aX.nodeType && !aX.nextSibling ? aX.nodeValue !== RX && (aX.nodeValue = RX) : fX.textContent !== RX && (fX.textContent = RX)
      }
      list() {
        return this.snapshot
      }
      at(XX) {
        return this.labels.get(`${XX[0]},${XX[1]},${XX[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      bind(XX) {
        let RX = this.refs.get(XX);
        return RX || (RX = RX => {
          const CX = this.elements.get(XX);
          var fX, aX;
          CX && (null === (fX = this.onElement) || void 0 === fX || fX.call(this, CX, !1));
          RX ? (this.elements.set(XX, RX), null === (aX = this.onElement) || void 0 === aX || aX.call(this, RX, !0)) : (this.elements.delete(XX), this.refs.delete(XX))
        }, this.refs.set(XX, RX)), RX
      }
      onAfterRender(XX, RX, CX, fX) {
        for (const aX of this.snapshot) {
          const nX = this.elements.get(aX.key);
          if (!nX) continue;
          if (fX(aX.key)) {
            (0, LP.f)(nX, !0);
            continue
          }
          const AX = (0, NP.b)(nX, XX, RX, aX.pos, 1.1, 24);
          AX && CX.add(AX, nX, 0, !1)
        }
      }
    }
    const LG = (0, fX.memo)((function(XX) {
        let {
          item: RX
        } = XX;
        return (0, jn.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, jn.jsx)(Ba.b, {
            itemName: RX,
            amount: 0
          })
        })
      })),
      cG = (0, fX.memo)((function(XX) {
        let {
          label: RX,
          bindRef: CX,
          countRef: fX,
          wordsRef: aX
        } = XX;
        return (0, jn.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: CX,
          hidden: !0,
          children: [(0, jn.jsx)(LG, {
            item: RX.item
          }), RX.count >= 0 && (0, jn.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, jn.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: aX
            }), (0, jn.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: fX
            })]
          })]
        })
      })),
      dG = (0, fX.memo)((function(XX) {
        let {
          store: RX
        } = XX;
        const {
          t: CX
        } = (0, Ja.E)(), [aX, nX] = (0, fX.useState)((() => RX.list()));
        return (0, fX.useEffect)((() => (nX(RX.list()), RX.subscribe((() => {
          nX(RX.list())
        })))), [RX]), (0, fX.useEffect)((() => {
          RX.setCountWords((XX => CX("buildAFactory2Game:labelSiloCount", {
            count: bn(XX)
          })))
        }), [RX, CX]), (0, jn.jsx)("div", {
          className: "Baf2IslandLabels",
          children: aX.map((XX => -2 === XX.count ? null : (0, jn.jsx)(cG, {
            label: XX,
            bindRef: RX.bind(XX.key),
            countRef: RX.bindCount(XX.key),
            wordsRef: RX.bindCount(XX.key, "words")
          }, XX.key)))
        })
      })),
      hG = {
        read: () => !0,
        write: () => {}
      };

    function PG(XX) {
      return `${XX[0]},${XX[1]},${XX[2]}`
    }

    function GG(XX) {
      let [RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX] = XX;
      const PX = void 0 === dX || void 0 === hX ? function(XX) {
        return [Math.floor((XX - 1) / 2), 0]
      }(nX) : [dX, hX];
      return {
        kind: 0 === iX ? "reactor" : "battery",
        box: YC([RX, CX, fX], aX, nX, AX, oX, PX),
        formed: 1 === LX,
        level: cX
      }
    }
    class NG {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hG;
        this.guideSetting = XX, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = XX.read()
      }
      dW(XX) {
        var RX;
        const CX = new Map;
        for (const fX of XX.baf2RxPlanList) {
          const XX = GG(fX);
          CX.set(PG(XX.box.ctrl), XX)
        }
        this.plans = CX, this.layouts = new Map((null !== (RX = XX.baf2RxLayouts) && void 0 !== RX ? RX : []).map((XX => {
          let [RX, CX, fX, aX] = XX;
          return [PG([RX, CX, fX]), aX]
        }))), this.predicted.clear(), XX.baf2RxFormedAt && (this.formed = {
          ctrl: XX.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const fX of [...this.startersOff]) {
          const XX = CX.get(fX);
          XX && !XX.formed || this.startersOff.delete(fX)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((XX => this.planByKey(XX)))
      }
      planAt(XX) {
        return this.planByKey(PG(XX))
      }
      predictSize(XX, RX) {
        this.predicted.set(PG(XX), RX), this.changed()
      }
      unpredict(XX) {
        this.predicted.delete(PG(XX)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(XX) {
        var RX;
        const CX = PG(XX);
        return this.predicted.has(CX) ? null : null !== (RX = this.layouts.get(CX)) && void 0 !== RX ? RX : null
      }
      showsStarter(XX) {
        return !this.startersOff.has(PG(XX))
      }
      setStarter(XX, RX) {
        const CX = PG(XX);
        RX ? this.startersOff.delete(CX) : this.startersOff.add(CX), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(XX) {
        this.guide = XX, this.guideSetting.write(XX), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(XX) {
        const RX = this.plans.get(XX);
        if (!RX) return null;
        const CX = this.predicted.get(XX);
        return CX ? {
          ...RX,
          box: IC(RX.box, RX.kind, CX[0], CX[1], CX[2])
        } : RX
      }
      changed() {
        this.version++;
        for (const XX of this.listeners) XX()
      }
    }
    var eG = CX(210);
    const bG = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function QG(XX, RX, CX, fX) {
      const aX = XX.length / 3;
      for (let nX = 0; nX < bG.length / 3; nX++) XX.push(bG[3 * nX] * fX[0] / 2 + CX[0], bG[3 * nX + 1] * fX[1] / 2 + CX[1], bG[3 * nX + 2] * fX[2] / 2 + CX[2]);
      for (let nX = aX; nX < aX + 24; nX += 4) RX.push(nX, nX + 1, nX + 2, nX, nX + 2, nX + 3)
    }

    function TG(XX, RX, CX) {
      const fX = RX[0][0],
        aX = [],
        nX = [];
      for (const [AX, oX] of RX) QG(aX, nX, [AX[0] - fX[0], AX[1] - fX[1], AX[2] - fX[2]], oX);
      return XX.createGameMesh({
        positions: aX,
        indices: nX
      }, CX, fX)
    }

    function uG(XX, RX) {
      const CX = XX.w - 2,
        fX = XX.d - 2;
      return 1 === function(XX, RX, CX, fX) {
        const [aX, nX, AX] = XX;
        if (Number(aX <= 2) + Number(nX <= 2) + Number(AX <= 2) >= 2) return function(XX, RX, CX) {
          return (XX + RX + CX) % 2 === 0 ? 1 : 3
        }(RX, CX, fX);
        const [oX, iX] = aX >= nX && aX >= AX ? [CX, fX] : nX >= AX ? [RX, fX] : [RX, CX];
        return oX % 2 === 0 && iX % 2 === 0 ? 1 : 3
      }([CX, XX.h - 2, fX], RX % CX, Math.floor(RX / (CX * fX)), Math.floor(RX / CX) % fX) ? "rod" : "channel"
    }

    function jG(XX, RX, CX) {
      if ("reactor" !== XX.kind || XX.formed || !RX) return !1;
      const fX = sC(XX.box);
      for (let aX = 0; aX < fX; aX++) {
        const XX = CX(aX);
        if (null !== XX && VC(XX)) return !1
      }
      return !0
    }

    function SG(XX, RX, CX, fX, aX) {
      var nX;
      let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const oX = Xf(XX.box, RX),
        iX = af(XX.kind, oX, CX);
      if ("wrong" === iX || "blocked" === iX) return "wrong";
      if (!aX) return null;
      if ("inside" === oX && "reactor" === XX.kind && "Air" === MC(CX)) {
        if (null !== AX) {
          var LX;
          const CX = ah[nh(AX, Rf(XX.box, RX))];
          return CX && null !== (LX = Zi(CX)) && void 0 !== LX ? LX : null
        }
        if (fX) return uG(XX.box, Rf(XX.box, RX))
      }
      if ("missing" !== iX) return null;
      const cX = nf(XX.kind, oX);
      return null === cX ? null : null !== (nX = Zi(cX)) && void 0 !== nX ? nX : null
    }
    const zG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WG(XX, RX, CX) {
      const fX = CX => {
        const fX = RX(tC(XX.box, CX));
        return null !== fX && function(XX, RX) {
          return "reactor" !== XX.kind || RX !== gC(XX.box) && "inside" !== Xf(XX.box, RX)
        }(XX, CX) && "ok" !== af(XX.kind, Xf(XX.box, CX), fX)
      };
      if (CX) {
        const nX = rC(XX.box, [Math.floor(CX[0]), Math.floor(CX[1]), Math.floor(CX[2])]);
        if (nX >= 0 && (fX(nX) || (aX = nX, "reactor" === XX.kind && "inside" === Xf(XX.box, aX) && "Air" === RX(tC(XX.box, aX))))) return nX
      }
      var aX;
      const nX = sC(XX.box);
      for (let AX = 0; AX < nX; AX++)
        if (fX(AX)) return AX;
      return -1
    }

    function ZG(XX, RX) {
      return Math.floor(RX / (XX.w * XX.d))
    }

    function JG(XX, RX, CX) {
      return CX >= 0 && ZG(XX, RX) > ZG(XX, CX)
    }

    function pG(XX, RX) {
      return RX >= 0 && XX.h >= 3 && ZG(XX, RX) === XX.h - 1
    }

    function BG(XX) {
      const RX = MC(XX);
      return RX === QC || "Collider" === RX || "Laser" === RX || RX.startsWith("_Collider ")
    }

    function VG(XX, RX, CX, fX) {
      if (fX(XX)) return null;
      if (!zG.every((RX => {
          let [fX, aX, nX] = RX;
          const AX = CX([XX[0] + fX, XX[1] + aX, XX[2] + nX]);
          return null !== AX && !vC("reactor", AX) && "reactor" !== UC(AX)
        }))) return null;
      const aX = KC("reactor").min,
        nX = YC([XX[0], XX[1], XX[2]], function(XX, RX) {
          const CX = RX[0] - (XX[0] + .5),
            fX = RX[2] - (XX[2] + .5);
          return Math.abs(CX) >= Math.abs(fX) ? CX >= 0 ? 2 : 4 : fX >= 0 ? 1 : 3
        }(XX, RX), aX, aX, aX, DC("reactor", aX)),
        AX = gC(nX);
      let oX = !0;
      for (let iX = 0; iX < sC(nX) && oX; iX++) {
        if (iX === AX) continue;
        const XX = tC(nX, iX),
          RX = CX(XX);
        oX = !fX(XX) && (null === RX || !BG(RX))
      }
      return {
        box: nX,
        fits: oX
      }
    }
    const MG = Wi,
      UG = "baf2Goal",
      FG = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      xG = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      yG = .4;

    function kG(XX, RX) {
      let [CX, fX, aX] = XX;
      const nX = xi([CX - .02, fX - .02, aX - .02], [CX + 1.02, fX + 1.02, aX + 1.02], .07);
      return RX && (nX.push([
        [CX + .5, fX + 1 + .7, aX + .5],
        [.08, 1.4, .08]
      ]), nX.push([
        [CX + .5, fX + 1 + 1.4 + .2, aX + .5],
        [yG, yG, yG]
      ])), nX
    }

    function mG(XX, RX) {
      let [CX, fX, aX] = RX;
      return XX.isBlockInLoadedChunk(CX, fX, aX) ? XX.blockIdToBlockName(XX.getBlockId(CX, fX, aX)) : null
    }
    let vG = null;
    const KG = new Set;
    let qG = null;

    function lG(XX) {
      vG = XX;
      for (const RX of KG) RX(XX)
    }
    class YG {
      constructor(XX) {
        var RX;
        this.plans = XX, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (RX = XX => {
          var RX, CX;
          this.setGoal(null !== (RX = null === XX || void 0 === XX ? void 0 : XX.goal) && void 0 !== RX ? RX : null, null !== (CX = null === XX || void 0 === XX ? void 0 : XX.startsBattery) && void 0 !== CX && CX)
        }, qG ??= [Fa.j.subscribe("setDirectionArrow", (XX => {
          let {
            id: RX,
            position: CX,
            text: fX
          } = XX;
          RX === UG && lG({
            goal: [Math.floor(CX[0]), Math.floor(CX[1]), Math.floor(CX[2])],
            startsBattery: JSON.stringify(null !== fX && void 0 !== fX ? fX : null).includes("arrowStartBattery")
          })
        })), Fa.j.subscribe("clearDirectionArrow", (XX => {
          let {
            id: RX
          } = XX;
          null !== RX && RX !== UG || lG(null)
        }))], KG.add(RX), RX(vG), () => {
          KG.delete(RX)
        })
      }
      onAfterRender(XX, RX) {
        const CX = performance.now();
        if (this.cues.length > 0) {
          const RX = .55 + .45 * Math.sin(CX / 1100 * Math.PI * 2);
          for (const CX of this.cues) XX.setGameMesh(CX, {
            visibility: RX
          })
        }
        if (CX - this.lastCheckMs < 150) return;
        this.lastCheckMs = CX;
        const fX = this.plans.all().filter((XX => {
            const [CX, fX, aX] = XX.box.ctrl;
            return (!XX.formed || null !== this.plans.layoutOf(XX.box.ctrl)) && (CX - RX[0]) ** 2 + (fX - RX[1]) ** 2 + (aX - RX[2]) ** 2 <= 2304
          })),
          aX = function(XX, RX) {
            const CX = eG.d.Ud,
              fX = new Map;
            for (const nX of RX) {
              const RX = tC(nX.box, 0),
                AX = tC(nX.box, sC(nX.box) - 1),
                oX = [Math.min(RX[0], AX[0]), Math.min(RX[1], AX[1]), Math.min(RX[2], AX[2])].map((XX => Math.floor(XX / CX))),
                iX = [Math.max(RX[0], AX[0]), Math.max(RX[1], AX[1]), Math.max(RX[2], AX[2])].map((XX => Math.floor(XX / CX)));
              for (let CX = oX[0]; CX <= iX[0]; CX++)
                for (let RX = oX[1]; RX <= iX[1]; RX++)
                  for (let nX = oX[2]; nX <= iX[2]; nX++) {
                    var aX;
                    fX.set(`${CX},${RX},${nX}`, null !== (aX = XX.getChunkVersion(CX, RX, nX)) && void 0 !== aX ? aX : -1)
                  }
            }
            return fX
          }(XX, fX);
        this.plans.getVersion() === this.storeVersion && (function(XX, RX) {
          if (XX.size !== RX.size) return !1;
          for (const [CX, fX] of XX)
            if (RX.get(CX) !== fX) return !1;
          return !0
        }(aX, this.chunkVersions) || CX - this.lastRescanMs < 600) || (this.lastRescanMs = CX, this.storeVersion = this.plans.getVersion(), this.chunkVersions = aX, this.redraw(XX, fX))
      }
      dispose(XX) {
        this.unwatch(), vG = null, this.clearMeshes(XX), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(XX, RX) {
        var CX;
        (null === XX || void 0 === XX ? void 0 : XX.join()) === (null === (CX = this.goal) || void 0 === CX ? void 0 : CX.join()) && RX === this.startsBattery || (this.goal = XX, this.startsBattery = RX, this.storeVersion = -1)
      }
      redraw(XX, RX) {
        const CX = RX => mG(XX, RX),
          fX = new Map,
          aX = [],
          nX = this.plans.guideOn();
        for (const LX of RX) {
          const XX = nX && jG(LX, this.plans.showsStarter(LX.box.ctrl), (XX => CX(tC(LX.box, XX)))),
            RX = "reactor" === LX.kind ? this.plans.layoutOf(LX.box.ctrl) : null,
            AX = nX && !LX.formed ? WG(LX, CX, this.goal) : -1;
          AX >= 0 && aX.push([tC(LX.box, AX), pG(LX.box, AX)]);
          const oX = sC(LX.box);
          for (let aX = 0; aX < oX; aX++) {
            const oX = tC(LX.box, aX),
              iX = CX(oX),
              cX = null === iX ? null : SG(LX, aX, iX, XX, nX, RX);
            if (null !== cX) {
              const XX = "wrong" !== cX && JG(LX.box, aX, AX),
                RX = XX ? `${cX}Dim` : cX;
              let CX = fX.get(RX);
              CX || (CX = {
                draw: {
                  ghost: cX,
                  dim: XX
                },
                list: []
              }, fX.set(RX, CX)), CX.list.push(oX)
            }
          }
        }
        if (nX && this.startsBattery && this.goal) {
          const [XX, RX, aX] = this.goal, nX = [];
          for (const [fX, AX, oX] of FG) {
            const iX = [XX + fX, RX + AX, aX + oX];
            "Air" === CX(iX) && nX.push(iX)
          }
          if (nX.length > 0) {
            var AX;
            const XX = null !== (AX = fX.get("cell")) && void 0 !== AX ? AX : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            XX.list.push(...nX), fX.set("cell", XX)
          }
        }
        const oX = [...fX.keys()].sort(),
          iX = [...oX.map((XX => `${XX}:${fX.get(XX).list.join(";")}`)), `cue:${aX.join(";")}`].join("|");
        if (iX !== this.shownKey) {
          this.shownKey = iX, this.clearMeshes(XX);
          for (const RX of oX) {
            const {
              draw: CX,
              list: aX
            } = fX.get(RX);
            this.meshes.push(this.build(XX, CX, aX))
          }
          for (const [RX, CX] of aX) this.cues.push(TG(XX, kG(RX, CX), xG))
        }
      }
      build(XX, RX, CX) {
        let {
          ghost: fX,
          dim: aX
        } = RX;
        const {
          size: nX,
          colour: AX,
          alpha: oX
        } = MG[fX], iX = CX[0], LX = [], cX = [];
        for (const [dX, hX, PX] of CX) QG(LX, cX, [dX - iX[0] + .5, hX - iX[1] + .5, PX - iX[2] + .5], [nX, nX, nX]);
        return XX.createGameMesh({
          positions: LX,
          indices: cX
        }, {
          rgb: AX,
          alpha: oX * (aX ? .3 : 1)
        }, iX)
      }
      clearMeshes(XX) {
        for (const RX of [...this.meshes, ...this.cues]) XX.disposeGameMesh(RX);
        this.meshes = [], this.cues = []
      }
    }
    const DG = [.56, .83, 1],
      IG = [1, .3, .25];
    class wG {
      constructor(XX) {
        this.plans = XX, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(XX, RX, CX) {
        var fX;
        const aX = performance.now();
        if (aX - this.lastCheckMs < 150) return;
        this.lastCheckMs = aX;
        const nX = RX => mG(XX, RX),
          AX = null === (fX = XX.ACX(RX)) || void 0 === fX ? void 0 : fX.name,
          oX = AX && "Reactor Frame" === MC(AX) ? XX.getTargetedBlock() : null,
          iX = oX ? [oX.Ze[0], oX.Ze[1], oX.Ze[2]] : null,
          LX = null !== iX && "Air" === nX(iX) && iX.every(((XX, RX) => Math.abs(XX + .5 - CX[RX]) <= 8)) ? VG(iX, CX, nX, (XX => this.inPlan(XX))) : null,
          cX = LX ? `${LX.box.ctrl.join()}|${LX.box.rot}|${LX.fits}` : "";
        cX !== this.shownKey && this.show(XX, cX, LX)
      }
      dispose(XX) {
        this.clear(XX), this.shownKey = ""
      }
      inPlan(XX) {
        return this.plans.all().some((RX => rC(RX.box, XX) >= 0))
      }
      show(XX, RX, CX) {
        if (this.clear(XX), this.shownKey = RX, !CX) return;
        const {
          box: fX,
          fits: aX
        } = CX, nX = aX ? DG : IG, {
          lo: AX,
          hi: oX
        } = Fi(fX);
        this.meshes.push(TG(XX, xi(AX, oX, .05), {
          rgb: nX,
          alpha: 1
        }));
        const iX = [],
          LX = tC(fX, 0)[1];
        for (let cX = 0; cX < fX.w * fX.d; cX++) {
          const [XX, , RX] = tC(fX, cX);
          iX.push([
            [XX + .5, LX + .02 + .01, RX + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(TG(XX, iX, {
          rgb: nX,
          alpha: .25
        }))
      }
      clear(XX) {
        for (const RX of this.meshes) XX.disposeGameMesh(RX);
        this.meshes = []
      }
    }
    const HG = "buildAFactory2Game:";

    function sG(XX, RX, CX) {
      const fX = XX => {
          const [CX, fX, aX] = XX.box.ctrl;
          return CX === RX[0] && fX === RX[1] && aX === RX[2]
        },
        aX = XX.find((XX => fX(XX) || rC(XX.box, RX) >= 0));
      if (!aX) return null;
      const nX = function(XX, RX, CX) {
        const {
          w: fX,
          h: aX,
          d: nX
        } = XX.box, AX = "reactor" === XX.kind ? `${HG}rxTitle` : `${HG}batTitle`;
        if (XX.formed) return {
          key: `${HG}lookPlanFormed`,
          kindKey: AX,
          w: fX,
          h: aX,
          d: nX,
          count: 0
        };
        let oX = 0,
          iX = 0;
        for (let cX = 0; cX < sC(XX.box); cX++) {
          const RX = CX(tC(XX.box, cX)),
            fX = null === RX ? "ok" : af(XX.kind, Xf(XX.box, cX), RX);
          oX += "missing" === fX ? 1 : 0, iX += "wrong" === fX || "blocked" === fX ? 1 : 0
        }
        const LX = function(XX, RX, CX) {
          if (RX < 0 || null === CX) return;
          const fX = Xf(XX.box, RX),
            aX = af(XX.kind, fX, CX);
          return "blocked" === aX ? `${HG}lookWhy_blocked` : "wrong" === aX ? "ctrl" === fX ? `${HG}lookWhy_ctrl` : `${HG}lookWhy_reactor_${fX}` : void 0
        }(XX, rC(XX.box, RX), CX([RX[0], RX[1], RX[2]]));
        if (oX > 0) return {
          key: `${HG}lookPlanToBuild`,
          kindKey: AX,
          w: fX,
          h: aX,
          d: nX,
          count: oX,
          why: LX
        };
        if (iX > 0) return {
          key: `${HG}lookPlanTakeOut`,
          kindKey: AX,
          w: fX,
          h: aX,
          d: nX,
          count: iX,
          why: LX
        };
        return {
          key: "reactor" === XX.kind ? `${HG}lookPlanNoRods` : `${HG}lookPlanDone`,
          kindKey: AX,
          w: fX,
          h: aX,
          d: nX,
          count: 0
        }
      }(aX, RX, CX);
      return "reactor" === aX.kind && fX(aX) ? {
        ...nX,
        ctrl: !0
      } : nX
    }

    function OG(XX, RX) {
      return XX === RX || null !== XX && null !== RX && XX.key === RX.key && XX.kindKey === RX.kindKey && XX.w === RX.w && XX.h === RX.h && XX.d === RX.d && XX.count === RX.count && XX.why === RX.why && XX.ctrl === RX.ctrl
    }

    function gG() {
      return performance.now()
    }
    class EG {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gG;
        this.ticket = XX, this.sent = RX, this.backstopMs = CX, this.now = fX, this.queuedAt = void 0, this.queuedAt = fX()
      }
      answered() {
        const XX = this.now(),
          RX = this.sent.leftAt(this.ticket);
        return null !== RX && XX - RX > 4e3 || XX - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class tG {
      constructor() {
        this.echoes = []
      }
      add(XX) {
        this.echoes = this.echoes.filter((XX => !XX.answered())), this.echoes.push(XX)
      }
      answered() {
        var XX, RX;
        return null === (XX = null === (RX = this.echoes.at(-1)) || void 0 === RX ? void 0 : RX.answered()) || void 0 === XX || XX
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((XX => XX.answered()))
      }
      age() {
        var XX, RX;
        return null !== (XX = null === (RX = this.echoes.at(-1)) || void 0 === RX ? void 0 : RX.age()) && void 0 !== XX ? XX : null
      }
      clear() {
        this.echoes = []
      }
    }
    class rG {
      constructor(XX) {
        this.send = XX, this.value = null, this.sent = null, this.echoes = new tG, this.down = !1, this.timer = null
      }
      shown(XX) {
        return null === this.value ? XX : this.down || this.value !== this.sent ? this.value : XX === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), XX) : this.value
      }
      pendingFor(XX) {
        return null !== this.value && this.value === this.sent && XX !== this.value ? this.echoes.age() : null
      }
      assume(XX, RX) {
        this.disarm(), this.down = !1, this.value = XX, this.sent = XX, this.echoes.clear(), this.echoes.add(RX)
      }
      press() {
        this.down = !0
      }
      drag(XX) {
        this.value = XX, this.arm(this.down ? 1e3 : 400)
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
      arm(XX) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), XX)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class XN {
      constructor() {
        this.pending = new Map
      }
      set(XX, RX, CX) {
        var fX;
        const aX = null !== (fX = this.pending.get(XX)) && void 0 !== fX ? fX : {
          on: RX,
          echoes: new tG
        };
        aX.on = RX, aX.echoes.add(CX), this.pending.set(XX, aX)
      }
      shown(XX) {
        let RX = XX;
        for (const [CX, {
            on: fX,
            echoes: aX
          }] of this.pending) 0 !== (XX & CX) === fX && aX.agreeCounts() || aX.answered() ? this.pending.delete(CX) : RX = fX ? RX | CX : RX & ~CX;
        return RX
      }
      pendingMask() {
        let XX = 0;
        for (const RX of this.pending.keys()) XX |= RX;
        return XX
      }
      pendingFor(XX) {
        let RX = null;
        for (const [fX, {
            on: aX,
            echoes: nX
          }] of this.pending) {
          if (void 0 !== XX && 0 !== (XX & fX) === aX) continue;
          const AX = nX.age();
          var CX;
          if (null !== AX) RX = Math.max(null !== (CX = RX) && void 0 !== CX ? CX : 0, AX)
        }
        return RX
      }
      clear() {
        this.pending.clear()
      }
    }
    class RN {
      constructor() {
        this.dims = null, this.echoes = new tG, this.unmet = null
      }
      shown(XX) {
        var RX;
        return this.dims && (CN(this.dims, XX) && this.echoes.agreeCounts() || this.echoes.answered()) && (CN(this.dims, XX) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (RX = this.dims) && void 0 !== RX ? RX : XX
      }
      takeUnmet() {
        const XX = this.unmet;
        return this.unmet = null, XX
      }
      set(XX, RX) {
        this.dims = XX, this.echoes.add(RX)
      }
      pendingFor(XX) {
        return null === this.dims || XX && CN(this.dims, XX) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function CN(XX, RX) {
      return XX[0] === RX[0] && XX[1] === RX[1] && XX[2] === RX[2]
    }
    class fN {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gG;
        this.now = XX, this.taps = new Map
      }
      tap(XX, RX, CX) {
        return !this.busy(XX) && (this.taps.set(XX, {
          at: this.now(),
          done: RX
        }), CX(), !0)
      }
      settle(XX) {
        for (const [RX, CX] of [...this.taps]) CX.done(XX) && this.taps.delete(RX)
      }
      busy(XX) {
        const RX = this.taps.get(XX);
        return !!RX && (!(this.now() - RX.at >= 3e3) || (this.taps.delete(XX), !1))
      }
      busyIds() {
        const XX = new Set;
        for (const RX of [...this.taps.keys()]) this.busy(RX) && XX.add(RX);
        return XX
      }
      clear() {
        this.taps.clear()
      }
    }

    function aN(XX) {
      return {
        send: RX => XX.track(RX),
        sendUrgent: (RX, CX) => XX.track(RX, {
          urgent: !0,
          supersedes: CX
        }),
        leftAt: RX => XX.leftAt(RX),
        holdReserve: () => XX.holdUrgentReserve(),
        answerMs: MA
      }
    }

    function nN() {
      return performance.now()
    }

    function AN(XX) {
      const RX = XX.baf2RxNeed.map((XX => {
        let [RX, CX] = XX;
        return [RX, CX]
      }));
      return JSON.stringify([XX.baf2RxFormed, RX, XX.baf2RxBad, XX.baf2RxCells])
    }

    function oN(XX, RX) {
      const CX = 0 !== (RX & hR),
        fX = 0 !== (XX.baf2RxFlags & hR);
      return !CX || fX || "running" !== XX.baf2RxState && "idle" !== XX.baf2RxState ? !CX && fX && "scram" === XX.baf2RxState && XX.baf2RxFuel > 0 ? "idle" : XX.baf2RxState : "scram"
    }

    function iN(XX) {
      return JSON.stringify([XX.baf2BatFormed, XX.baf2BatNeed, XX.baf2BatBad])
    }

    function LN(XX) {
      return XX.join(",")
    }
    class cN {
      constructor() {
        this.listeners = new Set
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class dN {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(XX, RX) {
        this.lastAt = XX, this.lastUntil = XX + RX
      }
      answered(XX) {
        return this.lastAt >= XX || XX < this.lastUntil
      }
    }
    class hN {
      constructor(XX, RX) {
        this.link = XX, this.now = RX, this.hold = new RN, this.picked = null, this.notTaken = null
      }
      shown(XX) {
        const RX = this.hold.shown(XX);
        if (this.hold.takeUnmet() && this.picked) {
          var CX;
          const {
            plans: RX,
            ctrl: fX,
            at: aX
          } = this.picked;
          this.picked = null, RX.unpredict(fX), null === (CX = this.notTaken) || void 0 === CX || CX.call(this, XX, aX)
        }
        return RX
      }
      pendingFor(XX) {
        return this.hold.pendingFor(XX)
      }
      UP(XX, RX, CX) {
        XX.predictSize(RX, CX), this.picked = {
          plans: XX,
          ctrl: RX,
          at: this.now()
        };
        const fX = this.link.send(dR(RX, "plan", ...CX));
        this.hold.set(CX, new EG(fX, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class PN {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nN;
        this.plans = XX, this.readInterior = RX, this.link = CX, this.now = fX, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new XN, this.throttle = void 0, this.oneShots = void 0, this.listeners = new cN, this.redraw = null, this.releaseReserve = null, this.size = new hN(CX, fX), this.oneShots = new fN(fX), this.throttle = new rG((XX => this.echo(this.link.send(this.command("throttle", XX)))))
      }
      set(XX) {
        !XX.baf2RxOpen && this.raw && LN(this.raw.baf2RxAt) === LN(XX.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(XX), this.ed(XX)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(XX) {
        this.size.notTaken = XX
      }
      resize(XX) {
        this.raw && (this.size.UP(this.plans, this.raw.baf2RxAt, XX), this.ed(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const XX = this.raw.baf2RxAt;
        this.plans.setStarter(XX, !this.plans.showsStarter(XX)), this.ed(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ed(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ed(this.raw)
      }
      send(XX) {
        if (this.raw) {
          for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
          this.link.send(this.command(XX, ...CX))
        }
      }
      tap(XX, RX) {
        this.raw && this.oneShots.tap(XX, function(XX, RX) {
          if ("start" === XX) return XX => 0 === (XX.baf2RxFlags & hR);
          if ("odConfirm" === XX) return XX => 0 !== (XX.baf2RxFlags & PR);
          const CX = AN(RX);
          return XX => AN(XX) !== CX
        }(XX, this.raw), RX) && ("start" === XX && (this.startedAt = this.now()), this.ed(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(hR, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(XX, RX) {
        if (!this.raw) return;
        const CX = XX === hR ? this.command(RX ? "scram" : "start") : this.command("od", RX ? 1 : 0),
          fX = RX && XX === hR,
          aX = `${cR} ${this.raw.baf2RxAt.join(" ")} `,
          nX = this.echo(fX ? this.link.sendUrgent(CX, (XX => {
            const RX = XX.startsWith(aX) ? XX.slice(aX.length).split(" ")[0] : null;
            return "throttle" === RX || "start" === RX
          })) : this.link.send(CX));
        this.flags.set(XX, RX, nX), fX && this.throttle.assume(0, nX), this.ed(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(XX) {
        this.throttle.drag(XX), this.raw && this.ed(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ed(this.raw)
      }
      subscribe(XX) {
        return this.listeners.subscribe(XX)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var XX;
        this.throttle.release(), null === (XX = this.releaseReserve) || void 0 === XX || XX.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        return dR(this.raw.baf2RxAt, XX, ...CX)
      }
      echo(XX) {
        return new EG(XX, this.link, this.link.answerMs, this.now)
      }
      ed(XX) {
        var RX;
        this.raw = XX;
        const CX = this.flags.shown(XX.baf2RxFlags),
          fX = {
            ...XX,
            baf2RxFlags: CX,
            baf2RxTarget: this.throttle.shown(XX.baf2RxTarget),
            baf2RxState: oN(XX, CX)
          },
          aX = this.size.shown(fX.baf2RxDims),
          nX = this.throttle.pendingFor(),
          AX = [this.throttle.pendingFor(XX.baf2RxTarget), this.flags.pendingFor(XX.baf2RxFlags), this.size.pendingFor(XX.baf2RxDims)].filter((XX => null !== XX)),
          oX = AX.length > 0 ? Math.max(...AX) : null,
          iX = this.oneShots.busyIds(),
          LX = fX.baf2RxAt;
        let cX, dX, hX = null,
          PX = [Math.max(0, aX[0] - 2), Math.max(0, aX[1] - 2), Math.max(0, aX[2] - 2)];
        if (fX.baf2RxFormed) {
          const [XX, RX, CX] = fX.baf2RxDims;
          PX = [Math.max(0, XX - 2), Math.max(0, RX - 2), Math.max(0, CX - 2)], cX = Array.from(fX.baf2RxCells, Number), dX = `${PX.join(",")}:${fX.baf2RxCells}`
        } else {
          var GX;
          const XX = null === (GX = this.plans.planAt(LX)) || void 0 === GX ? void 0 : GX.box,
            RX = XX ? IC(XX, "reactor", ...aX) : YC(LX, 1, ...aX, DC("reactor", aX[0])),
            CX = this.readInterior(RX);
          hX = ro(PX, CX), cX = CX, dX = `${PX.join(",")}:${CX.join("")}`
        }(null === (RX = this.looksOf) || void 0 === RX ? void 0 : RX.key) !== dX && (this.looksOf = {
          key: dX,
          looks: ni(PX, cX)
        }), this.view = {
          status: fX,
          dims: aX,
          plan: hX,
          inner: PX,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(LX),
          odConfirmed: this.odConfirmed || 0 !== (fX.baf2RxFlags & TR),
          guide: this.plans.guideOn(),
          throttlePending: null !== nX,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== oX && oX >= 5e3,
          busy: iX,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== oX || iX.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ed(this.raw)
        }), 250))
      }
    }
    class GN {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN;
        this.plans = XX, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new cN, this.redraw = null, this.size = new hN(RX, CX), this.oneShots = new fN(CX)
      }
      set(XX) {
        !XX.baf2BatOpen && this.view && LN(this.view.status.baf2BatAt) === LN(XX.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(XX), this.ed(XX)
      }
      tap(XX, RX) {
        if (!this.view) return;
        const CX = iN(this.view.status);
        this.oneShots.tap(XX, (XX => iN(XX) !== CX), RX) && this.ed(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(XX) {
        this.size.notTaken = XX
      }
      resize(XX) {
        this.view && (this.size.UP(this.plans, this.view.status.baf2BatAt, XX), this.ed(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ed(this.view.status)
      }
      subscribe(XX) {
        return this.listeners.subscribe(XX)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ed(XX) {
        const RX = this.size.shown(XX.baf2BatDims),
          CX = this.oneShots.busyIds();
        this.view = {
          status: XX,
          dims: RX,
          dh: ui(RX, XX.baf2BatDims) ? XX.baf2BatCapacity : ii(...RX),
          guide: this.plans.guideOn(),
          busy: CX
        }, this.listeners.notify(), CX.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ed(this.view.status)
        }), 250))
      }
    }
    const NN = "buildAFactory2Game:";

    function eN() {
      var XX;
      const RX = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!RX) return null;
      const CX = RX.querySelector(".ExitButton");
      return function(XX, RX) {
        const CX = RX ? RX.left - 8 : XX.right;
        return {
          left: XX.left,
          top: XX.top,
          width: Math.max(0, CX - XX.left),
          height: XX.height
        }
      }(RX.getBoundingClientRect(), null !== (XX = null === CX || void 0 === CX ? void 0 : CX.getBoundingClientRect()) && void 0 !== XX ? XX : null)
    }
    const bN = (0, fX.memo)((function(XX) {
      let {
        store: RX
      } = XX;
      const {
        t: CX
      } = (0, Ja.E)(), [aX, nX] = (0, fX.useState)((() => RX.get())), [AX, oX] = (0, fX.useState)((() => performance.now()));
      (0, fX.useEffect)((() => (nX(RX.get()), RX.subscribe((() => {
        nX(RX.get()), oX(performance.now())
      })))), [RX]);
      const {
        alarm: iX,
        boomAt: LX
      } = aX, cX = null !== iX && null !== iX.secs, [dX, hX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        if (!cX) return;
        hX(eN());
        const XX = setInterval((() => {
          oX(performance.now()), hX(eN())
        }), 250);
        return () => {
          clearInterval(XX)
        }
      }), [cX]);
      const [PX, GX] = (0, fX.useState)(!1);
      return (0, fX.useEffect)((() => {
        if (LX === -1 / 0) return;
        GX(!0);
        const XX = setTimeout((() => {
          GX(!1)
        }), 1300);
        return () => {
          clearTimeout(XX)
        }
      }), [LX]), (0, jn.jsxs)(jn.Fragment, {
        children: [null !== iX && (0, jn.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: CX(iX.hot ? `${NN}rxAlarmSiren` : `${NN}rxAlarmDamaged`, {
            amount: String(iX.damage)
          })
        }), null !== iX && null !== iX.secs && (0, jn.jsx)("div", {
          className: dX ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== dX && void 0 !== dX ? dX : void 0,
          "aria-live": "assertive",
          children: CX(`${NN}rxAlarmCountdown`, {
            amount: String((NX = iX.secs, eX = AX - iX.receivedAt, Math.max(1, Math.ceil(NX - eX / 1e3))))
          })
        }), PX && (0, jn.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var NX, eX
    }));
    class QN {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      dW(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const CX = XX.baf2RxAlarmAt.join(",");
        let fX = this.snapshot.boomAt;
        if (XX.baf2RxAlarmBoom) this.byReactor.delete(CX), fX = RX;
        else if (XX.baf2RxAlarmDamage <= 0) this.byReactor.delete(CX);
        else {
          var aX;
          this.byReactor.set(CX, {
            damage: XX.baf2RxAlarmDamage,
            secs: null !== (aX = XX.baf2RxAlarmSecs) && void 0 !== aX ? aX : null,
            hot: !0 === XX.baf2RxAlarmHot,
            receivedAt: RX
          })
        }
        this.ed(fX)
      }
      retain(XX) {
        let RX = !1;
        for (const CX of [...this.byReactor.keys()]) XX.has(CX) || (this.byReactor.delete(CX), RX = !0);
        RX && this.ed(this.snapshot.boomAt)
      }
      has(XX) {
        return this.byReactor.has(XX)
      }
      get() {
        return this.snapshot
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      ed(XX) {
        let RX = null;
        for (const CX of this.byReactor.values())(!RX || CX.damage > RX.damage) && (RX = CX);
        this.snapshot = {
          alarm: RX,
          boomAt: XX
        };
        for (const CX of this.listeners) CX()
      }
    }
    const TN = {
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

    function uN(XX) {
      return [XX[0], XX[1], XX[2]]
    }

    function jN(XX) {
      return `${XX[0]},${XX[1]},${XX[2]}`
    }
    class SN {
      constructor(XX) {
        if (this.plans = XX, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var XX;
            return {
              active: this.glows.flatMap((XX => {
                let {
                  record: RX
                } = XX;
                return RX ? [RX] : []
              })),
              log: [...null !== (XX = this.devLog) && void 0 !== XX ? XX : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var XX;
        return null !== (XX = this.devLog) && void 0 !== XX ? XX : []
      }
      check(XX, RX, CX) {
        const fX = new Set(RX.map((XX => jN(XX.box.ctrl))));
        for (const AX of function(XX, RX) {
            const CX = [],
              fX = new Map(XX);
            XX.clear();
            for (const aX of RX) {
              const RX = PG(aX.box.ctrl),
                nX = aX.formed ? aX.level : 0;
              XX.set(RX, nX), nX > 0 && 0 === fX.get(RX) && CX.push(aX)
            }
            return CX
          }(this.levels, this.plans.all())) fX.has(jN(AX.box.ctrl)) && this.show(XX, AX, "on", CX);
        const aX = this.plans.lastFormed();
        if (null === aX || aX.receivedAt <= this.flashedAt) return null;
        this.flashedAt = aX.receivedAt;
        const nX = function(XX, RX) {
          var CX;
          const fX = PG(XX);
          return null !== (CX = RX.find((XX => PG(XX.box.ctrl) === fX))) && void 0 !== CX ? CX : null
        }(aX.ctrl, RX);
        return nX && this.show(XX, nX, "formed", CX), nX
      }
      fade(XX, RX) {
        0 !== this.glows.length && (this.glows = this.glows.filter((CX => {
          let {
            mesh: fX,
            glow: aX,
            startMs: nX,
            record: AX
          } = CX;
          const oX = (RX - nX) / TN[aX].ms;
          return oX >= 1 ? (XX.disposeGameMesh(fX), AX && (AX.endMs = RX), !1) : (XX.setGameMesh(fX, {
            visibility: "formed" === aX ? 1 - oX : Math.sin(Math.PI * oX)
          }), !0)
        })))
      }
      dispose(XX) {
        for (const {
            mesh: CX
          }
          of this.glows) XX.disposeGameMesh(CX);
        this.glows = [], this.levels.clear();
        const RX = "undefined" !== typeof window ? window : null;
        (null === RX || void 0 === RX ? void 0 : RX.baf2Glows) === this.devAccessor && delete RX.baf2Glows
      }
      show(XX, RX, CX, fX) {
        const {
          lo: aX,
          hi: nX
        } = Fi(RX.box);
        let AX = null;
        this.devLog && (AX = {
          glow: CX,
          ctrl: uN(RX.box.ctrl),
          lo: uN(aX),
          hi: uN(nX),
          startMs: fX,
          endMs: null
        }, this.devLog.push(AX), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(XX, CX, xi(aX, nX, TN[CX].thick)),
          glow: CX,
          startMs: fX,
          record: AX
        })
      }
      build(XX, RX, CX) {
        const fX = TG(XX, CX, {
          rgb: TN[RX].colour,
          alpha: 1
        });
        return XX.setGameMesh(fX, {
          visibility: 0
        }), fX
      }
    }
    const zN = 1 / .6,
      WN = {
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
        blendMode: Fo.g.Standard,
        soft: !0
      },
      ZN = {
        ...WN,
        size: [.25, .4],
        count: 2
      };

    function JN(XX) {
      return {
        colours: [XX, XX],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Fo.g.Add,
        soft: !1
      }
    }
    const pN = JN([150, 225, 255]),
      BN = JN([185, 145, 255]),
      VN = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function MN(XX) {
      const RX = xR[XX];
      return null === RX.fuelSlot || aC(RX) ? VN.includes(XX) ? BN : pN : WN
    }
    const UN = {
        kind: "smokePuff"
      },
      FN = [.2, .025, .2];

    function xN(XX, RX) {
      const [
        [CX, fX, aX],
        [nX, AX, oX]
      ] = XX.colours;
      return {
        texture: XX.soft ? UN : "square_particle",
        dh: RX,
        minLifeTime: XX.life[0] / zN,
        maxLifeTime: XX.life[1] / zN,
        minEmitPower: XX.power[0] * zN,
        maxEmitPower: XX.power[1] * zN,
        minSize: XX.size[0],
        maxSize: XX.size[1],
        emitRate: 0,
        gravity: [0, XX.lift * zN * zN, 0],
        dir1: [-XX.spread, 1, -XX.spread],
        dir2: [XX.spread, 1, XX.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [CX, fX, aX, XX.alpha],
          maxColor: [nX, AX, oX, XX.alpha]
        }, {
          timeFraction: 1,
          minColor: [CX, fX, aX, 0],
          maxColor: [nX, AX, oX, 0]
        }],
        blendMode: XX.blendMode
      }
    }
    class yN {
      constructor(XX) {
        this.fixed = XX, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(XX, RX, CX) {
        var fX;
        if (CX === this.lastFrame) return !1;
        this.lastFrame = CX;
        const aX = this.at;
        aX[0] = RX[0] + .5, aX[1] = RX[1] + 1.025, aX[2] = RX[2] + .5;
        const nX = null !== (fX = this.fixed) && void 0 !== fX ? fX : oX() ? ZN : WN;
        let AX = this.particles.get(nX);
        return AX || (AX = XX.createParticles(function(XX) {
          return xN(XX, Math.ceil(12 * XX.count * XX.life[1]) + XX.count)
        }(nX), {
          pos: aX,
          half: FN
        }), this.particles.set(nX, AX)), AX.moveTo(aX), AX.emit(nX.count), !0
      }
      dispose() {
        for (const XX of this.particles.values()) XX.stop();
        this.particles.clear()
      }
    }
    class kN {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(XX) {
        this.indexed = !0;
        for (const RX of pR) {
          const CX = MN(RX);
          for (let fX = 1; fX <= 4; fX++) {
            const aX = XX.blockNameToBlockId(`${RX}|meta|rot${fX}|Running`, !0);
            if (null === aX) continue;
            let nX = this.pufferIndexByStyle.get(CX);
            void 0 === nX && (nX = this.pufferList.push(new yN(CX === WN ? null : CX)) - 1, this.pufferIndexByStyle.set(CX, nX)), this.pufferIndexById[aX] = nX + 1
          }
        }
      }
      onAfterRender(XX, RX) {
        this.indexed || this.index(XX);
        const CX = performance.now(),
          fX = 0 === this.lastMs ? 0 : Math.min(CX - this.lastMs, 250) / 1e3;
        this.lastMs = CX, this.frame++, XX.particlesEnabled() ? (this.scan(XX, RX), this.puff(XX, fX)) : this.sources = []
      }
      dispose() {
        for (const XX of this.pufferList) XX.dispose();
        this.sources = [], this.found = []
      }
      scan(XX, RX) {
        0 === this.scanRow && (this.origin = [Math.floor(RX[0]) - 12, Math.floor(RX[1]) - 6, Math.floor(RX[2]) - 12]);
        const CX = Math.min(this.scanRow + 16, 325),
          [fX, aX, nX] = this.origin,
          AX = this.hits;
        AX.length = 0;
        for (let oX = this.scanRow; oX < CX; oX++) {
          const RX = fX + oX % 25,
            CX = aX + Math.floor(oX / 25);
          XX.scanBlocks(RX, CX, nX, RX + 1, CX + 1, nX + 25, this.pufferIndexById, AX)
        }
        for (let oX = 0; oX < AX.length; oX += 4) {
          const XX = AX[oX + 3];
          this.found.push({
            pos: [AX[oX], AX[oX + 1], AX[oX + 2]],
            eo: XX,
            puffer: this.pufferList[this.pufferIndexById[XX] - 1]
          })
        }
        this.scanRow = CX, 325 === CX && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(XX, RX) {
        const CX = this.sources.length;
        if (0 !== CX) {
          this.budget = Math.min(this.budget + Math.min(CX / 1.2, 12) * RX, 2);
          for (let RX = 0; RX < CX && this.budget >= 1; RX++) {
            const RX = this.sources[this.cursor % CX];
            this.cursor = (this.cursor + 1) % CX, XX.getBlockId(RX.pos[0], RX.pos[1], RX.pos[2]) === RX.eo && (RX.puffer.puff(XX, RX.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const mN = {
        ...JN([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      vN = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function KN(XX) {
      return 0 === XX.spots.length ? 0 : Math.min(1 * XX.level, 4)
    }

    function qN(XX) {
      return 0 === XX.glass.length ? 0 : Math.min(.75 * XX.level, 3)
    }

    function lN(XX) {
      return `${XX.ctrl.join(",")}:${XX.rot}:${XX.cu},${XX.cv}:${XX.w},${XX.h},${XX.d}`
    }

    function YN(XX, RX) {
      const CX = RX.w - 2,
        fX = RX.h - 2,
        aX = RX.d - 2,
        nX = [];
      for (let AX = 0; AX < CX * fX * aX; AX++) {
        const oX = AX % CX,
          iX = Math.floor(AX / CX) % aX,
          LX = Math.floor(AX / (CX * aX));
        if (oX > 0 && oX < CX - 1 && iX > 0 && iX < aX - 1 && LX > 0 && LX < fX - 1) continue;
        const cX = tC(RX, Cf(RX, AX)),
          dX = mG(XX, cX);
        if (null !== dX && "Fuel Rod" === MC(dX))
          for (const RX of vN) {
            const CX = [cX[0] + RX[0], cX[1] + RX[1], cX[2] + RX[2]];
            IN(XX, CX) && nX.push(wN(CX, RX))
          }
      }
      return nX
    }

    function DN(XX, RX) {
      const {
        lo: CX,
        hi: fX
      } = Fi(RX), aX = [];
      for (let nX = CX[0]; nX < fX[0]; nX++)
        for (let RX = CX[1]; RX < fX[1]; RX++) {
          const AX = nX === CX[0] || nX === fX[0] - 1 || RX === CX[1] || RX === fX[1] - 1 ? 1 : Math.max(1, fX[2] - 1 - CX[2]);
          for (let oX = CX[2]; oX < fX[2]; oX += AX) {
            const AX = [nX, RX, oX];
            if (!IN(XX, AX)) continue;
            const iX = nX === CX[0] ? vN[1] : nX === fX[0] - 1 ? vN[0] : oX === CX[2] ? vN[5] : oX === fX[2] - 1 ? vN[4] : RX === CX[1] ? vN[3] : vN[2];
            aX.push(wN(AX, iX))
          }
        }
      return aX
    }

    function IN(XX, RX) {
      const CX = mG(XX, RX);
      return null !== CX && "Reactor Glass" === MC(CX)
    }

    function wN(XX, RX) {
      return [
        [XX[0] + .5 + .55 * RX[0], XX[1] + .5 + .55 * RX[1], XX[2] + .5 + .55 * RX[2]],
        [0 === RX[0] ? .4 : .02, 0 === RX[1] ? .4 : .02, 0 === RX[2] ? .4 : .02]
      ]
    }
    class HN {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(XX, RX, CX, fX) {
        const aX = [],
          nX = new Set;
        for (const LX of RX) {
          var AX, oX, iX;
          const {
            box: RX
          } = LX;
          if ("reactor" !== LX.kind || LX.level <= 0 || (RX.ctrl[0] - CX[0]) ** 2 + (RX.ctrl[1] - CX[1]) ** 2 + (RX.ctrl[2] - CX[2]) ** 2 > 576) continue;
          const cX = lN(RX);
          nX.add(cX);
          let dX = this.spots.get(cX);
          if ((!dX || fX - dX.at > 3e3) && (dX = {
              at: fX,
              spots: YN(XX, RX),
              glass: DN(XX, RX)
            }, this.spots.set(cX, dX)), 0 === dX.spots.length && 0 === dX.glass.length) continue;
          const hX = this.sparking.find((XX => XX.key === cX));
          aX.push({
            key: cX,
            level: LX.level,
            spots: dX.spots,
            glass: dX.glass,
            budget: null !== (AX = null === hX || void 0 === hX ? void 0 : hX.budget) && void 0 !== AX ? AX : 0,
            cursor: null !== (oX = null === hX || void 0 === hX ? void 0 : hX.cursor) && void 0 !== oX ? oX : 0,
            glassBudget: null !== (iX = null === hX || void 0 === hX ? void 0 : hX.glassBudget) && void 0 !== iX ? iX : 0
          })
        }
        for (const LX of this.spots.keys()) nX.has(LX) || this.spots.delete(LX);
        this.sparking = aX
      }
      emit(XX, RX, CX) {
        var fX;
        if (0 === this.sparking.length || !XX.particlesEnabled() || CX === this.lastFrame) return;
        this.lastFrame = CX;
        let aX = 0,
          nX = 0;
        for (const GX of this.sparking) aX += KN(GX), nX += qN(GX);
        const AX = aX > 8 ? 8 / aX : 1,
          oX = nX > 6 ? 6 / nX : 1;
        let iX, LX = null,
          cX = null;
        for (const GX of this.sparking) GX.budget = Math.min(GX.budget + KN(GX) * AX * RX, 2), GX.budget >= 1 && (!LX || GX.budget > LX.budget) && (LX = GX), GX.glassBudget = Math.min(GX.glassBudget + qN(GX) * oX * RX, 2), GX.glassBudget >= 1 && (!cX || GX.glassBudget > cX.glassBudget) && (cX = GX);
        if (LX) LX.budget--, iX = LX.spots[LX.cursor++ % LX.spots.length];
        else {
          if (!cX) return;
          cX.glassBudget--, iX = cX.glass[Math.floor(Math.random() * cX.glass.length)]
        }
        const [dX, hX] = iX, PX = null !== (fX = this.emitter) && void 0 !== fX ? fX : this.create(XX, dX, hX);
        PX.moveTo(dX, hX), PX.emit(mN.count)
      }
      dispose() {
        var XX;
        null === (XX = this.emitter) || void 0 === XX || XX.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(XX, RX, CX) {
        const fX = Math.ceil(14 * mN.count * mN.life[1]) + mN.count;
        return this.emitter = XX.createParticles(xN(mN, fX), {
          pos: RX,
          half: CX
        }), this.emitter
      }
    }
    const sN = [2, 3.2],
      ON = 1 / 3,
      gN = 1 / .6,
      EN = {
        texture: UN,
        dh: Math.ceil(18 * sN[1]) + 4,
        minLifeTime: sN[0] / gN,
        maxLifeTime: sN[1] / gN,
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
        blendMode: Fo.g.Standard
      };
    class tN {
      constructor(XX) {
        this.plans = XX, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new HN, this.frame = 0, this.outline = new SN(XX)
      }
      onAfterRender(XX, RX, CX) {
        const fX = performance.now(),
          aX = 0 === this.lastMs ? 0 : Math.min(fX - this.lastMs, 250) / 1e3;
        if (this.lastMs = fX, this.outline.fade(XX, fX), this.puff(XX, aX, CX), this.sparks.emit(XX, aX, this.frame++), fX - this.lastCheckMs < 150) return;
        this.lastCheckMs = fX;
        const nX = this.plans.all().filter((XX => XX.formed && rN(XX.box.ctrl, CX) <= 4096));
        this.plumes = nX.filter((XX => "reactor" === XX.kind && XX.level > 0)).map((XX => ({
          box: XX.box,
          level: XX.level
        }))), this.updateHums(XX, RX, nX, CX), this.sparks.update(XX, nX, CX, fX), this.chimeFormed(XX, RX, nX, fX)
      }
      dispose(XX) {
        var RX;
        this.outline.dispose(XX), null === (RX = this.steam) || void 0 === RX || RX.dispose(), this.steam = null, this.sparks.dispose();
        for (const CX of this.hums.values()) CX.stop();
        this.hums.clear()
      }
      chimeFormed(XX, RX, CX, fX) {
        const aX = this.outline.check(XX, CX, fX);
        aX && XX.playSound(RX, "exp_levelup", .6, 1, {
          tC: [aX.box.ctrl[0] + .5, aX.box.ctrl[1], aX.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(XX, RX, CX) {
        const fX = this.plumes;
        if (0 === fX.length || !XX.particlesEnabled()) return void(this.plumeBudget = 0);
        const aX = fX.reduce(((XX, RX) => XX + 3 * RX.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + aX * RX, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let nX = this.plumeCursor % (aX / 3);
        this.plumeCursor++;
        let AX = fX[0];
        for (const dX of fX) {
          if (nX < dX.level) {
            AX = dX;
            break
          }
          nX -= dX.level
        }
        const {
          lo: oX,
          hi: iX
        } = Fi(AX.box);
        if (function(XX, RX, CX) {
            const fX = Math.max(XX[0] - CX[0], 0, CX[0] - RX[0]),
              aX = Math.max(XX[2] - CX[2], 0, CX[2] - RX[2]);
            return Math.hypot(fX, CX[1] - RX[1], aX)
          }(oX, iX, CX) < 6 && Math.random() > ON) return;
        const LX = [(oX[0] + iX[0]) / 2, iX[1] + .05, (oX[2] + iX[2]) / 2],
          cX = [(iX[0] - oX[0]) / 2 - .5, .05, (iX[2] - oX[2]) / 2 - .5];
        this.steam ??= XX.createParticles(EN, {
          pos: LX,
          half: cX
        }), this.steam.moveTo(LX, cX), this.steam.emit(1)
      }
      updateHums(XX, RX, CX, fX) {
        const aX = new Map;
        for (const AX of CX) "reactor" === AX.kind && AX.level > 0 && rN(AX.box.ctrl, fX) <= 576 && aX.set(`${nX=AX.box.ctrl,`${nX[0]},${nX[1]},${nX[2]}`}:${AX.level}`, AX);
        var nX;
        for (const [AX, oX] of this.hums) aX.has(AX) || (oX.stop(), this.hums.delete(AX));
        for (const [AX, oX] of aX) {
          if (this.hums.has(AX)) continue;
          const {
            lo: CX,
            hi: fX
          } = Fi(oX.box), aX = [(CX[0] + fX[0]) / 2, CX[1], (CX[2] + fX[2]) / 2], nX = XX.playSound(RX, "rocketEngineLoop", .08 + .06 * oX.level, .55, {
            tC: aX,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          nX && this.hums.set(AX, nX)
        }
      }
    }

    function rN(XX, RX) {
      return (XX[0] - RX[0]) ** 2 + (XX[1] - RX[1]) ** 2 + (XX[2] - RX[2]) ** 2
    }
    class Xe {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      dW(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const fX = [XX.baf2BombAt[0], XX.baf2BombAt[1], XX.baf2BombAt[2]],
          aX = XX.baf2BombR;
        if (XX.baf2BombBoom) {
          const XX = Math.hypot(RX[0] - fX[0], RX[1] - fX[1], RX[2] - fX[2]);
          this.ed({
            fuse: null,
            blast: {
              at: fX,
              r: aX,
              receivedAt: CX,
              distance: XX,
              flash: XX <= 3 * aX
            }
          })
        } else this.ed({
          ...this.snapshot,
          fuse: XX.baf2BombMs > 0 ? {
            at: fX,
            r: aX,
            endsAt: CX + XX.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      ed(XX) {
        this.snapshot = XX;
        for (const RX of this.listeners) RX()
      }
    }
    const Re = (0, fX.memo)((function(XX) {
      var RX;
      let {
        store: CX
      } = XX;
      const {
        t: aX
      } = (0, Ja.E)(), [nX, AX] = (0, fX.useState)((() => CX.get())), [oX, iX] = (0, fX.useState)((() => performance.now()));
      (0, fX.useEffect)((() => (AX(CX.get()), CX.subscribe((() => {
        AX(CX.get()), iX(performance.now())
      })))), [CX]);
      const {
        fuse: LX,
        blast: cX
      } = nX;
      (0, fX.useEffect)((() => {
        if (!LX) return;
        const XX = setInterval((() => {
          iX(performance.now())
        }), 250);
        return () => {
          clearInterval(XX)
        }
      }), [LX]);
      const [dX, hX] = (0, fX.useState)(!1);
      (0, fX.useEffect)((() => {
        if (null === cX || void 0 === cX || !cX.flash) return;
        hX(!0);
        const XX = setTimeout((() => {
          hX(!1)
        }), 2500);
        return () => {
          clearTimeout(XX)
        }
      }), [cX]);
      const PX = LX ? function(XX, RX) {
        return XX.endsAt <= RX ? 0 : Math.ceil((XX.endsAt - RX) / 1e3)
      }(LX, oX) : 0;
      return (0, jn.jsxs)(jn.Fragment, {
        children: [PX > 0 && (0, jn.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: aX("buildAFactory2Game:bombCountdown", {
            amount: String(PX),
            radius: String(null !== (RX = null === LX || void 0 === LX ? void 0 : LX.r) && void 0 !== RX ? RX : 0)
          })
        }), dX && (0, jn.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Ce(XX) {
      const RX = Math.min(4, Math.max(1, XX / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * XX / 4)),
        capSpread: Math.min(5 * XX / 8, 24 * RX),
        capThick: 6 * RX,
        stemHalfWidth: 3 * RX,
        puffScale: RX
      }
    }
    class fe {
      constructor() {
        this.ii = !1
      }
      hold(XX) {
        XX.getCameraFar() < 1e3 && (XX.setCameraFar(1e3), this.ii = !0)
      }
      release(XX) {
        this.ii && (this.ii = !1, XX.setCameraFar(null))
      }
    }
    const ae = 1 / .6,
      ne = [.2, .1, .2],
      Ae = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      oe = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Fo.g.Standard,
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
      ie = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Fo.g.Standard,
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
      Le = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Fo.g.Standard,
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
      ce = {
        texture: UN,
        dh: Math.ceil(120) + 4,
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
        blendMode: Fo.g.Add
      };
    class de {
      constructor(XX) {
        this.store = XX, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new fe, this.timers = []
      }
      onAfterRender(XX, RX) {
        const CX = performance.now(),
          fX = 0 === this.lastMs ? 0 : Math.min(CX - this.lastMs, 250) / 1e3;
        this.lastMs = CX;
        const {
          fuse: aX,
          blast: nX
        } = this.store.get();
        null !== nX && nX !== this.shownBlast && (this.shownBlast = nX, this.startBlast(XX, RX, nX, CX));
        const AX = XX.particlesEnabled();
        null !== aX && aX.endsAt > CX && AX ? this.emitBeacon(XX, aX, fX, CX) : this.beaconBudget = 0, null !== this.cloud && (CX - this.cloud.startMs > 33e3 ? this.disposeCloud(XX) : (this.far.hold(XX), AX && this.emitCloud(XX, fX, CX)))
      }
      dispose(XX) {
        var RX;
        null === (RX = this.beacon) || void 0 === RX || RX.dispose(), this.beacon = null, this.disposeCloud(XX);
        for (const CX of this.timers) clearTimeout(CX);
        this.timers.length = 0
      }
      emitBeacon(XX, RX, CX, fX) {
        const aX = RX.endsAt - fX < 5e3 ? 350 : 1e3,
          nX = .5 + .5 * Math.sin(2 * Math.PI * fX / aX);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * nX * CX, 4), this.beaconBudget < 1) return;
        const AX = Math.floor(this.beaconBudget);
        this.beaconBudget -= AX;
        const [oX, iX, LX] = RX.at, cX = [oX + .5, iX + 1.1, LX + .5];
        this.beacon ??= XX.createParticles(ce, {
          pos: cX,
          half: ne
        }), this.beacon.moveTo(cX), this.beacon.emit(AX)
      }
      startBlast(XX, RX, CX, fX) {
        var aX;
        null === (aX = this.beacon) || void 0 === aX || aX.dispose(), this.beacon = null, this.disposeCloud(XX);
        const nX = (0, Mo.isMobile)() ? .5 : 1;
        this.streams = [oe, ie, Le].map((XX => {
          const RX = Math.round(XX.count * nX);
          return {
            spec: XX,
            particles: null,
            rate: RX / ((XX.toMs - XX.fromMs) / 1e3),
            budget: 0,
            left: RX
          }
        })), this.cloud = {
          blast: CX,
          startMs: fX
        };
        const AX = Math.max(.25, 1 - CX.distance / (6 * CX.r)),
          oX = CX.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [CX, fX, aX] of Ae) Pe(XX, RX, CX, AX * fX, aX)
        }), oX))
      }
      emitCloud(XX, RX, CX) {
        const {
          blast: fX,
          startMs: aX
        } = this.cloud, nX = CX - aX, [AX, oX, iX] = fX.at, LX = Ce(fX.r);
        for (const cX of this.streams) {
          const {
            spec: CX
          } = cX;
          if (cX.left <= 0 || nX < CX.fromMs) continue;
          cX.budget += cX.rate * RX;
          const aX = Math.min(Math.floor(cX.budget), cX.left);
          if (aX < 1) continue;
          cX.budget -= aX, cX.left -= aX;
          const dX = cX.particles ??= this.createStream(XX, CX, fX);
          if (CX === oe) {
            const XX = LX.stemHalfWidth;
            dX.moveTo([AX, oX + 1, iX], [XX, 1, XX])
          } else if (CX === ie) {
            const XX = LX.capSpread * Math.min(1, (nX - CX.fromMs) / 3e3),
              RX = Math.sqrt(Math.random()),
              fX = 2 * Math.random() * Math.PI,
              aX = Math.cos(fX) * RX,
              cX = Math.sin(fX) * RX,
              hX = AX + aX * XX,
              PX = iX + cX * XX,
              GX = LX.capThick,
              NX = oX + LX.capHeight + GX * (1 - RX * RX) * 2;
            dX.setDirections([.7 * aX, .05, .7 * cX], [aX, .2, cX]), dX.moveTo([hX, NX, PX], [GX, GX, GX])
          } else {
            this.ringAngle += 2.39996;
            const XX = Math.cos(this.ringAngle),
              RX = Math.sin(this.ringAngle);
            dX.setDirections([XX, .05, RX], [XX, .1, RX]), dX.moveTo([AX + 2 * XX, oX + .5, iX + 2 * RX], [0, .5, 0])
          }
          dX.emit(aX)
        }
      }
      createStream(XX, RX, CX) {
        const {
          r: fX
        } = CX, aX = Math.max(RX.life[0], fX / 25), nX = RX === Le ? [.9 * aX, aX] : RX.life, AX = Ce(fX), oX = RX === Le ? 1 : AX.puffScale, iX = {
          texture: UN,
          dh: RX.count + 4,
          minLifeTime: nX[0] / ae,
          maxLifeTime: nX[1] / ae,
          minSize: RX.size[0] * oX,
          maxSize: RX.size[1] * oX,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, RX.gravity * ae * ae, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: RX.from[0],
            maxColor: RX.from[1]
          }, {
            timeFraction: .6,
            minColor: he(RX.from[0], RX.to[0]),
            maxColor: he(RX.from[1], RX.to[1])
          }, {
            timeFraction: 1,
            minColor: RX.to[0],
            maxColor: RX.to[1]
          }],
          blendMode: RX.blend
        };
        if (RX === oe) {
          const XX = AX.capHeight / ((nX[0] + nX[1]) / 2);
          iX.minEmitPower = .9 * XX * ae, iX.maxEmitPower = 1.05 * XX * ae, iX.dir1 = [-.1, 1, -.1], iX.dir2 = [.1, 1, .1]
        } else RX === ie ? (iX.minEmitPower = 1.2, iX.maxEmitPower = 2, iX.dir1 = [-1, .05, -1], iX.dir2 = [1, .2, 1]) : (iX.minEmitPower = 39.583333333333336, iX.maxEmitPower = 41.66666666666667, iX.dir1 = [1, 0, 0], iX.dir2 = [1, 0, 0]);
        return XX.createParticles(iX, {
          pos: CX.at
        })
      }
      disposeCloud(XX) {
        for (const CX of this.streams) {
          var RX;
          null === (RX = CX.particles) || void 0 === RX || RX.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(XX)
      }
    }

    function he(XX, RX) {
      return [(XX[0] + RX[0]) / 2, (XX[1] + RX[1]) / 2, (XX[2] + RX[2]) / 2, .75 * XX[3]]
    }

    function Pe(XX, RX, CX, fX, aX) {
      try {
        XX.playSound(RX, CX, fX, aX)
      } catch (nX) {
        console.error(nX)
      }
    }
    const Ge = {
        dh: 720,
        perS: 100
      },
      Ne = {
        dh: 320,
        perS: 44
      };
    class ee {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(XX, RX) {
        this.zone = {
          centre: [...XX.centre],
          r: XX.r,
          band: XX.band ? [XX.band[0], XX.band[1]] : void 0
        }, this.endsAt = RX
      }
      stop() {
        this.zone = null
      }
      dW(XX, RX) {
        const {
          baf2FalloutMs: CX,
          baf2FalloutAt: fX,
          baf2FalloutR: aX,
          baf2FalloutY: nX
        } = XX;
        CX > 0 && fX && void 0 !== aX ? this.start({
          centre: fX,
          r: aX,
          band: nX
        }, RX + CX) : this.stop()
      }
      perS(XX, RX, CX) {
        const fX = this.zone;
        if (!fX) return 0;
        const aX = this.endsAt - XX;
        return aX <= 0 ? (this.zone = null, 0) : fX.band && (RX[1] < fX.band[0] || RX[1] > fX.band[1]) || Math.hypot(RX[0] - fX.centre[0], RX[2] - fX.centre[2]) > fX.r ? 0 : CX.perS * Math.min(1, aX / 5e3)
      }
    }
    const be = [5, 7],
      Qe = [24, 8, 24],
      Te = .5,
      ue = 1 / .6,
      je = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Se {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Mo.isMobile)();
        this.state = new ee, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(XX) {
          return XX ? Ne : Ge
        }(XX)
      }
      startFallout(XX, RX) {
        this.state.start(XX, RX)
      }
      stopFallout() {
        this.state.stop()
      }
      dW(XX) {
        this.state.dW(XX, performance.now())
      }
      onAfterRender(XX, RX) {
        var CX;
        const fX = performance.now(),
          aX = 0 === this.lastMs ? 0 : Math.min(fX - this.lastMs, 250) / 1e3;
        this.lastMs = fX;
        const nX = this.state.perS(fX, RX, this.tier);
        if (nX <= 0 || !XX.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + nX * aX, nX / 4);
        const AX = Math.floor(this.budget);
        if (AX < 1) return;
        this.budget -= AX;
        const oX = this.at;
        oX[0] = RX[0], oX[1] = RX[1] + 12, oX[2] = RX[2];
        const iX = null !== (CX = this.systems) && void 0 !== CX ? CX : this.create(XX, oX),
          LX = this.amounts;
        LX[0] = 0, LX[1] = 0;
        for (let cX = 0; cX < AX; cX++) LX[Math.random() < .3 ? 1 : 0]++;
        for (let cX = 0; cX < iX.length; cX++) LX[cX] > 0 && (iX[cX].moveTo(oX, Qe), iX[cX].emit(LX[cX]))
      }
      dispose() {
        for (const RX of null !== (XX = this.systems) && void 0 !== XX ? XX : []) {
          var XX;
          RX.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(XX, RX) {
        return this.systems = je.map((CX => {
          let {
            rgba: [fX, aX, nX, AX],
            share: oX
          } = CX;
          const iX = {
            texture: "square_particle",
            dh: Math.ceil(this.tier.dh * oX),
            minLifeTime: be[0] / ue,
            maxLifeTime: be[1] / ue,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Te, -1, Te],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fX, aX, nX, 0]
            }, {
              timeFraction: .15,
              minColor: [fX, aX, nX, AX]
            }, {
              timeFraction: .8,
              minColor: [fX, aX, nX, AX]
            }, {
              timeFraction: 1,
              minColor: [fX, aX, nX, 0]
            }],
            blendMode: Fo.g.Standard
          };
          return XX.createParticles(iX, {
            pos: RX,
            half: Qe
          })
        })), this.systems
      }
    }
    const ze = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function We(XX) {
      const RX = /\|rot(\d)/.exec(XX);
      return ze[RX ? Number(RX[1]) : 1]
    }
    var Ze = CX(677),
      Je = CX(39980);
    const pe = new Set(Ze.n);

    function Be(XX) {
      if (-2 !== XX.count) return null;
      const RX = DX(XX.item);
      return null !== RX && pe.has(RX) ? RX : null
    }

    function Ve(XX) {
      const {
        width: RX,
        height: CX
      } = (0, Je.d)(XX).hitBoxDimensions;
      return .55 / Math.max(RX, CX)
    }

    function Me(XX, RX, CX) {
      if (!CX) return !1;
      const fX = XX[0] + .5 - RX[0],
        aX = XX[1] + .5 - RX[1],
        nX = XX[2] + .5 - RX[2];
      return fX * fX + aX * aX + nX * nX <= 576
    }

    function Ue(XX, RX) {
      return Math.atan2(XX[0], XX[2]) + Math.PI + RX
    }

    function Fe(XX, RX) {
      const CX = 2 * Math.PI;
      return (XX + CX * RX / 1e4) % CX
    }
    class xe {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = XX, this.now = RX, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = XX.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(XX, RX) {
        if (0 === this.farms.size) return;
        const CX = this.now(),
          fX = Number.isNaN(this.frameMs) ? 0 : Math.min(CX - this.frameMs, 100);
        this.frameMs = CX, CX - this.checkedMs >= 1e3 && (this.checkedMs = CX, this.check(XX, RX));
        for (const aX of this.farms.values()) aX.shown && aX.running && null !== aX.model && fX > 0 && (aX.spin = Fe(aX.spin, fX), aX.model.setPose(aX.feet, Ue(aX.front, aX.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const XX of this.farms.values()) this.drop(XX);
        this.farms.clear()
      }
      sync() {
        const XX = new Set;
        for (const RX of this.labels.list()) {
          const CX = Be(RX);
          if (null === CX) continue;
          XX.add(RX.key);
          const fX = this.farms.get(RX.key);
          if ((null === fX || void 0 === fX ? void 0 : fX.mob) === CX) continue;
          fX && this.drop(fX);
          const [aX, nX, AX] = RX.pos;
          this.farms.set(RX.key, {
            pos: RX.pos,
            feet: [aX + .5, nX + 1, AX + .5],
            mob: CX,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [RX, CX] of this.farms) XX.has(RX) || (this.drop(CX), this.farms.delete(RX));
        this.checkedMs = -1 / 0
      }
      check(XX, RX) {
        for (const CX of this.farms.values()) {
          const [fX, aX, nX] = CX.pos, AX = mG(XX, CX.pos);
          null !== AX && MC(AX) === yX && Me(CX.pos, RX, "Air" === mG(XX, [fX, aX + 1, nX])) ? (CX.running = AX.endsWith("|Running"), CX.front = We(AX), null === CX.model && (CX.model = XX.createMobModel(CX.mob, Ve(CX.mob)), null === CX.model) || (CX.model.setPose(CX.feet, Ue(CX.front, CX.spin)), CX.shown || (CX.model.setVisible(!0), CX.shown = !0))) : (CX.shown && null !== CX.model && CX.model.setVisible(!1), CX.shown = !1)
        }
      }
      drop(XX) {
        var RX;
        null === (RX = XX.model) || void 0 === RX || RX.dispose(), XX.model = null, XX.shown = !1
      }
    }
    class ye {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(XX) {
        var RX;
        this.island = XX.baf2ColIsland, this.islandSite = (RX = XX.baf2ColSite) && 8 === RX.length ? {
          spawnXZ: [RX[0], RX[1]],
          coreXZ: [RX[2], RX[3]],
          minXZ: [RX[4], RX[5]],
          maxXZ: [RX[6], RX[7]]
        } : null, this.views = XX.baf2ColList.map((XX => ({
          entry: Aa(XX)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(XX) {
        this.status = XX, this.emit()
      }
      onOpen(XX) {
        this.openHeld = XX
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
        return this.views.map((XX => XX.entry))
      }
      entryAtRoot(XX) {
        var RX;
        return null === (RX = this.views.find((RX => {
          let {
            entry: CX
          } = RX;
          return CX.focus[0] === XX[0] && CX.focus[1] === XX[1] + 1 && CX.focus[2] === XX[2]
        }))) || void 0 === RX ? void 0 : RX.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(XX, RX) {
        return qi(this.entries(), XX, RX)
      }
      lookSource() {
        return {
          handles: XX => Gf(XX) >= 0 || Nf(XX),
          line: (XX, RX) => this.lookLine(XX, RX),
          version: () => this.beamsVersion
        }
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const XX of this.listeners) XX()
      }
    }
    const ke = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((XX => XX / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((XX => [XX, XX + 1, XX + 2, XX, XX + 2, XX + 3]))
    };

    function me(XX, RX, CX, fX, aX, nX, AX) {
      let oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const iX = Math.cos(oX),
        LX = Math.sin(oX),
        cX = XX.positions.length / 3,
        {
          positions: dX,
          indices: hX
        } = ke;
      for (let PX = 0; PX < dX.length; PX += 3) {
        const oX = dX[PX] * aX,
          cX = dX[PX + 2] * AX;
        XX.positions.push(RX + oX * iX + cX * LX, CX + dX[PX + 1] * nX, fX - oX * LX + cX * iX)
      }
      for (const PX of hX) XX.indices.push(cX + PX)
    }

    function ve(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return RX < 1 ? {
        rgb: XX,
        alpha: RX
      } : {
        rgb: XX,
        alpha: 1,
        opaque: !0
      }
    }
    class Ke {
      constructor(XX, RX) {
        this.style = XX, this.perSource = RX, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(XX) {
        this.sources = XX, 0 === XX.length && (this.budget = 0)
      }
      Id(XX, RX, CX) {
        const fX = this.sources.length;
        if (0 !== fX) {
          var aX, nX;
          this.budget = Math.min(this.budget + (aX = fX, nX = this.perSource, Math.min(aX * nX, RL) * RX), 2);
          for (let RX = 0; RX < fX && this.budget >= 1; RX++) {
            const RX = this.sources[this.cursor % fX];
            this.cursor = (this.cursor + 1) % fX;
            if (!(Math.max(Math.abs(RX.x - CX[0]), Math.abs(RX.y - CX[1]), Math.abs(RX.z - CX[2])) > 32)) return this.puff(XX, RX), void this.budget--
          }
        }
      }
      dispose() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.dispose(), this.particles = null, this.sources = []
      }
      puff(XX, RX) {
        let {
          x: CX,
          y: fX,
          z: aX,
          h: nX,
          faces: AX
        } = RX;
        const oX = function(XX, RX, CX, fX, aX) {
            const [nX, AX, oX] = aX[Math.floor(Math.random() * aX.length)], iX = .04, LX = (XX, RX, CX) => XX > 0 ? RX + CX + iX : XX < 0 ? RX - iX : RX + .1, cX = (XX, RX, CX) => XX > 0 ? RX + CX + iX : XX < 0 ? RX - iX : RX + CX - .1, dX = [LX(nX, XX, 1), LX(AX, RX, fX), LX(oX, CX, 1)], hX = [cX(nX, XX, 1), cX(AX, RX, fX), cX(oX, CX, 1)];
            return {
              pos: [(dX[0] + hX[0]) / 2, (dX[1] + hX[1]) / 2, (dX[2] + hX[2]) / 2],
              half: [(hX[0] - dX[0]) / 2, (hX[1] - dX[1]) / 2, (hX[2] - dX[2]) / 2],
              out: [nX, AX, oX]
            }
          }(CX, fX, aX, nX, AX),
          {
            style: iX
          } = this,
          LX = this.particles ??= XX.createParticles(xN(iX, Math.ceil(iX.count * RL * iX.life[1]) + 4), oX);
        LX.moveTo(oX.pos, oX.half);
        const [cX, dX, hX] = oX.out, PX = iX.spread;
        LX.setDirections([cX - PX, .6 + dX, hX - PX], [cX + PX, 1 + dX, hX + PX]), LX.emit(iX.count)
      }
    }
    const qe = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class le {
      constructor() {
        this.green = new Ke(fL.green, ri), this.pink = new Ke(fL.pink, XL), this.colliders = [], this.lastMs = 0
      }
      setSources(XX) {
        this.colliders = XX;
        const RX = [],
          CX = [];
        for (const fX of XX) {
          const [XX, aX, nX] = fX.focus;
          RX.push({
            x: XX,
            y: aX - 1,
            z: nX,
            h: 2,
            faces: qe
          });
          for (let RX = 0; RX < 4; RX++) {
            if (!fX.live[RX]) continue;
            const [XX, aX, nX] = Qf(fX.focus, RX, Af.LASER_D), [AX, , oX] = bf[RX], iX = qe.filter((XX => XX[0] !== AX || XX[2] !== oX || 0 !== XX[1]));
            CX.push({
              x: XX,
              y: aX,
              z: nX,
              h: 1,
              faces: iX
            })
          }
        }
        this.green.setSources(RX), this.pink.setSources(CX)
      }
      onAfterRender(XX) {
        const RX = performance.now(),
          CX = 0 === this.lastMs ? 0 : Math.min(RX - this.lastMs, 250) / 1e3;
        if (this.lastMs = RX, 0 === this.colliders.length || !XX.particlesEnabled()) return;
        const fX = XX.getCameraPosition();
        this.green.Id(XX, CX, fX), this.pink.Id(XX, CX, fX)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Ye = 1.04,
      De = ve([1, 120 / 255, 220 / 255]),
      Ie = ve([1, .25, .25], .35);
    class we {
      constructor(XX) {
        this.store = XX, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new le
      }
      onAfterRender(XX) {
        this.store.version() !== this.builtVersion && this.rebuild(XX);
        const RX = performance.now();
        for (const CX of this.beams) {
          const fX = 1 + .35 * Math.sin(RX / 700 * Math.PI * 2 + CX.phase);
          XX.setGameMesh(CX.mesh, {
            scale: [CX.alongX ? 1 : fX, fX, CX.alongX ? fX : 1]
          })
        }
        this.glow.onAfterRender(XX)
      }
      dispose(XX) {
        this.clear(XX), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(XX) {
        this.clear(XX), this.builtVersion = this.store.version();
        const RX = [];
        for (const {
            entry: CX
          }
          of this.store.colliders()) CX.on && CX.live.some(Boolean) && (this.addBeams(XX, CX), RX.push(CX)), CX.blockers.length > 0 && this.addMarkers(XX, CX);
        this.glow.setSources(RX)
      }
      addBeams(XX, RX) {
        const [CX, fX, aX] = RX.focus, nX = ti - .25, AX = (.25 + ti) / 2;
        for (let oX = 0; oX < 4; oX++) {
          if (!RX.live[oX]) continue;
          const [iX, , LX] = bf[oX], cX = 0 !== iX, dX = {
            positions: [],
            indices: []
          };
          me(dX, 0, 0, 0, cX ? nX : .2, .2, cX ? .2 : nX);
          const hX = [CX + .5 + iX * AX, fX + .5, aX + .5 + LX * AX],
            PX = XX.createGameMesh(dX, De, hX);
          this.meshes.push(PX), this.beams.push({
            mesh: PX,
            alongX: cX,
            phase: oX * Math.PI / 2
          })
        }
      }
      addMarkers(XX, RX) {
        const CX = RX.blockers[0],
          fX = {
            positions: [],
            indices: []
          };
        for (const [aX, nX, AX] of RX.blockers) me(fX, aX - CX[0] + .5, nX - CX[1] + .5, AX - CX[2] + .5, Ye, Ye, Ye);
        this.meshes.push(XX.createGameMesh(fX, Ie, CX))
      }
      clear(XX) {
        for (const RX of this.meshes) XX.disposeGameMesh(RX);
        this.meshes = [], this.beams = []
      }
    }
    const He = [.56, .83, 1],
      se = [1, .73, .08],
      Oe = [1, .25, .25],
      ge = [.85, .85, .85],
      Ee = [.3, .45, .6];

    function te(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const AX = aX / 2,
        oX = aX + nX;
      for (const iX of [-AX, AX])
        for (const aX of [-AX, AX]) me(XX, RX, CX + iX, fX + aX, oX, nX, nX), me(XX, RX + iX, CX, fX + aX, nX, oX, nX), me(XX, RX + iX, CX + aX, fX, nX, nX, oX)
    }

    function re(XX) {
      return RX => XX.isBlockInLoadedChunk(RX[0], RX[1], RX[2]) && 0 === XX.getBlockId(RX[0], RX[1], RX[2])
    }

    function Xb(XX) {
      return XX.map((XX => {
        let {
          free: RX,
          blocked: CX,
          gaps: fX,
          supports: aX
        } = XX;
        return `${RX.join(";")}|${CX.join(";")}|${fX.join(";")}|${aX.join(";")}`
      })).join("/")
    }

    function Rb(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const nX = RX[0],
        AX = {
          positions: [],
          indices: []
        };
      for (const [oX, iX, LX] of RX) te(AX, oX - nX[0] + .5, iX - nX[1] + .5, LX - nX[2] + .5, fX, aX);
      return XX.createGameMesh(AX, CX, nX)
    }
    class Cb {
      constructor(XX) {
        this.store = XX, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(XX, RX, CX) {
        var fX;
        const aX = null === (fX = XX.ACX(RX)) || void 0 === fX ? void 0 : fX.name;
        if (aX !== Lf && aX !== of) return void("" !== this.shownKey && this.show(XX, "", []));
        const nX = performance.now();
        if (nX - this.lastCheckMs >= 200 && (this.lastCheckMs = nX, aX === Lf ? this.check(XX, CX) : this.preview(XX, CX)), this.pulses.length > 0) {
          const RX = 1 + .12 * Math.sin(nX / 1e3 * 1.25 * Math.PI * 2),
            CX = [RX, RX, RX];
          for (const fX of this.pulses) XX.setGameMesh(fX, {
            scale: CX
          })
        }
      }
      dispose(XX) {
        this.clear(XX), this.shownKey = ""
      }
      check(XX, RX) {
        const CX = re(XX),
          fX = [];
        for (const {
            entry: nX
          }
          of this.store.colliders()) {
          nX.focus.every(((XX, CX) => Math.abs(XX + .5 - RX[CX]) <= Af.GHOST_REACH)) && fX.push(Ei(nX, CX))
        }
        const aX = Xb(fX);
        aX !== this.shownKey && this.show(XX, aX, fX)
      }
      preview(XX, RX) {
        const CX = XX.getTargetedBlock(),
          fX = CX ? [CX.Ze[0], CX.Ze[1], CX.Ze[2]] : null,
          aX = null !== fX && fX.every(((XX, CX) => Math.abs(XX + .5 - RX[CX]) <= 8)),
          nX = this.store.site(),
          AX = aX && nX ? function(XX, RX, CX) {
            const fX = ef(XX);
            if (!fX.every(RX)) return null;
            const aX = jf(XX, CX);
            return {
              column: fX,
              spots: Ei({
                focus: fX[1],
                lasers: [!1, !1, !1, !1],
                open: aX,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, RX),
              fits: aX.filter(Boolean).length >= Af.MIN_SPOTS
            }
          }(fX, re(XX), nX) : null,
          oX = AX ? [AX.spots] : [],
          iX = AX ? `preview ${fX.join(",")}|${AX.fits}|${Xb(oX)}` : "";
        var LX, cX;
        iX !== this.shownKey && this.show(XX, iX, oX, null !== (LX = null === AX || void 0 === AX ? void 0 : AX.column) && void 0 !== LX ? LX : [], null === (cX = null === AX || void 0 === AX ? void 0 : AX.fits) || void 0 === cX || cX)
      }
      show(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(XX), this.shownKey = RX, fX.length > 0 && this.meshes.push(Rb(XX, fX, ve(aX ? ge : Oe)));
        for (const {
            free: nX,
            blocked: AX,
            gaps: oX,
            supports: iX
          }
          of CX) {
          for (const [RX, CX, fX] of nX) {
            const aX = {
              positions: [],
              indices: []
            };
            te(aX, 0, 0, 0);
            const nX = XX.createGameMesh(aX, ve(He), [RX + .5, CX + .5, fX + .5]);
            this.meshes.push(nX), this.pulses.push(nX)
          }
          AX.length > 0 && this.meshes.push(Rb(XX, AX, ve(se))), oX.length > 0 && this.meshes.push(Rb(XX, oX, ve(Oe), 1.06, .07)), iX.length > 0 && this.meshes.push(Rb(XX, iX, ve(Ee)))
        }
      }
      clear(XX) {
        for (const RX of this.meshes) XX.disposeGameMesh(RX);
        this.meshes = [], this.pulses = []
      }
    }
    class fb {
      constructor() {
        this.stored = new Map, this.ii = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(XX) {
        if (!XX.baf2TermOpen) return !1;
        XX.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [RX, CX] of XX.baf2TermItems) CX > 0 ? this.stored.set(RX, CX) : this.stored.delete(RX);
        if (XX.baf2TermHeld && (this.ii = new Map(XX.baf2TermHeld)), this.pending = this.pending.filter((RX => RX.seq > XX.baf2TermAcked)), this.silos = XX.baf2TermSilos, this.readOnly = XX.baf2TermReadOnly, this.pocket = !0 === XX.baf2TermPocket, XX.baf2TermReset) this.resort();
        else {
          const XX = new Set(this.order);
          for (const RX of this.stored.keys()) XX.has(RX) || this.order.push(RX)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((XX, RX) => this.amount(RX) - this.amount(XX) || XX.localeCompare(RX))), this.changed()
      }
      take(XX, RX) {
        const CX = oR(XX, this.amount(RX));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: RX,
          amount: CX,
          put: !1
        }), this.recents = [RX, ...this.recents.filter((XX => XX !== RX))].slice(0, 6), this.changed(), CR(this.seq, XX, RX)
      }
      put(XX, RX) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: RX,
          amount: oR(XX, this.heldAmount(RX)),
          put: !0
        }), this.changed(), fR(this.seq, XX, RX)
      }
      putAll() {
        this.seq++;
        for (const XX of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: XX,
          amount: this.heldAmount(XX),
          put: !0
        });
        return this.changed(), aR(this.seq)
      }
      amount(XX) {
        var RX;
        let CX = null !== (RX = this.stored.get(XX)) && void 0 !== RX ? RX : 0;
        for (const fX of this.pending) fX.item === XX && (CX += fX.put ? fX.amount : -fX.amount);
        return Math.max(0, CX)
      }
      heldAmount(XX) {
        var RX;
        let CX = null !== (RX = this.ii.get(XX)) && void 0 !== RX ? RX : 0;
        for (const fX of this.pending) fX.put && fX.item === XX && (CX -= fX.amount);
        return Math.max(0, CX)
      }
      heldItems() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((RX => RX === XX || this.heldAmount(RX) > 0))
      }
      items() {
        return this.order.filter((XX => this.amount(XX) > 0))
      }
      recent() {
        return this.recents.filter((XX => this.amount(XX) > 0))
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
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      changed() {
        this.version++;
        for (const XX of this.listeners) XX()
      }
    }
    var ab = CX(39926);
    const nb = {
      isBlock: XX => void 0 !== MX.k[XX],
      harvestType: XX => {
        var RX;
        return null === (RX = MX.k[XX]) || void 0 === RX ? void 0 : RX.harvestType
      },
      harvestLevel: XX => {
        var RX;
        return null === (RX = MX.k[XX]) || void 0 === RX ? void 0 : RX.harvestLevel
      },
      dropsNothing: XX => {
        var RX;
        return null === (null === (RX = MX.k[XX]) || void 0 === RX ? void 0 : RX.drops)
      },
      displayName: XX => {
        var RX;
        return null === (RX = gA.s[XX]) || void 0 === RX ? void 0 : RX.displayName
      },
      description: XX => {
        var RX;
        return null === (RX = gA.s[XX]) || void 0 === RX ? void 0 : RX.description
      },
      harvests: XX => {
        var RX;
        return null === (RX = gA.s[XX]) || void 0 === RX ? void 0 : RX.harvests
      },
      level: XX => {
        var RX;
        return null === (RX = gA.s[XX]) || void 0 === RX ? void 0 : RX.level
      }
    };

    function Ab(XX, RX, CX) {
      return function(XX, RX, CX, fX) {
        var aX, nX;
        const AX = RX.split("|")[0],
          oX = XX.isBlock(RX) ? RX : XX.isBlock(AX) ? AX : null;
        if (null === oX || "rock" !== XX.harvestType(oX) || XX.dropsNothing(oX) && !vf.has(AX)) return null;
        const iX = CX && "rock" === XX.harvests(CX) ? null !== (aX = XX.level(CX)) && void 0 !== aX ? aX : 0 : null,
          LX = null !== (nX = null !== fX && void 0 !== fX ? fX : XX.harvestLevel(oX)) && void 0 !== nX ? nX : 0;
        return (null !== iX ? LX <= iX : 0 === XX.harvestLevel(oX)) ? null : Bf(XX, LX)
      }(nb, XX, RX, CX)
    }

    function ob(XX, RX) {
      return function(XX, RX, CX) {
        if (RX === pf[0]) return [(0, xX.He)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, xX.T.whiteUiText)];
        const fX = CX.split("|")[0],
          aX = XX.isBlock(fX) ? XX.displayName(fX) : void 0,
          nX = "string" === typeof aX ? aX : aX && "translationKey" in aX ? `$t(${aX.translationKey})` : fX;
        return [(0, xX.He)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: nX
          }
        }, xX.T.whiteUiText), (0, xX.He)({
          translationKey: `item:${(0,xX.df)(RX)}`
        }, xX.T.yellowUiText)]
      }(nb, XX, RX)
    }
    const ib = "buildAFactory2Game:";
    const Lb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cb(XX) {
      return XX.endsWith(" Ore")
    }
    const db = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      hb = [],
      Pb = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: db,
        plan: null,
        atomic: hb
      },
      Gb = "buildAFactory2Game:",
      Nb = new Set(["Splitter", "Sorting Gate"]),
      eb = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class bb {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = XX, this.planAt = RX, this.tierOf = CX, this.eo = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.ii = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Pb, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(XX, RX, CX) {
        var fX, aX, nX;
        let AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const oX = null !== (fX = null === (aX = XX.ACX(RX)) || void 0 === aX ? void 0 : aX.name) && void 0 !== fX ? fX : null,
          iX = XX.isPlayerCrouching(RX),
          LX = 0 === CX ? null : this.resolve(XX, CX),
          cX = null !== LX && null !== AX && Nb.has(LX.rootName) && function(XX, RX) {
            return eb.some((CX => {
              let [fX, aX] = CX;
              const nX = XX.getBlockId(RX[0] + fX, RX[1], RX[2] + aX);
              return 0 !== nX && "Express Belt" === XX.getMetaInfo(nX).rootName
            }))
          }(XX, AX),
          dX = this.updatePlan(0 === CX ? null : AX),
          hX = this.tierOf(),
          PX = null === AX ? null : (0, ab.e)(CX),
          GX = null !== PX && null !== AX && (0, ab.h)(function(XX) {
            return (RX, CX, fX) => XX.getBlockId(RX, CX, fX)
          }(XX), AX[0], AX[1], AX[2], PX),
          NX = this.readAfloat(XX, CX, AX);
        if (CX === this.eo && GX === this.missesMaker && NX === this.afloat && oX === this.ii && iX === this.crouching && cX === this.express && hX === this.tier && !dX && (!this.targetsLive || !this.liveMoved(AX))) return;
        this.eo = CX, this.missesMaker = GX, this.afloat = NX, this.ii = oX, this.crouching = iX, this.express = cX;
        const eX = cX && LX ? function(XX) {
          if (null === XX.info) return null;
          return XX.express ??= {
            ...XX.info,
            detail: `${Gb}lookKeepsUpExpress`,
            detailItem: null
          }, XX.express
        }(LX) : null !== LX && GX && null !== PX ? this.besideMaker(LX, CX, PX) : null !== LX && NX ? this.hanging(LX) : null !== (nX = null === LX || void 0 === LX ? void 0 : LX.info) && void 0 !== nX ? nX : null;
        this.tier = hX;
        const bX = LX && eX ? function(XX, RX) {
          var CX, fX;
          const aX = MX.k[XX];
          if (!XX.endsWith(" Ore") || "rock" !== (null === aX || void 0 === aX ? void 0 : aX.harvestType) || 0 === aX.harvestLevel) return null;
          const nX = null !== (CX = aX.harvestLevel) && void 0 !== CX ? CX : 0,
            AX = RX ? gA.s[RX] : void 0;
          if ("rock" === (null === AX || void 0 === AX ? void 0 : AX.harvests) && (null !== (fX = AX.level) && void 0 !== fX ? fX : 0) >= nX) return null;
          const oX = (iX = nX, Bf(nb, iX));
          var iX;
          if (null === oX) return null;
          const LX = (0, Xn.e)(oX),
            cX = /^[AEIOU]/.test(oX) ? "An" : "";
          if ("rock" === (null === AX || void 0 === AX ? void 0 : AX.harvests) && RX) return {
            key: `${Gb}lookToolTooWeak${cX}`,
            ii: (0, Xn.e)(RX),
            needed: LX
          };
          return {
            key: oX === pf[0] ? `${Gb}lookNeedAnyPickaxe` : `${Gb}lookNeedPickaxe${cX}`,
            ii: null,
            needed: LX
          }
        }(LX.rootName, oX) : null;
        this.targetsLive = !0 === (null === LX || void 0 === LX ? void 0 : LX.live) && null !== AX;
        let QX = null;
        this.targetsLive && LX && AX && this.live && (this.livePos[0] = AX[0], this.livePos[1] = AX[1], this.livePos[2] = AX[2], this.liveVersion = this.live.version(), QX = this.live.line(LX.rootName, AX));
        const TX = null === eX ? db : function(XX, RX, CX) {
            const fX = function(XX, RX, CX) {
              const fX = FC(XX);
              if (null === fX) return null;
              const aX = `${ib}lookPortMode_${fX}`,
                nX = lf(RX);
              if (nX && CX) return {
                mode: null,
                detail: aX,
                next: `${ib}lookWrenchPickUp`,
                nextState: null
              };
              const AX = xC(XX),
                oX = null === AX ? null : FC(AX);
              return null === oX ? {
                mode: null,
                detail: aX,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: aX,
                next: nX ? `${ib}lookWrenchNext` : `${ib}lookPortWrench`,
                nextState: `${ib}lookPortState_${oX}`
              }
            }(XX, RX, CX);
            if (null !== fX) return fX;
            const aX = Ca(XX, RX, CX);
            return null === aX.mode && null === aX.next ? db : aX
          }(XX.blockIdToBlockName(CX), oX, iX),
          uX = this.plan,
          jX = LX && eX ? this.rowsOf(LX.rootName, hX) : hb,
          SX = this.snapshot;
        if (!(null === eX ? !SX.visible : SX.visible && eX === SX.info && (zX = bX, WX = SX.tool, zX === WX || null !== zX && null !== WX && zX.key === WX.key && zX.ii === WX.ii && zX.needed === WX.needed) && function(XX, RX) {
            return XX === RX || null !== XX && null !== RX && XX.key === RX.key && JSON.stringify([XX.params, XX.keys]) === JSON.stringify([RX.params, RX.keys])
          }(QX, SX.live) && function(XX, RX) {
            return XX.mode === RX.mode && XX.detail === RX.detail && XX.next === RX.next && XX.nextState === RX.nextState
          }(TX, SX.wrench) && OG(uX, SX.plan) && jX === SX.atomic)) {
          var zX, WX;
          this.snapshot = null === eX ? {
            ...SX,
            visible: !1
          } : {
            info: eX,
            visible: !0,
            tool: bX,
            live: QX,
            wrench: TX,
            plan: uX,
            atomic: jX
          };
          for (const XX of this.listeners) XX()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Pb, this.eo = 0, this.ii = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(XX, RX, CX) {
        if (null === CX || 0 === RX || !oX() || !cb(this.resolve(XX, RX).rootName)) return !1;
        const fX = `${CX[0]},${CX[1]},${CX[2]},${RX}`,
          aX = performance.now();
        return fX === this.afloatKey && aX - this.afloatAt < Qb ? this.afloat : (this.afloatKey = fX, this.afloatAt = aX, function(XX, RX) {
          for (const [CX, fX, aX] of Lb) {
            const nX = RX(XX[0] + CX, XX[1] + fX, XX[2] + aX);
            if (void 0 === nX || null !== nX && !cb(nX)) return !1
          }
          return !0
        }(CX, ((RX, CX, fX) => function(XX, RX, CX, fX) {
          if (!XX.isBlockInLoadedChunk(RX, CX, fX)) return;
          const aX = XX.getBlockId(RX, CX, fX);
          return 0 === aX ? null : XX.getMetaInfo(aX).rootName
        }(XX, RX, CX, fX))))
      }
      liveMoved(XX) {
        var RX;
        const {
          livePos: CX
        } = this;
        return null === XX || XX[0] !== CX[0] || XX[1] !== CX[1] || XX[2] !== CX[2] || (null === (RX = this.live) || void 0 === RX ? void 0 : RX.version()) !== this.liveVersion
      }
      updatePlan(XX) {
        const RX = null === XX ? "" : XX.join(","),
          CX = performance.now();
        if (RX === this.planPos && CX - this.planMs < 250) return !1;
        this.planPos = RX, this.planMs = CX;
        const fX = null === XX ? null : this.planAt([XX[0], XX[1], XX[2]]),
          aX = !OG(fX, this.plan);
        return this.plan = fX, aX
      }
      besideMaker(XX, RX, CX) {
        let {
          info: fX
        } = XX;
        if (null === fX) return null;
        let aX = this.besideMakerById.get(RX);
        if (void 0 === aX) {
          const XX = "cryo" === CX ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          aX = {
            ...fX,
            detail: `${Gb}${XX}`,
            detailItem: null
          }, this.besideMakerById.set(RX, aX)
        }
        return aX
      }
      hanging(XX) {
        let {
          info: RX,
          rootName: CX
        } = XX;
        if (null === RX) return null;
        let fX = this.afloatByRoot.get(CX);
        return void 0 === fX && (fX = {
          ...RX,
          detail: `${Gb}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(CX, fX)), fX
      }
      rowsOf(XX, RX) {
        if (null === RX) return hb;
        const CX = `${XX}|${RX}`;
        let fX = this.rowsByKey.get(CX);
        if (void 0 === fX) {
          const aX = function(XX, RX) {
            var CX;
            if (!(XX in xR)) return [];
            const fX = null !== (CX = yR[XX]) && void 0 !== CX ? CX : [],
              aX = new Map;
            for (const AX of vn(XX, RX))
              if ((fX.includes(AX) || mn(AX.output) && yn(AX.output) > gX(XX)) && yn(AX.output) <= RX) {
                var nX;
                const XX = null !== (nX = aX.get(AX.output)) && void 0 !== nX ? nX : [];
                XX.push(AX.input), aX.set(AX.output, XX)
              } return qn([...aX], (XX => {
              let [RX] = XX;
              return -yn(RX)
            })).map((XX => {
              let [RX, CX] = XX;
              return {
                output: RX,
                inputs: CX
              }
            }))
          }(XX, RX);
          fX = aX.length > 0 ? aX : hb, this.rowsByKey.set(CX, fX)
        }
        return fX
      }
      resolve(XX, RX) {
        const {
          rootId: CX,
          rootName: fX
        } = XX.getMetaInfo(RX), aX = (0, GC.j)(fX) ? RX : CX;
        let nX = this.byRootId.get(aX);
        const AX = oX();
        if (void 0 === nX || nX.nuclear !== AX) {
          var iX;
          const CX = function(XX) {
            return kf(nb, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX)
          }(fX, XX.blockIdToBlockName(RX));
          nX = {
            info: CX,
            rootName: fX,
            live: null !== CX && !0 === (null === (iX = this.live) || void 0 === iX ? void 0 : iX.handles(fX)),
            nuclear: AX
          }, this.byRootId.set(aX, nX)
        }
        return nX
      }
    }
    const Qb = 500;
    const Tb = (0, fX.memo)((function(XX) {
      var RX, CX;
      let {
        store: aX
      } = XX;
      const {
        t: nX
      } = (0, Ja.E)(), [AX, oX] = (0, fX.useState)((() => aX.get()));
      (0, fX.useEffect)((() => (oX(aX.get()), aX.subscribe((() => {
        oX(aX.get())
      })))), [aX]);
      const {
        openInGameMenuName: iX,
        openEverythingMenuName: LX,
        isTouchScreen: cX
      } = (0, Ta.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: dX,
        tool: hX,
        live: PX,
        wrench: GX,
        atomic: NX
      } = AX, eX = AX.visible && null === iX && null === LX;
      if (null === dX) return null;
      const bX = null !== GX.detail ? nX(GX.detail) : null !== (RX = AX.plan) && void 0 !== RX && RX.ctrl ? nX("buildAFactory2Game:lookPlanCtrl") : null !== dX.detail ? nX(dX.detail, null === dX.detailItem ? void 0 : {
        item: nX(dX.detailItem)
      }) : null;
      return (0, jn.jsxs)("div", {
        className: Sa()("Baf2LookTarget", {
          Visible: eX
        }),
        "aria-hidden": !eX,
        children: [(0, jn.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: nX(dX.name)
        }), null !== AX.plan && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nX(AX.plan.key, {
            kind: nX(AX.plan.kindKey),
            w: String(AX.plan.w),
            h: String(AX.plan.h),
            d: String(AX.plan.d),
            count: String(AX.plan.count)
          })
        }), void 0 !== (null === (CX = AX.plan) || void 0 === CX ? void 0 : CX.why) && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: nX(AX.plan.why)
        }), null !== GX.mode && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nX(GX.mode)
        }), null !== hX ? (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: nX(hX.key, {
            item: nX(hX.needed),
            ii: null === hX.ii ? "" : nX(hX.ii)
          })
        }) : null !== PX ? (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nX(PX.key, aL(nX, PX))
        }) : null !== bX && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: bX
        }), NX.length > 0 && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nX("buildAFactory2Game:lookAtomicRecipes", {
            list: NX.map((XX => {
              let {
                output: RX,
                inputs: CX
              } = XX;
              const fX = CX.length > 1 ? ` ${nX("buildAFactory2Game:recipeMore",{count:String(CX.length-1)})}` : "";
              return `${nX((0,Xn.e)(CX[0]))}${fX} \u2192 ${nX((0,Xn.e)(RX))}`
            })).join(", ")
          })
        }), null !== GX.next && (0, jn.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nX(GX.next, {
            state: null === GX.nextState ? "" : nX(GX.nextState),
            use: nX(cX ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var ub = CX(40050);
    const jb = [],
      Sb = [
        [0, -1, 0]
      ];

    function zb(XX) {
      const RX = [XX];
      for (let CX = 1; CX <= 4; CX++) CX > 1 && RX.push(`${XX}|meta|rot${CX}`), RX.push(`${XX}|meta|rot${CX}|Running`);
      return RX
    }

    function Wb(XX, RX) {
      return [Math.floor(XX[0] / RX), Math.floor(XX[1] / RX), Math.floor(XX[2] / RX)]
    }

    function Zb(XX, RX, CX) {
      return `${XX},${RX},${CX}`
    }

    function Jb(XX) {
      const RX = XX.split("|")[0];
      if (!LC(RX)) return jb;
      const CX = xR[RX];
      if (RC(CX)) return Sb;
      const fX = We(XX);
      return CC(CX) ? [
        [-fX[0], -fX[1], -fX[2]]
      ] : za(CX) ? function(XX, RX) {
        const CX = XX[0] - 2 * RX[0],
          fX = XX[2] - 2 * RX[2],
          aX = [];
        for (let nX = -1; nX <= 1; nX++)
          for (let RX = -1; RX <= 1; RX++) aX.push([CX + nX, XX[1], fX + RX]);
        return aX
      }([0, 0, 0], fX) : jb
    }
    const pb = [.5, .5, .5],
      Bb = [.2, .8, .3],
      Vb = [.45, 1, .5];
    class Mb {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(XX) {
        this.indexed = !0;
        for (const RX of pR)
          for (const CX of zb(RX)) {
            const RX = XX.blockNameToBlockId(CX, !0),
              fX = Jb(CX);
            null !== RX && fX.length > 0 && (this.offsetsList.push(fX), this.offsetsIndexById[RX] = this.offsetsList.length)
          }
      }
      onAfterRender(XX, RX) {
        this.indexed || this.index(XX);
        const CX = performance.now();
        if (CX - this.lastCheckMs < 100) return;
        this.lastCheckMs = CX, this.checks++;
        const fX = eG.d.Ud,
          [aX, nX, AX] = Wb(RX, fX);
        let oX = !1;
        const iX = [];
        let LX = 0;
        for (let cX = aX - 2; cX <= aX + 2; cX++)
          for (let RX = nX - 1; RX <= nX + 1; RX++)
            for (let aX = AX - 2; aX <= AX + 2; aX++) {
              const nX = LX++,
                AX = Zb(cX, RX, aX),
                dX = XX.getChunkVersion(cX, RX, aX);
              let hX = this.chunks.get(AX);
              null !== dX ? (hX || (hX = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(AX, hX)), hX.seenAt = this.checks, hX.checkedVersion !== dX && (hX.checkedVersion = dX, oX = !0), hX.scannedVersion !== dX && CX - hX.scannedAt >= 500 && iX.push({
                slot: nX,
                entry: hX,
                origin: [cX * fX, RX * fX, aX * fX]
              })) : (oX ||= void 0 !== hX, this.chunks.delete(AX))
            }
        this.scanDue(XX, iX) && (oX = !0);
        for (const [cX, dX] of this.chunks) dX.seenAt !== this.checks && (oX ||= dX.machines.length > 0, this.chunks.delete(cX));
        for (const cX of this.chunks.values())
          for (const [RX, CX, fX] of cX.cellChunks)(Math.abs(RX - aX) > 2 || Math.abs(CX - nX) > 1 || Math.abs(fX - AX) > 2) && this.watchCellChunk(XX, RX, CX, fX) && (oX = !0);
        for (const [cX, dX] of this.cellChunks) dX.seenAt !== this.checks && this.cellChunks.delete(cX);
        oX && this.refresh(XX)
      }
      dispose(XX) {
        this.clearMeshes(XX), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(XX, RX) {
        const CX = Math.max(RX.findIndex((XX => {
          let {
            slot: RX
          } = XX;
          return RX >= this.scanFrom
        })), 0);
        let fX = 96;
        for (let aX = 0; aX < RX.length; aX++) {
          const {
            slot: nX,
            entry: AX,
            origin: oX
          } = RX[(CX + aX) % RX.length];
          if (fX -= this.scan(XX, AX, oX), fX <= 0) {
            this.scanFrom = nX + 1;
            break
          }
        }
        return RX.length > 0
      }
      scan(XX, RX, CX) {
        let [fX, aX, nX] = CX;
        const AX = eG.d.Ud,
          oX = this.hits;
        oX.length = 0;
        const iX = XX.scanBlocks(fX, aX, nX, fX + AX, aX + AX, nX + AX, this.offsetsIndexById, oX),
          LX = [];
        for (let cX = 0; cX < oX.length; cX += 4) LX.push({
          pos: [oX[cX], oX[cX + 1], oX[cX + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[oX[cX + 3]] - 1]
        });
        return RX.machines = LX, RX.cellChunks = function(XX, RX) {
          const CX = new Set,
            fX = [];
          for (const {
              pos: aX,
              offsets: nX
            }
            of XX)
            for (const [XX, AX, oX] of nX) {
              const nX = Wb([aX[0] + XX, aX[1] + AX, aX[2] + oX], RX),
                iX = Zb(...nX);
              CX.has(iX) || (CX.add(iX), fX.push(nX))
            }
          return fX
        }(LX, AX), RX.scannedVersion = RX.checkedVersion, RX.scannedAt = performance.now(), Math.max(iX, 1)
      }
      watchCellChunk(XX, RX, CX, fX) {
        const aX = Zb(RX, CX, fX),
          nX = XX.getChunkVersion(RX, CX, fX),
          AX = this.cellChunks.get(aX);
        return null === nX ? this.cellChunks.delete(aX) : (null === AX || void 0 === AX ? void 0 : AX.version) === nX ? (AX.seenAt = this.checks, !1) : (this.cellChunks.set(aX, {
          version: nX,
          seenAt: this.checks
        }), !0)
      }
      refresh(XX) {
        const RX = function(XX, RX) {
            const CX = new Set,
              fX = [];
            for (const {
                pos: aX,
                offsets: nX
              }
              of XX)
              for (const [XX, AX, oX] of nX) {
                const nX = aX[0] + XX,
                  iX = aX[1] + AX,
                  LX = aX[2] + oX,
                  cX = `${nX},${iX},${LX}`;
                CX.has(cX) || (CX.add(cX), RX(nX, iX, LX) && fX.push([nX, iX, LX]))
              }
            return fX
          }([...this.chunks.values()].flatMap((XX => XX.machines)), ((RX, CX, fX) => XX.isBlockInLoadedChunk(RX, CX, fX) && 0 === XX.getBlockId(RX, CX, fX))),
          CX = RX.join(";");
        CX !== this.shownKey && (this.shownKey = CX, this.clearMeshes(XX), RX.length > 0 && (this.meshes = [this.build(XX, RX, !1), this.build(XX, RX, !0)]))
      }
      build(XX, RX, CX) {
        const fX = RX[0],
          aX = [],
          nX = [];
        for (const [AX, oX, iX] of RX)(0, ub.c)(aX, nX, [AX - fX[0] + .5, oX - fX[1] + .5, iX - fX[2] + .5], pb, CX);
        return XX.createGameMesh({
          positions: aX,
          indices: nX
        }, {
          rgb: CX ? Vb : Bb,
          alpha: .4
        }, fX)
      }
      clearMeshes(XX) {
        for (const RX of this.meshes) XX.disposeGameMesh(RX);
        this.meshes = []
      }
    }
    const Ub = 1 / .6,
      Fb = 200,
      xb = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      yb = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      kb = 2 * Math.PI / 3;
    class mb {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xb;
        this.style = XX, this.particles = null, this.points = new Float32Array(800), this.budget = Fb, this.lastMs = 0
      }
      static blade() {
        return new mb(yb)
      }
      dW(XX, RX) {
        const CX = Math.min(RX.arcStruck, RX.arcPoints.length);
        this.draw(XX, [RX.arcFrom, ...RX.arcPoints], RX.arcPoints.slice(0, CX))
      }
      onBlade(XX, RX) {
        const [CX, fX, aX] = RX.bladeCentre, [nX, AX] = RX.bladeFacing, oX = CX - 1.5 * nX, iX = aX - 1.5 * AX, LX = Math.atan2(AX, nX), cX = [];
        for (let dX = 0; dX <= 8; dX++) {
          const XX = LX - kb / 2 + kb * dX / 8;
          cX.push([oX + 2.5 * Math.cos(XX), fX, iX + 2.5 * Math.sin(XX)])
        }
        this.draw(XX, cX, RX.bladeStruck)
      }
      dispose() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.stop(), this.particles = null
      }
      draw(XX, RX, CX) {
        if (!XX.particlesEnabled() || RX.length < 2) return;
        const fX = performance.now();
        this.budget = Math.min(Fb, this.budget + (fX - this.lastMs) / 1e3 * Fb), this.lastMs = fX;
        const aX = [];
        let nX = 0,
          AX = RX[0];
        for (const bX of RX.slice(1)) {
          const XX = Math.min(48, Math.round(Math.hypot(bX[0] - AX[0], bX[1] - AX[1], bX[2] - AX[2]) * this.style.perBlock));
          aX.push([AX, bX, XX]), nX += XX, AX = bX
        }
        const oX = CX.length;
        nX += 10 * oX;
        const iX = nX > this.budget ? this.budget / nX : 1;
        if (0 === nX || iX * nX < 1) return;
        const LX = RX[0],
          [cX, dX, hX] = LX,
          PX = this.points;
        let GX = 0;
        const NX = (XX, RX, CX, fX) => {
          const aX = 4 * GX;
          PX[aX] = XX - cX, PX[aX + 1] = RX - dX, PX[aX + 2] = CX - hX, PX[aX + 3] = fX, GX++
        };
        aX.forEach(((XX, RX) => {
          let [CX, fX, aX] = XX;
          const nX = Math.min(Math.floor(aX * iX), Fb - GX),
            AX = Math.hypot(fX[0] - CX[0], fX[1] - CX[1], fX[2] - CX[2]),
            oX = 0 === RX && AX > 0 ? Math.min(.5, .1 * AX) / AX : 0;
          for (let iX = 0; iX < nX; iX++) {
            const XX = oX + (iX + .5) / nX * (1 - oX);
            NX(CX[0] + (fX[0] - CX[0]) * XX, CX[1] + (fX[1] - CX[1]) * XX, CX[2] + (fX[2] - CX[2]) * XX, .15)
          }
        }));
        const eX = Math.floor(10 * iX);
        for (let bX = 0; bX < oX; bX++) {
          const [XX, RX, fX] = CX[bX];
          for (let CX = 0; CX < eX && GX < Fb; CX++) NX(XX, RX, fX, 2.5)
        }
        this.budget -= GX, this.particles ??= XX.createParticles(function(XX) {
          const [RX, CX] = XX.colours;
          return {
            texture: "square_particle",
            dh: 400,
            minLifeTime: XX.life[0] / Ub,
            maxLifeTime: XX.life[1] / Ub,
            minSize: XX.size[0],
            maxSize: XX.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [RX[0], RX[1], RX[2], 1],
              maxColor: [CX[0], CX[1], CX[2], 1]
            }, {
              timeFraction: 1,
              minColor: [RX[0], RX[1], RX[2], 0],
              maxColor: [CX[0], CX[1], CX[2], 0]
            }],
            blendMode: Fo.g.Add
          }
        }(this.style), {
          pos: LX
        }), this.particles.emitPoints(LX, PX, GX)
      }
    }
    const vb = new Set(["Sky Spring"]);

    function Kb(XX, RX, CX) {
      const fX = XX.split("|")[0];
      return "Air" !== RX || CX || ! function(XX) {
        const RX = XX.split("|")[0];
        return void 0 !== AC[RX] || vb.has(RX)
      }(fX) ? null : XX
    }
    class qb {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(XX) {
        const RX = XX - this.lastTapAt >= 300;
        return this.lastTapAt = XX, RX
      }
    }
    class lb {
      constructor() {
        this.presses = new qb, this.predicted = null
      }
      tap(XX, RX) {
        const CX = this.presses.isNewPress(RX);
        return CX && (this.predicted = {
          station: XX,
          at: RX
        }), CX
      }
      consumeServerOpen(XX, RX) {
        const CX = this.predicted;
        return !(null === CX || CX.station !== XX || RX - CX.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Yb {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(XX, RX) {
        return XX && (this.thrustAt = RX), RX - this.thrustAt < 200
      }
    }
    const Db = [.1, .05, .1],
      Ib = {
        texture: "effect_5",
        dh: Math.ceil(48),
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
        blendMode: Fo.g.OneOne
      };
    class wb {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Yb, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      dW(XX, RX) {
        for (const [CX, fX] of RX.baf2JetFlames) XX.isLocalPlayer(CX) || (fX ? this.lit.add(CX) : this.lit.delete(CX))
      }
      onAfterRender(XX, RX) {
        const CX = performance.now(),
          fX = this.hold.lit(this.selfThrusting(XX, RX), CX);
        for (const [aX, nX] of this.flames)(aX === RX ? fX : this.lit.has(aX)) || this.setEmitting(nX, !1), aX === RX || XX.getPositionView(aX) ? !nX.emitting && CX - nX.offAt >= 1300 && (nX.particles.stop(), this.flames.delete(aX)) : (nX.particles.dispose(), this.flames.delete(aX), this.lit.delete(aX));
        fX && this.draw(XX, RX, RX);
        for (const aX of this.lit) this.draw(XX, RX, aX)
      }
      dispose() {
        for (const XX of this.flames.values()) XX.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(XX, RX) {
        var CX;
        const fX = XX.getLocalPlayerMovement();
        return !!fX && (null !== (aX = {
          option: null !== (CX = XX.getClientOption(RX, "jumpHoldThrust")) && void 0 !== CX ? CX : null,
          jumping: fX.jumpHeld,
          onGround: fX.onGround,
          alive: XX.isAlive(RX)
        }).option && aX.option.maxUpSpeed >= 0 && aX.jumping && !aX.onGround && aX.alive);
        var aX
      }
      draw(XX, RX, CX) {
        var fX, aX;
        const nX = this.pos;
        if (!XX.readDrawnPosition(CX, nX)) return;
        const AX = XX.readDrawnPosition(RX, this.camera) ? this.camera : nX;
        if (!((nX[0] - AX[0]) ** 2 + (nX[1] - AX[1]) ** 2 + (nX[2] - AX[2]) ** 2 < 1600) || !XX.particlesEnabled()) {
          const XX = this.flames.get(CX);
          return void(XX && this.setEmitting(XX, !1))
        }
        const oX = null !== (fX = this.flames.get(CX)) && void 0 !== fX ? fX : this.create(XX, CX, nX),
          iX = null !== (aX = XX.getDrawnHeading(CX)) && void 0 !== aX ? aX : 0,
          LX = this.at;
        LX[0] = nX[0] - .35 * Math.sin(iX), LX[1] = nX[1] + 1.05, LX[2] = nX[2] - .35 * Math.cos(iX), oX.particles.moveTo(LX), this.setEmitting(oX, !0)
      }
      setEmitting(XX, RX) {
        XX.emitting !== RX && (XX.emitting = RX, RX || (XX.offAt = performance.now()), XX.particles.setEmitRate(RX ? 60 : 0))
      }
      create(XX, RX, CX) {
        const fX = {
          particles: XX.createParticles(Ib, {
            pos: CX,
            half: Db
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(RX, fX), fX
      }
    }

    function Hb(XX) {
      return "Reactor Frame" === ff("reactor", XX)
    }

    function sb(XX) {
      return vC("reactor", XX) && !Hb(XX) && (XX.startsWith("Reactor Glass") || XX.startsWith("Reactor Port"))
    }
    const Ob = "baf2Goal";
    class gb {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Fa.j.subscribe("setDirectionArrow", (XX => {
          let {
            id: RX,
            position: CX
          } = XX;
          RX === Ob && (this.goal = CX, this.checkedAt = -1 / 0)
        })), Fa.j.subscribe("clearDirectionArrow", (XX => {
          let {
            id: RX
          } = XX;
          null !== RX && RX !== Ob || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const XX of this.subs) Fa.j.unsubscribe(XX)
      }
      sideOf(XX, RX, CX, fX) {
        const aX = this.goal;
        if (!aX) return 0;
        CX - this.checkedAt > 1e3 && (this.checkedAt = CX, this.open = function(XX, RX) {
          const [CX, fX, aX] = XX.map(Math.floor);
          if (!sb(RX(CX, fX, aX))) return null;
          for (const [nX, AX] of [
              [1, 0],
              [0, 1]
            ]) {
            const XX = RX(CX + nX, fX, aX + AX),
              oX = RX(CX - nX, fX, aX - AX);
            if (Hb(oX) && sb(XX)) return [nX, 0, AX];
            if (Hb(XX) && sb(oX)) return [0 - nX, 0, 0 - AX]
          }
          return null
        }(aX, ((RX, CX, fX) => XX.blockIdToBlockName(XX.getBlockId(RX, CX, fX)))));
        const nX = this.open;
        if (!nX) return 0;
        const AX = fX(aX);
        if (Math.abs(AX.x - RX.x) > .05 || Math.abs(AX.y - RX.y) > .05) return 0;
        const oX = fX([aX[0] + nX[0], aX[1], aX[2] + nX[2]]).x - AX.x;
        return Math.abs(oX) < .3 ? 0 : oX > 0 ? 1 : -1
      }
    }
    class Eb {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new gb, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.vG = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.kS = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((XX => {
          for (const RX of XX) RX.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(RX.target, RX.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.vG || this.clear()
        }, window.addEventListener("resize", this.kS)
      }
      onAfterRender(XX, RX) {
        var CX;
        this.api = XX, this.project = null !== (CX = null === RX || void 0 === RX ? void 0 : RX.projectWorldPosToScreenPos) && void 0 !== CX ? CX : null, this.queued || this.vG || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.vG = !0;
        for (const XX of this.moved.keys()) XX.style.transform = "";
        this.moved.clear();
        for (const XX of this.sideLabels.keys()) XX.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.kS)
      }
      clear() {
        for (const nX of this.moved.keys()) nX.isConnected || this.moved.delete(nX);
        for (const nX of this.sideLabels.keys()) nX.isConnected || this.sideLabels.delete(nX);
        if (0 === this.arrows.length) return;
        const XX = performance.now(),
          RX = XX - this.refreshedAt > 1e3;
        RX && (this.refreshedAt = XX, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const CX = this.trackerBox(),
          fX = this.barsBox(),
          aX = this.toastBox(RX);
        (CX || fX || aX) && RX && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let nX = 0; nX < this.arrows.length; nX++) {
          const RX = this.arrows[nX];
          this.labelOffsets.set(RX, this.runLabelAside(RX, XX));
          const AX = (CX ? this.shiftLeftOf(RX, CX) : 0) || this.shiftOnScreen(RX),
            oX = Math.min(fX ? this.liftAbove(RX, fX, AX) : 0, aX ? this.liftAbove(RX, aX, AX) : 0),
            iX = this.moved.get(RX);
          if (0 !== AX || 0 !== oX) {
            const XX = 0 === oX ? `translateX(${AX}px)` : `translate(${AX}px, ${oX}px)`;
            iX !== XX && (RX.style.transform = XX, this.moved.set(RX, XX))
          } else void 0 !== iX && (RX.style.transform = "", this.moved.delete(RX))
        }
      }
      trackerBox() {
        var XX, RX;
        const CX = null !== (XX = this.tracker) && void 0 !== XX && XX.isConnected ? this.tracker : null !== (RX = this.trackers[0]) && void 0 !== RX ? RX : null;
        if (CX !== this.tracker && this.watch(CX), this.boxStale && CX) {
          var fX, aX, nX;
          this.boxStale = !1;
          const XX = CX.closest(".NoRoom") ? null : CX.getBoundingClientRect(),
            RX = XX && XX.width > 0 ? null === (fX = this.hud) || void 0 === fX ? void 0 : fX.getBoundingClientRect() : void 0,
            AX = XX && RX ? Math.max(XX.top, RX.top) : null !== (aX = null === XX || void 0 === XX ? void 0 : XX.top) && void 0 !== aX ? aX : 0,
            oX = XX && RX ? Math.min(XX.bottom, RX.bottom) : null !== (nX = null === XX || void 0 === XX ? void 0 : XX.bottom) && void 0 !== nX ? nX : 0;
          this.box = XX && XX.width > 0 && oX > AX ? {
            left: XX.left,
            top: AX,
            right: XX.right,
            bottom: oX
          } : null
        }
        return CX ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var XX;
          this.barsStale = !1;
          const RX = null === (XX = this.statBars[0]) || void 0 === XX ? void 0 : XX.getBoundingClientRect();
          this.bars = RX && RX.width > 0 && RX.height > 0 ? {
            left: RX.left,
            top: RX.top,
            right: RX.right,
            bottom: RX.bottom
          } : null
        }
        return this.bars
      }
      toastBox(XX) {
        var RX;
        const CX = null !== (RX = this.toasts[0]) && void 0 !== RX ? RX : null;
        if (CX !== this.toastEl || XX && CX) {
          this.toastEl = CX;
          const XX = null === CX || void 0 === CX ? void 0 : CX.getBoundingClientRect();
          this.toast = XX && XX.width > 0 && XX.height > 0 ? {
            left: XX.left,
            top: XX.top,
            right: XX.right,
            bottom: XX.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(XX, RX, CX) {
        var fX;
        const aX = this.anchorOf(XX);
        if (!aX) return 0;
        const nX = aX.x + CX + (null !== (fX = this.labelOffsets.get(XX)) && void 0 !== fX ? fX : 0),
          {
            halfWidth: AX,
            labelled: oX
          } = this.extentOf(XX),
          iX = aX.y + this.em * (oX ? 6.2 : 3);
        return iX < RX.top - 6 || nX + AX < RX.left - 6 || nX - AX > RX.right + 6 ? 0 : RX.top - 6 - iX
      }
      watch(XX) {
        var RX, CX;
        this.tracker && this.sizes.unobserve(this.tracker), null === (RX = this.hud) || void 0 === RX || RX.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = XX, this.hud = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.closest(".Baf2QuestHud")) && void 0 !== CX ? CX : null, this.box = null, this.boxStale = !0, XX && this.sizes.observe(XX), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(XX, RX) {
        var CX;
        const fX = this.anchorOf(XX);
        if (!fX) return 0;
        const {
          y: aX
        } = fX, nX = fX.x + (null !== (CX = this.labelOffsets.get(XX)) && void 0 !== CX ? CX : 0), AX = this.em, {
          halfWidth: oX,
          labelled: iX
        } = this.extentOf(XX), LX = aX - AX, cX = nX + oX;
        return aX + AX * (iX ? 6.2 : 3) < RX.top || LX > RX.bottom || cX < RX.left - 6 || nX - oX > RX.right ? 0 : Math.max(RX.left - 6 - cX, 6 - (nX - oX))
      }
      shiftOnScreen(XX) {
        var RX;
        const CX = this.anchorOf(XX);
        if (!CX) return 0;
        const {
          halfWidth: fX
        } = this.extentOf(XX), aX = CX.x + (null !== (RX = this.labelOffsets.get(XX)) && void 0 !== RX ? RX : 0), nX = aX + fX - (this.innerWidth - 6);
        return nX > 0 ? -nX : Math.max(0, 6 - (aX - fX))
      }
      runLabelAside(XX, RX) {
        var CX;
        let fX = null;
        for (let AX = 0; AX < XX.children.length; AX++) XX.children[AX].classList.contains("DirectionArrowLabel") && (fX = XX.children[AX]);
        if (!fX) return 0;
        const aX = XX.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(XX) : null,
          nX = (aX && this.api ? this.side.sideOf(this.api, {
            x: aX.x / this.innerWidth * 100,
            y: aX.y / this.innerHeight * 100
          }, RX, this.project) : 0) * this.halfWidthOf(fX);
        return nX !== (null !== (CX = this.sideLabels.get(fX)) && void 0 !== CX ? CX : 0) && (fX.style.transform = 0 === nX ? "" : `translateX(-50%) translateX(${nX}px)`, 0 === nX ? this.sideLabels.delete(fX) : this.sideLabels.set(fX, nX)), nX
      }
      extentOf(XX) {
        let RX = this.em,
          CX = !1;
        for (let fX = 0; fX < XX.children.length; fX++) {
          const aX = XX.children[fX],
            nX = aX.classList.contains("DirectionArrowLabel");
          CX ||= nX, (nX || aX.classList.contains("DirectionArrowDistance")) && (RX = Math.max(RX, this.halfWidthOf(aX)))
        }
        return {
          halfWidth: RX,
          labelled: CX
        }
      }
      halfWidthOf(XX) {
        let RX = this.halfWidths.get(XX);
        return void 0 === RX && (RX = XX.offsetWidth / 2, this.halfWidths.set(XX, RX), this.sizes.observe(XX), this.labels.add(XX)), RX
      }
      forgetGoneLabels() {
        for (const XX of this.labels) XX.isConnected || (this.sizes.unobserve(XX), this.halfWidths.delete(XX), this.labels.delete(XX))
      }
      anchorOf(XX) {
        const RX = XX.style.translate,
          CX = this.anchors.get(XX);
        if (CX && CX.translate === RX && CX.innerWidth === this.innerWidth && CX.innerHeight === this.innerHeight) return CX;
        const fX = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(RX);
        if (!fX) return null;
        const aX = {
          translate: RX,
          x: parseFloat(fX[1]) / 100 * this.innerWidth,
          y: parseFloat(fX[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(XX, aX), aX
      }
    }
    const tb = "Baf2ArrowText";

    function rb(XX, RX) {
      const CX = XX.rows.find((XX => XX.current));
      return FX(XX.tutorial) && null !== CX && void 0 !== CX && CX.item && Da(CX) && BX(CX.item).includes(RX) ? CX.item : null
    }
    const XQ = new class {
      constructor(XX) {
        this.select = XX, this.picks = new Map
      }
      open(XX, RX, CX) {
        const fX = rb(RX, XX);
        null !== fX && this.UP(XX, fX, CX)
      }
      follow(XX, RX) {
        if (oX())
          for (const [CX, {
              item: fX,
              had: aX
            }] of this.picks) {
            const nX = rb(XX, CX);
            nX !== fX && (null !== nX && RX(fX) > aX ? this.UP(CX, nX, RX) : this.picks.delete(CX))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      UP(XX, RX, CX) {
        this.picks.set(XX, {
          item: RX,
          had: CX(RX)
        }), this.select(XX, RX)
      }
    }(xa.o);

    function RQ(XX) {
      return RX => {
        let CX = 0;
        for (const fX of XX.getInventoryItems())(null === fX || void 0 === fX ? void 0 : fX.name) === RX && (CX += null === fX.amount ? 1 : Math.max(fX.amount, 0));
        return CX
      }
    }

    function CQ(XX, RX, CX, fX) {
      XX.getClientOption(RX, "canCraft") && "inventory" !== Ta.d.get("openInGameMenuName") && (XQ.open(CX, fX.get(), RQ(XX)), Fa.j.ed("toggleMenu", `inventory|${CX}`))
    }
    let fQ = null,
      aQ = !1;

    function nQ(XX) {
      const RX = (0, un.e)();
      XX === fQ && RX === aQ || (fQ = XX, aQ = RX, (0, xa.r)(function(XX, RX) {
        const CX = new Map;
        for (let fX = XX + 1; fX <= aX.length; fX++) {
          const aX = Yn(fX, XX, RX);
          if (aX)
            for (const RX of bX(fX).unlocks) CX.set(RX, {
              ...aX,
              stepsAway: fX - XX
            })
        }
        return CX
      }(XX, RX)))
    }

    function AQ() {
      return (0, xa.u)(qn(Object.keys(pX), yn)), () => {
        (0, xa.u)([])
      }
    }

    function oQ(XX, RX, CX) {
      var fX, aX;
      const nX = XX.getTargetedBlock();
      if (!nX || ! function(XX, RX, CX) {
          if ("Chest" !== RX) return !1;
          const fX = XX.split("|")[0];
          if (!LC(fX) || 0 === xR[fX].outputSlots.length) return !1;
          const aX = We(XX);
          return CX[0] === aX[0] && CX[1] === aX[1] && CX[2] === aX[2]
        }(CX, null === (fX = XX.ACX(RX)) || void 0 === fX ? void 0 : fX.name, nX.normal)) return !1;
      const [AX, oX, iX] = nX.Ze, LX = XX.getBlockId(AX, oX, iX);
      return 0 === LX || !0 === (null === (aX = MX.k[LX]) || void 0 === aX ? void 0 : aX.canBePlacedOver)
    }
    var iQ = CX(37839);
    const LQ = new Set(NC.e);
    class cQ {
      constructor(XX) {
        this.toasts = XX, this.lastAt = -1 / 0
      }
      onAltAction(XX, RX, CX) {
        const fX = XX.getTargetedBlock();
        if (!fX || function(XX) {
            const RX = XX.split("|")[0];
            return LC(RX) || null !== Zf(RX) || ZX(RX) || NC.e.includes(RX)
          }(CX) && !LQ.has(CX.split("|")[0])) return;
        const aX = XX.ACX(RX);
        if (!aX || !LQ.has(aX.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const nX = aX.typeObj.id,
          [AX, oX, iX] = fX.Ze,
          LX = XX.getBlockId(AX, oX, iX),
          cX = MX.k[LX];
        (0 === LX || null !== cX && void 0 !== cX && cX.DP || null !== cX && void 0 !== cX && cX.canBePlacedOver) && XX.isSolidToPlayerBlockId(nX) && XX.canModifyBlockAt(AX, oX, iX) && XX.pRX(AX, oX, iX, nX) && !XX.pRX(AX, oX, iX, nX, RX) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, xX.He)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, xX.T.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class dQ {
      constructor(XX) {
        this.show = XX, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(XX, RX, CX) {
        var fX;
        if (!RX) return this.started = null, void this.gatedThisHold.clear();
        if (!XX) return void(this.started = null);
        const aX = `${XX.x},${XX.y},${XX.z},${XX.ii}`;
        if (aX === this.started) return;
        this.started = aX;
        const nX = mf(XX.y) ? Ab(XX.block, XX.ii, XX.level) : null;
        if (null === nX || this.gatedThisHold.has(aX)) return;
        this.gatedThisHold.add(aX);
        const AX = XX.block.split("|")[0];
        CX - (null !== (fX = this.hintedAt.get(AX)) && void 0 !== fX ? fX : -1 / 0) < 5e3 || (this.hintedAt.set(AX, CX), this.show({
          baf2ToastText: ob(nX, XX.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var hQ = CX(34);

    function PQ(XX, RX) {
      const CX = [...XX.baf2CoreBankPaused];
      for (const [aX] of XX.baf2CoreBanked) CX.push(aX);
      for (const AX of aX) {
        for (const {
            item: XX
          }
          of AX.cost) CX.push(XX);
        for (const XX of AX.newDeposits) CX.push(XX.block);
        for (const XX of AX.unlocks) CX.push(XX, VX(XX));
        AX.reward && CX.push(AX.reward);
        for (const {
            item: XX
          }
          of null !== (fX = null === (nX = AX.charge) || void 0 === nX ? void 0 : nX.items) && void 0 !== fX ? fX : []) {
          var fX, nX;
          CX.push(XX)
        }
      }
      return {
        message: XX,
        itemNames: RX([...new Set(CX)])
      }
    }
    const GQ = "baf2MultiblockGuide";
    const NQ = new Map;
    const eQ = function(XX, RX, CX, aX) {
      let {
        localPlayerId: nX
      } = aX;
      const AX = new Go,
        oX = new oP,
        LX = new GP,
        cX = new hP(LX),
        dX = (XX, RX) => {
          RX ? cX.observe(XX) : cX.unobserve(XX)
        },
        hX = new dP,
        PX = new eP(dX),
        GX = XX => PX.covers(XX),
        NX = new kP;
      let eX;
      const bX = new kA((XX => {
          eX.sendCommand(XX)
        })),
        QX = () => {
          bX.send("baf2questbook")
        },
        TX = XX => function(XX, RX, CX) {
          const fX = {};
          for (const aX of CX) {
            let CX = NQ.get(aX);
            void 0 === CX && (CX = XX.getItemStat(RX, aX, "displayName"), NQ.set(aX, CX)), fX[aX] = CX
          }
          return fX
        }(eX, nX, XX),
        uX = new va(QX),
        jX = new sP((() => Ta.d.get("loadingOverlayVisible"))),
        SX = new Jc(bX, uX, jX),
        zX = new rP,
        WX = new cQ(jX),
        JX = new dQ((XX => {
          jX.show(XX, XX.baf2ToastMs)
        })),
        pX = new iG(dX),
        BX = new xe(pX),
        VX = new jA,
        UX = new fb,
        FX = new rA,
        kX = new NG({
          read: () => !1 !== hQ.k.getItem(GQ),
          write: XX => {
            hQ.k.setItem(GQ, XX)
          }
        }),
        mX = new YG(kX),
        vX = new wG(kX),
        KX = new PN(kX, (XX => function(XX, RX) {
          const CX = to(RX.w, RX.h, RX.d),
            fX = new Uint8Array(CX);
          for (let aX = 0; aX < CX; aX++) {
            const CX = mG(XX, tC(RX, Cf(RX, aX)));
            fX[aX] = null === CX ? 0 : so(CX)
          }
          return fX
        }(eX, XX)), aN(bX)),
        qX = new GN(kX, aN(bX)),
        lX = new dN,
        IX = (XX, RX) => {
          let [CX, fX, aX] = XX;
          lX.answered(RX) || jX.show({
            baf2ToastText: [(0, xX.He)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: CX,
                h: fX,
                d: aX
              }
            }, xX.T.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      KX.onSizeNotTaken(IX), qX.onSizeNotTaken(IX);
      const wX = new QN,
        HX = new tN(kX),
        OX = new Xe,
        gX = new de(OX),
        EX = new Se,
        rX = new ye,
        XR = new we(rX),
        RR = new Cb(rX),
        CR = rX.lookSource(),
        fR = new bb({
          handles: XX => CR.handles(XX) || XX === yX,
          line: (XX, RX) => XX === yX ? function(XX, RX, CX) {
            var fX;
            const aX = DX(null === (fX = RX.at(CX)) || void 0 === fX ? void 0 : fX.item);
            return null === aX ? {
              key: `${Gb}lookFarmEmpty`
            } : {
              key: XX.blockIdToBlockName(XX.getBlockId(CX[0], CX[1], CX[2])).endsWith("|Running") ? `${Gb}lookFarmRunning` : `${Gb}lookFarmWaiting`,
              keys: {
                mob: YX(aX)
              }
            }
          }(eX, pX, RX) : CR.line(XX, RX),
          version: () => CR.version() + pX.version()
        }, (XX => sG(kX.all(), XX, (XX => mG(eX, XX)))), (() => uX.get().tier)),
        aR = new kN,
        nR = new Mb,
        AR = new mb,
        oR = mb.blade(),
        iR = new wb,
        LR = new CG,
        cR = new Eb,
        hR = new lb,
        PR = new qb;
      let GR = -1 / 0,
        NR = 0,
        eR = -1 / 0,
        bR = -1 / 0;
      const QR = () => {
          bX.send("baf2islandsclose"), bR = Date.now()
        },
        TR = [];

      function uR(XX) {
        var RX, CX, fX, aX, nX, AX, iX;
        "core" === (null === (RX = oX.get()) || void 0 === RX ? void 0 : RX.kind) && "core" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && bX.send("baf2coreclose"), "power" === (null === (CX = oX.get()) || void 0 === CX ? void 0 : CX.kind) && "power" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && bX.send("baf2powerclose"), "water" === (null === (fX = oX.get()) || void 0 === fX ? void 0 : fX.kind) && "water" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && bX.send(tX.o), "terminal" === (null === (aX = oX.get()) || void 0 === aX ? void 0 : aX.kind) && "terminal" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && bX.send("baf2terminalclose"), "islands" === (null === (nX = oX.get()) || void 0 === nX ? void 0 : nX.kind) && "islands" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && QR();
        const LX = rX.getStatus();
        "collider" === (null === (AX = oX.get()) || void 0 === AX ? void 0 : AX.kind) && "collider" !== (null === XX || void 0 === XX ? void 0 : XX.kind) && LX && bX.send(mi(LX, "close"));
        const cX = XX => "reactor" === XX || "battery" === XX;
        if (cX(null === (iX = oX.get()) || void 0 === iX ? void 0 : iX.kind) && !cX(null === XX || void 0 === XX ? void 0 : XX.kind)) {
          var dX, hX, PX;
          const XX = "reactor" === (null === (dX = oX.get()) || void 0 === dX ? void 0 : dX.kind) ? null === (hX = KX.get()) || void 0 === hX ? void 0 : hX.status.baf2RxAt : null === (PX = qX.get()) || void 0 === PX ? void 0 : PX.status.baf2BatAt;
          XX && bX.send(dR(XX, "close"))
        }
        "quests" === (null === XX || void 0 === XX ? void 0 : XX.kind) && QX(), oX.set(XX), null === XX && zX.release()
      }

      function jR() {
        (0, Qa.h)(), uR(null)
      }
      let SR = new Set,
        zR = !1;
      const WR = {
        onCreate: XX => {
          eX = XX, eX.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const RX of pR) {
            const XX = xR[RX].inputSlots ? Vo(AX) : Jo(RX, AX, VX, bX);
            TR.push((0, ea.f)(RX, XX))
          }
          TR.push((0, Qa.J)((0, fX.createElement)(fX.Fragment, null, (0, fX.createElement)(TP, {
            controller: PX
          }), (0, fX.createElement)(dG, {
            store: pX
          }), (0, fX.createElement)(Tb, {
            store: fR
          }), (0, fX.createElement)(wP, {
            store: uX
          }), (0, fX.createElement)(EP, {
            store: jX
          }), (0, fX.createElement)(XG, {
            store: zX
          }), (0, fX.createElement)(aG, {
            store: LR
          }), (0, fX.createElement)(bN, {
            store: wX
          }), (0, fX.createElement)(Re, {
            store: OX
          })), {
            content: (0, fX.createElement)(iP, {
              commands: bX,
              store: oX,
              power: VX,
              water: FX,
              reactor: KX,
              battery: qX,
              collider: rX,
              terminal: UX,
              quests: uX,
              tutorial: SX,
              close: Qa.i,
              leave: () => {
                zX.dropHeld(), (0, Qa.h)()
              },
              askIslands: () => {
                bR = -1 / 0, GR = Date.now(), NR = bX.send(sX)
              },
              openSocial: () => {
                (0, Qa.h)(), Ta.d.set({
                  openEverythingMenuName: dC.p.SOCIAL
                })
              },
              showCore: XX => {
                uR({
                  kind: "core",
                  core: XX
                }), bX.send("baf2corereopen")
              }
            }),
            onClose: () => {
              uR(null)
            }
          })), TR.push((0, ba.y)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              uR({
                kind: "quests"
              }), (0, Qa.x)()
            }
          })), TR.push(function(XX, RX) {
            let CX = null,
              fX = () => {};
            const aX = RX => {
              var aX;
              let {
                tutorial: nX,
                tutorialKnown: AX
              } = RX;
              (null === (aX = CX) || void 0 === aX ? void 0 : aX.tutorial) === nX && CX.tutorialKnown === AX || (CX = {
                tutorial: nX,
                tutorialKnown: AX
              }, fX = (0, ba.y)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Wc[nX],
                icon: {
                  kind: "icon",
                  name: zc[nX]
                },
                iconOnly: !0,
                disabled: !AX,
                className: "Baf2TutorialButton",
                onClick: () => {
                  XX.next()
                }
              }))
            };
            aX(RX.get());
            const nX = Fa.j.subscribe(ya, aX);
            return () => {
              Fa.j.unsubscribe(nX), fX()
            }
          }(SX, uX)), zR = !1, TR.push((0, un.j)((() => {
            null !== fQ && nQ(fQ)
          }))), TR.push(AQ()), TR.push(function() {
            const XX = Fa.j.subscribe(ya, ta),
              RX = () => {
                if (Ea) {
                  const XX = Ea;
                  Ea = null, (0, xa.t)(XX)
                }
              },
              CX = Fa.j.subscribe("toggleMenu", (XX => {
                "inventory" === (null === XX || void 0 === XX ? void 0 : XX.split("|")[0]) && RX()
              })),
              fX = Fa.j.subscribe("appManagerUpdated|openInGameMenuName", (XX => {
                "inventory" === XX && RX()
              }));
            return () => {
              Fa.j.unsubscribe(XX), Fa.j.unsubscribe(CX), Fa.j.unsubscribe(fX)
            }
          }()), TR.push(function(XX) {
            const RX = RQ(XX),
              CX = Fa.j.subscribe(ya, (XX => {
                XQ.follow(XX, RX)
              }));
            return () => {
              Fa.j.unsubscribe(CX), XQ.clear()
            }
          }(eX)), TR.push(function() {
            const XX = document.documentElement,
              RX = (0, vP.e)(".InvenBodyRight", [], (() => {
                const RX = document.querySelector(".InvenBodyRight");
                RX && XX.style.setProperty("--baf2-backpack-width", `${RX.offsetWidth}px`)
              }));
            return () => {
              RX(), XX.style.removeProperty("--baf2-backpack-width")
            }
          }()), TR.push(function() {
            const XX = document.documentElement;
            return XX.classList.add(tb), () => {
              XX.classList.remove(tb)
            }
          }()), TR.push((() => {
            cX.dispose(), LX.dispose()
          })), NX.start(eX), TR.push((() => {
            NX.dispose(), iR.dispose(), BX.dispose()
          }))
        },
        onClose: () => {
          (0, xa.t)([]), Ea = null, ga = new Set, fQ = null, (0, xa.r)(new Map), NQ.clear();
          for (const XX of TR) XX();
          uX.dispose(), fR.dispose(), jX.dispose(), zX.dispose(), aR.dispose(), nR.dispose(eX), mX.dispose(eX), vX.dispose(eX), HX.dispose(eX), gX.dispose(eX), OX.dispose(), EX.dispose(), kX.dispose(), KX.dispose(), qX.dispose(), wX.dispose(), AR.dispose(), oR.dispose(), LR.dispose(), XR.dispose(eX), RR.dispose(eX), rX.dispose(), cR.dispose(), bX.clear()
        },
        onAfterRender: (XX, RX) => {
          var CX, fX, aX;
          try {
            NX.onAfterRender(RX)
          } catch (LX) {
            console.error("Error drawing BAF2 belt items", LX)
          }
          try {
            iR.onAfterRender(eX, nX)
          } catch (LX) {
            console.error("Error drawing BAF2 jet flames", LX)
          }
          zR || (zR = !0, bX.send("baf2clientready"));
          const AX = eX.getPositionView(nX);
          PX.onAfterRender(RX, AX, hX), pX.onAfterRender(RX, AX, hX, GX), cX.run(hX), aR.onAfterRender(eX, AX), nR.onAfterRender(eX, AX), BX.onAfterRender(eX, AX), mX.onAfterRender(eX, AX), vX.onAfterRender(eX, nX, AX), HX.onAfterRender(eX, nX, AX), gX.onAfterRender(eX, nX), EX.onAfterRender(eX, AX), uX.onPlayerY(AX[1]), XR.onAfterRender(eX), RR.onAfterRender(eX, nX, AX);
          const iX = eX.getTargetedBlock();
          fR.onAfterRender(eX, nX, null !== (CX = null === iX || void 0 === iX ? void 0 : iX.R7) && void 0 !== CX ? CX : 0, null !== (fX = null === iX || void 0 === iX ? void 0 : iX.position) && void 0 !== fX ? fX : null), cR.onAfterRender(eX, RX), JX.onMining(function(XX, RX) {
            var CX, fX;
            const aX = XX.getMiningBlock();
            if (!aX) return null;
            const nX = (0, MX.g)(XX.getBlockId(aX[0], aX[1], aX[2])),
              AX = null !== (CX = null === (fX = XX.ACX(RX)) || void 0 === fX ? void 0 : fX.name) && void 0 !== CX ? CX : null,
              oX = XX.getItemStat(RX, nX.split("|")[0], "harvestLevel");
            return {
              block: nX,
              x: aX[0],
              y: aX[1],
              z: aX[2],
              ii: AX,
              level: oX
            }
          }(eX, nX), eX.isMining(), performance.now()), "dropMap" === (null === (aX = oX.get()) || void 0 === aX ? void 0 : aX.kind) && mf(AX[1]) && jR()
        },
        onPlayerChangeBlock: (XX, RX, CX, fX, aX, AX) => {
          XX === nX && function(XX, RX, CX, fX, aX, nX, AX) {
            const oX = Kb(nX, AX, XX.isPlayerCrouching(RX));
            if (null === oX) return;
            if (XX.jU(CX, fX, aX, oX), !XX.getClientOption(RX, "canPickUpItems")) return;
            const iX = AC[oX.split("|")[0]];
            var LX, cX, dX;
            void 0 !== iX && (LX = XX.getInventoryItems(), cX = iX, dX = eG.d.maxItemStackSize, XX.getInventoryFreeSlotCount(RX) > 0 || LX.some((XX => null !== XX && XX.name === cX && null !== XX.amount && XX.amount < dX))) && XX.playSound(RX, (0, iQ.f)("pickUp"), .5, 1)
          }(eX, XX, RX, CX, fX, aX, AX)
        },
        onPlayerAltAction: (XX, RX, CX, fX, aX) => {
          var AX, oX;
          if (!eX.getClientOption(nX, "canPickUpItems")) return;
          const iX = null !== (AX = null === (oX = eX.ACX(nX)) || void 0 === oX ? void 0 : oX.name) && void 0 !== AX ? AX : null,
            LX = function(XX, RX) {
              const CX = XX.split("|")[0];
              return ZX(CX) && RX !== oa && "Sky Pack" !== RX ? CX : null
            }(aX, iX);
          if (null !== LX) return void(hR.tap(LX, performance.now()) && CQ(eX, nX, LX, uX));
          if (!lf(iX)) return;
          const cX = PR.isNewPress(performance.now()),
            dX = function(XX, RX, CX) {
              return !lf(RX) || CX ? null : Ef(XX)
            }(aX, iX, eX.isPlayerCrouching(nX));
          null !== dX && cX && eX.jU(RX, CX, fX, dX)
        },
        onPlayerAttemptAltAction: (XX, RX, CX, fX, aX) => {
          if (function(XX, RX, CX, fX, aX) {
              "Workbench" === fX.split("|")[0] && XX.getClientOption(CX, "canCraft") && (XQ.open("Workbench", aX.get(), RQ(XX)), RX.send("baf2station Workbench"))
            }(eX, bX, nX, aX, uX), oQ(eX, nX, aX)) return "preventAction";
          WX.onAltAction(eX, nX, aX)
        },
        onReceivedMessageFromServer: (XX, RX) => {
          if ("baf2MachineStatus" === XX) {
            var CX, fX, aX, LX, cX, dX, hX, GX, QX, SX, WX, ZX, JX, BX, MX, xX;
            const XX = RX,
              nX = XX.baf2MachineTaught;
            AX.set(XX.baf2MachinePos, {
              status: XX.baf2MachineStatus,
              power: null !== (CX = XX.baf2MachinePower) && void 0 !== CX ? CX : null,
              opLeftMs: null !== (fX = XX.baf2MachineOpLeftMs) && void 0 !== fX ? fX : null,
              dug: XX.baf2MachineYield ? {
                item: XX.baf2MachineYield,
                name: TX([XX.baf2MachineYield])[XX.baf2MachineYield]
              } : null,
              powerCap: null !== (aX = XX.baf2MachinePowerCap) && void 0 !== aX ? aX : null,
              powerRates: null !== (LX = XX.baf2MachinePowerRates) && void 0 !== LX ? LX : null,
              coupled: !0 === XX.baf2MachineCoupled,
              couplerLevel: null !== (cX = XX.baf2MachineCoupler) && void 0 !== cX ? cX : 1,
              taught: nX,
              taughtName: nX ? TX([nX])[nX] : null,
              tier: null !== (dX = XX.baf2MachineTier) && void 0 !== dX ? dX : null,
              input: null !== (hX = XX.baf2MachineInput) && void 0 !== hX ? hX : null,
              inertCoupler: null !== (GX = XX.baf2MachineInertCoupler) && void 0 !== GX ? GX : null,
              inputShort: null !== (QX = XX.baf2MachineInputShort) && void 0 !== QX ? QX : null,
              field: null !== (SX = XX.baf2MachineField) && void 0 !== SX ? SX : null,
              noSeeds: !0 === XX.baf2MachineNoSeeds,
              fuelFed: !0 === XX.baf2MachineFuelFed,
              fuelFeeds: !0 === XX.baf2MachineFuelFeeds,
              coreFull: !0 === XX.baf2MachineCoreFull,
              waterUnpowered: !0 === XX.baf2MachineWaterUnpowered,
              powerShort: !0 === XX.baf2MachinePowerShort,
              powerWait: !0 === XX.baf2MachinePowerWait,
              reactorPowered: !0 === XX.baf2MachineReactorPowered,
              fuelLeftMs: null !== (WX = XX.baf2MachineFuelLeftMs) && void 0 !== WX ? WX : null,
              burning: null !== (ZX = XX.baf2MachineBurning) && void 0 !== ZX ? ZX : null,
              fuelKeep: null !== (JX = XX.baf2MachineFuelKeep) && void 0 !== JX ? JX : null,
              water: null !== (BX = XX.baf2MachineWater) && void 0 !== BX ? BX : null,
              farm: null !== (MX = XX.baf2MachineFarm) && void 0 !== MX ? MX : null,
              cryo: null !== (xX = XX.baf2MachineCryo) && void 0 !== xX ? xX : null
            })
          } else if ("baf2StationOpen" === XX) {
            const XX = RX.baf2Station;
            hR.consumeServerOpen(XX, performance.now()) || CQ(eX, nX, XX, uX)
          } else if ("baf2Power" === XX) {
            const XX = RX;
            VX.set(XX), XX.baf2PowerOpen && (uR({
              kind: "power"
            }), (0, Qa.x)())
          } else if (XX === tX.v) {
            const XX = RX;
            FX.set(XX), XX.baf2WaterOpen && (uR({
              kind: "water"
            }), (0, Qa.x)())
          } else if ("baf2RxPlans" === XX) {
            var yX, mX, vX;
            const XX = RX;
            kX.dW(XX);
            const CX = new Set(XX.baf2RxPlanList.map((XX => {
              let [RX, CX, fX] = XX;
              return `${RX},${CX},${fX}`
            })));
            wX.retain(CX);
            const fX = null === (yX = oX.get()) || void 0 === yX ? void 0 : yX.kind,
              aX = "reactor" === fX ? null === (mX = KX.get()) || void 0 === mX ? void 0 : mX.status.baf2RxAt : "battery" === fX ? null === (vX = qX.get()) || void 0 === vX ? void 0 : vX.status.baf2BatAt : void 0;
            aX && SR.has(aX.join(",")) && !CX.has(aX.join(",")) && jR(), SR = CX
          } else if ("baf2RxStatus" === XX) {
            const XX = RX;
            KX.set(XX), XX.baf2RxOpen && (uR({
              kind: "reactor"
            }), (0, Qa.x)())
          } else if ("baf2BatStatus" === XX) {
            const XX = RX;
            qX.set(XX), XX.baf2BatOpen && (uR({
              kind: "battery"
            }), (0, Qa.x)())
          } else if ("baf2RxAlarm" === XX) wX.dW(RX);
          else if ("baf2Bomb" === XX) OX.dW(RX, eX.getPositionView(nX));
          else if ("baf2Fallout" === XX) EX.dW(RX);
          else if ("baf2ColBeams" === XX) rX.onBeams(RX);
          else if ("baf2ColStatus" === XX) {
            const XX = RX;
            var YX, DX;
            if (rX.onStatus(XX), XX.baf2ColOpen) rX.onOpen(null !== (YX = null === (DX = eX.ACX(nX)) || void 0 === DX ? void 0 : DX.name) && void 0 !== YX ? YX : null), uR({
              kind: "collider"
            }), (0, Qa.x)()
          } else if ("baf2Terminal" === XX) {
            const XX = RX;
            var IX;
            if (UX.apply(XX)) XX.baf2TermReset && (uR({
              kind: "terminal"
            }), (0, Qa.x)());
            else "terminal" === (null === (IX = oX.get()) || void 0 === IX ? void 0 : IX.kind) && (oX.set(null), (0, Qa.h)())
          } else if ("baf2Core" === XX) {
            var HX;
            const XX = RX;
            if (iX(!0 === XX.baf2CoreNuclear), function(XX, RX) {
                return "core" === (null === XX || void 0 === XX ? void 0 : XX.kind) && RX.baf2CoreTier > XX.core.message.baf2CoreTier
              }(oX.get(), XX)) return void(0, Qa.h)();
            if (XX.baf2CoreRefresh && "core" !== (null === (HX = oX.get()) || void 0 === HX ? void 0 : HX.kind)) return;
            uR({
              kind: "core",
              core: PQ(XX, TX)
            }), XX.baf2CoreRefresh || (0, Qa.x)()
          } else if ("baf2WrenchUndo" === XX) {
            const {
              baf2WrenchPos: XX,
              baf2WrenchBlock: CX
            } = RX;
            eX.jU(XX[0], XX[1], XX[2], CX)
          } else if ("baf2Toast" === XX) {
            const XX = RX;
            lX.heard(performance.now(), XX.baf2ToastMs), jX.show(XX)
          } else if ("baf2Area" === XX) zX.arrive(RX, null !== oX.get());
          else if ("baf2Quest" === XX) {
            const XX = RX;
            iX(!0 === XX.baf2QuestNuclear), uX.set(XX, function(XX, RX) {
              var CX, fX, aX, nX, AX;
              const oX = [];
              for (const [, , cX, , , , , , dX, hX] of XX.baf2QuestSteps) null !== cX && oX.push(cX), oX.push(...null !== dX && void 0 !== dX ? dX : [], ...null !== hX && void 0 !== hX ? hX : []);
              XX.baf2QuestReward && oX.push(XX.baf2QuestReward);
              const iX = null === (CX = XX.baf2QuestSide) || void 0 === CX ? void 0 : CX[2][2];
              iX && oX.push(iX), oX.push(...null !== (fX = null === (aX = XX.baf2QuestSide) || void 0 === aX ? void 0 : aX[2][8]) && void 0 !== fX ? fX : [], ...null !== (nX = null === (AX = XX.baf2QuestSide) || void 0 === AX ? void 0 : AX[2][9]) && void 0 !== nX ? nX : []);
              for (const [cX] of null !== (LX = XX.baf2QuestAlso) && void 0 !== LX ? LX : []) {
                var LX;
                oX.push(cX)
              }
              return RX(oX)
            }(XX, TX)), nQ(XX.baf2QuestTier)
          } else if ("baf2Route" === XX) ! function(XX, RX) {
            let {
              baf2RouteCells: CX,
              baf2RouteInto: fX
            } = RX;
            0 !== CX.length && fX ? XX.setRouteChevrons({
              cells: CX.map(((XX, RX) => {
                const [aX, , nX] = function(XX, RX, CX) {
                  const fX = CX + 1 < XX.length ? XX[CX + 1] : RX;
                  return [fX[0] - XX[CX][0], 0, fX[2] - XX[CX][2]]
                }(CX, fX, RX);
                return {
                  pos: XX,
                  way: [aX, nX]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : XX.setRouteChevrons(null)
          }(eX, RX);
          else if ("baf2QuestBook" === XX) uX.setBook(RX);
          else if ("baf2Stalls" === XX) PX.set(RX.baf2StallCells);
          else if (XX === NC.q) NX.onMoves(RX);
          else if (XX === NC.k) NX.onLines(RX);
          else if ("baf2Labels" === XX) pX.dW(RX);
          else if ("baf2DropMap" === XX) uR({
            kind: "dropMap",
            dropMap: RX
          }), (0, Qa.x)();
          else if ("baf2Islands" === XX) {
            var gX, XR;
            const XX = RX;
            if (bX.syncIslandEdits(XX.baf2IslandsAnswered), !XX.baf2IslandsOpen && "islands" !== (null === (gX = oX.get()) || void 0 === gX ? void 0 : gX.kind)) return;
            if (XX.baf2IslandsOpen) {
              var RR, CR;
              const RX = Ta.d.get("openEverythingMenuName"),
                CX = bX.sent() >= NR,
                fX = "other" !== (PR = {
                  askedAtMs: GR,
                  askSent: CX,
                  reaskedAtMs: eR,
                  nowMs: Date.now(),
                  panel: null !== (RR = null === (CR = oX.get()) || void 0 === CR ? void 0 : CR.kind) && void 0 !== RR ? RR : null,
                  inGameMenu: Ta.d.get("openInGameMenuName"),
                  everythingMenu: null === RX ? null : RX === dC.p.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== XX.baf2IslandsFocusInvite
                }).everythingMenu && (!!PR.focusInvite || "islands" === PR.panel && "clientGame" === PR.inGameMenu || !(PR.nowMs - PR.reaskedAtMs < FL) && (PR.askSent && PR.nowMs - PR.askedAtMs < FL ? "core" === PR.panel && "clientGame" === PR.inGameMenu && null === PR.everythingMenu : "shop" === PR.everythingMenu || null === PR.inGameMenu));
              if (CX && (GR = -1 / 0), eR = -1 / 0, !fX) return void QR()
            }
            const CX = (aR = XX.baf2IslandsOpen, nR = "islands" === (null === (XR = oX.get()) || void 0 === XR ? void 0 : XR.kind), cR = bR, dR = Date.now(), aR && !nR && dR - cR < FL);
            uR({
              kind: "islands",
              islands: XX,
              arrivedAtMs: Date.now(),
              backToCore: xL(oX.get())
            }), CX && (bR = -1 / 0, eR = Date.now(), bX.send(sX)), XX.baf2IslandsOpen && ("clientGame" !== Ta.d.get("openInGameMenuName") && (0, ua.f)(), (0, Qa.x)())
          } else if ("baf2CoopTransfer" === XX) {
            var fR;
            const XX = RX;
            XX.baf2TransferOn ? (uR({
              kind: "transfer",
              transfer: XX,
              arrivedAtMs: Date.now()
            }), (0, Qa.x)()) : "transfer" === (null === (fR = oX.get()) || void 0 === fR ? void 0 : fR.kind) && (0, Qa.h)()
          } else "baf2IslandLeft" === XX ? (zX.dropHeld(), null !== oX.get() && jR(), "inventory" === Ta.d.get("openInGameMenuName") && (0, ua.f)()) : "baf2Arc" === XX ? AR.dW(eX, RX) : "baf2Blade" === XX ? oR.onBlade(eX, RX) : "baf2JetFlame" === XX ? iR.dW(eX, RX) : "baf2GearPower" === XX && LR.dW(RX);
          var aR, nR, cR, dR, PR
        }
      };
      return WR
    }
  },
  40007: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX
    });
    var fX = CX(395),
      aX = CX(35503),
      nX = CX(4511);

    function AX(XX) {
      const RX = (0, nX.e)(XX);
      return (0, fX.kc)(XX, void 0 === RX ? void 0 : (0, aX.displayNameOf)(RX))
    }

    function oX(XX, RX) {
      return XX(AX(RX))
    }
  },
  40047: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      const fX = new Set,
        aX = new ResizeObserver(CX),
        nX = () => {
          const RX = new Set(document.querySelectorAll(XX));
          let nX = !1;
          for (const XX of fX) RX.has(XX) || (aX.unobserve(XX), fX.delete(XX), nX = !0);
          for (const XX of RX) fX.has(XX) || (aX.observe(XX), AX.observe(XX, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), fX.add(XX));
          nX && CX()
        },
        AX = new MutationObserver((RX => {
          RX.some((XX => "attributes" === XX.type)) && CX(), RX.some((RX => function(XX, RX, CX) {
            if ("childList" !== XX.type) return !1;
            for (const fX of XX.addedNodes)
              if (fX instanceof Element && (fX.matches(RX) || fX.querySelector(RX))) return !0;
            for (const fX of XX.removedNodes)
              if (fX instanceof Element)
                for (const XX of CX)
                  if (fX.contains(XX)) return !0;
            return !1
          }(RX, XX, fX))) && nX()
        }));
      AX.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const oX of RX) aX.observe(oX);
      return window.addEventListener("resize", CX), nX(), CX(), () => {
        aX.disconnect(), AX.disconnect(), window.removeEventListener("resize", CX)
      }
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40029: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(40023);
    const aX = 5,
      nX = [0, 0, 0],
      AX = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function oX(XX, RX, CX, oX, iX, LX) {
      let [cX, dX, hX] = oX;
      const PX = (cX + .5 - CX[0]) ** 2 + (dX - CX[1]) ** 2 + (hX + .5 - CX[2]) ** 2;
      let GX = null;
      PX <= LX ** 2 && (nX[0] = cX + .5, nX[1] = dX + iX, nX[2] = hX + .5, GX = RX.projectWorldPosToViewport(nX));
      const NX = null !== GX && GX.x > -aX && GX.x < 100 + aX && GX.y > -aX && GX.y < 100 + aX;
      return (0, fX.f)(XX, !NX), NX ? (AX.x = GX.x, AX.y = GX.y, AX.distSq = PX, AX) : null
    }
  },
  40016: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => oX,
      j: () => AX
    });
    var fX = CX(3568);
    const aX = "(max-height: 420px), (max-width: 650px)";

    function nX() {
      return (0, fX.b)(aX)
    }

    function AX(XX) {
      return (0, fX.i)(aX, XX)
    }

    function oX() {
      return (0, fX.f)(aX)
    }
  },
  40023: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      f: () => nX
    });
    const fX = new WeakMap;

    function aX(XX) {
      let RX = fX.get(XX);
      return RX || (RX = {
        hidden: XX.hidden,
        x: NaN,
        y: NaN
      }, fX.set(XX, RX)), RX
    }

    function nX(XX, RX) {
      const CX = aX(XX);
      CX.hidden !== RX && (CX.hidden = RX, XX.hidden = RX)
    }

    function AX(XX, RX, CX) {
      const fX = aX(XX);
      fX.x === RX && fX.y === CX || (fX.x = RX, fX.y = CX, XX.style.translate = `${RX}vw ${CX}vh`)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);