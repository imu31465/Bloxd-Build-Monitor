/*! For license information please see a7xjci.166.c3c9c545.chunk.js.LICENSE.txt */
export const id = 166;
export const ids = [166];
export const modules = {
  9732: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Graph: () => iU,
      debug: () => Ee,
      default: () => Ze,
      graphlib: () => OU,
      layout: () => le,
      util: () => Be,
      version: () => Oj
    });
    var nU = Object.defineProperty,
      FU = (UU, jU, eU) => ((UU, jU, eU) => jU in UU ? nU(UU, jU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eU
      }) : UU[jU] = eU)(UU, "symbol" != typeof jU ? jU + "" : jU, eU),
      OU = {};
    ((UU, jU) => {
      for (var eU in jU) nU(UU, eU, {
        get: jU[eU],
        enumerable: !0
      })
    })(OU, {
      Graph: () => iU,
      alg: () => zU
    });
    var pU = Object.defineProperty,
      KU = (UU, jU) => {
        for (var eU in jU) pU(UU, eU, {
          get: jU[eU],
          enumerable: !0
        })
      },
      TU = class {
        constructor(UU) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, UU && (this._isDirected = !("directed" in UU) || UU.directed, this._isMultigraph = "multigraph" in UU && UU.multigraph, this._isCompound = "compound" in UU && UU.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(UU) {
          return this._label = UU, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(UU) {
          return this._defaultNodeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((UU => 0 === Object.keys(this._in[UU]).length))
        }
        sinks() {
          return this.nodes().filter((UU => 0 === Object.keys(this._out[UU]).length))
        }
        setNodes(UU, jU) {
          return UU.forEach((UU => {
            void 0 !== jU ? this.setNode(UU, jU) : this.setNode(UU)
          })), this
        }
        setNode(UU, jU) {
          return UU in this._nodes ? (arguments.length > 1 && (this._nodes[UU] = jU), this) : (this._nodes[UU] = arguments.length > 1 ? jU : this._defaultNodeLabelFn(UU), this._isCompound && (this._parent[UU] = "\0", this._children[UU] = {}, this._children["\0"][UU] = !0), this._in[UU] = {}, this._preds[UU] = {}, this._out[UU] = {}, this._sucs[UU] = {}, ++this._nodeCount, this)
        }
        node(UU) {
          return this._nodes[UU]
        }
        hasNode(UU) {
          return UU in this._nodes
        }
        removeNode(UU) {
          if (UU in this._nodes) {
            let jU = UU => this.removeEdge(this._edgeObjs[UU]);
            delete this._nodes[UU], this._isCompound && (this._removeFromParentsChildList(UU), delete this._parent[UU], this.children(UU).forEach((UU => {
              this.setParent(UU)
            })), delete this._children[UU]), Object.keys(this._in[UU]).forEach(jU), delete this._in[UU], delete this._preds[UU], Object.keys(this._out[UU]).forEach(jU), delete this._out[UU], delete this._sucs[UU], --this._nodeCount
          }
          return this
        }
        setParent(UU, jU) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === jU) jU = "\0";
          else {
            for (let eU = jU += ""; void 0 !== eU; eU = this.parent(eU))
              if (eU === UU) throw new Error("Setting " + jU + " as parent of " + UU + " would create a cycle");
            this.setNode(jU)
          }
          return this.setNode(UU), this._removeFromParentsChildList(UU), this._parent[UU] = jU, this._children[jU][UU] = !0, this
        }
        parent(UU) {
          if (this._isCompound) {
            let jU = this._parent[UU];
            if ("\0" !== jU) return jU
          }
        }
        children() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let jU = this._children[UU];
            if (jU) return Object.keys(jU)
          } else {
            if ("\0" === UU) return this.nodes();
            if (this.hasNode(UU)) return []
          }
          return []
        }
        predecessors(UU) {
          let jU = this._preds[UU];
          if (jU) return Object.keys(jU)
        }
        successors(UU) {
          let jU = this._sucs[UU];
          if (jU) return Object.keys(jU)
        }
        neighbors(UU) {
          let jU = this.predecessors(UU);
          if (jU) {
            let eU = new Set(jU),
              nU = this.successors(UU);
            if (nU)
              for (let UU of nU) eU.add(UU);
            return Array.from(eU.values())
          }
        }
        isLeaf(UU) {
          var jU;
          let eU;
          return eU = this.isDirected() ? this.successors(UU) : this.neighbors(UU), 0 === (null != (jU = null == eU ? void 0 : eU.length) ? jU : 0)
        }
        filterNodes(UU) {
          let jU = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          jU.setGraph(this.graph()), Object.entries(this._nodes).forEach((eU => {
            let [nU, FU] = eU;
            UU(nU) && jU.setNode(nU, FU)
          })), Object.values(this._edgeObjs).forEach((UU => {
            jU.hasNode(UU.v) && jU.hasNode(UU.w) && jU.setEdge(UU, this.edge(UU))
          }));
          let eU = {},
            nU = UU => {
              let FU = this.parent(UU);
              return !FU || jU.hasNode(FU) ? (eU[UU] = FU, FU) : FU in eU ? eU[FU] : nU(FU)
            };
          return this._isCompound && jU.nodes().forEach((UU => jU.setParent(UU, nU(UU)))), jU
        }
        setDefaultEdgeLabel(UU) {
          return this._defaultEdgeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(UU, jU) {
          return UU.reduce(((UU, eU) => (void 0 !== jU ? this.setEdge(UU, eU, jU) : this.setEdge(UU, eU), eU))), this
        }
        setEdge(UU, jU, eU, nU) {
          let FU, OU, pU, KU, TU = !1;
          "object" == typeof UU && null !== UU && "v" in UU ? (FU = UU.v, OU = UU.w, pU = UU.name, 2 === arguments.length && (KU = jU, TU = !0)) : (FU = UU, OU = jU, pU = nU, arguments.length > 2 && (KU = eU, TU = !0)), FU = "" + FU, OU = "" + OU, void 0 !== pU && (pU = "" + pU);
          let qU = uU(this._isDirected, FU, OU, pU);
          if (qU in this._edgeLabels) return TU && (this._edgeLabels[qU] = KU), this;
          if (void 0 !== pU && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(FU), this.setNode(OU), this._edgeLabels[qU] = TU ? KU : this._defaultEdgeLabelFn(FU, OU, pU);
          let AU = function(UU, jU, eU, nU) {
            let FU = "" + jU,
              OU = "" + eU;
            if (!UU && FU > OU) {
              let UU = FU;
              FU = OU, OU = UU
            }
            let pU = {
              v: FU,
              w: OU
            };
            return nU && (pU.name = nU), pU
          }(this._isDirected, FU, OU, pU);
          return FU = AU.v, OU = AU.w, Object.freeze(AU), this._edgeObjs[qU] = AU, wU(this._preds[OU], FU), wU(this._sucs[FU], OU), this._in[OU][qU] = AU, this._out[FU][qU] = AU, this._edgeCount++, this
        }
        edge(UU, jU, eU) {
          let nU = 1 === arguments.length ? AU(this._isDirected, UU) : uU(this._isDirected, UU, jU, eU);
          return this._edgeLabels[nU]
        }
        edgeAsObj(UU, jU, eU) {
          let nU = 1 === arguments.length ? this.edge(UU) : this.edge(UU, jU, eU);
          return "object" != typeof nU || null === nU ? {
            label: nU
          } : nU
        }
        hasEdge(UU, jU, eU) {
          return (1 === arguments.length ? AU(this._isDirected, UU) : uU(this._isDirected, UU, jU, eU)) in this._edgeLabels
        }
        removeEdge(UU, jU, eU) {
          let nU = 1 === arguments.length ? AU(this._isDirected, UU) : uU(this._isDirected, UU, jU, eU),
            FU = this._edgeObjs[nU];
          if (FU) {
            let UU = FU.v,
              jU = FU.w;
            delete this._edgeLabels[nU], delete this._edgeObjs[nU], qU(this._preds[jU], UU), qU(this._sucs[UU], jU), delete this._in[jU][nU], delete this._out[UU][nU], this._edgeCount--
          }
          return this
        }
        inEdges(UU, jU) {
          return this.isDirected() ? this.filterEdges(this._in[UU], UU, jU) : this.nodeEdges(UU, jU)
        }
        outEdges(UU, jU) {
          return this.isDirected() ? this.filterEdges(this._out[UU], UU, jU) : this.nodeEdges(UU, jU)
        }
        nodeEdges(UU, jU) {
          if (UU in this._nodes) return this.filterEdges({
            ...this._in[UU],
            ...this._out[UU]
          }, UU, jU)
        }
        _removeFromParentsChildList(UU) {
          delete this._children[this._parent[UU]][UU]
        }
        filterEdges(UU, jU, eU) {
          if (!UU) return;
          let nU = Object.values(UU);
          return eU ? nU.filter((UU => UU.v === jU && UU.w === eU || UU.v === eU && UU.w === jU)) : nU
        }
      };

    function wU(UU, jU) {
      UU[jU] ? UU[jU]++ : UU[jU] = 1
    }

    function qU(UU, jU) {
      void 0 !== UU[jU] && !--UU[jU] && delete UU[jU]
    }

    function uU(UU, jU, eU, nU) {
      let FU = "" + jU,
        OU = "" + eU;
      if (!UU && FU > OU) {
        let UU = FU;
        FU = OU, OU = UU
      }
      return FU + "\x01" + OU + "\x01" + (void 0 === nU ? "\0" : nU)
    }

    function AU(UU, jU) {
      return uU(UU, jU.v, jU.w, jU.name)
    }

    function lU(UU) {
      let jU = {
          options: {
            directed: UU.isDirected(),
            multigraph: UU.isMultigraph(),
            compound: UU.isCompound()
          },
          nodes: JU(UU),
          edges: WU(UU)
        },
        eU = UU.graph();
      return void 0 !== eU && (jU.value = structuredClone(eU)), jU
    }

    function JU(UU) {
      return UU.nodes().map((jU => {
        let eU = UU.node(jU),
          nU = UU.parent(jU),
          FU = {
            v: jU
          };
        return void 0 !== eU && (FU.value = eU), void 0 !== nU && (FU.parent = nU), FU
      }))
    }

    function WU(UU) {
      return UU.edges().map((jU => {
        let eU = UU.edge(jU),
          nU = {
            v: jU.v,
            w: jU.w
          };
        return void 0 !== jU.name && (nU.name = jU.name), void 0 !== eU && (nU.value = eU), nU
      }))
    }

    function aU(UU) {
      let jU = new TU(UU.options);
      return void 0 !== UU.value && jU.setGraph(UU.value), UU.nodes.forEach((UU => {
        jU.setNode(UU.v, UU.value), UU.parent && jU.setParent(UU.v, UU.parent)
      })), UU.edges.forEach((UU => {
        jU.setEdge({
          v: UU.v,
          w: UU.w,
          name: UU.name
        }, UU.value)
      })), jU
    }
    KU({}, {
      read: () => aU,
      write: () => lU
    });
    var zU = {};
    KU(zU, {
      CycleException: () => EU,
      bellmanFord: () => tU,
      components: () => HU,
      dijkstra: () => LU,
      dijkstraAll: () => SU,
      findCycles: () => NU,
      floydWarshall: () => oU,
      isAcyclic: () => ZU,
      postorder: () => GU,
      preorder: () => hU,
      prim: () => VU,
      shortestPaths: () => yU,
      tarjan: () => cU,
      topsort: () => BU
    });
    var fU = () => 1;

    function tU(UU, jU, eU, nU) {
      return function(UU, jU, eU, nU) {
        let FU, OU = {},
          pU = 0,
          KU = UU.nodes(),
          TU = function(UU) {
            let jU = OU[UU.v],
              nU = OU[UU.w];
            if (!jU || !nU) return;
            let pU = eU(UU);
            jU.distance + pU < nU.distance && (OU[UU.w] = {
              distance: jU.distance + pU,
              predecessor: UU.v
            }, FU = !0)
          },
          wU = function() {
            KU.forEach((function(UU) {
              nU(UU).forEach((function(jU) {
                let eU = jU.v === UU ? jU.v : jU.w,
                  nU = eU === jU.v ? jU.w : jU.v;
                TU({
                  v: eU,
                  w: nU
                })
              }))
            }))
          };
        KU.forEach((function(UU) {
          let eU = UU === jU ? 0 : Number.POSITIVE_INFINITY;
          OU[UU] = {
            distance: eU,
            predecessor: ""
          }
        }));
        let qU = KU.length;
        for (let uU = 1; uU < qU && (FU = !1, pU++, wU(), FU); uU++);
        if (pU === qU - 1 && (FU = !1, wU(), FU)) throw new Error("The graph contains a negative weight cycle");
        return OU
      }(UU, String(jU), eU || fU, nU || function(jU) {
        var eU;
        return null != (eU = UU.outEdges(jU)) ? eU : []
      })
    }

    function HU(UU) {
      let jU, eU = {},
        nU = [];

      function FU(nU) {
        var OU, pU;
        nU in eU || (eU[nU] = !0, jU.push(nU), null == (OU = UU.successors(nU)) || OU.forEach(FU), null == (pU = UU.predecessors(nU)) || pU.forEach(FU))
      }
      return UU.nodes().forEach((function(UU) {
        jU = [], FU(UU), jU.length && nU.push(jU)
      })), nU
    }
    var DU = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((UU => UU.key))
        }
        has(UU) {
          return UU in this._keyIndices
        }
        priority(UU) {
          let jU = this._keyIndices[UU];
          if (void 0 !== jU) return this._arr[jU].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(UU, jU) {
          let eU = this._keyIndices,
            nU = String(UU);
          if (!(nU in eU)) {
            let UU = this._arr,
              FU = UU.length;
            return eU[nU] = FU, UU.push({
              key: nU,
              priority: jU
            }), this._decrease(FU), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let UU = this._arr.pop();
          return delete this._keyIndices[UU.key], this._heapify(0), UU.key
        }
        decrease(UU, jU) {
          let eU = this._keyIndices[UU];
          if (void 0 === eU) throw new Error(`Key not found: ${UU}`);
          let nU = this._arr[eU].priority;
          if (jU > nU) throw new Error(`New priority is greater than current priority. Key: ${UU} Old: ${nU} New: ${jU}`);
          this._arr[eU].priority = jU, this._decrease(eU)
        }
        _heapify(UU) {
          let jU = this._arr,
            eU = 2 * UU,
            nU = eU + 1,
            FU = UU;
          eU < jU.length && (FU = jU[eU].priority < jU[FU].priority ? eU : FU, nU < jU.length && (FU = jU[nU].priority < jU[FU].priority ? nU : FU), FU !== UU && (this._swap(UU, FU), this._heapify(FU)))
        }
        _decrease(UU) {
          let jU, eU = this._arr,
            nU = eU[UU].priority;
          for (; 0 !== UU && (jU = UU >> 1, !(eU[jU].priority < nU));) this._swap(UU, jU), UU = jU
        }
        _swap(UU, jU) {
          let eU = this._arr,
            nU = this._keyIndices,
            FU = eU[UU],
            OU = eU[jU];
          eU[UU] = OU, eU[jU] = FU, nU[OU.key] = UU, nU[FU.key] = jU
        }
      },
      RU = () => 1;

    function LU(UU, jU, eU, nU) {
      return function(UU, jU, eU, nU) {
        let FU, OU, pU = {},
          KU = new DU,
          TU = function(UU) {
            let jU = UU.v !== FU ? UU.v : UU.w,
              nU = pU[jU];
            if (!nU) return;
            let TU = eU(UU),
              wU = OU.distance + TU;
            if (TU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + TU);
            wU < nU.distance && (nU.distance = wU, nU.predecessor = FU, KU.decrease(jU, wU))
          };
        for (UU.nodes().forEach((function(UU) {
            let eU = UU === jU ? 0 : Number.POSITIVE_INFINITY;
            pU[UU] = {
              distance: eU,
              predecessor: ""
            }, KU.add(UU, eU)
          })); KU.size() > 0;) {
          FU = KU.removeMin();
          let UU = pU[FU];
          if (!UU || UU.distance === Number.POSITIVE_INFINITY) break;
          OU = UU, nU(FU).forEach(TU)
        }
        return pU
      }(UU, String(jU), eU || RU, nU || function(jU) {
        var eU;
        return null != (eU = UU.outEdges(jU)) ? eU : []
      })
    }

    function SU(UU, jU, eU) {
      return UU.nodes().reduce((function(nU, FU) {
        return nU[FU] = LU(UU, FU, jU, eU), nU
      }), {})
    }

    function cU(UU) {
      let jU = 0,
        eU = [],
        nU = {},
        FU = [];

      function OU(pU) {
        var KU;
        let TU = nU[pU] = {
          onStack: !0,
          lowlink: jU,
          index: jU++
        };
        if (eU.push(pU), null == (KU = UU.successors(pU)) || KU.forEach((function(UU) {
            if (UU in nU) {
              let jU = nU[UU];
              null != jU && jU.onStack && (TU.lowlink = Math.min(TU.lowlink, jU.index))
            } else {
              OU(UU);
              let jU = nU[UU];
              jU && (TU.lowlink = Math.min(TU.lowlink, jU.lowlink))
            }
          })), TU.lowlink === TU.index) {
          let UU, jU = [];
          do {
            UU = eU.pop();
            let FU = nU[UU];
            FU && (FU.onStack = !1), jU.push(UU)
          } while (pU !== UU);
          FU.push(jU)
        }
      }
      return UU.nodes().forEach((function(UU) {
        UU in nU || OU(UU)
      })), FU
    }

    function NU(UU) {
      return cU(UU).filter((function(jU) {
        var eU;
        let nU = jU[0];
        return !!nU && (jU.length > 1 || 1 === jU.length && (null != (eU = UU.outEdges(nU, nU)) ? eU : []).length > 0)
      }))
    }
    var XU = () => 1;

    function oU(UU, jU, eU) {
      return function(UU, jU, eU) {
        let nU = {},
          FU = UU.nodes();
        return FU.forEach((function(UU) {
          let OU = {};
          nU[UU] = OU, OU[UU] = {
            distance: 0,
            predecessor: ""
          }, FU.forEach((function(jU) {
            UU !== jU && (OU[jU] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), eU(UU).forEach((function(eU) {
            let nU = eU.v === UU ? eU.w : eU.v,
              FU = jU(eU);
            OU[nU] = {
              distance: FU,
              predecessor: UU
            }
          }))
        })), FU.forEach((function(UU) {
          let jU = nU[UU];
          jU && FU.forEach((function(eU) {
            let OU = nU[eU];
            OU && FU.forEach((function(eU) {
              let nU = OU[UU],
                FU = jU[eU],
                pU = OU[eU];
              if (nU && FU && pU) {
                let UU = nU.distance + FU.distance;
                UU < pU.distance && (pU.distance = UU, pU.predecessor = FU.predecessor)
              }
            }))
          }))
        })), nU
      }(UU, jU || XU, eU || function(jU) {
        var eU;
        return null != (eU = UU.outEdges(jU)) ? eU : []
      })
    }
    var EU = class extends Error {
      constructor(UU) {
        super(UU), this.name = "CycleException"
      }
    };

    function BU(UU) {
      let jU = {},
        eU = {},
        nU = [];
      if (UU.sinks().forEach((function FU(OU) {
          var pU;
          if (OU in eU) throw new EU;
          OU in jU || (eU[OU] = !0, jU[OU] = !0, null == (pU = UU.predecessors(OU)) || pU.forEach(FU), delete eU[OU], nU.push(OU))
        })), Object.keys(jU).length !== UU.nodeCount()) throw new EU;
      return nU
    }

    function ZU(UU) {
      try {
        BU(UU)
      } catch (jU) {
        if (jU instanceof EU) return !1;
        throw jU
      }
      return !0
    }

    function rU(UU, jU, eU, nU, FU) {
      Array.isArray(jU) || (jU = [jU]);
      let OU = jU => {
          var eU;
          return null != (eU = UU.isDirected() ? UU.successors(jU) : UU.neighbors(jU)) ? eU : []
        },
        pU = {};
      return jU.forEach((function(jU) {
        if (!UU.hasNode(jU)) throw new Error("Graph does not have node: " + jU);
        FU = YU(UU, jU, "post" === eU, pU, OU, nU, FU)
      })), FU
    }

    function YU(UU, jU, eU, nU, FU, OU, pU) {
      return jU in nU || (nU[jU] = !0, eU || (pU = OU(pU, jU)), FU(jU).forEach((function(jU) {
        pU = YU(UU, jU, eU, nU, FU, OU, pU)
      })), eU && (pU = OU(pU, jU))), pU
    }

    function IU(UU, jU, eU) {
      return rU(UU, jU, eU, (function(UU, jU) {
        return UU.push(jU), UU
      }), [])
    }

    function GU(UU, jU) {
      return IU(UU, jU, "post")
    }

    function hU(UU, jU) {
      return IU(UU, jU, "pre")
    }

    function VU(UU, jU) {
      var eU;
      let nU, FU = new TU,
        OU = {},
        pU = new DU;

      function KU(UU) {
        let eU = UU.v === nU ? UU.w : UU.v,
          FU = pU.priority(eU);
        if (void 0 !== FU) {
          let KU = jU(UU);
          KU < FU && (OU[eU] = nU, pU.decrease(eU, KU))
        }
      }
      if (0 === UU.nodeCount()) return FU;
      UU.nodes().forEach((function(UU) {
        pU.add(UU, Number.POSITIVE_INFINITY), FU.setNode(UU)
      }));
      let wU = UU.nodes()[0];
      void 0 !== wU && pU.decrease(wU, 0);
      let qU = !1;
      for (; pU.size() > 0;) {
        if (nU = pU.removeMin(), nU in OU) FU.setEdge(nU, OU[nU]);
        else {
          if (qU) throw new Error("Input graph is not connected: " + UU);
          qU = !0
        }
        null == (eU = UU.nodeEdges(nU)) || eU.forEach(KU)
      }
      return FU
    }

    function yU(UU, jU, eU, nU) {
      return function(UU, jU, eU, nU) {
        if (void 0 === eU) return LU(UU, jU, eU, nU);
        let FU = !1,
          OU = UU.nodes();
        for (let pU = 0; pU < OU.length; pU++) {
          let KU = OU[pU];
          if (void 0 === KU) continue;
          let TU = nU(KU);
          for (let UU = 0; UU < TU.length; UU++) {
            let jU = TU[UU];
            if (!jU) continue;
            let nU = jU.v === KU ? jU.v : jU.w;
            eU({
              v: nU,
              w: nU === jU.v ? jU.w : jU.v
            }) < 0 && (FU = !0)
          }
          if (FU) return tU(UU, jU, eU, nU)
        }
        return LU(UU, jU, eU, nU)
      }(UU, jU, eU, null != nU ? nU : jU => {
        var eU;
        return null != (eU = UU.outEdges(jU)) ? eU : []
      })
    }
    var iU = TU;

    function gU(UU, jU, eU, nU) {
      let FU = nU;
      for (; UU.hasNode(FU);) FU = dU(nU);
      return eU.dummy = jU, UU.setNode(FU, eU), FU
    }

    function QU(UU) {
      let jU = new iU({
        multigraph: UU.isMultigraph()
      }).setGraph(UU.graph());
      return UU.nodes().forEach((eU => {
        UU.children(eU).length || jU.setNode(eU, UU.node(eU))
      })), UU.edges().forEach((eU => {
        jU.setEdge(eU, UU.edge(eU))
      })), jU
    }

    function CU(UU, jU) {
      let eU, nU, FU = UU.x,
        OU = UU.y,
        pU = jU.x - FU,
        KU = jU.y - OU,
        TU = UU.width / 2,
        wU = UU.height / 2;
      if (!pU && !KU) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(KU) * TU > Math.abs(pU) * wU ? (KU < 0 && (wU = -wU), eU = wU * pU / KU, nU = wU) : (pU < 0 && (TU = -TU), eU = TU, nU = TU * KU / pU), {
        x: FU + eU,
        y: OU + nU
      }
    }

    function mU(UU) {
      let jU = Uj(MU(UU) + 1).map((() => []));
      return UU.nodes().forEach((eU => {
        let nU = UU.node(eU),
          FU = nU.rank;
        void 0 !== FU && (jU[FU] || (jU[FU] = []), jU[FU][nU.order] = eU)
      })), jU
    }

    function kU(UU, jU, eU, nU) {
      let FU = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (FU.rank = eU, FU.order = nU), gU(UU, "border", FU, jU)
    }
    var sU = 65535;

    function bU(UU, jU) {
      if (jU.length > sU) {
        let eU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU,
            eU = [];
          for (let nU = 0; nU < UU.length; nU += jU) {
            let FU = UU.slice(nU, nU + jU);
            eU.push(FU)
          }
          return eU
        }(jU);
        return UU(...eU.map((jU => UU(...jU))))
      }
      return UU(...jU)
    }

    function MU(UU) {
      let jU = UU.nodes().map((jU => {
        let eU = UU.node(jU).rank;
        return void 0 === eU ? Number.MIN_VALUE : eU
      }));
      return bU(Math.max, jU)
    }

    function xU(UU, jU) {
      let eU = Date.now();
      try {
        return jU()
      } finally {
        console.log(UU + " time: " + (Date.now() - eU) + "ms")
      }
    }

    function vU(UU, jU) {
      return jU()
    }
    var PU = 0;

    function dU(UU) {
      return UU + "" + ++PU
    }

    function Uj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == jU && (jU = UU, UU = 0);
      let nU = UU => UU < jU;
      eU < 0 && (nU = UU => jU < UU);
      let FU = [];
      for (let OU = UU; nU(OU); OU += eU) FU.push(OU);
      return FU
    }

    function jj(UU, jU) {
      let eU = {};
      for (let nU of jU) void 0 !== UU[nU] && (eU[nU] = UU[nU]);
      return eU
    }

    function ej(UU, jU) {
      let eU;
      return eU = "string" == typeof jU ? UU => UU[jU] : jU, Object.entries(UU).reduce(((UU, jU) => {
        let [nU, FU] = jU;
        return UU[nU] = eU(FU, nU), UU
      }), {})
    }
    var nj = "\0";

    function Fj(UU, jU, eU) {
      var nU, FU, OU, pU, KU, TU;
      if (!(UU && jU && eU && "edge" === jU.dummy && "edge" === eU.dummy && jU.edgeObj && eU.edgeObj && UU[jU.edgeObj.v] && UU[eU.edgeObj.v] && UU[jU.edgeObj.w] && UU[eU.edgeObj.w])) return 0;
      let wU = !0;
      jU.edgeObj.w === eU.edgeObj.w && (wU = !1);
      let qU = wU ? null != (FU = null == (nU = UU[jU.edgeObj.v]) ? void 0 : nU.rank) ? FU : NaN : null != (pU = null == (OU = UU[jU.edgeObj.w]) ? void 0 : OU.rank) ? pU : NaN,
        uU = Object.entries(UU).find((UU => {
          var eU, nU;
          return (null == (eU = UU[1].edgeObj) ? void 0 : eU.v) === jU.edgeObj.v && (null == (nU = UU[1].edgeObj) ? void 0 : nU.w) === jU.edgeObj.w && UU[1].rank === qU
        })),
        AU = Object.entries(UU).find((UU => {
          var jU, nU;
          return (null == (jU = UU[1].edgeObj) ? void 0 : jU.v) === eU.edgeObj.v && (null == (nU = UU[1].edgeObj) ? void 0 : nU.w) === eU.edgeObj.w && UU[1].rank === qU
        }));
      if (!uU || !AU) return 0;
      let lU = null != (KU = uU[1].order) ? KU : NaN,
        JU = null != (TU = AU[1].order) ? TU : NaN;
      return isNaN(lU - JU) ? 0 : lU - JU
    }
    var Oj = "3.1.1";

    function pj(UU) {
      UU._prev._next = UU._next, UU._next._prev = UU._prev, delete UU._next, delete UU._prev
    }

    function Kj(UU, jU) {
      if ("_next" !== UU && "_prev" !== UU) return jU
    }
    var Tj = class {
        constructor() {
          FU(this, "_sentinel");
          let UU = {};
          UU._next = UU._prev = UU, this._sentinel = UU
        }
        dequeue() {
          let UU = this._sentinel,
            jU = UU._prev;
          if (jU !== UU) return pj(jU), jU
        }
        enqueue(UU) {
          let jU = this._sentinel;
          UU._prev && UU._next && pj(UU), UU._next = jU._next, jU._next._prev = UU, jU._next = UU, UU._prev = jU
        }
        toString() {
          let UU = [],
            jU = this._sentinel,
            eU = jU._prev;
          for (; eU !== jU;) UU.push(JSON.stringify(eU, Kj)), eU = eU._prev;
          return "[" + UU.join(", ") + "]"
        }
      },
      wj = () => 1;

    function qj(UU, jU) {
      if (UU.nodeCount() <= 1) return [];
      let eU = function(UU, jU) {
        let eU = new iU,
          nU = 0,
          FU = 0;
        UU.nodes().forEach((UU => {
          eU.setNode(UU, {
            v: UU,
            in: 0,
            out: 0
          })
        })), UU.edges().forEach((UU => {
          let OU = eU.edge(UU.v, UU.w) || 0,
            pU = jU(UU),
            KU = OU + pU;
          eU.setEdge(UU.v, UU.w, KU);
          let TU = eU.node(UU.v),
            wU = eU.node(UU.w);
          FU = Math.max(FU, TU.out += pU), nU = Math.max(nU, wU.in += pU)
        }));
        let OU = function(UU) {
            let jU = [];
            for (let eU = 0; eU < UU; eU++) jU.push(eU);
            return jU
          }(FU + nU + 3).map((() => new Tj)),
          pU = nU + 1;
        return eU.nodes().forEach((UU => {
          Aj(OU, pU, eU.node(UU))
        })), {
          graph: eU,
          buckets: OU,
          zeroIdx: pU
        }
      }(UU, jU || wj);
      return function(UU, jU, eU) {
        var nU;
        let FU, OU = [],
          pU = jU[jU.length - 1],
          KU = jU[0];
        for (; UU.nodeCount();) {
          for (; FU = KU.dequeue();) uj(UU, jU, eU, FU);
          for (; FU = pU.dequeue();) uj(UU, jU, eU, FU);
          if (UU.nodeCount())
            for (let pU = jU.length - 2; pU > 0; --pU)
              if (FU = null == (nU = jU[pU]) ? void 0 : nU.dequeue(), FU) {
                OU = OU.concat(uj(UU, jU, eU, FU, !0) || []);
                break
              }
        }
        return OU
      }(eU.graph, eU.buckets, eU.zeroIdx).flatMap((jU => UU.outEdges(jU.v, jU.w) || []))
    }

    function uj(UU, jU, eU, nU, FU) {
      let OU = [],
        pU = FU ? OU : void 0;
      return (UU.inEdges(nU.v) || []).forEach((nU => {
        let pU = UU.edge(nU),
          KU = UU.node(nU.v);
        FU && OU.push({
          v: nU.v,
          w: nU.w
        }), KU.out -= pU, Aj(jU, eU, KU)
      })), (UU.outEdges(nU.v) || []).forEach((nU => {
        let FU = UU.edge(nU),
          OU = nU.w,
          pU = UU.node(OU);
        pU.in -= FU, Aj(jU, eU, pU)
      })), UU.removeNode(nU.v), pU
    }

    function Aj(UU, jU, eU) {
      var nU, FU, OU;
      eU.out ? eU.in ? null == (OU = UU[eU.out - eU.in + jU]) || OU.enqueue(eU) : null == (FU = UU[UU.length - 1]) || FU.enqueue(eU) : null == (nU = UU[0]) || nU.enqueue(eU)
    }

    function lj(UU, jU) {
      var eU;
      ("greedy" === UU.graph().acyclicer ? qj(UU, (eU = UU, UU => eU.edge(UU).weight)) : function(UU, jU) {
        let eU = [],
          nU = {},
          FU = {};

        function OU(jU) {
          Object.hasOwn(FU, jU) || (FU[jU] = !0, nU[jU] = !0, UU.outEdges(jU).forEach((UU => {
            Object.hasOwn(nU, UU.w) ? eU.push(UU) : OU(UU.w)
          })), delete nU[jU])
        }

        function pU(OU) {
          var KU;
          Object.hasOwn(FU, OU) || (FU[OU] = !0, nU[OU] = !0, null == (KU = UU.outEdges(OU)) || KU.forEach((FU => {
            var KU, TU;
            Object.hasOwn(nU, FU.w) || (null == (KU = jU.node(OU)) ? void 0 : KU.rank) > (null == (TU = jU.node(FU.w)) ? void 0 : TU.rank) && function(UU, jU, eU) {
              let nU = new Set;

              function FU(jU) {
                var OU;
                if (UU.sources().includes(jU)) return !0;
                nU.add(jU);
                for (let pU of null != (OU = UU.inEdges(jU)) ? OU : [])
                  if ((pU.v !== eU.v || pU.w !== eU.w) && !nU.has(pU.v) && FU(pU.v)) return !0;
                return !1
              }
              return FU(jU)
            }(UU, FU.w, FU) ? eU.push(FU) : pU(FU.w)
          })), delete nU[OU])
        }
        let KU = OU;
        return jU && "function" == typeof jU.node && (KU = pU), UU.sources().forEach(KU), UU.nodes().forEach(KU), eU
      }(UU, null != jU ? jU : null)).forEach((jU => {
        let eU = UU.edge(jU);
        UU.removeEdge(jU), eU.forwardName = jU.name, eU.reversed = !0, UU.setEdge(jU.w, jU.v, eU, dU("rev"))
      }))
    }

    function Jj(UU) {
      UU.graph().dummyChains = [], UU.edges().forEach((jU => function(UU, jU) {
        let eU, nU, FU, OU = jU.v,
          pU = UU.node(OU).rank,
          KU = jU.w,
          TU = UU.node(KU).rank,
          wU = jU.name,
          qU = UU.edge(jU),
          uU = qU.labelRank;
        if (TU === pU + 1) return;
        for (UU.removeEdge(jU), FU = 0, ++pU; pU < TU; ++FU, ++pU) qU.points = [], nU = {
          width: 0,
          height: 0,
          edgeLabel: qU,
          edgeObj: jU,
          rank: pU
        }, eU = gU(UU, "edge", nU, "_d"), pU === uU && (nU.width = qU.width, nU.height = qU.height, nU.dummy = "edge-label", nU.labelpos = qU.labelpos), UU.setEdge(OU, eU, {
          weight: qU.weight
        }, wU), 0 === FU && UU.graph().dummyChains.push(eU), OU = eU;
        UU.setEdge(OU, KU, {
          weight: qU.weight
        }, wU)
      }(UU, jU)))
    }

    function Wj(UU) {
      let jU = {};
      UU.sources().forEach((function eU(nU) {
        let FU = UU.node(nU);
        if (Object.hasOwn(jU, nU)) return FU.rank;
        jU[nU] = !0;
        let OU = UU.outEdges(nU),
          pU = OU ? OU.map((jU => null == jU ? Number.POSITIVE_INFINITY : eU(jU.w) - UU.edge(jU).minlen)) : [],
          KU = bU(Math.min, pU);
        return KU === Number.POSITIVE_INFINITY && (KU = 0), FU.rank = KU
      }))
    }

    function aj(UU, jU) {
      return UU.node(jU.w).rank - UU.node(jU.v).rank - UU.edge(jU).minlen
    }
    var zj = function(UU) {
      let jU = new iU({
          directed: !1
        }),
        eU = UU.nodes();
      if (0 === eU.length) throw new Error("Graph must have at least one node");
      let nU, FU, OU = eU[0],
        pU = UU.nodeCount();
      for (jU.setNode(OU, {}); fj(jU, UU) < pU && (nU = tj(jU, UU), nU);) FU = jU.hasNode(nU.v) ? aj(UU, nU) : -aj(UU, nU), Hj(jU, UU, FU);
      return jU
    };

    function fj(UU, jU) {
      return UU.nodes().forEach((function eU(nU) {
        let FU = jU.nodeEdges(nU);
        FU && FU.forEach((FU => {
          let OU = FU.v,
            pU = nU === OU ? FU.w : OU;
          !UU.hasNode(pU) && !aj(jU, FU) && (UU.setNode(pU, {}), UU.setEdge(nU, pU, {}), eU(pU))
        }))
      })), UU.nodeCount()
    }

    function tj(UU, jU) {
      return jU.edges().reduce(((eU, nU) => {
        let FU = Number.POSITIVE_INFINITY;
        return UU.hasNode(nU.v) !== UU.hasNode(nU.w) && (FU = aj(jU, nU)), FU < eU[0] ? [FU, nU] : eU
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Hj(UU, jU, eU) {
      UU.nodes().forEach((UU => jU.node(UU).rank += eU))
    }
    var {
      preorder: Dj,
      postorder: Rj
    } = zU, Lj = Sj;

    function Sj(UU) {
      UU = function(UU) {
        let jU = (new iU).setGraph(UU.graph());
        return UU.nodes().forEach((eU => jU.setNode(eU, UU.node(eU)))), UU.edges().forEach((eU => {
          let nU = jU.edge(eU.v, eU.w) || {
              weight: 0,
              minlen: 1
            },
            FU = UU.edge(eU);
          jU.setEdge(eU.v, eU.w, {
            weight: nU.weight + FU.weight,
            minlen: Math.max(nU.minlen, FU.minlen)
          })
        })), jU
      }(UU), Wj(UU);
      let jU, eU, nU = zj(UU);
      for (Xj(nU), cj(nU, UU); jU = Ej(nU);) eU = Bj(nU, UU, jU), Zj(nU, UU, jU, eU)
    }

    function cj(UU, jU) {
      let eU = Rj(UU, UU.nodes());
      eU = eU.slice(0, eU.length - 1), eU.forEach((eU => function(UU, jU, eU) {
        let nU = UU.node(eU).parent,
          FU = UU.edge(eU, nU);
        FU.cutvalue = Nj(UU, jU, eU)
      }(UU, jU, eU)))
    }

    function Nj(UU, jU, eU) {
      let nU = UU.node(eU).parent,
        FU = !0,
        OU = jU.edge(eU, nU),
        pU = 0;
      OU || (FU = !1, OU = jU.edge(nU, eU)), pU = OU.weight;
      let KU = jU.nodeEdges(eU);
      return KU && KU.forEach((OU => {
        let KU = OU.v === eU,
          TU = KU ? OU.w : OU.v;
        if (TU !== nU) {
          let nU = KU === FU,
            wU = jU.edge(OU).weight;
          if (pU += nU ? wU : -wU, function(UU, jU, eU) {
              return UU.hasEdge(jU, eU)
            }(UU, eU, TU)) {
            let jU = UU.edge(eU, TU).cutvalue;
            pU += nU ? -jU : jU
          }
        }
      })), pU
    }

    function Xj(UU, jU) {
      arguments.length < 2 && (jU = UU.nodes()[0]), oj(UU, {}, 1, jU)
    }

    function oj(UU, jU, eU, nU, FU) {
      let OU = eU,
        pU = UU.node(nU);
      jU[nU] = !0;
      let KU = UU.neighbors(nU);
      return KU && KU.forEach((FU => {
        Object.hasOwn(jU, FU) || (eU = oj(UU, jU, eU, FU, nU))
      })), pU.low = OU, pU.lim = eU++, FU ? pU.parent = FU : delete pU.parent, eU
    }

    function Ej(UU) {
      return UU.edges().find((jU => UU.edge(jU).cutvalue < 0))
    }

    function Bj(UU, jU, eU) {
      let nU = eU.v,
        FU = eU.w;
      jU.hasEdge(nU, FU) || (nU = eU.w, FU = eU.v);
      let OU = UU.node(nU),
        pU = UU.node(FU),
        KU = OU,
        TU = !1;
      return OU.lim > pU.lim && (KU = pU, TU = !0), jU.edges().filter((jU => TU === rj(UU, UU.node(jU.v), KU) && TU !== rj(UU, UU.node(jU.w), KU))).reduce(((UU, eU) => aj(jU, eU) < aj(jU, UU) ? eU : UU))
    }

    function Zj(UU, jU, eU, nU) {
      let FU = eU.v,
        OU = eU.w;
      UU.removeEdge(FU, OU), UU.setEdge(nU.v, nU.w, {}), Xj(UU), cj(UU, jU),
        function(UU, jU) {
          let eU = UU.nodes().find((jU => !UU.node(jU).parent));
          if (!eU) return;
          let nU = Dj(UU, [eU]);
          nU = nU.slice(1), nU.forEach((eU => {
            let nU = UU.node(eU).parent,
              FU = jU.edge(eU, nU),
              OU = !1;
            FU || (FU = jU.edge(nU, eU), OU = !0), jU.node(eU).rank = jU.node(nU).rank + (OU ? FU.minlen : -FU.minlen)
          }))
        }(UU, jU)
    }

    function rj(UU, jU, eU) {
      return eU.low <= jU.lim && jU.lim <= eU.lim
    }
    Sj.initLowLimValues = Xj, Sj.initCutValues = cj, Sj.calcCutValue = Nj, Sj.leaveEdge = Ej, Sj.enterEdge = Bj, Sj.exchangeEdges = Zj;
    var Yj = function(UU) {
      let jU = UU.graph().ranker;
      if ("function" == typeof jU) return jU(UU);
      switch (jU) {
        case "network-simplex":
        default:
          Gj(UU);
          break;
        case "tight-tree":
          ! function(UU) {
            Wj(UU), zj(UU)
          }(UU);
          break;
        case "longest-path":
          Ij(UU);
        case "none":
      }
    };
    var Ij = Wj;

    function Gj(UU) {
      Lj(UU)
    }
    var hj = function(UU) {
      let jU = function(UU) {
          let jU = {},
            eU = 0;

          function nU(FU) {
            let OU = eU;
            UU.children(FU).forEach(nU), jU[FU] = {
              low: OU,
              lim: eU++
            }
          }
          return UU.children(nj).forEach(nU), jU
        }(UU),
        eU = UU.graph();
      if (!Array.isArray(eU.dummyChains)) return;
      eU.dummyChains.forEach((eU => {
        let nU = UU.node(eU),
          FU = nU.edgeObj,
          OU = function(UU, jU, eU, nU) {
            let FU, OU = [],
              pU = [],
              KU = Math.min(jU[eU].low, jU[nU].low),
              TU = Math.max(jU[eU].lim, jU[nU].lim);
            FU = eU;
            do {
              FU = UU.parent(FU), OU.push(FU)
            } while (FU && (jU[FU].low > KU || TU > jU[FU].lim));
            let wU = FU,
              qU = nU;
            for (;
              (qU = UU.parent(qU)) !== wU;) pU.push(qU);
            return {
              path: OU.concat(pU.reverse()),
              lca: wU
            }
          }(UU, jU, FU.v, FU.w),
          pU = OU.path,
          KU = OU.lca,
          TU = 0,
          wU = pU[TU],
          qU = !0;
        for (; eU !== FU.w;) {
          if (nU = UU.node(eU), qU) {
            for (;
              (wU = pU[TU]) !== KU && UU.node(wU).maxRank < nU.rank;) TU++;
            wU === KU && (qU = !1)
          }
          if (!qU) {
            for (; TU < pU.length - 1 && UU.node(pU[TU + 1]).minRank <= nU.rank;) TU++;
            wU = pU[TU]
          }
          void 0 !== wU && UU.setParent(eU, wU), eU = UU.successors(eU)[0]
        }
      }))
    };

    function Vj(UU) {
      let jU = gU(UU, "root", {}, "_root"),
        eU = function(UU) {
          let jU = {};

          function eU(nU, FU) {
            let OU = UU.children(nU);
            OU && OU.length && OU.forEach((UU => eU(UU, FU + 1))), jU[nU] = FU
          }
          return UU.children(nj).forEach((UU => eU(UU, 1))), jU
        }(UU),
        nU = Object.values(eU),
        FU = bU(Math.max, nU) - 1,
        OU = 2 * FU + 1;
      UU.graph().nestingRoot = jU, UU.edges().forEach((jU => UU.edge(jU).minlen *= OU));
      let pU = function(UU) {
        return UU.edges().reduce(((jU, eU) => jU + UU.edge(eU).weight), 0)
      }(UU) + 1;
      UU.children(nj).forEach((nU => {
        yj(UU, jU, OU, pU, FU, eU, nU)
      })), UU.graph().nodeRankFactor = OU
    }

    function yj(UU, jU, eU, nU, FU, OU, pU) {
      var KU;
      let TU = UU.children(pU);
      if (!TU.length) return void(pU !== jU && UU.setEdge(jU, pU, {
        weight: 0,
        minlen: eU
      }));
      let wU = kU(UU, "_bt"),
        qU = kU(UU, "_bb"),
        uU = UU.node(pU);
      UU.setParent(wU, pU), uU.borderTop = wU, UU.setParent(qU, pU), uU.borderBottom = qU, TU.forEach((KU => {
        var TU;
        yj(UU, jU, eU, nU, FU, OU, KU);
        let uU = UU.node(KU),
          AU = uU.borderTop ? uU.borderTop : KU,
          lU = uU.borderBottom ? uU.borderBottom : KU,
          JU = uU.borderTop ? nU : 2 * nU,
          WU = AU !== lU ? 1 : FU - (null != (TU = OU[pU]) ? TU : 0) + 1;
        UU.setEdge(wU, AU, {
          weight: JU,
          minlen: WU,
          nestingEdge: !0
        }), UU.setEdge(lU, qU, {
          weight: JU,
          minlen: WU,
          nestingEdge: !0
        })
      })), UU.parent(pU) || UU.setEdge(jU, wU, {
        weight: 0,
        minlen: FU + (null != (KU = OU[pU]) ? KU : 0)
      })
    }
    var ij = function(UU) {
      UU.children(nj).forEach((function jU(eU) {
        let nU = UU.children(eU),
          FU = UU.node(eU);
        if (nU.length && nU.forEach(jU), FU && Object.hasOwn(FU, "minRank")) {
          FU.borderLeft = [], FU.borderRight = [];
          for (let jU = FU.minRank, nU = FU.maxRank + 1; jU < nU; ++jU) gj(UU, "borderLeft", "_bl", eU, FU, jU), gj(UU, "borderRight", "_br", eU, FU, jU)
        }
      }))
    };

    function gj(UU, jU, eU, nU, FU, OU) {
      let pU = {
          width: 0,
          height: 0,
          rank: OU,
          borderType: jU
        },
        KU = FU[jU][OU - 1],
        TU = gU(UU, "border", pU, eU);
      FU[jU][OU] = TU, UU.setParent(TU, nU), KU && UU.setEdge(KU, TU, {
        weight: 1
      })
    }

    function Qj(UU) {
      var jU;
      let eU = null == (jU = UU.graph().rankdir) ? void 0 : jU.toLowerCase();
      ("bt" === eU || "rl" === eU) && function(UU) {
        UU.nodes().forEach((jU => kj(UU.node(jU)))), UU.edges().forEach((jU => {
          var eU;
          let nU = UU.edge(jU);
          null == (eU = nU.points) || eU.forEach(kj), Object.hasOwn(nU, "y") && kj(nU)
        }))
      }(UU), ("lr" === eU || "rl" === eU) && (function(UU) {
        UU.nodes().forEach((jU => sj(UU.node(jU)))), UU.edges().forEach((jU => {
          var eU;
          let nU = UU.edge(jU);
          null == (eU = nU.points) || eU.forEach(sj), Object.hasOwn(nU, "x") && sj(nU)
        }))
      }(UU), Cj(UU))
    }

    function Cj(UU) {
      UU.nodes().forEach((jU => mj(UU.node(jU)))), UU.edges().forEach((jU => mj(UU.edge(jU))))
    }

    function mj(UU) {
      let jU = UU.width;
      UU.width = UU.height, UU.height = jU
    }

    function kj(UU) {
      UU.y = -UU.y
    }

    function sj(UU) {
      let jU = UU.x;
      UU.x = UU.y, UU.y = jU
    }

    function bj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eU = {},
        nU = UU.nodes().filter((jU => !UU.children(jU).length)),
        FU = nU.map((jU => UU.node(jU).rank)),
        OU = Uj(bU(Math.max, FU) + 1).map((() => []));
      return nU.sort(((jU, eU) => UU.node(jU).rank - UU.node(eU).rank)).forEach((function nU(FU) {
        if (eU[FU]) return;
        eU[FU] = !0;
        let pU = UU.node(FU);
        OU[pU.rank].push(FU);
        let KU = UU.successors(FU);
        KU && [...KU].sort(((eU, nU) => function(eU, nU) {
          let FU = UU.node(eU),
            OU = UU.node(nU);
          return Fj(jU, FU, OU)
        }(eU, nU))).forEach(nU)
      })), OU
    }

    function Mj(UU, jU) {
      let eU = 0;
      for (let nU = 1; nU < jU.length; ++nU) eU += xj(UU, jU[nU - 1], jU[nU]);
      return eU
    }

    function xj(UU, jU, eU) {
      let nU = function(UU, jU) {
          return UU.reduce(((UU, eU, nU) => (UU[eU] = jU[nU], UU)), {})
        }(eU, eU.map(((UU, jU) => jU))),
        FU = jU.flatMap((jU => {
          let eU = UU.outEdges(jU);
          return eU ? eU.map((jU => ({
            pos: nU[jU.w],
            weight: UU.edge(jU).weight
          }))).sort(((UU, jU) => UU.pos - jU.pos)) : []
        })),
        OU = 1;
      for (; OU < eU.length;) OU <<= 1;
      let pU = 2 * OU - 1;
      OU -= 1;
      let KU = new Array(pU).fill(0),
        TU = 0;
      return FU.forEach((UU => {
        let jU = UU.pos + OU;
        KU[jU] += UU.weight;
        let eU = 0;
        for (; jU > 0;) jU % 2 && (eU += KU[jU + 1]), jU = jU - 1 >> 1, KU[jU] += UU.weight;
        TU += UU.weight * eU
      })), TU
    }

    function vj(UU, jU) {
      let eU = {};
      return UU.forEach(((UU, jU) => {
          let nU = {
            indegree: 0,
            in: [],
            out: [],
            vs: [UU.v],
            i: jU
          };
          void 0 !== UU.barycenter && (nU.barycenter = UU.barycenter, nU.weight = UU.weight), eU[UU.v] = nU
        })), jU.edges().forEach((UU => {
          let jU = eU[UU.v],
            nU = eU[UU.w];
          void 0 !== jU && void 0 !== nU && (nU.indegree++, jU.out.push(nU))
        })),
        function(UU) {
          let jU = [];

          function eU(UU) {
            return jU => {
              jU.merged || (void 0 === jU.barycenter || void 0 === UU.barycenter || jU.barycenter >= UU.barycenter) && function(UU, jU) {
                let eU = 0,
                  nU = 0;
                UU.weight && (eU += UU.barycenter * UU.weight, nU += UU.weight), jU.weight && (eU += jU.barycenter * jU.weight, nU += jU.weight), UU.vs = jU.vs.concat(UU.vs), UU.barycenter = eU / nU, UU.weight = nU, UU.i = Math.min(jU.i, UU.i), jU.merged = !0
              }(UU, jU)
            }
          }

          function nU(jU) {
            return eU => {
              eU.in.push(jU), 0 === --eU.indegree && UU.push(eU)
            }
          }
          for (; UU.length;) {
            let FU = UU.pop();
            jU.push(FU), FU.in.reverse().forEach(eU(FU)), FU.out.forEach(nU(FU))
          }
          return jU.filter((UU => !UU.merged)).map((UU => jj(UU, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(eU).filter((UU => !UU.indegree)))
    }

    function Pj(UU, jU, eU, nU, FU) {
      let OU = {},
        pU = null,
        KU = null,
        TU = FU;
      "boolean" == typeof jU ? (TU = jU, OU = {}) : jU && (OU = jU, pU = null != eU ? eU : null, KU = null != nU ? nU : null);
      let wU = function(UU, jU) {
          let eU = {
            lhs: [],
            rhs: []
          };
          return UU.forEach((UU => {
            jU(UU) ? eU.lhs.push(UU) : eU.rhs.push(UU)
          })), eU
        }(UU, (UU => Object.hasOwn(UU, "barycenter"))),
        qU = wU.lhs,
        uU = wU.rhs.sort(((UU, jU) => jU.i - UU.i)),
        AU = [],
        lU = 0,
        JU = 0,
        WU = 0;
      qU.sort(function(UU, jU, eU) {
        return (nU, FU) => {
          if (nU.barycenter < FU.barycenter) return -1;
          if (nU.barycenter > FU.barycenter) return 1;
          if (UU && ("string" == typeof nU.vs[0] || "string" == typeof FU.vs[0])) {
            let eU = UU.node(nU.vs[0]),
              OU = UU.node(FU.vs[0]),
              pU = Fj(jU, eU, OU);
            if (0 !== pU) return pU
          }
          return eU ? FU.i - nU.i : nU.i - FU.i
        }
      }(KU, pU, !!TU));
      for (let [zU, fU] of Object.entries(OU)) {
        let UU = qU.findIndex((UU => UU.vs[0] === zU));
        qU.splice(UU + 1, 0, fU)
      }
      WU = dj(AU, uU, WU), qU.forEach((UU => {
        WU += UU.vs.length, AU.push(UU.vs), lU += UU.barycenter * UU.weight, JU += UU.weight, WU = dj(AU, uU, WU)
      }));
      let aU = {
        vs: AU.flat(1)
      };
      return JU && (aU.barycenter = lU / JU, aU.weight = JU), aU
    }

    function dj(UU, jU, eU) {
      let nU;
      for (; jU.length && (nU = jU[jU.length - 1]).i <= eU;) jU.pop(), UU.push(nU.vs), eU++;
      return eU
    }

    function Ue(UU, jU, eU, nU, FU) {
      var OU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU;
      let aU = null,
        zU = FU;
      "boolean" == typeof nU ? (zU = nU, aU = null) : void 0 !== nU && (aU = nU);
      let fU = UU.children(jU),
        tU = UU.node(jU),
        HU = tU ? tU.borderLeft : void 0,
        DU = tU ? tU.borderRight : void 0,
        RU = {};
      HU && (fU = fU.filter((UU => UU !== HU && UU !== DU)));
      let LU = function(UU) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((jU => {
          let eU = UU.inEdges(jU);
          if (!eU || !eU.length) return {
            v: jU
          };
          {
            let nU = eU.reduce(((jU, eU) => {
              let nU = UU.edge(eU),
                FU = UU.node(eU.v);
              return {
                sum: jU.sum + nU.weight * FU.order,
                weight: jU.weight + nU.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: jU,
              barycenter: nU.sum / nU.weight,
              weight: nU.weight
            }
          }
        }))
      }(UU, fU);
      LU.forEach((jU => {
        if (UU.children(jU.v).length) {
          let {
            result: nU
          } = Ue(UU, jU.v, eU, aU, zU);
          RU[jU.v] = nU, Object.hasOwn(nU, "barycenter") && function(UU, jU) {
            void 0 !== UU.barycenter ? (UU.barycenter = (UU.barycenter * UU.weight + jU.barycenter * jU.weight) / (UU.weight + jU.weight), UU.weight += jU.weight) : (UU.barycenter = jU.barycenter, UU.weight = jU.weight)
          }(jU, nU)
        }
      }));
      let SU = vj(LU, eU);
      ! function(UU, jU) {
        UU.forEach((UU => {
          UU.vs = UU.vs.flatMap((UU => jU[UU] ? jU[UU].vs : UU))
        }))
      }(SU, RU);
      let cU = {},
        NU = !1;
      for (let oU = 0; oU < SU.length; oU++)
        for (let jU = oU + 1; jU < SU.length; jU++)
          if (SU[oU] && SU[jU] && null != (OU = SU[oU]) && OU.barycenter && null != (pU = SU[jU]) && pU.barycenter && (null == (KU = SU[oU]) ? void 0 : KU.barycenter) === SU[jU].barycenter) {
            let eU = null != (wU = null == (TU = SU[oU]) ? void 0 : TU.vs[0]) ? wU : "",
              nU = null != (uU = null == (qU = SU[jU]) ? void 0 : qU.vs[0]) ? uU : "",
              FU = UU.node(eU),
              OU = UU.node(nU);
            if ("edge" === FU.dummy && "edge" === OU.dummy && (null == (AU = FU.edgeObj) ? void 0 : AU.v) === (null == (lU = OU.edgeObj) ? void 0 : lU.v) && (null == (JU = FU.edgeObj) ? void 0 : JU.w) === (null == (WU = OU.edgeObj) ? void 0 : WU.w)) {
              if (FU.edgeLabel.reversed) {
                cU[nU] = SU[oU], SU.splice(oU, 1), oU--;
                break
              }
              cU[eU] = SU[jU], SU.splice(jU, 1), jU--
            } else NU = !0
          } let XU = Pj(SU, cU, aU, UU, zU);
      if (HU && DU) {
        XU.vs = [HU, XU.vs, DU].flat(1);
        let jU = UU.predecessors(HU);
        if (jU && jU.length) {
          let eU = UU.node(jU[0]),
            nU = UU.predecessors(DU),
            FU = UU.node(nU[0]);
          Object.hasOwn(XU, "barycenter") || (XU.barycenter = 0, XU.weight = 0), XU.barycenter = (XU.barycenter * XU.weight + eU.order + FU.order) / (XU.weight + 2), XU.weight += 2
        }
      }
      return Object.defineProperty(XU, "result", {
        value: XU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(XU, "usedBias", {
        value: NU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), XU
    }

    function je(UU, jU, eU, nU) {
      nU || (nU = UU.nodes());
      let FU = function(UU) {
          let jU;
          for (; UU.hasNode(jU = dU("_root")););
          return jU
        }(UU),
        OU = new iU({
          compound: !0
        }).setGraph({
          root: FU
        }).setDefaultNodeLabel((jU => UU.node(jU)));
      return nU.forEach((nU => {
        let pU = UU.node(nU),
          KU = UU.parent(nU);
        if (pU.rank === jU || pU.minRank <= jU && jU <= pU.maxRank) {
          OU.setNode(nU), OU.setParent(nU, KU || FU);
          let TU = UU[eU](nU);
          TU && TU.forEach((jU => {
            let eU = jU.v === nU ? jU.w : jU.v,
              FU = OU.edge(eU, nU),
              pU = void 0 !== FU ? FU.weight : 0;
            OU.setEdge(eU, nU, {
              weight: UU.edge(jU).weight + pU
            })
          })), Object.hasOwn(pU, "minRank") && OU.setNode(nU, {
            borderLeft: pU.borderLeft[jU],
            borderRight: pU.borderRight[jU]
          })
        }
      })), OU
    }

    function ee(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof jU.customOrder) return void jU.customOrder(UU, ee);
      let nU = MU(UU),
        FU = ne(UU, Uj(1, nU + 1), "inEdges"),
        OU = ne(UU, Uj(nU - 1, -1, -1), "outEdges"),
        pU = bj(UU, eU);
      if (Oe(UU, pU), jU.disableOptimalOrderHeuristic) return;
      let KU, TU = Number.POSITIVE_INFINITY,
        wU = jU.constraints || [];
      for (let qU = 0, uU = 0; uU < 4; ++qU, ++uU) {
        Fe(qU % 2 ? FU : OU, qU % 4 >= 2, wU, eU), pU = mU(UU);
        let jU = Mj(UU, pU);
        jU < TU ? (uU = 0, KU = Object.assign({}, pU), TU = jU) : jU === TU && (KU = structuredClone(pU))
      }
      Oe(UU, KU)
    }

    function ne(UU, jU, eU) {
      let nU = new Map,
        FU = (UU, jU) => {
          nU.has(UU) || nU.set(UU, []), nU.get(UU).push(jU)
        };
      for (let OU of UU.nodes()) {
        let jU = UU.node(OU);
        if ("number" == typeof jU.rank && FU(jU.rank, OU), "number" == typeof jU.minRank && "number" == typeof jU.maxRank)
          for (let UU = jU.minRank; UU <= jU.maxRank; UU++) UU !== jU.rank && FU(UU, OU)
      }
      return jU.map((function(jU) {
        return je(UU, jU, eU, nU.get(jU) || [])
      }))
    }

    function Fe(UU, jU, eU, nU) {
      let FU = !0,
        OU = new iU;
      UU.forEach((function(UU) {
        eU.forEach((UU => OU.setEdge(UU.left, UU.right)));
        let pU = UU.graph().root,
          {
            result: KU,
            usedBias: TU
          } = Ue(UU, pU, OU, nU, FU);
        jU && TU && (FU = !FU), KU.vs.forEach(((jU, eU) => UU.node(jU).order = eU)),
          function(UU, jU, eU) {
            let nU, FU = {};
            eU.forEach((eU => {
              let OU, pU, KU = UU.parent(eU);
              for (; KU;) {
                if (OU = UU.parent(KU), OU ? (pU = FU[OU], FU[OU] = KU) : (pU = nU, nU = KU), pU && pU !== KU) return void jU.setEdge(pU, KU);
                KU = OU
              }
            }))
          }(UU, OU, KU.vs)
      }))
    }

    function Oe(UU, jU) {
      Object.values(jU).forEach((jU => jU.forEach(((jU, eU) => UU.node(jU).order = eU))))
    }

    function pe(UU, jU, eU) {
      if (jU > eU) {
        let UU = jU;
        jU = eU, eU = UU
      }
      let nU = UU[jU];
      nU || (UU[jU] = nU = {}), nU[eU] = !0
    }

    function Ke(UU, jU, eU) {
      if (jU > eU) {
        let UU = jU;
        jU = eU, eU = UU
      }
      let nU = UU[jU];
      return void 0 !== nU && Object.hasOwn(nU, eU)
    }

    function Te(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        OU = {},
        pU = function(UU, jU, eU, nU) {
          let FU = new iU,
            OU = UU.graph(),
            pU = function(UU, jU, eU) {
              return (nU, FU, OU) => {
                let pU, KU = nU.node(FU),
                  TU = nU.node(OU),
                  wU = 0;
                if (wU += KU.width / 2, Object.hasOwn(KU, "labelpos")) switch (KU.labelpos.toLowerCase()) {
                  case "l":
                    pU = -KU.width / 2;
                    break;
                  case "r":
                    pU = KU.width / 2
                }
                if (pU && (wU += eU ? pU : -pU), pU = void 0, wU += (KU.dummy ? jU : UU) / 2, wU += (TU.dummy ? jU : UU) / 2, wU += TU.width / 2, Object.hasOwn(TU, "labelpos")) switch (TU.labelpos.toLowerCase()) {
                  case "l":
                    pU = TU.width / 2;
                    break;
                  case "r":
                    pU = -TU.width / 2
                }
                return pU && (wU += eU ? pU : -pU), wU
              }
            }(OU.nodesep, OU.edgesep, nU);
          return jU.forEach((jU => {
            let nU;
            jU.forEach((jU => {
              let OU = eU[jU];
              if (void 0 !== OU) {
                if (FU.setNode(OU), void 0 !== nU) {
                  let KU = eU[nU];
                  if (void 0 !== KU) {
                    let eU = FU.edge(KU, OU);
                    FU.setEdge(KU, OU, Math.max(pU(UU, jU, nU), eU || 0))
                  }
                }
                nU = jU
              }
            }))
          })), FU
        }(UU, jU, eU, FU),
        KU = FU ? "borderLeft" : "borderRight";

      function TU(UU, jU) {
        let eU = pU.nodes().slice(),
          nU = {},
          FU = eU.pop();
        for (; FU;) {
          if (nU[FU]) UU(FU);
          else {
            nU[FU] = !0, eU.push(FU);
            for (let UU of jU(FU)) eU.push(UU)
          }
          FU = eU.pop()
        }
      }
      return TU((function(UU) {
        let jU = pU.inEdges(UU);
        OU[UU] = jU ? jU.reduce(((UU, jU) => {
          var eU;
          let nU = null != (eU = OU[jU.v]) ? eU : 0,
            FU = pU.edge(jU);
          return Math.max(UU, nU + (void 0 !== FU ? FU : 0))
        }), 0) : 0
      }), (function(UU) {
        return pU.predecessors(UU) || []
      })), TU((function(jU) {
        let eU = pU.outEdges(jU),
          nU = Number.POSITIVE_INFINITY;
        eU && (nU = eU.reduce(((UU, jU) => {
          let eU = OU[jU.w],
            nU = pU.edge(jU);
          return Math.min(UU, (void 0 !== eU ? eU : 0) - (void 0 !== nU ? nU : 0))
        }), Number.POSITIVE_INFINITY));
        let FU = UU.node(jU);
        nU !== Number.POSITIVE_INFINITY && FU.borderType !== KU && (OU[jU] = Math.max(void 0 !== OU[jU] ? OU[jU] : 0, nU))
      }), (function(UU) {
        return pU.successors(UU) || []
      })), Object.keys(nU).forEach((UU => {
        var jU;
        let nU = eU[UU];
        void 0 !== nU && (OU[UU] = null != (jU = OU[nU]) ? jU : 0)
      })), OU
    }

    function we(UU, jU) {
      let eU, nU = mU(UU),
        FU = Object.assign(function(UU, jU) {
          let eU = {};
          return jU.length && jU.reduce((function(jU, nU) {
            let FU = 0,
              OU = 0,
              pU = jU.length,
              KU = nU[nU.length - 1];
            return nU.forEach(((jU, TU) => {
              let wU = function(UU, jU) {
                  if (UU.node(jU).dummy) {
                    let eU = UU.predecessors(jU);
                    if (eU) return eU.find((jU => UU.node(jU).dummy))
                  }
                }(UU, jU),
                qU = wU ? UU.node(wU).order : pU;
              (wU || jU === KU) && (nU.slice(OU, TU + 1).forEach((jU => {
                let nU = UU.predecessors(jU);
                nU && nU.forEach((nU => {
                  let OU = UU.node(nU),
                    pU = OU.order;
                  (pU < FU || qU < pU) && (!OU.dummy || !UU.node(jU).dummy) && pe(eU, nU, jU)
                }))
              })), OU = TU + 1, FU = qU)
            })), nU
          })), eU
        }(UU, nU), function(UU, jU) {
          let eU = {};

          function nU(jU, nU, FU, OU, pU) {
            Uj(nU, FU).forEach((nU => {
              let FU = jU[nU];
              if (void 0 !== FU && UU.node(FU).dummy) {
                let jU = UU.predecessors(FU);
                jU && jU.forEach((jU => {
                  if (void 0 === jU) return;
                  let nU = UU.node(jU);
                  nU.dummy && (nU.order < OU || nU.order > pU) && pe(eU, jU, FU)
                }))
              }
            }))
          }
          return jU.length && jU.reduce((function(jU, eU) {
            let FU = -1,
              OU = -1,
              pU = 0;
            return eU.forEach(((KU, TU) => {
              if ("border" === UU.node(KU).dummy) {
                let jU = UU.predecessors(KU);
                if (jU && jU.length) {
                  let KU = jU[0];
                  if (void 0 === KU) return;
                  OU = UU.node(KU).order, nU(eU, pU, TU, FU, OU), pU = TU, FU = OU
                }
              }
              nU(eU, pU, eU.length, OU, jU.length)
            })), eU
          })), eU
        }(UU, nU)),
        OU = {};
      ["u", "d"].forEach((pU => {
        eU = "u" === pU ? nU : Object.values(nU).reverse(), ["l", "r"].forEach((nU => {
          "r" === nU && (eU = eU.map((UU => Object.values(UU).reverse())));
          let KU = function(UU, jU, eU, nU, FU) {
              let OU = {},
                pU = {},
                KU = {};
              return jU.forEach((UU => {
                UU.forEach(((UU, jU) => {
                  OU[UU] = UU, pU[UU] = UU, KU[UU] = jU
                }))
              })), jU.forEach((jU => {
                let TU = -1,
                  wU = -1,
                  qU = !1,
                  uU = jU,
                  AU = jU.findIndex((jU => (null == FU ? void 0 : FU.includes(jU)) || qe(jU, UU, FU)));
                AU > 0 && (uU = [jU[AU], ...jU.slice(0, AU), ...jU.slice(AU + 1)], qU = !0), uU.forEach((jU => {
                  var uU;
                  let AU = nU(jU);
                  if (AU && AU.length) {
                    null != FU && FU.includes(jU) && (AU = AU.filter((jU => qe(jU, UU, FU))));
                    let nU = AU.sort(((UU, jU) => {
                        let eU = KU[UU],
                          nU = KU[jU];
                        return (void 0 !== eU ? eU : 0) - (void 0 !== nU ? nU : 0)
                      })),
                      lU = (nU.length - 1) / 2;
                    for (let UU = Math.floor(lU), FU = Math.ceil(lU); UU <= FU; ++UU) {
                      let FU = nU[UU];
                      if (void 0 === FU) continue;
                      let AU = KU[FU];
                      if (void 0 !== AU && pU[jU] === jU && TU < AU && KU[FU] !== wU && !Ke(eU, jU, FU)) {
                        let UU = OU[FU];
                        void 0 !== UU && (pU[FU] = jU, pU[jU] = OU[jU] = UU, TU = AU, qU && (TU = -1, wU = null != (uU = KU[FU]) ? uU : -1, qU = !1))
                      }
                    }
                  }
                }))
              })), {
                root: OU,
                align: pU
              }
            }(UU, eU, FU, (jU => ("u" === pU ? UU.predecessors(jU) : UU.successors(jU)) || []), jU),
            TU = Te(UU, eU, KU.root, KU.align, "r" === nU);
          "r" === nU && (TU = ej(TU, (UU => -UU))), OU[pU + nU] = TU
        }))
      }));
      let pU = function(UU, jU) {
        return Object.values(jU).reduce(((jU, eU) => {
          let nU = Number.NEGATIVE_INFINITY,
            FU = Number.POSITIVE_INFINITY;
          Object.entries(eU).forEach((jU => {
            let [eU, OU] = jU, pU = function(UU, jU) {
              return UU.node(jU).width
            }(UU, eU) / 2;
            nU = Math.max(OU + pU, nU), FU = Math.min(OU - pU, FU)
          }));
          let OU = nU - FU;
          return OU < jU[0] && (jU = [OU, eU]), jU
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(UU, OU);
      return function(UU, jU) {
          let eU = Object.values(jU),
            nU = bU(Math.min, eU),
            FU = bU(Math.max, eU);
          ["u", "d"].forEach((eU => {
            ["l", "r"].forEach((OU => {
              let pU = eU + OU,
                KU = UU[pU];
              if (!KU || KU === jU) return;
              let TU = Object.values(KU),
                wU = nU - bU(Math.min, TU);
              "l" !== OU && (wU = FU - bU(Math.max, TU)), wU && (UU[pU] = ej(KU, (UU => UU + wU)))
            }))
          }))
        }(OU, pU),
        function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            eU = UU.ul;
          return eU ? ej(eU, ((eU, nU) => {
            var FU, OU;
            if (jU) {
              let eU = jU.toLowerCase(),
                FU = UU[eU];
              if (FU && void 0 !== FU[nU]) return FU[nU]
            }
            let pU = Object.values(UU).map((UU => {
              let jU = UU[nU];
              return void 0 !== jU ? jU : 0
            })).sort(((UU, jU) => UU - jU));
            return ((null != (FU = pU[1]) ? FU : 0) + (null != (OU = pU[2]) ? OU : 0)) / 2
          })) : {}
        }(OU, UU.graph().align)
    }

    function qe(UU, jU, eU) {
      var nU;
      if (!eU) return !1;
      let FU = null == (nU = jU.node(UU)) ? void 0 : nU.edgeObj;
      if (!FU || jU.node(UU).edgeLabel.reversed) return !1;
      let OU = eU.indexOf(null == FU ? void 0 : FU.v),
        pU = eU.indexOf(null == FU ? void 0 : FU.w);
      return -1 !== OU && -1 !== pU && OU === (pU + 1) % eU.length || OU === (pU - 1) % eU.length
    }

    function ue(UU, jU) {
      (function(UU) {
        let jU = mU(UU),
          eU = UU.graph(),
          nU = eU.ranksep,
          FU = eU.rankalign,
          OU = 0;
        jU.forEach((jU => {
          let eU = jU.reduce(((jU, eU) => {
            var nU;
            let FU = null != (nU = UU.node(eU).height) ? nU : 0;
            return jU > FU ? jU : FU
          }), 0);
          jU.forEach((jU => {
            let nU = UU.node(jU);
            nU.y = "top" === FU ? OU + nU.height / 2 : "bottom" === FU ? OU + eU - nU.height / 2 : OU + eU / 2
          })), OU += eU + nU
        }))
      })(UU = QU(UU)), Object.entries(we(UU, jU)).forEach((jU => {
        let [eU, nU] = jU;
        return UU.node(eU).x = nU
      }))
    }
    var Ae = new WeakMap;

    function le(UU) {
      return We(UU, vU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), UU
    }

    function Je(UU, jU, eU) {
      let nU = jU;
      for (; void 0 !== nU;) {
        let jU = UU.parent(nU);
        if (jU === eU) return nU;
        nU = jU
      }
    }

    function We(UU, jU, eU) {
      var nU;
      let FU = UU.nodes().filter((jU => UU.children(jU).length)),
        OU = {};
      FU.forEach((nU => {
        let FU = UU.node(nU);
        if (FU && FU.rankdir) {
          let pU = new iU({
            multigraph: !0,
            compound: !0
          });
          pU.setGraph({
            rankdir: FU.rankdir
          });
          let KU = UU.children(nU);
          KU.forEach((jU => {
            let eU = {
              ...UU.node(jU)
            };
            pU.setNode(jU, eU);
            let FU = UU.parent(jU);
            FU && FU !== nU && KU.includes(FU) && pU.setParent(jU, FU)
          }));
          let TU = new Set;
          UU.edges().forEach((jU => {
            let eU = Je(UU, jU.v, nU),
              FU = Je(UU, jU.w, nU);
            if (eU && FU && eU !== FU) {
              let nU = `${eU}\0${FU}`;
              TU.has(nU) || (TU.add(nU), pU.setEdge(eU, FU, {
                ...UU.edge(jU)
              }))
            }
          })), We(pU, jU, eU);
          let wU = Ne(pU);
          ae(wU, jU, eU, null), ze(pU, wU);
          let qU = 1 / 0,
            uU = 1 / 0,
            AU = -1 / 0,
            lU = -1 / 0;
          pU.nodes().forEach((UU => {
            if (UU === nU) return;
            let jU = pU.node(UU);
            jU && "number" == typeof jU.x && "number" == typeof jU.y && "number" == typeof jU.width && "number" == typeof jU.height && (qU = Math.min(qU, jU.x - jU.width / 2), AU = Math.max(AU, jU.x + jU.width / 2), uU = Math.min(uU, jU.y - jU.height / 2), lU = Math.max(lU, jU.y + jU.height / 2))
          })), (!isFinite(qU) || !isFinite(uU) || !isFinite(AU) || !isFinite(lU)) && (qU = uU = 0, AU = lU = 0);
          let JU = AU - qU,
            WU = lU - uU;
          OU[nU] = {
            minX: qU,
            SF: uU,
            maxX: AU,
            cF: lU,
            width: JU,
            height: WU,
            offsetX: qU,
            offsetY: uU
          }, FU._dagreClusterSubgraph = pU
        }
      }));
      let pU = [],
        KU = new Map;
      FU.forEach((jU => {
        let eU = UU.node(jU);
        eU && eU.rankdir && OU[jU] && KU.set(jU, (UU.children(jU) || []).filter((UU => UU !== jU)))
      }));
      let TU = new Set([...KU.values()].flat()),
        wU = new Map;
      KU.forEach(((jU, eU) => {
        TU.has(eU) || wU.set(eU, (jU => {
          let eU = [],
            nU = (UU.children(jU) || []).filter((UU => UU !== jU));
          for (; nU.length > 0;) {
            let jU = nU.shift();
            eU.push(jU), (UU.children(jU) || []).filter((UU => UU !== jU)).forEach((UU => nU.push(UU)))
          }
          return eU
        })(eU))
      }));
      let qU = new Set([...wU.values()].flat()),
        uU = UU => {
          for (let [jU, eU] of wU)
            if (eU.includes(UU)) return jU;
          return UU
        },
        AU = [];
      UU.edges().forEach((jU => {
        (qU.has(jU.v) || qU.has(jU.w)) && AU.push({
          edge: jU,
          label: UU.edge(jU)
        })
      }));
      let lU = new Map;
      qU.forEach((jU => {
        let eU = UU.parent(jU);
        lU.set(jU, "string" == typeof eU ? eU : void 0)
      })), wU.forEach(((jU, eU) => {
        let nU = UU.node(eU),
          FU = [];
        jU.forEach((jU => {
          let eU = UU.node(jU);
          eU && (FU.push({
            id: jU,
            node: eU,
            parent: lU.get(jU)
          }), UU.removeNode(jU))
        }));
        let KU = AU.filter((UU => {
            let {
              edge: eU
            } = UU;
            return jU.includes(eU.v) || jU.includes(eU.w)
          })),
          TU = OU[eU];
        nU && (pU.push({
          clusterId: eU,
          subgraph: nU._dagreClusterSubgraph,
          bounds: TU,
          children: jU,
          removedNodes: FU,
          removedEdges: KU
        }), nU.width = TU.width, nU.height = TU.height)
      }));
      let JU = new Set;
      AU.forEach((jU => {
        let {
          edge: eU,
          label: nU
        } = jU, FU = uU(eU.v), OU = uU(eU.w);
        if (FU !== OU && UU.hasNode(FU) && UU.hasNode(OU)) {
          let jU = `${FU}\0${OU}`;
          JU.has(jU) || (JU.add(jU), UU.setEdge(FU, OU, {
            ...nU,
            width: 0,
            height: 0
          }))
        }
      }));
      let WU = Ne(UU),
        aU = ae(WU, jU, eU, null != (nU = Ae.get(UU)) ? nU : null);
      Ae.set(UU, aU), ze(UU, WU), JU.forEach((jU => {
        let eU = jU.indexOf("\0"),
          nU = jU.slice(0, eU),
          FU = jU.slice(eU + 1);
        UU.hasEdge(nU, FU) && UU.removeEdge(nU, FU)
      })), pU.forEach((jU => {
        let {
          clusterId: eU,
          subgraph: nU,
          bounds: FU,
          removedNodes: OU,
          removedEdges: pU
        } = jU;
        var KU, TU;
        let wU = UU.node(eU),
          qU = null != (KU = null == wU ? void 0 : wU.x) ? KU : 0,
          uU = null != (TU = null == wU ? void 0 : wU.y) ? TU : 0,
          AU = (FU.minX + FU.maxX) / 2,
          lU = (FU.SF + FU.cF) / 2;
        OU.forEach((jU => {
          let {
            id: eU,
            node: nU,
            parent: FU
          } = jU;
          UU.setNode(eU, nU), void 0 !== FU && UU.setParent(eU, FU)
        })), pU.forEach((jU => {
          let {
            edge: eU,
            label: nU
          } = jU;
          UU.setEdge(eU, nU)
        })), nU.nodes().forEach((jU => {
          if (jU === eU) return;
          let FU = nU.node(jU),
            OU = UU.node(jU);
          OU && FU && "number" == typeof FU.x && "number" == typeof FU.y && (OU.x = qU + (FU.x - AU), OU.y = uU + (FU.y - lU))
        })), delete wU._dagreClusterSubgraph
      })), FU.forEach((jU => {
        var eU, nU;
        let FU = UU.node(jU),
          pU = OU[jU];
        if (FU && FU.rankdir && FU._dagreClusterSubgraph && pU) {
          let OU = FU._dagreClusterSubgraph,
            KU = null != (eU = FU.x) ? eU : 0,
            TU = null != (nU = FU.y) ? nU : 0,
            wU = (pU.minX + pU.maxX) / 2,
            qU = (pU.SF + pU.cF) / 2;
          OU.nodes().forEach((eU => {
            if (eU === jU) return;
            let nU = OU.node(eU),
              FU = UU.node(eU);
            if (FU && nU && "number" == typeof nU.x && "number" == typeof nU.y) {
              let UU = nU.x - wU,
                jU = nU.y - qU;
              FU.x = KU + UU, FU.y = TU + jU
            }
          })), delete FU._dagreClusterSubgraph
        }
      }))
    }

    function ae(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var FU, OU;
      let pU = !1 !== (null == eU ? void 0 : eU.useDynamic),
        KU = pU && null != (FU = null == nU ? void 0 : nU.graph) ? FU : null,
        TU = pU && null != (OU = null == nU ? void 0 : nU.rawNodes) ? OU : null;
      jU("    makeSpaceForEdgeLabels", (() => function(UU) {
        let jU = UU.graph();
        jU.ranksep /= 2, UU.edges().forEach((eU => {
          var nU;
          let FU = UU.edge(eU);
          FU.minlen *= 2, "c" !== (null != (nU = FU.labelpos) ? nU : "r").toLowerCase() && ("TB" === jU.rankdir || "BT" === jU.rankdir ? FU.width += FU.labeloffset : FU.height += FU.labeloffset)
        }))
      }(UU))), jU("    removeSelfEdges", (() => function(UU) {
        UU.edges().forEach((jU => {
          if (jU.v === jU.w) {
            let eU = UU.node(jU.v);
            eU.selfEdges || (eU.selfEdges = []), eU.selfEdges.push({
              e: jU,
              label: UU.edge(jU)
            }), UU.removeEdge(jU)
          }
        }))
      }(UU))), jU("    acyclic", (() => lj(UU, KU))), jU("    nestingGraph.run", (() => Vj(UU))), jU("    rank", (() => Yj(QU(UU)))), jU("    injectEdgeLabelProxies", (() => function(UU) {
        UU.edges().forEach((jU => {
          let eU = UU.edge(jU);
          if (eU.width && eU.height) {
            let eU = UU.node(jU.v),
              nU = {
                rank: (UU.node(jU.w).rank - eU.rank) / 2 + eU.rank,
                e: jU
              };
            gU(UU, "edge-proxy", nU, "_ep")
          }
        }))
      }(UU))), jU("    removeEmptyRanks", (() => function(UU) {
        let jU = UU.nodes().map((jU => UU.node(jU).rank)).filter((UU => void 0 !== UU)),
          eU = bU(Math.min, jU),
          nU = [];
        UU.nodes().forEach((jU => {
          let FU = UU.node(jU).rank - eU;
          nU[FU] || (nU[FU] = []), nU[FU].push(jU)
        }));
        let FU = 0,
          OU = UU.graph().nodeRankFactor;
        Array.from(nU).forEach(((jU, eU) => {
          void 0 === jU && eU % OU !== 0 ? --FU : void 0 !== jU && FU && jU.forEach((jU => UU.node(jU).rank += FU))
        }))
      }(UU))), jU("    nestingGraph.cleanup", (() => function(UU) {
        let jU = UU.graph();
        UU.removeNode(jU.nestingRoot), delete jU.nestingRoot, UU.edges().forEach((jU => {
          UU.edge(jU).nestingEdge && UU.removeEdge(jU)
        }))
      }(UU))), jU("    normalizeRanks", (() => function(UU) {
        let jU = UU.nodes().map((jU => {
            let eU = UU.node(jU).rank;
            return void 0 === eU ? Number.MAX_VALUE : eU
          })),
          eU = bU(Math.min, jU);
        UU.nodes().forEach((jU => {
          let nU = UU.node(jU);
          Object.hasOwn(nU, "rank") && (nU.rank -= eU)
        }))
      }(UU))), jU("    assignRankMinMax", (() => function(UU) {
        let jU = 0;
        UU.nodes().forEach((eU => {
          let nU = UU.node(eU);
          nU.borderTop && (nU.minRank = UU.node(nU.borderTop).rank, nU.maxRank = UU.node(nU.borderBottom).rank, jU = Math.max(jU, nU.maxRank))
        })), UU.graph().maxRank = jU
      }(UU))), jU("    removeEdgeLabelProxies", (() => function(UU) {
        UU.nodes().forEach((jU => {
          let eU = UU.node(jU);
          if ("edge-proxy" === eU.dummy) {
            let nU = eU;
            UU.edge(nU.e).labelRank = eU.rank, UU.removeNode(jU)
          }
        }))
      }(UU))), jU("    normalize.run", (() => Jj(UU))), jU("    parentDummyChains", (() => hj(UU))), jU("    addBorderSegments", (() => ij(UU))), jU("    order", (() => ee(UU, eU, TU))), jU("    insertSelfEdges", (() => function(UU) {
        mU(UU).forEach((jU => {
          let eU = 0;
          jU.forEach(((jU, nU) => {
            let FU = UU.node(jU);
            "number" != typeof FU.rank && (FU.rank = 0), FU.order = nU + eU, (FU.selfEdges || []).forEach((jU => {
              gU(UU, "selfedge", {
                width: jU.label.width,
                height: jU.label.height,
                rank: FU.rank,
                order: nU + ++eU,
                e: jU.e,
                edgeLabel: jU.label
              }, "_se"), (!Array.isArray(jU.label.points) || 7 !== jU.label.points.length) && (jU.label.points = [{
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
            })), delete FU.selfEdges
          }))
        }))
      }(UU))), jU("    adjustCoordinateSystem", (() => function(UU) {
        var jU;
        let eU = null == (jU = UU.graph().rankdir) ? void 0 : jU.toLowerCase();
        ("lr" === eU || "rl" === eU) && Cj(UU)
      }(UU))), jU("    position", (() => ue(UU, eU.corePath))), jU("    positionSelfEdges", (() => function(UU) {
        UU.nodes().forEach((jU => {
          let eU = UU.node(jU),
            nU = UU => "number" == typeof UU && isFinite(UU);
          if ("selfedge" === eU.dummy) {
            let FU = eU,
              OU = UU.node(FU.e.v),
              pU = nU(null == OU ? void 0 : OU.x) ? OU.x : 0,
              KU = nU(null == OU ? void 0 : OU.y) ? OU.y : 0,
              TU = nU(null == OU ? void 0 : OU.width) ? OU.width : 0,
              wU = nU(null == OU ? void 0 : OU.height) ? OU.height : 0,
              qU = nU(eU.x) ? eU.x : pU,
              uU = nU(eU.y) ? eU.y : KU,
              AU = TU / 2,
              lU = wU / 2;
            FU.edgeLabel.points = [{
              x: qU + AU,
              y: uU - lU
            }, {
              x: qU + AU,
              y: uU - lU
            }, {
              x: qU,
              y: uU
            }, {
              x: qU - AU,
              y: uU + lU
            }, {
              x: qU - AU,
              y: uU + lU
            }, {
              x: qU,
              y: uU
            }, {
              x: qU,
              y: uU
            }], FU.edgeLabel.x = qU, FU.edgeLabel.y = uU, UU.setEdge(FU.e, FU.edgeLabel), UU.removeNode(jU)
          } else eU && Array.isArray(eU.selfEdges) && eU.selfEdges.forEach((UU => {
            if (!Array.isArray(UU.label.points) || 7 !== UU.label.points.length) {
              let jU = nU(eU.x) ? eU.x : 0,
                FU = nU(eU.y) ? eU.y : 0,
                OU = (nU(eU.width) ? eU.width : 0) / 2,
                pU = (nU(eU.height) ? eU.height : 0) / 2;
              UU.label.points = [{
                x: jU + OU,
                y: FU - pU
              }, {
                x: jU + OU,
                y: FU - pU
              }, {
                x: jU,
                y: FU
              }, {
                x: jU - OU,
                y: FU + pU
              }, {
                x: jU - OU,
                y: FU + pU
              }, {
                x: jU,
                y: FU
              }, {
                x: jU,
                y: FU
              }]
            }
          }))
        }))
      }(UU)));
      let wU = JSON.parse(JSON.stringify(UU._nodes));
      return jU("    removeBorderNodes", (() => function(UU) {
        UU.nodes().forEach((jU => {
          if (UU.children(jU).length) {
            let eU = UU.node(jU),
              nU = UU.node(eU.borderTop),
              FU = UU.node(eU.borderBottom),
              OU = UU.node(eU.borderLeft[eU.borderLeft.length - 1]),
              pU = UU.node(eU.borderRight[eU.borderRight.length - 1]);
            eU.width = Math.abs(pU.x - OU.x), eU.height = Math.abs(FU.y - nU.y), eU.x = OU.x + eU.width / 2, eU.y = nU.y + eU.height / 2
          }
        })), UU.nodes().forEach((jU => {
          "border" === UU.node(jU).dummy && UU.removeNode(jU)
        }))
      }(UU))), jU("    normalize.undo", (() => function(UU) {
        UU.graph().dummyChains.forEach((jU => {
          let eU, nU = UU.node(jU),
            FU = nU.edgeLabel;
          for (UU.setEdge(nU.edgeObj, FU); nU.dummy;) eU = UU.successors(jU)[0], UU.removeNode(jU), FU.points.push({
            x: nU.x,
            y: nU.y
          }), "edge-label" === nU.dummy && (FU.x = nU.x, FU.y = nU.y, FU.width = nU.width, FU.height = nU.height), jU = eU, nU = UU.node(jU)
        }))
      }(UU))), jU("    fixupEdgeLabelCoords", (() => function(UU) {
        UU.edges().forEach((jU => {
          let eU = UU.edge(jU);
          if (Object.hasOwn(eU, "x")) switch (("l" === eU.labelpos || "r" === eU.labelpos) && (eU.width -= eU.labeloffset), eU.labelpos) {
            case "l":
              eU.x -= eU.width / 2 + eU.labeloffset;
              break;
            case "r":
              eU.x += eU.width / 2 + eU.labeloffset
          }
        }))
      }(UU))), jU("    undoCoordinateSystem", (() => Qj(UU))), jU("    translateGraph", (() => function(UU) {
        let jU = Number.POSITIVE_INFINITY,
          eU = 0,
          nU = Number.POSITIVE_INFINITY,
          FU = 0,
          OU = UU.graph(),
          pU = OU.marginx || 0,
          KU = OU.marginy || 0;

        function TU(UU) {
          let OU = UU.x,
            pU = UU.y,
            KU = UU.width,
            TU = UU.height;
          jU = Math.min(jU, OU - KU / 2), eU = Math.max(eU, OU + KU / 2), nU = Math.min(nU, pU - TU / 2), FU = Math.max(FU, pU + TU / 2)
        }
        UU.nodes().forEach((jU => TU(UU.node(jU)))), UU.edges().forEach((jU => {
          let eU = UU.edge(jU);
          Object.hasOwn(eU, "x") && TU(eU)
        })), jU -= pU, nU -= KU, UU.nodes().forEach((eU => {
          let FU = UU.node(eU);
          FU.x -= jU, FU.y -= nU
        })), UU.edges().forEach((eU => {
          let FU = UU.edge(eU);
          FU.points.forEach((UU => {
            UU.x -= jU, UU.y -= nU
          })), Object.hasOwn(FU, "x") && (FU.x -= jU), Object.hasOwn(FU, "y") && (FU.y -= nU)
        })), OU.width = eU - jU + pU, OU.height = FU - nU + KU
      }(UU))), jU("    assignNodeIntersects", (() => function(UU) {
        UU.edges().forEach((jU => {
          if (jU.v === jU.w) return;
          let eU, nU, FU = UU.edge(jU),
            OU = UU.node(jU.v),
            pU = UU.node(jU.w);
          FU.points ? (eU = FU.points[0], nU = FU.points[FU.points.length - 1]) : (FU.points = [], eU = pU, nU = OU), FU.points.unshift(CU(OU, eU)), FU.points.push(CU(pU, nU))
        }))
      }(UU))), jU("    reversePoints", (() => function(UU) {
        UU.edges().forEach((jU => {
          let eU = UU.edge(jU);
          eU.reversed && eU.points.reverse()
        }))
      }(UU))), jU("    acyclic.undo", (() => function(UU) {
        UU.edges().forEach((jU => {
          let eU = UU.edge(jU);
          if (eU.reversed) {
            UU.removeEdge(jU);
            let nU = eU.forwardName;
            delete eU.reversed, delete eU.forwardName, UU.setEdge(jU.w, jU.v, eU, nU)
          }
        }))
      }(UU))), {
        graph: UU,
        rawNodes: wU
      }
    }

    function ze(UU, jU) {
      UU.nodes().forEach((eU => {
        let nU = UU.node(eU),
          FU = jU.node(eU);
        nU && (nU.x = FU.x, nU.y = FU.y, nU.order = FU.order, nU.rank = FU.rank, jU.children(eU).length && (nU.width = FU.width, nU.height = FU.height))
      })), UU.edges().forEach((eU => {
        let nU = UU.edge(eU),
          FU = jU.edge(eU);
        nU.points = FU.points, Object.hasOwn(FU, "x") && (nU.x = FU.x, nU.y = FU.y)
      })), UU.graph().width = jU.graph().width, UU.graph().height = jU.graph().height
    }
    var fe = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      te = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      He = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      De = ["width", "height", "rank"],
      Re = {
        width: 0,
        height: 0
      },
      Le = ["minlen", "weight", "width", "height", "labeloffset"],
      Se = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      ce = ["labelpos"];

    function Ne(UU) {
      let jU = new iU({
          multigraph: !0,
          compound: !0
        }),
        eU = oe(UU.graph());
      return jU.setGraph(Object.assign({}, te, Xe(eU, fe), jj(eU, He))), UU.nodes().forEach((eU => {
        let nU = Xe(oe(UU.node(eU)), De);
        Object.keys(Re).forEach((UU => {
          void 0 === nU[UU] && (nU[UU] = Re[UU])
        })), jU.setNode(eU, nU);
        let FU = UU.parent(eU);
        void 0 !== FU && jU.setParent(eU, FU)
      })), UU.edges().forEach((eU => {
        let nU = oe(UU.edge(eU));
        jU.setEdge(eU, Object.assign({}, Se, Xe(nU, Le), jj(nU, ce)))
      })), jU
    }

    function Xe(UU, jU) {
      return ej(jj(UU, jU), Number)
    }

    function oe(UU) {
      let jU = {};
      return UU && Object.entries(UU).forEach((UU => {
        let [eU, nU] = UU;
        "string" == typeof eU && (eU = eU.toLowerCase()), jU[eU] = nU
      })), jU
    }

    function Ee(UU) {
      let jU = mU(UU),
        eU = new iU({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return UU.nodes().forEach((jU => {
        eU.setNode(jU, {
          label: jU
        }), eU.setParent(jU, "layer" + UU.node(jU).rank)
      })), UU.edges().forEach((UU => eU.setEdge(UU.v, UU.w, {}, UU.name))), jU.forEach(((UU, jU) => {
        let nU = "layer" + jU;
        eU.setNode(nU, {
          rank: "same"
        }), UU.reduce(((UU, jU) => (eU.setEdge(UU, jU, {
          style: "invis"
        }), jU)))
      })), eU
    }
    var Be = {
        time: xU,
        notime: vU
      },
      Ze = {
        graphlib: OU,
        version: Oj,
        layout: le,
        debug: Ee,
        util: {
          time: xU,
          notime: vU
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);