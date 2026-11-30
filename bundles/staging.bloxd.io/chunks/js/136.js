/*! For license information please see u1vbvt.136.750b13cf.chunk.js.LICENSE.txt */
export const id = 136;
export const ids = [136];
export const modules = {
  7642: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Graph: () => JC,
      debug: () => Zl,
      default: () => Tl,
      graphlib: () => PC,
      layout: () => kl,
      util: () => Ul,
      version: () => PD
    });
    var oC = Object.defineProperty,
      aC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? oC(CC, DC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: lC
      }) : CC[DC] = lC)(CC, "symbol" != typeof DC ? DC + "" : DC, lC),
      PC = {};
    ((CC, DC) => {
      for (var lC in DC) oC(CC, lC, {
        get: DC[lC],
        enumerable: !0
      })
    })(PC, {
      Graph: () => JC,
      alg: () => iC
    });
    var AC = Object.defineProperty,
      KC = (CC, DC) => {
        for (var lC in DC) AC(CC, lC, {
          get: DC[lC],
          enumerable: !0
        })
      },
      LC = class {
        constructor(CC) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, CC && (this._isDirected = !("directed" in CC) || CC.directed, this._isMultigraph = "multigraph" in CC && CC.multigraph, this._isCompound = "compound" in CC && CC.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(CC) {
          return this._label = CC, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(CC) {
          return this._defaultNodeLabelFn = "function" != typeof CC ? () => CC : CC, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((CC => 0 === Object.keys(this._in[CC]).length))
        }
        sinks() {
          return this.nodes().filter((CC => 0 === Object.keys(this._out[CC]).length))
        }
        setNodes(CC, DC) {
          return CC.forEach((CC => {
            void 0 !== DC ? this.setNode(CC, DC) : this.setNode(CC)
          })), this
        }
        setNode(CC, DC) {
          return CC in this._nodes ? (arguments.length > 1 && (this._nodes[CC] = DC), this) : (this._nodes[CC] = arguments.length > 1 ? DC : this._defaultNodeLabelFn(CC), this._isCompound && (this._parent[CC] = "\0", this._children[CC] = {}, this._children["\0"][CC] = !0), this._in[CC] = {}, this._preds[CC] = {}, this._out[CC] = {}, this._sucs[CC] = {}, ++this._nodeCount, this)
        }
        node(CC) {
          return this._nodes[CC]
        }
        hasNode(CC) {
          return CC in this._nodes
        }
        removeNode(CC) {
          if (CC in this._nodes) {
            let DC = CC => this.removeEdge(this._edgeObjs[CC]);
            delete this._nodes[CC], this._isCompound && (this._removeFromParentsChildList(CC), delete this._parent[CC], this.children(CC).forEach((CC => {
              this.setParent(CC)
            })), delete this._children[CC]), Object.keys(this._in[CC]).forEach(DC), delete this._in[CC], delete this._preds[CC], Object.keys(this._out[CC]).forEach(DC), delete this._out[CC], delete this._sucs[CC], --this._nodeCount
          }
          return this
        }
        setParent(CC, DC) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === DC) DC = "\0";
          else {
            for (let lC = DC += ""; void 0 !== lC; lC = this.parent(lC))
              if (lC === CC) throw new Error("Setting " + DC + " as parent of " + CC + " would create a cycle");
            this.setNode(DC)
          }
          return this.setNode(CC), this._removeFromParentsChildList(CC), this._parent[CC] = DC, this._children[DC][CC] = !0, this
        }
        parent(CC) {
          if (this._isCompound) {
            let DC = this._parent[CC];
            if ("\0" !== DC) return DC
          }
        }
        children() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let DC = this._children[CC];
            if (DC) return Object.keys(DC)
          } else {
            if ("\0" === CC) return this.nodes();
            if (this.hasNode(CC)) return []
          }
          return []
        }
        predecessors(CC) {
          let DC = this._preds[CC];
          if (DC) return Object.keys(DC)
        }
        successors(CC) {
          let DC = this._sucs[CC];
          if (DC) return Object.keys(DC)
        }
        neighbors(CC) {
          let DC = this.predecessors(CC);
          if (DC) {
            let lC = new Set(DC),
              oC = this.successors(CC);
            if (oC)
              for (let CC of oC) lC.add(CC);
            return Array.from(lC.values())
          }
        }
        isLeaf(CC) {
          var DC;
          let lC;
          return lC = this.isDirected() ? this.successors(CC) : this.neighbors(CC), 0 === (null != (DC = null == lC ? void 0 : lC.length) ? DC : 0)
        }
        filterNodes(CC) {
          let DC = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          DC.setGraph(this.graph()), Object.entries(this._nodes).forEach((lC => {
            let [oC, aC] = lC;
            CC(oC) && DC.setNode(oC, aC)
          })), Object.values(this._edgeObjs).forEach((CC => {
            DC.hasNode(CC.v) && DC.hasNode(CC.w) && DC.setEdge(CC, this.edge(CC))
          }));
          let lC = {},
            oC = CC => {
              let aC = this.parent(CC);
              return !aC || DC.hasNode(aC) ? (lC[CC] = aC, aC) : aC in lC ? lC[aC] : oC(aC)
            };
          return this._isCompound && DC.nodes().forEach((CC => DC.setParent(CC, oC(CC)))), DC
        }
        setDefaultEdgeLabel(CC) {
          return this._defaultEdgeLabelFn = "function" != typeof CC ? () => CC : CC, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(CC, DC) {
          return CC.reduce(((CC, lC) => (void 0 !== DC ? this.setEdge(CC, lC, DC) : this.setEdge(CC, lC), lC))), this
        }
        setEdge(CC, DC, lC, oC) {
          let aC, PC, AC, KC, LC = !1;
          "object" == typeof CC && null !== CC && "v" in CC ? (aC = CC.v, PC = CC.w, AC = CC.name, 2 === arguments.length && (KC = DC, LC = !0)) : (aC = CC, PC = DC, AC = oC, arguments.length > 2 && (KC = lC, LC = !0)), aC = "" + aC, PC = "" + PC, void 0 !== AC && (AC = "" + AC);
          let bC = cC(this._isDirected, aC, PC, AC);
          if (bC in this._edgeLabels) return LC && (this._edgeLabels[bC] = KC), this;
          if (void 0 !== AC && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(aC), this.setNode(PC), this._edgeLabels[bC] = LC ? KC : this._defaultEdgeLabelFn(aC, PC, AC);
          let hC = function(CC, DC, lC, oC) {
            let aC = "" + DC,
              PC = "" + lC;
            if (!CC && aC > PC) {
              let CC = aC;
              aC = PC, PC = CC
            }
            let AC = {
              v: aC,
              w: PC
            };
            return oC && (AC.name = oC), AC
          }(this._isDirected, aC, PC, AC);
          return aC = hC.v, PC = hC.w, Object.freeze(hC), this._edgeObjs[bC] = hC, vC(this._preds[PC], aC), vC(this._sucs[aC], PC), this._in[PC][bC] = hC, this._out[aC][bC] = hC, this._edgeCount++, this
        }
        edge(CC, DC, lC) {
          let oC = 1 === arguments.length ? hC(this._isDirected, CC) : cC(this._isDirected, CC, DC, lC);
          return this._edgeLabels[oC]
        }
        edgeAsObj(CC, DC, lC) {
          let oC = 1 === arguments.length ? this.edge(CC) : this.edge(CC, DC, lC);
          return "object" != typeof oC || null === oC ? {
            label: oC
          } : oC
        }
        hasEdge(CC, DC, lC) {
          return (1 === arguments.length ? hC(this._isDirected, CC) : cC(this._isDirected, CC, DC, lC)) in this._edgeLabels
        }
        removeEdge(CC, DC, lC) {
          let oC = 1 === arguments.length ? hC(this._isDirected, CC) : cC(this._isDirected, CC, DC, lC),
            aC = this._edgeObjs[oC];
          if (aC) {
            let CC = aC.v,
              DC = aC.w;
            delete this._edgeLabels[oC], delete this._edgeObjs[oC], bC(this._preds[DC], CC), bC(this._sucs[CC], DC), delete this._in[DC][oC], delete this._out[CC][oC], this._edgeCount--
          }
          return this
        }
        inEdges(CC, DC) {
          return this.isDirected() ? this.filterEdges(this._in[CC], CC, DC) : this.nodeEdges(CC, DC)
        }
        outEdges(CC, DC) {
          return this.isDirected() ? this.filterEdges(this._out[CC], CC, DC) : this.nodeEdges(CC, DC)
        }
        nodeEdges(CC, DC) {
          if (CC in this._nodes) return this.filterEdges({
            ...this._in[CC],
            ...this._out[CC]
          }, CC, DC)
        }
        _removeFromParentsChildList(CC) {
          delete this._children[this._parent[CC]][CC]
        }
        filterEdges(CC, DC, lC) {
          if (!CC) return;
          let oC = Object.values(CC);
          return lC ? oC.filter((CC => CC.v === DC && CC.w === lC || CC.v === lC && CC.w === DC)) : oC
        }
      };

    function vC(CC, DC) {
      CC[DC] ? CC[DC]++ : CC[DC] = 1
    }

    function bC(CC, DC) {
      void 0 !== CC[DC] && !--CC[DC] && delete CC[DC]
    }

    function cC(CC, DC, lC, oC) {
      let aC = "" + DC,
        PC = "" + lC;
      if (!CC && aC > PC) {
        let CC = aC;
        aC = PC, PC = CC
      }
      return aC + "\x01" + PC + "\x01" + (void 0 === oC ? "\0" : oC)
    }

    function hC(CC, DC) {
      return cC(CC, DC.v, DC.w, DC.name)
    }

    function kC(CC) {
      let DC = {
          options: {
            directed: CC.isDirected(),
            multigraph: CC.isMultigraph(),
            compound: CC.isCompound()
          },
          nodes: QC(CC),
          edges: rC(CC)
        },
        lC = CC.graph();
      return void 0 !== lC && (DC.value = structuredClone(lC)), DC
    }

    function QC(CC) {
      return CC.nodes().map((DC => {
        let lC = CC.node(DC),
          oC = CC.parent(DC),
          aC = {
            v: DC
          };
        return void 0 !== lC && (aC.value = lC), void 0 !== oC && (aC.parent = oC), aC
      }))
    }

    function rC(CC) {
      return CC.edges().map((DC => {
        let lC = CC.edge(DC),
          oC = {
            v: DC.v,
            w: DC.w
          };
        return void 0 !== DC.name && (oC.name = DC.name), void 0 !== lC && (oC.value = lC), oC
      }))
    }

    function yC(CC) {
      let DC = new LC(CC.options);
      return void 0 !== CC.value && DC.setGraph(CC.value), CC.nodes.forEach((CC => {
        DC.setNode(CC.v, CC.value), CC.parent && DC.setParent(CC.v, CC.parent)
      })), CC.edges.forEach((CC => {
        DC.setEdge({
          v: CC.v,
          w: CC.w,
          name: CC.name
        }, CC.value)
      })), DC
    }
    KC({}, {
      read: () => yC,
      write: () => kC
    });
    var iC = {};
    KC(iC, {
      CycleException: () => ZC,
      bellmanFord: () => RC,
      components: () => EC,
      dijkstra: () => wC,
      dijkstraAll: () => uC,
      findCycles: () => SC,
      floydWarshall: () => sC,
      isAcyclic: () => TC,
      postorder: () => eC,
      preorder: () => qC,
      prim: () => tC,
      shortestPaths: () => FC,
      tarjan: () => jC,
      topsort: () => UC
    });
    var XC = () => 1;

    function RC(CC, DC, lC, oC) {
      return function(CC, DC, lC, oC) {
        let aC, PC = {},
          AC = 0,
          KC = CC.nodes(),
          LC = function(CC) {
            let DC = PC[CC.v],
              oC = PC[CC.w];
            if (!DC || !oC) return;
            let AC = lC(CC);
            DC.distance + AC < oC.distance && (PC[CC.w] = {
              distance: DC.distance + AC,
              predecessor: CC.v
            }, aC = !0)
          },
          vC = function() {
            KC.forEach((function(CC) {
              oC(CC).forEach((function(DC) {
                let lC = DC.v === CC ? DC.v : DC.w,
                  oC = lC === DC.v ? DC.w : DC.v;
                LC({
                  v: lC,
                  w: oC
                })
              }))
            }))
          };
        KC.forEach((function(CC) {
          let lC = CC === DC ? 0 : Number.POSITIVE_INFINITY;
          PC[CC] = {
            distance: lC,
            predecessor: ""
          }
        }));
        let bC = KC.length;
        for (let cC = 1; cC < bC && (aC = !1, AC++, vC(), aC); cC++);
        if (AC === bC - 1 && (aC = !1, vC(), aC)) throw new Error("The graph contains a negative weight cycle");
        return PC
      }(CC, String(DC), lC || XC, oC || function(DC) {
        var lC;
        return null != (lC = CC.outEdges(DC)) ? lC : []
      })
    }

    function EC(CC) {
      let DC, lC = {},
        oC = [];

      function aC(oC) {
        var PC, AC;
        oC in lC || (lC[oC] = !0, DC.push(oC), null == (PC = CC.successors(oC)) || PC.forEach(aC), null == (AC = CC.predecessors(oC)) || AC.forEach(aC))
      }
      return CC.nodes().forEach((function(CC) {
        DC = [], aC(CC), DC.length && oC.push(DC)
      })), oC
    }
    var xC = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((CC => CC.key))
        }
        has(CC) {
          return CC in this._keyIndices
        }
        priority(CC) {
          let DC = this._keyIndices[CC];
          if (void 0 !== DC) return this._arr[DC].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(CC, DC) {
          let lC = this._keyIndices,
            oC = String(CC);
          if (!(oC in lC)) {
            let CC = this._arr,
              aC = CC.length;
            return lC[oC] = aC, CC.push({
              key: oC,
              priority: DC
            }), this._decrease(aC), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let CC = this._arr.pop();
          return delete this._keyIndices[CC.key], this._heapify(0), CC.key
        }
        decrease(CC, DC) {
          let lC = this._keyIndices[CC];
          if (void 0 === lC) throw new Error(`Key not found: ${CC}`);
          let oC = this._arr[lC].priority;
          if (DC > oC) throw new Error(`New priority is greater than current priority. Key: ${CC} Old: ${oC} New: ${DC}`);
          this._arr[lC].priority = DC, this._decrease(lC)
        }
        _heapify(CC) {
          let DC = this._arr,
            lC = 2 * CC,
            oC = lC + 1,
            aC = CC;
          lC < DC.length && (aC = DC[lC].priority < DC[aC].priority ? lC : aC, oC < DC.length && (aC = DC[oC].priority < DC[aC].priority ? oC : aC), aC !== CC && (this._swap(CC, aC), this._heapify(aC)))
        }
        _decrease(CC) {
          let DC, lC = this._arr,
            oC = lC[CC].priority;
          for (; 0 !== CC && (DC = CC >> 1, !(lC[DC].priority < oC));) this._swap(CC, DC), CC = DC
        }
        _swap(CC, DC) {
          let lC = this._arr,
            oC = this._keyIndices,
            aC = lC[CC],
            PC = lC[DC];
          lC[CC] = PC, lC[DC] = aC, oC[PC.key] = CC, oC[aC.key] = DC
        }
      },
      nC = () => 1;

    function wC(CC, DC, lC, oC) {
      return function(CC, DC, lC, oC) {
        let aC, PC, AC = {},
          KC = new xC,
          LC = function(CC) {
            let DC = CC.v !== aC ? CC.v : CC.w,
              oC = AC[DC];
            if (!oC) return;
            let LC = lC(CC),
              vC = PC.distance + LC;
            if (LC < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + CC + " Weight: " + LC);
            vC < oC.distance && (oC.distance = vC, oC.predecessor = aC, KC.decrease(DC, vC))
          };
        for (CC.nodes().forEach((function(CC) {
            let lC = CC === DC ? 0 : Number.POSITIVE_INFINITY;
            AC[CC] = {
              distance: lC,
              predecessor: ""
            }, KC.add(CC, lC)
          })); KC.size() > 0;) {
          aC = KC.removeMin();
          let CC = AC[aC];
          if (!CC || CC.distance === Number.POSITIVE_INFINITY) break;
          PC = CC, oC(aC).forEach(LC)
        }
        return AC
      }(CC, String(DC), lC || nC, oC || function(DC) {
        var lC;
        return null != (lC = CC.outEdges(DC)) ? lC : []
      })
    }

    function uC(CC, DC, lC) {
      return CC.nodes().reduce((function(oC, aC) {
        return oC[aC] = wC(CC, aC, DC, lC), oC
      }), {})
    }

    function jC(CC) {
      let DC = 0,
        lC = [],
        oC = {},
        aC = [];

      function PC(AC) {
        var KC;
        let LC = oC[AC] = {
          onStack: !0,
          lowlink: DC,
          index: DC++
        };
        if (lC.push(AC), null == (KC = CC.successors(AC)) || KC.forEach((function(CC) {
            if (CC in oC) {
              let DC = oC[CC];
              null != DC && DC.onStack && (LC.lowlink = Math.min(LC.lowlink, DC.index))
            } else {
              PC(CC);
              let DC = oC[CC];
              DC && (LC.lowlink = Math.min(LC.lowlink, DC.lowlink))
            }
          })), LC.lowlink === LC.index) {
          let CC, DC = [];
          do {
            CC = lC.pop();
            let aC = oC[CC];
            aC && (aC.onStack = !1), DC.push(CC)
          } while (AC !== CC);
          aC.push(DC)
        }
      }
      return CC.nodes().forEach((function(CC) {
        CC in oC || PC(CC)
      })), aC
    }

    function SC(CC) {
      return jC(CC).filter((function(DC) {
        var lC;
        let oC = DC[0];
        return !!oC && (DC.length > 1 || 1 === DC.length && (null != (lC = CC.outEdges(oC, oC)) ? lC : []).length > 0)
      }))
    }
    var BC = () => 1;

    function sC(CC, DC, lC) {
      return function(CC, DC, lC) {
        let oC = {},
          aC = CC.nodes();
        return aC.forEach((function(CC) {
          let PC = {};
          oC[CC] = PC, PC[CC] = {
            distance: 0,
            predecessor: ""
          }, aC.forEach((function(DC) {
            CC !== DC && (PC[DC] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), lC(CC).forEach((function(lC) {
            let oC = lC.v === CC ? lC.w : lC.v,
              aC = DC(lC);
            PC[oC] = {
              distance: aC,
              predecessor: CC
            }
          }))
        })), aC.forEach((function(CC) {
          let DC = oC[CC];
          DC && aC.forEach((function(lC) {
            let PC = oC[lC];
            PC && aC.forEach((function(lC) {
              let oC = PC[CC],
                aC = DC[lC],
                AC = PC[lC];
              if (oC && aC && AC) {
                let CC = oC.distance + aC.distance;
                CC < AC.distance && (AC.distance = CC, AC.predecessor = aC.predecessor)
              }
            }))
          }))
        })), oC
      }(CC, DC || BC, lC || function(DC) {
        var lC;
        return null != (lC = CC.outEdges(DC)) ? lC : []
      })
    }
    var ZC = class extends Error {
      constructor(CC) {
        super(CC), this.name = "CycleException"
      }
    };

    function UC(CC) {
      let DC = {},
        lC = {},
        oC = [];
      if (CC.sinks().forEach((function aC(PC) {
          var AC;
          if (PC in lC) throw new ZC;
          PC in DC || (lC[PC] = !0, DC[PC] = !0, null == (AC = CC.predecessors(PC)) || AC.forEach(aC), delete lC[PC], oC.push(PC))
        })), Object.keys(DC).length !== CC.nodeCount()) throw new ZC;
      return oC
    }

    function TC(CC) {
      try {
        UC(CC)
      } catch (DC) {
        if (DC instanceof ZC) return !1;
        throw DC
      }
      return !0
    }

    function dC(CC, DC, lC, oC, aC) {
      Array.isArray(DC) || (DC = [DC]);
      let PC = DC => {
          var lC;
          return null != (lC = CC.isDirected() ? CC.successors(DC) : CC.neighbors(DC)) ? lC : []
        },
        AC = {};
      return DC.forEach((function(DC) {
        if (!CC.hasNode(DC)) throw new Error("Graph does not have node: " + DC);
        aC = MC(CC, DC, "post" === lC, AC, PC, oC, aC)
      })), aC
    }

    function MC(CC, DC, lC, oC, aC, PC, AC) {
      return DC in oC || (oC[DC] = !0, lC || (AC = PC(AC, DC)), aC(DC).forEach((function(DC) {
        AC = MC(CC, DC, lC, oC, aC, PC, AC)
      })), lC && (AC = PC(AC, DC))), AC
    }

    function IC(CC, DC, lC) {
      return dC(CC, DC, lC, (function(CC, DC) {
        return CC.push(DC), CC
      }), [])
    }

    function eC(CC, DC) {
      return IC(CC, DC, "post")
    }

    function qC(CC, DC) {
      return IC(CC, DC, "pre")
    }

    function tC(CC, DC) {
      var lC;
      let oC, aC = new LC,
        PC = {},
        AC = new xC;

      function KC(CC) {
        let lC = CC.v === oC ? CC.w : CC.v,
          aC = AC.priority(lC);
        if (void 0 !== aC) {
          let KC = DC(CC);
          KC < aC && (PC[lC] = oC, AC.decrease(lC, KC))
        }
      }
      if (0 === CC.nodeCount()) return aC;
      CC.nodes().forEach((function(CC) {
        AC.add(CC, Number.POSITIVE_INFINITY), aC.setNode(CC)
      }));
      let vC = CC.nodes()[0];
      void 0 !== vC && AC.decrease(vC, 0);
      let bC = !1;
      for (; AC.size() > 0;) {
        if (oC = AC.removeMin(), oC in PC) aC.setEdge(oC, PC[oC]);
        else {
          if (bC) throw new Error("Input graph is not connected: " + CC);
          bC = !0
        }
        null == (lC = CC.nodeEdges(oC)) || lC.forEach(KC)
      }
      return aC
    }

    function FC(CC, DC, lC, oC) {
      return function(CC, DC, lC, oC) {
        if (void 0 === lC) return wC(CC, DC, lC, oC);
        let aC = !1,
          PC = CC.nodes();
        for (let AC = 0; AC < PC.length; AC++) {
          let KC = PC[AC];
          if (void 0 === KC) continue;
          let LC = oC(KC);
          for (let CC = 0; CC < LC.length; CC++) {
            let DC = LC[CC];
            if (!DC) continue;
            let oC = DC.v === KC ? DC.v : DC.w;
            lC({
              v: oC,
              w: oC === DC.v ? DC.w : DC.v
            }) < 0 && (aC = !0)
          }
          if (aC) return RC(CC, DC, lC, oC)
        }
        return wC(CC, DC, lC, oC)
      }(CC, DC, lC, null != oC ? oC : DC => {
        var lC;
        return null != (lC = CC.outEdges(DC)) ? lC : []
      })
    }
    var JC = LC;

    function OC(CC, DC, lC, oC) {
      let aC = oC;
      for (; CC.hasNode(aC);) aC = pC(oC);
      return lC.dummy = DC, CC.setNode(aC, lC), aC
    }

    function VC(CC) {
      let DC = new JC({
        multigraph: CC.isMultigraph()
      }).setGraph(CC.graph());
      return CC.nodes().forEach((lC => {
        CC.children(lC).length || DC.setNode(lC, CC.node(lC))
      })), CC.edges().forEach((lC => {
        DC.setEdge(lC, CC.edge(lC))
      })), DC
    }

    function HC(CC, DC) {
      let lC, oC, aC = CC.x,
        PC = CC.y,
        AC = DC.x - aC,
        KC = DC.y - PC,
        LC = CC.width / 2,
        vC = CC.height / 2;
      if (!AC && !KC) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(KC) * LC > Math.abs(AC) * vC ? (KC < 0 && (vC = -vC), lC = vC * AC / KC, oC = vC) : (AC < 0 && (LC = -LC), lC = LC, oC = LC * KC / AC), {
        x: aC + lC,
        y: PC + oC
      }
    }

    function WC(CC) {
      let DC = CD(gC(CC) + 1).map((() => []));
      return CC.nodes().forEach((lC => {
        let oC = CC.node(lC),
          aC = oC.rank;
        void 0 !== aC && (DC[aC] || (DC[aC] = []), DC[aC][oC.order] = lC)
      })), DC
    }

    function mC(CC, DC, lC, oC) {
      let aC = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (aC.rank = lC, aC.order = oC), OC(CC, "border", aC, DC)
    }
    var fC = 65535;

    function GC(CC, DC) {
      if (DC.length > fC) {
        let lC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fC,
            lC = [];
          for (let oC = 0; oC < CC.length; oC += DC) {
            let aC = CC.slice(oC, oC + DC);
            lC.push(aC)
          }
          return lC
        }(DC);
        return CC(...lC.map((DC => CC(...DC))))
      }
      return CC(...DC)
    }

    function gC(CC) {
      let DC = CC.nodes().map((DC => {
        let lC = CC.node(DC).rank;
        return void 0 === lC ? Number.MIN_VALUE : lC
      }));
      return GC(Math.max, DC)
    }

    function zC(CC, DC) {
      let lC = Date.now();
      try {
        return DC()
      } finally {
        console.log(CC + " time: " + (Date.now() - lC) + "ms")
      }
    }

    function YC(CC, DC) {
      return DC()
    }
    var NC = 0;

    function pC(CC) {
      return CC + "" + ++NC
    }

    function CD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == DC && (DC = CC, CC = 0);
      let oC = CC => CC < DC;
      lC < 0 && (oC = CC => DC < CC);
      let aC = [];
      for (let PC = CC; oC(PC); PC += lC) aC.push(PC);
      return aC
    }

    function DD(CC, DC) {
      let lC = {};
      for (let oC of DC) void 0 !== CC[oC] && (lC[oC] = CC[oC]);
      return lC
    }

    function lD(CC, DC) {
      let lC;
      return lC = "string" == typeof DC ? CC => CC[DC] : DC, Object.entries(CC).reduce(((CC, DC) => {
        let [oC, aC] = DC;
        return CC[oC] = lC(aC, oC), CC
      }), {})
    }
    var oD = "\0";

    function aD(CC, DC, lC) {
      var oC, aC, PC, AC, KC, LC;
      if (!(CC && DC && lC && "edge" === DC.dummy && "edge" === lC.dummy && DC.edgeObj && lC.edgeObj && CC[DC.edgeObj.v] && CC[lC.edgeObj.v] && CC[DC.edgeObj.w] && CC[lC.edgeObj.w])) return 0;
      let vC = !0;
      DC.edgeObj.w === lC.edgeObj.w && (vC = !1);
      let bC = vC ? null != (aC = null == (oC = CC[DC.edgeObj.v]) ? void 0 : oC.rank) ? aC : NaN : null != (AC = null == (PC = CC[DC.edgeObj.w]) ? void 0 : PC.rank) ? AC : NaN,
        cC = Object.entries(CC).find((CC => {
          var lC, oC;
          return (null == (lC = CC[1].edgeObj) ? void 0 : lC.v) === DC.edgeObj.v && (null == (oC = CC[1].edgeObj) ? void 0 : oC.w) === DC.edgeObj.w && CC[1].rank === bC
        })),
        hC = Object.entries(CC).find((CC => {
          var DC, oC;
          return (null == (DC = CC[1].edgeObj) ? void 0 : DC.v) === lC.edgeObj.v && (null == (oC = CC[1].edgeObj) ? void 0 : oC.w) === lC.edgeObj.w && CC[1].rank === bC
        }));
      if (!cC || !hC) return 0;
      let kC = null != (KC = cC[1].order) ? KC : NaN,
        QC = null != (LC = hC[1].order) ? LC : NaN;
      return isNaN(kC - QC) ? 0 : kC - QC
    }
    var PD = "3.1.1";

    function AD(CC) {
      CC._prev._next = CC._next, CC._next._prev = CC._prev, delete CC._next, delete CC._prev
    }

    function KD(CC, DC) {
      if ("_next" !== CC && "_prev" !== CC) return DC
    }
    var LD = class {
        constructor() {
          aC(this, "_sentinel");
          let CC = {};
          CC._next = CC._prev = CC, this._sentinel = CC
        }
        dequeue() {
          let CC = this._sentinel,
            DC = CC._prev;
          if (DC !== CC) return AD(DC), DC
        }
        enqueue(CC) {
          let DC = this._sentinel;
          CC._prev && CC._next && AD(CC), CC._next = DC._next, DC._next._prev = CC, DC._next = CC, CC._prev = DC
        }
        toString() {
          let CC = [],
            DC = this._sentinel,
            lC = DC._prev;
          for (; lC !== DC;) CC.push(JSON.stringify(lC, KD)), lC = lC._prev;
          return "[" + CC.join(", ") + "]"
        }
      },
      vD = () => 1;

    function bD(CC, DC) {
      if (CC.nodeCount() <= 1) return [];
      let lC = function(CC, DC) {
        let lC = new JC,
          oC = 0,
          aC = 0;
        CC.nodes().forEach((CC => {
          lC.setNode(CC, {
            v: CC,
            in: 0,
            out: 0
          })
        })), CC.edges().forEach((CC => {
          let PC = lC.edge(CC.v, CC.w) || 0,
            AC = DC(CC),
            KC = PC + AC;
          lC.setEdge(CC.v, CC.w, KC);
          let LC = lC.node(CC.v),
            vC = lC.node(CC.w);
          aC = Math.max(aC, LC.out += AC), oC = Math.max(oC, vC.in += AC)
        }));
        let PC = function(CC) {
            let DC = [];
            for (let lC = 0; lC < CC; lC++) DC.push(lC);
            return DC
          }(aC + oC + 3).map((() => new LD)),
          AC = oC + 1;
        return lC.nodes().forEach((CC => {
          hD(PC, AC, lC.node(CC))
        })), {
          graph: lC,
          buckets: PC,
          zeroIdx: AC
        }
      }(CC, DC || vD);
      return function(CC, DC, lC) {
        var oC;
        let aC, PC = [],
          AC = DC[DC.length - 1],
          KC = DC[0];
        for (; CC.nodeCount();) {
          for (; aC = KC.dequeue();) cD(CC, DC, lC, aC);
          for (; aC = AC.dequeue();) cD(CC, DC, lC, aC);
          if (CC.nodeCount())
            for (let AC = DC.length - 2; AC > 0; --AC)
              if (aC = null == (oC = DC[AC]) ? void 0 : oC.dequeue(), aC) {
                PC = PC.concat(cD(CC, DC, lC, aC, !0) || []);
                break
              }
        }
        return PC
      }(lC.graph, lC.buckets, lC.zeroIdx).flatMap((DC => CC.outEdges(DC.v, DC.w) || []))
    }

    function cD(CC, DC, lC, oC, aC) {
      let PC = [],
        AC = aC ? PC : void 0;
      return (CC.inEdges(oC.v) || []).forEach((oC => {
        let AC = CC.edge(oC),
          KC = CC.node(oC.v);
        aC && PC.push({
          v: oC.v,
          w: oC.w
        }), KC.out -= AC, hD(DC, lC, KC)
      })), (CC.outEdges(oC.v) || []).forEach((oC => {
        let aC = CC.edge(oC),
          PC = oC.w,
          AC = CC.node(PC);
        AC.in -= aC, hD(DC, lC, AC)
      })), CC.removeNode(oC.v), AC
    }

    function hD(CC, DC, lC) {
      var oC, aC, PC;
      lC.out ? lC.in ? null == (PC = CC[lC.out - lC.in + DC]) || PC.enqueue(lC) : null == (aC = CC[CC.length - 1]) || aC.enqueue(lC) : null == (oC = CC[0]) || oC.enqueue(lC)
    }

    function kD(CC, DC) {
      var lC;
      ("greedy" === CC.graph().acyclicer ? bD(CC, (lC = CC, CC => lC.edge(CC).weight)) : function(CC, DC) {
        let lC = [],
          oC = {},
          aC = {};

        function PC(DC) {
          Object.hasOwn(aC, DC) || (aC[DC] = !0, oC[DC] = !0, CC.outEdges(DC).forEach((CC => {
            Object.hasOwn(oC, CC.w) ? lC.push(CC) : PC(CC.w)
          })), delete oC[DC])
        }

        function AC(PC) {
          var KC;
          Object.hasOwn(aC, PC) || (aC[PC] = !0, oC[PC] = !0, null == (KC = CC.outEdges(PC)) || KC.forEach((aC => {
            var KC, LC;
            Object.hasOwn(oC, aC.w) || (null == (KC = DC.node(PC)) ? void 0 : KC.rank) > (null == (LC = DC.node(aC.w)) ? void 0 : LC.rank) && function(CC, DC, lC) {
              let oC = new Set;

              function aC(DC) {
                var PC;
                if (CC.sources().includes(DC)) return !0;
                oC.add(DC);
                for (let AC of null != (PC = CC.inEdges(DC)) ? PC : [])
                  if ((AC.v !== lC.v || AC.w !== lC.w) && !oC.has(AC.v) && aC(AC.v)) return !0;
                return !1
              }
              return aC(DC)
            }(CC, aC.w, aC) ? lC.push(aC) : AC(aC.w)
          })), delete oC[PC])
        }
        let KC = PC;
        return DC && "function" == typeof DC.node && (KC = AC), CC.sources().forEach(KC), CC.nodes().forEach(KC), lC
      }(CC, null != DC ? DC : null)).forEach((DC => {
        let lC = CC.edge(DC);
        CC.removeEdge(DC), lC.forwardName = DC.name, lC.reversed = !0, CC.setEdge(DC.w, DC.v, lC, pC("rev"))
      }))
    }

    function QD(CC) {
      CC.graph().dummyChains = [], CC.edges().forEach((DC => function(CC, DC) {
        let lC, oC, aC, PC = DC.v,
          AC = CC.node(PC).rank,
          KC = DC.w,
          LC = CC.node(KC).rank,
          vC = DC.name,
          bC = CC.edge(DC),
          cC = bC.labelRank;
        if (LC === AC + 1) return;
        for (CC.removeEdge(DC), aC = 0, ++AC; AC < LC; ++aC, ++AC) bC.points = [], oC = {
          width: 0,
          height: 0,
          edgeLabel: bC,
          edgeObj: DC,
          rank: AC
        }, lC = OC(CC, "edge", oC, "_d"), AC === cC && (oC.width = bC.width, oC.height = bC.height, oC.dummy = "edge-label", oC.labelpos = bC.labelpos), CC.setEdge(PC, lC, {
          weight: bC.weight
        }, vC), 0 === aC && CC.graph().dummyChains.push(lC), PC = lC;
        CC.setEdge(PC, KC, {
          weight: bC.weight
        }, vC)
      }(CC, DC)))
    }

    function rD(CC) {
      let DC = {};
      CC.sources().forEach((function lC(oC) {
        let aC = CC.node(oC);
        if (Object.hasOwn(DC, oC)) return aC.rank;
        DC[oC] = !0;
        let PC = CC.outEdges(oC),
          AC = PC ? PC.map((DC => null == DC ? Number.POSITIVE_INFINITY : lC(DC.w) - CC.edge(DC).minlen)) : [],
          KC = GC(Math.min, AC);
        return KC === Number.POSITIVE_INFINITY && (KC = 0), aC.rank = KC
      }))
    }

    function yD(CC, DC) {
      return CC.node(DC.w).rank - CC.node(DC.v).rank - CC.edge(DC).minlen
    }
    var iD = function(CC) {
      let DC = new JC({
          directed: !1
        }),
        lC = CC.nodes();
      if (0 === lC.length) throw new Error("Graph must have at least one node");
      let oC, aC, PC = lC[0],
        AC = CC.nodeCount();
      for (DC.setNode(PC, {}); XD(DC, CC) < AC && (oC = RD(DC, CC), oC);) aC = DC.hasNode(oC.v) ? yD(CC, oC) : -yD(CC, oC), ED(DC, CC, aC);
      return DC
    };

    function XD(CC, DC) {
      return CC.nodes().forEach((function lC(oC) {
        let aC = DC.nodeEdges(oC);
        aC && aC.forEach((aC => {
          let PC = aC.v,
            AC = oC === PC ? aC.w : PC;
          !CC.hasNode(AC) && !yD(DC, aC) && (CC.setNode(AC, {}), CC.setEdge(oC, AC, {}), lC(AC))
        }))
      })), CC.nodeCount()
    }

    function RD(CC, DC) {
      return DC.edges().reduce(((lC, oC) => {
        let aC = Number.POSITIVE_INFINITY;
        return CC.hasNode(oC.v) !== CC.hasNode(oC.w) && (aC = yD(DC, oC)), aC < lC[0] ? [aC, oC] : lC
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function ED(CC, DC, lC) {
      CC.nodes().forEach((CC => DC.node(CC).rank += lC))
    }
    var {
      preorder: xD,
      postorder: nD
    } = iC, wD = uD;

    function uD(CC) {
      CC = function(CC) {
        let DC = (new JC).setGraph(CC.graph());
        return CC.nodes().forEach((lC => DC.setNode(lC, CC.node(lC)))), CC.edges().forEach((lC => {
          let oC = DC.edge(lC.v, lC.w) || {
              weight: 0,
              minlen: 1
            },
            aC = CC.edge(lC);
          DC.setEdge(lC.v, lC.w, {
            weight: oC.weight + aC.weight,
            minlen: Math.max(oC.minlen, aC.minlen)
          })
        })), DC
      }(CC), rD(CC);
      let DC, lC, oC = iD(CC);
      for (BD(oC), jD(oC, CC); DC = ZD(oC);) lC = UD(oC, CC, DC), TD(oC, CC, DC, lC)
    }

    function jD(CC, DC) {
      let lC = nD(CC, CC.nodes());
      lC = lC.slice(0, lC.length - 1), lC.forEach((lC => function(CC, DC, lC) {
        let oC = CC.node(lC).parent,
          aC = CC.edge(lC, oC);
        aC.cutvalue = SD(CC, DC, lC)
      }(CC, DC, lC)))
    }

    function SD(CC, DC, lC) {
      let oC = CC.node(lC).parent,
        aC = !0,
        PC = DC.edge(lC, oC),
        AC = 0;
      PC || (aC = !1, PC = DC.edge(oC, lC)), AC = PC.weight;
      let KC = DC.nodeEdges(lC);
      return KC && KC.forEach((PC => {
        let KC = PC.v === lC,
          LC = KC ? PC.w : PC.v;
        if (LC !== oC) {
          let oC = KC === aC,
            vC = DC.edge(PC).weight;
          if (AC += oC ? vC : -vC, function(CC, DC, lC) {
              return CC.hasEdge(DC, lC)
            }(CC, lC, LC)) {
            let DC = CC.edge(lC, LC).cutvalue;
            AC += oC ? -DC : DC
          }
        }
      })), AC
    }

    function BD(CC, DC) {
      arguments.length < 2 && (DC = CC.nodes()[0]), sD(CC, {}, 1, DC)
    }

    function sD(CC, DC, lC, oC, aC) {
      let PC = lC,
        AC = CC.node(oC);
      DC[oC] = !0;
      let KC = CC.neighbors(oC);
      return KC && KC.forEach((aC => {
        Object.hasOwn(DC, aC) || (lC = sD(CC, DC, lC, aC, oC))
      })), AC.low = PC, AC.lim = lC++, aC ? AC.parent = aC : delete AC.parent, lC
    }

    function ZD(CC) {
      return CC.edges().find((DC => CC.edge(DC).cutvalue < 0))
    }

    function UD(CC, DC, lC) {
      let oC = lC.v,
        aC = lC.w;
      DC.hasEdge(oC, aC) || (oC = lC.w, aC = lC.v);
      let PC = CC.node(oC),
        AC = CC.node(aC),
        KC = PC,
        LC = !1;
      return PC.lim > AC.lim && (KC = AC, LC = !0), DC.edges().filter((DC => LC === dD(CC, CC.node(DC.v), KC) && LC !== dD(CC, CC.node(DC.w), KC))).reduce(((CC, lC) => yD(DC, lC) < yD(DC, CC) ? lC : CC))
    }

    function TD(CC, DC, lC, oC) {
      let aC = lC.v,
        PC = lC.w;
      CC.removeEdge(aC, PC), CC.setEdge(oC.v, oC.w, {}), BD(CC), jD(CC, DC),
        function(CC, DC) {
          let lC = CC.nodes().find((DC => !CC.node(DC).parent));
          if (!lC) return;
          let oC = xD(CC, [lC]);
          oC = oC.slice(1), oC.forEach((lC => {
            let oC = CC.node(lC).parent,
              aC = DC.edge(lC, oC),
              PC = !1;
            aC || (aC = DC.edge(oC, lC), PC = !0), DC.node(lC).rank = DC.node(oC).rank + (PC ? aC.minlen : -aC.minlen)
          }))
        }(CC, DC)
    }

    function dD(CC, DC, lC) {
      return lC.low <= DC.lim && DC.lim <= lC.lim
    }
    uD.initLowLimValues = BD, uD.initCutValues = jD, uD.calcCutValue = SD, uD.leaveEdge = ZD, uD.enterEdge = UD, uD.exchangeEdges = TD;
    var MD = function(CC) {
      let DC = CC.graph().ranker;
      if ("function" == typeof DC) return DC(CC);
      switch (DC) {
        case "network-simplex":
        default:
          eD(CC);
          break;
        case "tight-tree":
          ! function(CC) {
            rD(CC), iD(CC)
          }(CC);
          break;
        case "longest-path":
          ID(CC);
        case "none":
      }
    };
    var ID = rD;

    function eD(CC) {
      wD(CC)
    }
    var qD = function(CC) {
      let DC = function(CC) {
          let DC = {},
            lC = 0;

          function oC(aC) {
            let PC = lC;
            CC.children(aC).forEach(oC), DC[aC] = {
              low: PC,
              lim: lC++
            }
          }
          return CC.children(oD).forEach(oC), DC
        }(CC),
        lC = CC.graph();
      if (!Array.isArray(lC.dummyChains)) return;
      lC.dummyChains.forEach((lC => {
        let oC = CC.node(lC),
          aC = oC.edgeObj,
          PC = function(CC, DC, lC, oC) {
            let aC, PC = [],
              AC = [],
              KC = Math.min(DC[lC].low, DC[oC].low),
              LC = Math.max(DC[lC].lim, DC[oC].lim);
            aC = lC;
            do {
              aC = CC.parent(aC), PC.push(aC)
            } while (aC && (DC[aC].low > KC || LC > DC[aC].lim));
            let vC = aC,
              bC = oC;
            for (;
              (bC = CC.parent(bC)) !== vC;) AC.push(bC);
            return {
              path: PC.concat(AC.reverse()),
              lca: vC
            }
          }(CC, DC, aC.v, aC.w),
          AC = PC.path,
          KC = PC.lca,
          LC = 0,
          vC = AC[LC],
          bC = !0;
        for (; lC !== aC.w;) {
          if (oC = CC.node(lC), bC) {
            for (;
              (vC = AC[LC]) !== KC && CC.node(vC).maxRank < oC.rank;) LC++;
            vC === KC && (bC = !1)
          }
          if (!bC) {
            for (; LC < AC.length - 1 && CC.node(AC[LC + 1]).minRank <= oC.rank;) LC++;
            vC = AC[LC]
          }
          void 0 !== vC && CC.setParent(lC, vC), lC = CC.successors(lC)[0]
        }
      }))
    };

    function tD(CC) {
      let DC = OC(CC, "root", {}, "_root"),
        lC = function(CC) {
          let DC = {};

          function lC(oC, aC) {
            let PC = CC.children(oC);
            PC && PC.length && PC.forEach((CC => lC(CC, aC + 1))), DC[oC] = aC
          }
          return CC.children(oD).forEach((CC => lC(CC, 1))), DC
        }(CC),
        oC = Object.values(lC),
        aC = GC(Math.max, oC) - 1,
        PC = 2 * aC + 1;
      CC.graph().nestingRoot = DC, CC.edges().forEach((DC => CC.edge(DC).minlen *= PC));
      let AC = function(CC) {
        return CC.edges().reduce(((DC, lC) => DC + CC.edge(lC).weight), 0)
      }(CC) + 1;
      CC.children(oD).forEach((oC => {
        FD(CC, DC, PC, AC, aC, lC, oC)
      })), CC.graph().nodeRankFactor = PC
    }

    function FD(CC, DC, lC, oC, aC, PC, AC) {
      var KC;
      let LC = CC.children(AC);
      if (!LC.length) return void(AC !== DC && CC.setEdge(DC, AC, {
        weight: 0,
        minlen: lC
      }));
      let vC = mC(CC, "_bt"),
        bC = mC(CC, "_bb"),
        cC = CC.node(AC);
      CC.setParent(vC, AC), cC.borderTop = vC, CC.setParent(bC, AC), cC.borderBottom = bC, LC.forEach((KC => {
        var LC;
        FD(CC, DC, lC, oC, aC, PC, KC);
        let cC = CC.node(KC),
          hC = cC.borderTop ? cC.borderTop : KC,
          kC = cC.borderBottom ? cC.borderBottom : KC,
          QC = cC.borderTop ? oC : 2 * oC,
          rC = hC !== kC ? 1 : aC - (null != (LC = PC[AC]) ? LC : 0) + 1;
        CC.setEdge(vC, hC, {
          weight: QC,
          minlen: rC,
          nestingEdge: !0
        }), CC.setEdge(kC, bC, {
          weight: QC,
          minlen: rC,
          nestingEdge: !0
        })
      })), CC.parent(AC) || CC.setEdge(DC, vC, {
        weight: 0,
        minlen: aC + (null != (KC = PC[AC]) ? KC : 0)
      })
    }
    var JD = function(CC) {
      CC.children(oD).forEach((function DC(lC) {
        let oC = CC.children(lC),
          aC = CC.node(lC);
        if (oC.length && oC.forEach(DC), aC && Object.hasOwn(aC, "minRank")) {
          aC.borderLeft = [], aC.borderRight = [];
          for (let DC = aC.minRank, oC = aC.maxRank + 1; DC < oC; ++DC) OD(CC, "borderLeft", "_bl", lC, aC, DC), OD(CC, "borderRight", "_br", lC, aC, DC)
        }
      }))
    };

    function OD(CC, DC, lC, oC, aC, PC) {
      let AC = {
          width: 0,
          height: 0,
          rank: PC,
          borderType: DC
        },
        KC = aC[DC][PC - 1],
        LC = OC(CC, "border", AC, lC);
      aC[DC][PC] = LC, CC.setParent(LC, oC), KC && CC.setEdge(KC, LC, {
        weight: 1
      })
    }

    function VD(CC) {
      var DC;
      let lC = null == (DC = CC.graph().rankdir) ? void 0 : DC.toLowerCase();
      ("bt" === lC || "rl" === lC) && function(CC) {
        CC.nodes().forEach((DC => mD(CC.node(DC)))), CC.edges().forEach((DC => {
          var lC;
          let oC = CC.edge(DC);
          null == (lC = oC.points) || lC.forEach(mD), Object.hasOwn(oC, "y") && mD(oC)
        }))
      }(CC), ("lr" === lC || "rl" === lC) && (function(CC) {
        CC.nodes().forEach((DC => fD(CC.node(DC)))), CC.edges().forEach((DC => {
          var lC;
          let oC = CC.edge(DC);
          null == (lC = oC.points) || lC.forEach(fD), Object.hasOwn(oC, "x") && fD(oC)
        }))
      }(CC), HD(CC))
    }

    function HD(CC) {
      CC.nodes().forEach((DC => WD(CC.node(DC)))), CC.edges().forEach((DC => WD(CC.edge(DC))))
    }

    function WD(CC) {
      let DC = CC.width;
      CC.width = CC.height, CC.height = DC
    }

    function mD(CC) {
      CC.y = -CC.y
    }

    function fD(CC) {
      let DC = CC.x;
      CC.x = CC.y, CC.y = DC
    }

    function GD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        lC = {},
        oC = CC.nodes().filter((DC => !CC.children(DC).length)),
        aC = oC.map((DC => CC.node(DC).rank)),
        PC = CD(GC(Math.max, aC) + 1).map((() => []));
      return oC.sort(((DC, lC) => CC.node(DC).rank - CC.node(lC).rank)).forEach((function oC(aC) {
        if (lC[aC]) return;
        lC[aC] = !0;
        let AC = CC.node(aC);
        PC[AC.rank].push(aC);
        let KC = CC.successors(aC);
        KC && [...KC].sort(((lC, oC) => function(lC, oC) {
          let aC = CC.node(lC),
            PC = CC.node(oC);
          return aD(DC, aC, PC)
        }(lC, oC))).forEach(oC)
      })), PC
    }

    function gD(CC, DC) {
      let lC = 0;
      for (let oC = 1; oC < DC.length; ++oC) lC += zD(CC, DC[oC - 1], DC[oC]);
      return lC
    }

    function zD(CC, DC, lC) {
      let oC = function(CC, DC) {
          return CC.reduce(((CC, lC, oC) => (CC[lC] = DC[oC], CC)), {})
        }(lC, lC.map(((CC, DC) => DC))),
        aC = DC.flatMap((DC => {
          let lC = CC.outEdges(DC);
          return lC ? lC.map((DC => ({
            pos: oC[DC.w],
            weight: CC.edge(DC).weight
          }))).sort(((CC, DC) => CC.pos - DC.pos)) : []
        })),
        PC = 1;
      for (; PC < lC.length;) PC <<= 1;
      let AC = 2 * PC - 1;
      PC -= 1;
      let KC = new Array(AC).fill(0),
        LC = 0;
      return aC.forEach((CC => {
        let DC = CC.pos + PC;
        KC[DC] += CC.weight;
        let lC = 0;
        for (; DC > 0;) DC % 2 && (lC += KC[DC + 1]), DC = DC - 1 >> 1, KC[DC] += CC.weight;
        LC += CC.weight * lC
      })), LC
    }

    function YD(CC, DC) {
      let lC = {};
      return CC.forEach(((CC, DC) => {
          let oC = {
            indegree: 0,
            in: [],
            out: [],
            vs: [CC.v],
            i: DC
          };
          void 0 !== CC.barycenter && (oC.barycenter = CC.barycenter, oC.weight = CC.weight), lC[CC.v] = oC
        })), DC.edges().forEach((CC => {
          let DC = lC[CC.v],
            oC = lC[CC.w];
          void 0 !== DC && void 0 !== oC && (oC.indegree++, DC.out.push(oC))
        })),
        function(CC) {
          let DC = [];

          function lC(CC) {
            return DC => {
              DC.merged || (void 0 === DC.barycenter || void 0 === CC.barycenter || DC.barycenter >= CC.barycenter) && function(CC, DC) {
                let lC = 0,
                  oC = 0;
                CC.weight && (lC += CC.barycenter * CC.weight, oC += CC.weight), DC.weight && (lC += DC.barycenter * DC.weight, oC += DC.weight), CC.vs = DC.vs.concat(CC.vs), CC.barycenter = lC / oC, CC.weight = oC, CC.i = Math.min(DC.i, CC.i), DC.merged = !0
              }(CC, DC)
            }
          }

          function oC(DC) {
            return lC => {
              lC.in.push(DC), 0 === --lC.indegree && CC.push(lC)
            }
          }
          for (; CC.length;) {
            let aC = CC.pop();
            DC.push(aC), aC.in.reverse().forEach(lC(aC)), aC.out.forEach(oC(aC))
          }
          return DC.filter((CC => !CC.merged)).map((CC => DD(CC, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(lC).filter((CC => !CC.indegree)))
    }

    function ND(CC, DC, lC, oC, aC) {
      let PC = {},
        AC = null,
        KC = null,
        LC = aC;
      "boolean" == typeof DC ? (LC = DC, PC = {}) : DC && (PC = DC, AC = null != lC ? lC : null, KC = null != oC ? oC : null);
      let vC = function(CC, DC) {
          let lC = {
            lhs: [],
            rhs: []
          };
          return CC.forEach((CC => {
            DC(CC) ? lC.lhs.push(CC) : lC.rhs.push(CC)
          })), lC
        }(CC, (CC => Object.hasOwn(CC, "barycenter"))),
        bC = vC.lhs,
        cC = vC.rhs.sort(((CC, DC) => DC.i - CC.i)),
        hC = [],
        kC = 0,
        QC = 0,
        rC = 0;
      bC.sort(function(CC, DC, lC) {
        return (oC, aC) => {
          if (oC.barycenter < aC.barycenter) return -1;
          if (oC.barycenter > aC.barycenter) return 1;
          if (CC && ("string" == typeof oC.vs[0] || "string" == typeof aC.vs[0])) {
            let lC = CC.node(oC.vs[0]),
              PC = CC.node(aC.vs[0]),
              AC = aD(DC, lC, PC);
            if (0 !== AC) return AC
          }
          return lC ? aC.i - oC.i : oC.i - aC.i
        }
      }(KC, AC, !!LC));
      for (let [iC, XC] of Object.entries(PC)) {
        let CC = bC.findIndex((CC => CC.vs[0] === iC));
        bC.splice(CC + 1, 0, XC)
      }
      rC = pD(hC, cC, rC), bC.forEach((CC => {
        rC += CC.vs.length, hC.push(CC.vs), kC += CC.barycenter * CC.weight, QC += CC.weight, rC = pD(hC, cC, rC)
      }));
      let yC = {
        vs: hC.flat(1)
      };
      return QC && (yC.barycenter = kC / QC, yC.weight = QC), yC
    }

    function pD(CC, DC, lC) {
      let oC;
      for (; DC.length && (oC = DC[DC.length - 1]).i <= lC;) DC.pop(), CC.push(oC.vs), lC++;
      return lC
    }

    function Cl(CC, DC, lC, oC, aC) {
      var PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC;
      let yC = null,
        iC = aC;
      "boolean" == typeof oC ? (iC = oC, yC = null) : void 0 !== oC && (yC = oC);
      let XC = CC.children(DC),
        RC = CC.node(DC),
        EC = RC ? RC.borderLeft : void 0,
        xC = RC ? RC.borderRight : void 0,
        nC = {};
      EC && (XC = XC.filter((CC => CC !== EC && CC !== xC)));
      let wC = function(CC) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((DC => {
          let lC = CC.inEdges(DC);
          if (!lC || !lC.length) return {
            v: DC
          };
          {
            let oC = lC.reduce(((DC, lC) => {
              let oC = CC.edge(lC),
                aC = CC.node(lC.v);
              return {
                sum: DC.sum + oC.weight * aC.order,
                weight: DC.weight + oC.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: DC,
              barycenter: oC.sum / oC.weight,
              weight: oC.weight
            }
          }
        }))
      }(CC, XC);
      wC.forEach((DC => {
        if (CC.children(DC.v).length) {
          let {
            result: oC
          } = Cl(CC, DC.v, lC, yC, iC);
          nC[DC.v] = oC, Object.hasOwn(oC, "barycenter") && function(CC, DC) {
            void 0 !== CC.barycenter ? (CC.barycenter = (CC.barycenter * CC.weight + DC.barycenter * DC.weight) / (CC.weight + DC.weight), CC.weight += DC.weight) : (CC.barycenter = DC.barycenter, CC.weight = DC.weight)
          }(DC, oC)
        }
      }));
      let uC = YD(wC, lC);
      ! function(CC, DC) {
        CC.forEach((CC => {
          CC.vs = CC.vs.flatMap((CC => DC[CC] ? DC[CC].vs : CC))
        }))
      }(uC, nC);
      let jC = {},
        SC = !1;
      for (let sC = 0; sC < uC.length; sC++)
        for (let DC = sC + 1; DC < uC.length; DC++)
          if (uC[sC] && uC[DC] && null != (PC = uC[sC]) && PC.barycenter && null != (AC = uC[DC]) && AC.barycenter && (null == (KC = uC[sC]) ? void 0 : KC.barycenter) === uC[DC].barycenter) {
            let lC = null != (vC = null == (LC = uC[sC]) ? void 0 : LC.vs[0]) ? vC : "",
              oC = null != (cC = null == (bC = uC[DC]) ? void 0 : bC.vs[0]) ? cC : "",
              aC = CC.node(lC),
              PC = CC.node(oC);
            if ("edge" === aC.dummy && "edge" === PC.dummy && (null == (hC = aC.edgeObj) ? void 0 : hC.v) === (null == (kC = PC.edgeObj) ? void 0 : kC.v) && (null == (QC = aC.edgeObj) ? void 0 : QC.w) === (null == (rC = PC.edgeObj) ? void 0 : rC.w)) {
              if (aC.edgeLabel.reversed) {
                jC[oC] = uC[sC], uC.splice(sC, 1), sC--;
                break
              }
              jC[lC] = uC[DC], uC.splice(DC, 1), DC--
            } else SC = !0
          } let BC = ND(uC, jC, yC, CC, iC);
      if (EC && xC) {
        BC.vs = [EC, BC.vs, xC].flat(1);
        let DC = CC.predecessors(EC);
        if (DC && DC.length) {
          let lC = CC.node(DC[0]),
            oC = CC.predecessors(xC),
            aC = CC.node(oC[0]);
          Object.hasOwn(BC, "barycenter") || (BC.barycenter = 0, BC.weight = 0), BC.barycenter = (BC.barycenter * BC.weight + lC.order + aC.order) / (BC.weight + 2), BC.weight += 2
        }
      }
      return Object.defineProperty(BC, "result", {
        value: BC,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(BC, "usedBias", {
        value: SC,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), BC
    }

    function Dl(CC, DC, lC, oC) {
      oC || (oC = CC.nodes());
      let aC = function(CC) {
          let DC;
          for (; CC.hasNode(DC = pC("_root")););
          return DC
        }(CC),
        PC = new JC({
          compound: !0
        }).setGraph({
          root: aC
        }).setDefaultNodeLabel((DC => CC.node(DC)));
      return oC.forEach((oC => {
        let AC = CC.node(oC),
          KC = CC.parent(oC);
        if (AC.rank === DC || AC.minRank <= DC && DC <= AC.maxRank) {
          PC.setNode(oC), PC.setParent(oC, KC || aC);
          let LC = CC[lC](oC);
          LC && LC.forEach((DC => {
            let lC = DC.v === oC ? DC.w : DC.v,
              aC = PC.edge(lC, oC),
              AC = void 0 !== aC ? aC.weight : 0;
            PC.setEdge(lC, oC, {
              weight: CC.edge(DC).weight + AC
            })
          })), Object.hasOwn(AC, "minRank") && PC.setNode(oC, {
            borderLeft: AC.borderLeft[DC],
            borderRight: AC.borderRight[DC]
          })
        }
      })), PC
    }

    function ll(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof DC.customOrder) return void DC.customOrder(CC, ll);
      let oC = gC(CC),
        aC = ol(CC, CD(1, oC + 1), "inEdges"),
        PC = ol(CC, CD(oC - 1, -1, -1), "outEdges"),
        AC = GD(CC, lC);
      if (Pl(CC, AC), DC.disableOptimalOrderHeuristic) return;
      let KC, LC = Number.POSITIVE_INFINITY,
        vC = DC.constraints || [];
      for (let bC = 0, cC = 0; cC < 4; ++bC, ++cC) {
        al(bC % 2 ? aC : PC, bC % 4 >= 2, vC, lC), AC = WC(CC);
        let DC = gD(CC, AC);
        DC < LC ? (cC = 0, KC = Object.assign({}, AC), LC = DC) : DC === LC && (KC = structuredClone(AC))
      }
      Pl(CC, KC)
    }

    function ol(CC, DC, lC) {
      let oC = new Map,
        aC = (CC, DC) => {
          oC.has(CC) || oC.set(CC, []), oC.get(CC).push(DC)
        };
      for (let PC of CC.nodes()) {
        let DC = CC.node(PC);
        if ("number" == typeof DC.rank && aC(DC.rank, PC), "number" == typeof DC.minRank && "number" == typeof DC.maxRank)
          for (let CC = DC.minRank; CC <= DC.maxRank; CC++) CC !== DC.rank && aC(CC, PC)
      }
      return DC.map((function(DC) {
        return Dl(CC, DC, lC, oC.get(DC) || [])
      }))
    }

    function al(CC, DC, lC, oC) {
      let aC = !0,
        PC = new JC;
      CC.forEach((function(CC) {
        lC.forEach((CC => PC.setEdge(CC.left, CC.right)));
        let AC = CC.graph().root,
          {
            result: KC,
            usedBias: LC
          } = Cl(CC, AC, PC, oC, aC);
        DC && LC && (aC = !aC), KC.vs.forEach(((DC, lC) => CC.node(DC).order = lC)),
          function(CC, DC, lC) {
            let oC, aC = {};
            lC.forEach((lC => {
              let PC, AC, KC = CC.parent(lC);
              for (; KC;) {
                if (PC = CC.parent(KC), PC ? (AC = aC[PC], aC[PC] = KC) : (AC = oC, oC = KC), AC && AC !== KC) return void DC.setEdge(AC, KC);
                KC = PC
              }
            }))
          }(CC, PC, KC.vs)
      }))
    }

    function Pl(CC, DC) {
      Object.values(DC).forEach((DC => DC.forEach(((DC, lC) => CC.node(DC).order = lC))))
    }

    function Al(CC, DC, lC) {
      if (DC > lC) {
        let CC = DC;
        DC = lC, lC = CC
      }
      let oC = CC[DC];
      oC || (CC[DC] = oC = {}), oC[lC] = !0
    }

    function Kl(CC, DC, lC) {
      if (DC > lC) {
        let CC = DC;
        DC = lC, lC = CC
      }
      let oC = CC[DC];
      return void 0 !== oC && Object.hasOwn(oC, lC)
    }

    function Ll(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        PC = {},
        AC = function(CC, DC, lC, oC) {
          let aC = new JC,
            PC = CC.graph(),
            AC = function(CC, DC, lC) {
              return (oC, aC, PC) => {
                let AC, KC = oC.node(aC),
                  LC = oC.node(PC),
                  vC = 0;
                if (vC += KC.width / 2, Object.hasOwn(KC, "labelpos")) switch (KC.labelpos.toLowerCase()) {
                  case "l":
                    AC = -KC.width / 2;
                    break;
                  case "r":
                    AC = KC.width / 2
                }
                if (AC && (vC += lC ? AC : -AC), AC = void 0, vC += (KC.dummy ? DC : CC) / 2, vC += (LC.dummy ? DC : CC) / 2, vC += LC.width / 2, Object.hasOwn(LC, "labelpos")) switch (LC.labelpos.toLowerCase()) {
                  case "l":
                    AC = LC.width / 2;
                    break;
                  case "r":
                    AC = -LC.width / 2
                }
                return AC && (vC += lC ? AC : -AC), vC
              }
            }(PC.nodesep, PC.edgesep, oC);
          return DC.forEach((DC => {
            let oC;
            DC.forEach((DC => {
              let PC = lC[DC];
              if (void 0 !== PC) {
                if (aC.setNode(PC), void 0 !== oC) {
                  let KC = lC[oC];
                  if (void 0 !== KC) {
                    let lC = aC.edge(KC, PC);
                    aC.setEdge(KC, PC, Math.max(AC(CC, DC, oC), lC || 0))
                  }
                }
                oC = DC
              }
            }))
          })), aC
        }(CC, DC, lC, aC),
        KC = aC ? "borderLeft" : "borderRight";

      function LC(CC, DC) {
        let lC = AC.nodes().slice(),
          oC = {},
          aC = lC.pop();
        for (; aC;) {
          if (oC[aC]) CC(aC);
          else {
            oC[aC] = !0, lC.push(aC);
            for (let CC of DC(aC)) lC.push(CC)
          }
          aC = lC.pop()
        }
      }
      return LC((function(CC) {
        let DC = AC.inEdges(CC);
        PC[CC] = DC ? DC.reduce(((CC, DC) => {
          var lC;
          let oC = null != (lC = PC[DC.v]) ? lC : 0,
            aC = AC.edge(DC);
          return Math.max(CC, oC + (void 0 !== aC ? aC : 0))
        }), 0) : 0
      }), (function(CC) {
        return AC.predecessors(CC) || []
      })), LC((function(DC) {
        let lC = AC.outEdges(DC),
          oC = Number.POSITIVE_INFINITY;
        lC && (oC = lC.reduce(((CC, DC) => {
          let lC = PC[DC.w],
            oC = AC.edge(DC);
          return Math.min(CC, (void 0 !== lC ? lC : 0) - (void 0 !== oC ? oC : 0))
        }), Number.POSITIVE_INFINITY));
        let aC = CC.node(DC);
        oC !== Number.POSITIVE_INFINITY && aC.borderType !== KC && (PC[DC] = Math.max(void 0 !== PC[DC] ? PC[DC] : 0, oC))
      }), (function(CC) {
        return AC.successors(CC) || []
      })), Object.keys(oC).forEach((CC => {
        var DC;
        let oC = lC[CC];
        void 0 !== oC && (PC[CC] = null != (DC = PC[oC]) ? DC : 0)
      })), PC
    }

    function vl(CC, DC) {
      let lC, oC = WC(CC),
        aC = Object.assign(function(CC, DC) {
          let lC = {};
          return DC.length && DC.reduce((function(DC, oC) {
            let aC = 0,
              PC = 0,
              AC = DC.length,
              KC = oC[oC.length - 1];
            return oC.forEach(((DC, LC) => {
              let vC = function(CC, DC) {
                  if (CC.node(DC).dummy) {
                    let lC = CC.predecessors(DC);
                    if (lC) return lC.find((DC => CC.node(DC).dummy))
                  }
                }(CC, DC),
                bC = vC ? CC.node(vC).order : AC;
              (vC || DC === KC) && (oC.slice(PC, LC + 1).forEach((DC => {
                let oC = CC.predecessors(DC);
                oC && oC.forEach((oC => {
                  let PC = CC.node(oC),
                    AC = PC.order;
                  (AC < aC || bC < AC) && (!PC.dummy || !CC.node(DC).dummy) && Al(lC, oC, DC)
                }))
              })), PC = LC + 1, aC = bC)
            })), oC
          })), lC
        }(CC, oC), function(CC, DC) {
          let lC = {};

          function oC(DC, oC, aC, PC, AC) {
            CD(oC, aC).forEach((oC => {
              let aC = DC[oC];
              if (void 0 !== aC && CC.node(aC).dummy) {
                let DC = CC.predecessors(aC);
                DC && DC.forEach((DC => {
                  if (void 0 === DC) return;
                  let oC = CC.node(DC);
                  oC.dummy && (oC.order < PC || oC.order > AC) && Al(lC, DC, aC)
                }))
              }
            }))
          }
          return DC.length && DC.reduce((function(DC, lC) {
            let aC = -1,
              PC = -1,
              AC = 0;
            return lC.forEach(((KC, LC) => {
              if ("border" === CC.node(KC).dummy) {
                let DC = CC.predecessors(KC);
                if (DC && DC.length) {
                  let KC = DC[0];
                  if (void 0 === KC) return;
                  PC = CC.node(KC).order, oC(lC, AC, LC, aC, PC), AC = LC, aC = PC
                }
              }
              oC(lC, AC, lC.length, PC, DC.length)
            })), lC
          })), lC
        }(CC, oC)),
        PC = {};
      ["u", "d"].forEach((AC => {
        lC = "u" === AC ? oC : Object.values(oC).reverse(), ["l", "r"].forEach((oC => {
          "r" === oC && (lC = lC.map((CC => Object.values(CC).reverse())));
          let KC = function(CC, DC, lC, oC, aC) {
              let PC = {},
                AC = {},
                KC = {};
              return DC.forEach((CC => {
                CC.forEach(((CC, DC) => {
                  PC[CC] = CC, AC[CC] = CC, KC[CC] = DC
                }))
              })), DC.forEach((DC => {
                let LC = -1,
                  vC = -1,
                  bC = !1,
                  cC = DC,
                  hC = DC.findIndex((DC => (null == aC ? void 0 : aC.includes(DC)) || bl(DC, CC, aC)));
                hC > 0 && (cC = [DC[hC], ...DC.slice(0, hC), ...DC.slice(hC + 1)], bC = !0), cC.forEach((DC => {
                  var cC;
                  let hC = oC(DC);
                  if (hC && hC.length) {
                    null != aC && aC.includes(DC) && (hC = hC.filter((DC => bl(DC, CC, aC))));
                    let oC = hC.sort(((CC, DC) => {
                        let lC = KC[CC],
                          oC = KC[DC];
                        return (void 0 !== lC ? lC : 0) - (void 0 !== oC ? oC : 0)
                      })),
                      kC = (oC.length - 1) / 2;
                    for (let CC = Math.floor(kC), aC = Math.ceil(kC); CC <= aC; ++CC) {
                      let aC = oC[CC];
                      if (void 0 === aC) continue;
                      let hC = KC[aC];
                      if (void 0 !== hC && AC[DC] === DC && LC < hC && KC[aC] !== vC && !Kl(lC, DC, aC)) {
                        let CC = PC[aC];
                        void 0 !== CC && (AC[aC] = DC, AC[DC] = PC[DC] = CC, LC = hC, bC && (LC = -1, vC = null != (cC = KC[aC]) ? cC : -1, bC = !1))
                      }
                    }
                  }
                }))
              })), {
                root: PC,
                align: AC
              }
            }(CC, lC, aC, (DC => ("u" === AC ? CC.predecessors(DC) : CC.successors(DC)) || []), DC),
            LC = Ll(CC, lC, KC.root, KC.align, "r" === oC);
          "r" === oC && (LC = lD(LC, (CC => -CC))), PC[AC + oC] = LC
        }))
      }));
      let AC = function(CC, DC) {
        return Object.values(DC).reduce(((DC, lC) => {
          let oC = Number.NEGATIVE_INFINITY,
            aC = Number.POSITIVE_INFINITY;
          Object.entries(lC).forEach((DC => {
            let [lC, PC] = DC, AC = function(CC, DC) {
              return CC.node(DC).width
            }(CC, lC) / 2;
            oC = Math.max(PC + AC, oC), aC = Math.min(PC - AC, aC)
          }));
          let PC = oC - aC;
          return PC < DC[0] && (DC = [PC, lC]), DC
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(CC, PC);
      return function(CC, DC) {
          let lC = Object.values(DC),
            oC = GC(Math.min, lC),
            aC = GC(Math.max, lC);
          ["u", "d"].forEach((lC => {
            ["l", "r"].forEach((PC => {
              let AC = lC + PC,
                KC = CC[AC];
              if (!KC || KC === DC) return;
              let LC = Object.values(KC),
                vC = oC - GC(Math.min, LC);
              "l" !== PC && (vC = aC - GC(Math.max, LC)), vC && (CC[AC] = lD(KC, (CC => CC + vC)))
            }))
          }))
        }(PC, AC),
        function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            lC = CC.ul;
          return lC ? lD(lC, ((lC, oC) => {
            var aC, PC;
            if (DC) {
              let lC = DC.toLowerCase(),
                aC = CC[lC];
              if (aC && void 0 !== aC[oC]) return aC[oC]
            }
            let AC = Object.values(CC).map((CC => {
              let DC = CC[oC];
              return void 0 !== DC ? DC : 0
            })).sort(((CC, DC) => CC - DC));
            return ((null != (aC = AC[1]) ? aC : 0) + (null != (PC = AC[2]) ? PC : 0)) / 2
          })) : {}
        }(PC, CC.graph().align)
    }

    function bl(CC, DC, lC) {
      var oC;
      if (!lC) return !1;
      let aC = null == (oC = DC.node(CC)) ? void 0 : oC.edgeObj;
      if (!aC || DC.node(CC).edgeLabel.reversed) return !1;
      let PC = lC.indexOf(null == aC ? void 0 : aC.v),
        AC = lC.indexOf(null == aC ? void 0 : aC.w);
      return -1 !== PC && -1 !== AC && PC === (AC + 1) % lC.length || PC === (AC - 1) % lC.length
    }

    function cl(CC, DC) {
      (function(CC) {
        let DC = WC(CC),
          lC = CC.graph(),
          oC = lC.ranksep,
          aC = lC.rankalign,
          PC = 0;
        DC.forEach((DC => {
          let lC = DC.reduce(((DC, lC) => {
            var oC;
            let aC = null != (oC = CC.node(lC).height) ? oC : 0;
            return DC > aC ? DC : aC
          }), 0);
          DC.forEach((DC => {
            let oC = CC.node(DC);
            oC.y = "top" === aC ? PC + oC.height / 2 : "bottom" === aC ? PC + lC - oC.height / 2 : PC + lC / 2
          })), PC += lC + oC
        }))
      })(CC = VC(CC)), Object.entries(vl(CC, DC)).forEach((DC => {
        let [lC, oC] = DC;
        return CC.node(lC).x = oC
      }))
    }
    var hl = new WeakMap;

    function kl(CC) {
      return rl(CC, YC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), CC
    }

    function Ql(CC, DC, lC) {
      let oC = DC;
      for (; void 0 !== oC;) {
        let DC = CC.parent(oC);
        if (DC === lC) return oC;
        oC = DC
      }
    }

    function rl(CC, DC, lC) {
      var oC;
      let aC = CC.nodes().filter((DC => CC.children(DC).length)),
        PC = {};
      aC.forEach((oC => {
        let aC = CC.node(oC);
        if (aC && aC.rankdir) {
          let AC = new JC({
            multigraph: !0,
            compound: !0
          });
          AC.setGraph({
            rankdir: aC.rankdir
          });
          let KC = CC.children(oC);
          KC.forEach((DC => {
            let lC = {
              ...CC.node(DC)
            };
            AC.setNode(DC, lC);
            let aC = CC.parent(DC);
            aC && aC !== oC && KC.includes(aC) && AC.setParent(DC, aC)
          }));
          let LC = new Set;
          CC.edges().forEach((DC => {
            let lC = Ql(CC, DC.v, oC),
              aC = Ql(CC, DC.w, oC);
            if (lC && aC && lC !== aC) {
              let oC = `${lC}\0${aC}`;
              LC.has(oC) || (LC.add(oC), AC.setEdge(lC, aC, {
                ...CC.edge(DC)
              }))
            }
          })), rl(AC, DC, lC);
          let vC = Sl(AC);
          yl(vC, DC, lC, null), il(AC, vC);
          let bC = 1 / 0,
            cC = 1 / 0,
            hC = -1 / 0,
            kC = -1 / 0;
          AC.nodes().forEach((CC => {
            if (CC === oC) return;
            let DC = AC.node(CC);
            DC && "number" == typeof DC.x && "number" == typeof DC.y && "number" == typeof DC.width && "number" == typeof DC.height && (bC = Math.min(bC, DC.x - DC.width / 2), hC = Math.max(hC, DC.x + DC.width / 2), cC = Math.min(cC, DC.y - DC.height / 2), kC = Math.max(kC, DC.y + DC.height / 2))
          })), (!isFinite(bC) || !isFinite(cC) || !isFinite(hC) || !isFinite(kC)) && (bC = cC = 0, hC = kC = 0);
          let QC = hC - bC,
            rC = kC - cC;
          PC[oC] = {
            minX: bC,
            YD: cC,
            maxX: hC,
            ND: kC,
            width: QC,
            height: rC,
            offsetX: bC,
            offsetY: cC
          }, aC._dagreClusterSubgraph = AC
        }
      }));
      let AC = [],
        KC = new Map;
      aC.forEach((DC => {
        let lC = CC.node(DC);
        lC && lC.rankdir && PC[DC] && KC.set(DC, (CC.children(DC) || []).filter((CC => CC !== DC)))
      }));
      let LC = new Set([...KC.values()].flat()),
        vC = new Map;
      KC.forEach(((DC, lC) => {
        LC.has(lC) || vC.set(lC, (DC => {
          let lC = [],
            oC = (CC.children(DC) || []).filter((CC => CC !== DC));
          for (; oC.length > 0;) {
            let DC = oC.shift();
            lC.push(DC), (CC.children(DC) || []).filter((CC => CC !== DC)).forEach((CC => oC.push(CC)))
          }
          return lC
        })(lC))
      }));
      let bC = new Set([...vC.values()].flat()),
        cC = CC => {
          for (let [DC, lC] of vC)
            if (lC.includes(CC)) return DC;
          return CC
        },
        hC = [];
      CC.edges().forEach((DC => {
        (bC.has(DC.v) || bC.has(DC.w)) && hC.push({
          edge: DC,
          label: CC.edge(DC)
        })
      }));
      let kC = new Map;
      bC.forEach((DC => {
        let lC = CC.parent(DC);
        kC.set(DC, "string" == typeof lC ? lC : void 0)
      })), vC.forEach(((DC, lC) => {
        let oC = CC.node(lC),
          aC = [];
        DC.forEach((DC => {
          let lC = CC.node(DC);
          lC && (aC.push({
            id: DC,
            node: lC,
            parent: kC.get(DC)
          }), CC.removeNode(DC))
        }));
        let KC = hC.filter((CC => {
            let {
              edge: lC
            } = CC;
            return DC.includes(lC.v) || DC.includes(lC.w)
          })),
          LC = PC[lC];
        oC && (AC.push({
          clusterId: lC,
          subgraph: oC._dagreClusterSubgraph,
          bounds: LC,
          children: DC,
          removedNodes: aC,
          removedEdges: KC
        }), oC.width = LC.width, oC.height = LC.height)
      }));
      let QC = new Set;
      hC.forEach((DC => {
        let {
          edge: lC,
          label: oC
        } = DC, aC = cC(lC.v), PC = cC(lC.w);
        if (aC !== PC && CC.hasNode(aC) && CC.hasNode(PC)) {
          let DC = `${aC}\0${PC}`;
          QC.has(DC) || (QC.add(DC), CC.setEdge(aC, PC, {
            ...oC,
            width: 0,
            height: 0
          }))
        }
      }));
      let rC = Sl(CC),
        yC = yl(rC, DC, lC, null != (oC = hl.get(CC)) ? oC : null);
      hl.set(CC, yC), il(CC, rC), QC.forEach((DC => {
        let lC = DC.indexOf("\0"),
          oC = DC.slice(0, lC),
          aC = DC.slice(lC + 1);
        CC.hasEdge(oC, aC) && CC.removeEdge(oC, aC)
      })), AC.forEach((DC => {
        let {
          clusterId: lC,
          subgraph: oC,
          bounds: aC,
          removedNodes: PC,
          removedEdges: AC
        } = DC;
        var KC, LC;
        let vC = CC.node(lC),
          bC = null != (KC = null == vC ? void 0 : vC.x) ? KC : 0,
          cC = null != (LC = null == vC ? void 0 : vC.y) ? LC : 0,
          hC = (aC.minX + aC.maxX) / 2,
          kC = (aC.YD + aC.ND) / 2;
        PC.forEach((DC => {
          let {
            id: lC,
            node: oC,
            parent: aC
          } = DC;
          CC.setNode(lC, oC), void 0 !== aC && CC.setParent(lC, aC)
        })), AC.forEach((DC => {
          let {
            edge: lC,
            label: oC
          } = DC;
          CC.setEdge(lC, oC)
        })), oC.nodes().forEach((DC => {
          if (DC === lC) return;
          let aC = oC.node(DC),
            PC = CC.node(DC);
          PC && aC && "number" == typeof aC.x && "number" == typeof aC.y && (PC.x = bC + (aC.x - hC), PC.y = cC + (aC.y - kC))
        })), delete vC._dagreClusterSubgraph
      })), aC.forEach((DC => {
        var lC, oC;
        let aC = CC.node(DC),
          AC = PC[DC];
        if (aC && aC.rankdir && aC._dagreClusterSubgraph && AC) {
          let PC = aC._dagreClusterSubgraph,
            KC = null != (lC = aC.x) ? lC : 0,
            LC = null != (oC = aC.y) ? oC : 0,
            vC = (AC.minX + AC.maxX) / 2,
            bC = (AC.YD + AC.ND) / 2;
          PC.nodes().forEach((lC => {
            if (lC === DC) return;
            let oC = PC.node(lC),
              aC = CC.node(lC);
            if (aC && oC && "number" == typeof oC.x && "number" == typeof oC.y) {
              let CC = oC.x - vC,
                DC = oC.y - bC;
              aC.x = KC + CC, aC.y = LC + DC
            }
          })), delete aC._dagreClusterSubgraph
        }
      }))
    }

    function yl(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var aC, PC;
      let AC = !1 !== (null == lC ? void 0 : lC.useDynamic),
        KC = AC && null != (aC = null == oC ? void 0 : oC.graph) ? aC : null,
        LC = AC && null != (PC = null == oC ? void 0 : oC.rawNodes) ? PC : null;
      DC("    makeSpaceForEdgeLabels", (() => function(CC) {
        let DC = CC.graph();
        DC.ranksep /= 2, CC.edges().forEach((lC => {
          var oC;
          let aC = CC.edge(lC);
          aC.minlen *= 2, "c" !== (null != (oC = aC.labelpos) ? oC : "r").toLowerCase() && ("TB" === DC.rankdir || "BT" === DC.rankdir ? aC.width += aC.labeloffset : aC.height += aC.labeloffset)
        }))
      }(CC))), DC("    removeSelfEdges", (() => function(CC) {
        CC.edges().forEach((DC => {
          if (DC.v === DC.w) {
            let lC = CC.node(DC.v);
            lC.selfEdges || (lC.selfEdges = []), lC.selfEdges.push({
              e: DC,
              label: CC.edge(DC)
            }), CC.removeEdge(DC)
          }
        }))
      }(CC))), DC("    acyclic", (() => kD(CC, KC))), DC("    nestingGraph.run", (() => tD(CC))), DC("    rank", (() => MD(VC(CC)))), DC("    injectEdgeLabelProxies", (() => function(CC) {
        CC.edges().forEach((DC => {
          let lC = CC.edge(DC);
          if (lC.width && lC.height) {
            let lC = CC.node(DC.v),
              oC = {
                rank: (CC.node(DC.w).rank - lC.rank) / 2 + lC.rank,
                e: DC
              };
            OC(CC, "edge-proxy", oC, "_ep")
          }
        }))
      }(CC))), DC("    removeEmptyRanks", (() => function(CC) {
        let DC = CC.nodes().map((DC => CC.node(DC).rank)).filter((CC => void 0 !== CC)),
          lC = GC(Math.min, DC),
          oC = [];
        CC.nodes().forEach((DC => {
          let aC = CC.node(DC).rank - lC;
          oC[aC] || (oC[aC] = []), oC[aC].push(DC)
        }));
        let aC = 0,
          PC = CC.graph().nodeRankFactor;
        Array.from(oC).forEach(((DC, lC) => {
          void 0 === DC && lC % PC !== 0 ? --aC : void 0 !== DC && aC && DC.forEach((DC => CC.node(DC).rank += aC))
        }))
      }(CC))), DC("    nestingGraph.cleanup", (() => function(CC) {
        let DC = CC.graph();
        CC.removeNode(DC.nestingRoot), delete DC.nestingRoot, CC.edges().forEach((DC => {
          CC.edge(DC).nestingEdge && CC.removeEdge(DC)
        }))
      }(CC))), DC("    normalizeRanks", (() => function(CC) {
        let DC = CC.nodes().map((DC => {
            let lC = CC.node(DC).rank;
            return void 0 === lC ? Number.MAX_VALUE : lC
          })),
          lC = GC(Math.min, DC);
        CC.nodes().forEach((DC => {
          let oC = CC.node(DC);
          Object.hasOwn(oC, "rank") && (oC.rank -= lC)
        }))
      }(CC))), DC("    assignRankMinMax", (() => function(CC) {
        let DC = 0;
        CC.nodes().forEach((lC => {
          let oC = CC.node(lC);
          oC.borderTop && (oC.minRank = CC.node(oC.borderTop).rank, oC.maxRank = CC.node(oC.borderBottom).rank, DC = Math.max(DC, oC.maxRank))
        })), CC.graph().maxRank = DC
      }(CC))), DC("    removeEdgeLabelProxies", (() => function(CC) {
        CC.nodes().forEach((DC => {
          let lC = CC.node(DC);
          if ("edge-proxy" === lC.dummy) {
            let oC = lC;
            CC.edge(oC.e).labelRank = lC.rank, CC.removeNode(DC)
          }
        }))
      }(CC))), DC("    normalize.run", (() => QD(CC))), DC("    parentDummyChains", (() => qD(CC))), DC("    addBorderSegments", (() => JD(CC))), DC("    order", (() => ll(CC, lC, LC))), DC("    insertSelfEdges", (() => function(CC) {
        WC(CC).forEach((DC => {
          let lC = 0;
          DC.forEach(((DC, oC) => {
            let aC = CC.node(DC);
            "number" != typeof aC.rank && (aC.rank = 0), aC.order = oC + lC, (aC.selfEdges || []).forEach((DC => {
              OC(CC, "selfedge", {
                width: DC.label.width,
                height: DC.label.height,
                rank: aC.rank,
                order: oC + ++lC,
                e: DC.e,
                edgeLabel: DC.label
              }, "_se"), (!Array.isArray(DC.label.points) || 7 !== DC.label.points.length) && (DC.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete aC.selfEdges
          }))
        }))
      }(CC))), DC("    adjustCoordinateSystem", (() => function(CC) {
        var DC;
        let lC = null == (DC = CC.graph().rankdir) ? void 0 : DC.toLowerCase();
        ("lr" === lC || "rl" === lC) && HD(CC)
      }(CC))), DC("    position", (() => cl(CC, lC.corePath))), DC("    positionSelfEdges", (() => function(CC) {
        CC.nodes().forEach((DC => {
          let lC = CC.node(DC),
            oC = CC => "number" == typeof CC && isFinite(CC);
          if ("selfedge" === lC.dummy) {
            let aC = lC,
              PC = CC.node(aC.e.v),
              AC = oC(null == PC ? void 0 : PC.x) ? PC.x : 0,
              KC = oC(null == PC ? void 0 : PC.y) ? PC.y : 0,
              LC = oC(null == PC ? void 0 : PC.width) ? PC.width : 0,
              vC = oC(null == PC ? void 0 : PC.height) ? PC.height : 0,
              bC = oC(lC.x) ? lC.x : AC,
              cC = oC(lC.y) ? lC.y : KC,
              hC = LC / 2,
              kC = vC / 2;
            aC.edgeLabel.points = [{
              x: bC + hC,
              y: cC - kC
            }, {
              x: bC + hC,
              y: cC - kC
            }, {
              x: bC,
              y: cC
            }, {
              x: bC - hC,
              y: cC + kC
            }, {
              x: bC - hC,
              y: cC + kC
            }, {
              x: bC,
              y: cC
            }, {
              x: bC,
              y: cC
            }], aC.edgeLabel.x = bC, aC.edgeLabel.y = cC, CC.setEdge(aC.e, aC.edgeLabel), CC.removeNode(DC)
          } else lC && Array.isArray(lC.selfEdges) && lC.selfEdges.forEach((CC => {
            if (!Array.isArray(CC.label.points) || 7 !== CC.label.points.length) {
              let DC = oC(lC.x) ? lC.x : 0,
                aC = oC(lC.y) ? lC.y : 0,
                PC = (oC(lC.width) ? lC.width : 0) / 2,
                AC = (oC(lC.height) ? lC.height : 0) / 2;
              CC.label.points = [{
                x: DC + PC,
                y: aC - AC
              }, {
                x: DC + PC,
                y: aC - AC
              }, {
                x: DC,
                y: aC
              }, {
                x: DC - PC,
                y: aC + AC
              }, {
                x: DC - PC,
                y: aC + AC
              }, {
                x: DC,
                y: aC
              }, {
                x: DC,
                y: aC
              }]
            }
          }))
        }))
      }(CC)));
      let vC = JSON.parse(JSON.stringify(CC._nodes));
      return DC("    removeBorderNodes", (() => function(CC) {
        CC.nodes().forEach((DC => {
          if (CC.children(DC).length) {
            let lC = CC.node(DC),
              oC = CC.node(lC.borderTop),
              aC = CC.node(lC.borderBottom),
              PC = CC.node(lC.borderLeft[lC.borderLeft.length - 1]),
              AC = CC.node(lC.borderRight[lC.borderRight.length - 1]);
            lC.width = Math.abs(AC.x - PC.x), lC.height = Math.abs(aC.y - oC.y), lC.x = PC.x + lC.width / 2, lC.y = oC.y + lC.height / 2
          }
        })), CC.nodes().forEach((DC => {
          "border" === CC.node(DC).dummy && CC.removeNode(DC)
        }))
      }(CC))), DC("    normalize.undo", (() => function(CC) {
        CC.graph().dummyChains.forEach((DC => {
          let lC, oC = CC.node(DC),
            aC = oC.edgeLabel;
          for (CC.setEdge(oC.edgeObj, aC); oC.dummy;) lC = CC.successors(DC)[0], CC.removeNode(DC), aC.points.push({
            x: oC.x,
            y: oC.y
          }), "edge-label" === oC.dummy && (aC.x = oC.x, aC.y = oC.y, aC.width = oC.width, aC.height = oC.height), DC = lC, oC = CC.node(DC)
        }))
      }(CC))), DC("    fixupEdgeLabelCoords", (() => function(CC) {
        CC.edges().forEach((DC => {
          let lC = CC.edge(DC);
          if (Object.hasOwn(lC, "x")) switch (("l" === lC.labelpos || "r" === lC.labelpos) && (lC.width -= lC.labeloffset), lC.labelpos) {
            case "l":
              lC.x -= lC.width / 2 + lC.labeloffset;
              break;
            case "r":
              lC.x += lC.width / 2 + lC.labeloffset
          }
        }))
      }(CC))), DC("    undoCoordinateSystem", (() => VD(CC))), DC("    translateGraph", (() => function(CC) {
        let DC = Number.POSITIVE_INFINITY,
          lC = 0,
          oC = Number.POSITIVE_INFINITY,
          aC = 0,
          PC = CC.graph(),
          AC = PC.marginx || 0,
          KC = PC.marginy || 0;

        function LC(CC) {
          let PC = CC.x,
            AC = CC.y,
            KC = CC.width,
            LC = CC.height;
          DC = Math.min(DC, PC - KC / 2), lC = Math.max(lC, PC + KC / 2), oC = Math.min(oC, AC - LC / 2), aC = Math.max(aC, AC + LC / 2)
        }
        CC.nodes().forEach((DC => LC(CC.node(DC)))), CC.edges().forEach((DC => {
          let lC = CC.edge(DC);
          Object.hasOwn(lC, "x") && LC(lC)
        })), DC -= AC, oC -= KC, CC.nodes().forEach((lC => {
          let aC = CC.node(lC);
          aC.x -= DC, aC.y -= oC
        })), CC.edges().forEach((lC => {
          let aC = CC.edge(lC);
          aC.points.forEach((CC => {
            CC.x -= DC, CC.y -= oC
          })), Object.hasOwn(aC, "x") && (aC.x -= DC), Object.hasOwn(aC, "y") && (aC.y -= oC)
        })), PC.width = lC - DC + AC, PC.height = aC - oC + KC
      }(CC))), DC("    assignNodeIntersects", (() => function(CC) {
        CC.edges().forEach((DC => {
          if (DC.v === DC.w) return;
          let lC, oC, aC = CC.edge(DC),
            PC = CC.node(DC.v),
            AC = CC.node(DC.w);
          aC.points ? (lC = aC.points[0], oC = aC.points[aC.points.length - 1]) : (aC.points = [], lC = AC, oC = PC), aC.points.unshift(HC(PC, lC)), aC.points.push(HC(AC, oC))
        }))
      }(CC))), DC("    reversePoints", (() => function(CC) {
        CC.edges().forEach((DC => {
          let lC = CC.edge(DC);
          lC.reversed && lC.points.reverse()
        }))
      }(CC))), DC("    acyclic.undo", (() => function(CC) {
        CC.edges().forEach((DC => {
          let lC = CC.edge(DC);
          if (lC.reversed) {
            CC.removeEdge(DC);
            let oC = lC.forwardName;
            delete lC.reversed, delete lC.forwardName, CC.setEdge(DC.w, DC.v, lC, oC)
          }
        }))
      }(CC))), {
        graph: CC,
        rawNodes: vC
      }
    }

    function il(CC, DC) {
      CC.nodes().forEach((lC => {
        let oC = CC.node(lC),
          aC = DC.node(lC);
        oC && (oC.x = aC.x, oC.y = aC.y, oC.order = aC.order, oC.rank = aC.rank, DC.children(lC).length && (oC.width = aC.width, oC.height = aC.height))
      })), CC.edges().forEach((lC => {
        let oC = CC.edge(lC),
          aC = DC.edge(lC);
        oC.points = aC.points, Object.hasOwn(aC, "x") && (oC.x = aC.x, oC.y = aC.y)
      })), CC.graph().width = DC.graph().width, CC.graph().height = DC.graph().height
    }
    var Xl = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Rl = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      El = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      xl = ["width", "height", "rank"],
      nl = {
        width: 0,
        height: 0
      },
      wl = ["minlen", "weight", "width", "height", "labeloffset"],
      ul = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      jl = ["labelpos"];

    function Sl(CC) {
      let DC = new JC({
          multigraph: !0,
          compound: !0
        }),
        lC = sl(CC.graph());
      return DC.setGraph(Object.assign({}, Rl, Bl(lC, Xl), DD(lC, El))), CC.nodes().forEach((lC => {
        let oC = Bl(sl(CC.node(lC)), xl);
        Object.keys(nl).forEach((CC => {
          void 0 === oC[CC] && (oC[CC] = nl[CC])
        })), DC.setNode(lC, oC);
        let aC = CC.parent(lC);
        void 0 !== aC && DC.setParent(lC, aC)
      })), CC.edges().forEach((lC => {
        let oC = sl(CC.edge(lC));
        DC.setEdge(lC, Object.assign({}, ul, Bl(oC, wl), DD(oC, jl)))
      })), DC
    }

    function Bl(CC, DC) {
      return lD(DD(CC, DC), Number)
    }

    function sl(CC) {
      let DC = {};
      return CC && Object.entries(CC).forEach((CC => {
        let [lC, oC] = CC;
        "string" == typeof lC && (lC = lC.toLowerCase()), DC[lC] = oC
      })), DC
    }

    function Zl(CC) {
      let DC = WC(CC),
        lC = new JC({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return CC.nodes().forEach((DC => {
        lC.setNode(DC, {
          label: DC
        }), lC.setParent(DC, "layer" + CC.node(DC).rank)
      })), CC.edges().forEach((CC => lC.setEdge(CC.v, CC.w, {}, CC.name))), DC.forEach(((CC, DC) => {
        let oC = "layer" + DC;
        lC.setNode(oC, {
          rank: "same"
        }), CC.reduce(((CC, DC) => (lC.setEdge(CC, DC, {
          style: "invis"
        }), DC)))
      })), lC
    }
    var Ul = {
        time: zC,
        notime: YC
      },
      Tl = {
        graphlib: PC,
        version: PD,
        layout: kl,
        debug: Zl,
        util: {
          time: zC,
          notime: YC
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);