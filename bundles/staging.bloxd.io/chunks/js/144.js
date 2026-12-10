/*! For license information please see hvkwon.144.0e4b9afc.chunk.js.LICENSE.txt */
export const id = 144;
export const ids = [144];
export const modules = {
  8893: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Graph: () => kN,
      debug: () => Ce,
      default: () => De,
      graphlib: () => VN,
      layout: () => Te,
      util: () => Me,
      version: () => Vn
    });
    var tN = Object.defineProperty,
      ON = (NN, nN, eN) => ((NN, nN, eN) => nN in NN ? tN(NN, nN, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eN
      }) : NN[nN] = eN)(NN, "symbol" != typeof nN ? nN + "" : nN, eN),
      VN = {};
    ((NN, nN) => {
      for (var eN in nN) tN(NN, eN, {
        get: nN[eN],
        enumerable: !0
      })
    })(VN, {
      Graph: () => kN,
      alg: () => hN
    });
    var uN = Object.defineProperty,
      KN = (NN, nN) => {
        for (var eN in nN) uN(NN, eN, {
          get: nN[eN],
          enumerable: !0
        })
      },
      HN = class {
        constructor(NN) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, NN && (this._isDirected = !("directed" in NN) || NN.directed, this._isMultigraph = "multigraph" in NN && NN.multigraph, this._isCompound = "compound" in NN && NN.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(NN) {
          return this._label = NN, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(NN) {
          return this._defaultNodeLabelFn = "function" != typeof NN ? () => NN : NN, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((NN => 0 === Object.keys(this._in[NN]).length))
        }
        sinks() {
          return this.nodes().filter((NN => 0 === Object.keys(this._out[NN]).length))
        }
        setNodes(NN, nN) {
          return NN.forEach((NN => {
            void 0 !== nN ? this.setNode(NN, nN) : this.setNode(NN)
          })), this
        }
        setNode(NN, nN) {
          return NN in this._nodes ? (arguments.length > 1 && (this._nodes[NN] = nN), this) : (this._nodes[NN] = arguments.length > 1 ? nN : this._defaultNodeLabelFn(NN), this._isCompound && (this._parent[NN] = "\0", this._children[NN] = {}, this._children["\0"][NN] = !0), this._in[NN] = {}, this._preds[NN] = {}, this._out[NN] = {}, this._sucs[NN] = {}, ++this._nodeCount, this)
        }
        node(NN) {
          return this._nodes[NN]
        }
        hasNode(NN) {
          return NN in this._nodes
        }
        removeNode(NN) {
          if (NN in this._nodes) {
            let nN = NN => this.removeEdge(this._edgeObjs[NN]);
            delete this._nodes[NN], this._isCompound && (this._removeFromParentsChildList(NN), delete this._parent[NN], this.children(NN).forEach((NN => {
              this.setParent(NN)
            })), delete this._children[NN]), Object.keys(this._in[NN]).forEach(nN), delete this._in[NN], delete this._preds[NN], Object.keys(this._out[NN]).forEach(nN), delete this._out[NN], delete this._sucs[NN], --this._nodeCount
          }
          return this
        }
        setParent(NN, nN) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === nN) nN = "\0";
          else {
            for (let eN = nN += ""; void 0 !== eN; eN = this.parent(eN))
              if (eN === NN) throw new Error("Setting " + nN + " as parent of " + NN + " would create a cycle");
            this.setNode(nN)
          }
          return this.setNode(NN), this._removeFromParentsChildList(NN), this._parent[NN] = nN, this._children[nN][NN] = !0, this
        }
        parent(NN) {
          if (this._isCompound) {
            let nN = this._parent[NN];
            if ("\0" !== nN) return nN
          }
        }
        children() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let nN = this._children[NN];
            if (nN) return Object.keys(nN)
          } else {
            if ("\0" === NN) return this.nodes();
            if (this.hasNode(NN)) return []
          }
          return []
        }
        predecessors(NN) {
          let nN = this._preds[NN];
          if (nN) return Object.keys(nN)
        }
        successors(NN) {
          let nN = this._sucs[NN];
          if (nN) return Object.keys(nN)
        }
        neighbors(NN) {
          let nN = this.predecessors(NN);
          if (nN) {
            let eN = new Set(nN),
              tN = this.successors(NN);
            if (tN)
              for (let NN of tN) eN.add(NN);
            return Array.from(eN.values())
          }
        }
        isLeaf(NN) {
          var nN;
          let eN;
          return eN = this.isDirected() ? this.successors(NN) : this.neighbors(NN), 0 === (null != (nN = null == eN ? void 0 : eN.length) ? nN : 0)
        }
        filterNodes(NN) {
          let nN = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          nN.setGraph(this.graph()), Object.entries(this._nodes).forEach((eN => {
            let [tN, ON] = eN;
            NN(tN) && nN.setNode(tN, ON)
          })), Object.values(this._edgeObjs).forEach((NN => {
            nN.hasNode(NN.v) && nN.hasNode(NN.w) && nN.setEdge(NN, this.edge(NN))
          }));
          let eN = {},
            tN = NN => {
              let ON = this.parent(NN);
              return !ON || nN.hasNode(ON) ? (eN[NN] = ON, ON) : ON in eN ? eN[ON] : tN(ON)
            };
          return this._isCompound && nN.nodes().forEach((NN => nN.setParent(NN, tN(NN)))), nN
        }
        setDefaultEdgeLabel(NN) {
          return this._defaultEdgeLabelFn = "function" != typeof NN ? () => NN : NN, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(NN, nN) {
          return NN.reduce(((NN, eN) => (void 0 !== nN ? this.setEdge(NN, eN, nN) : this.setEdge(NN, eN), eN))), this
        }
        setEdge(NN, nN, eN, tN) {
          let ON, VN, uN, KN, HN = !1;
          "object" == typeof NN && null !== NN && "v" in NN ? (ON = NN.v, VN = NN.w, uN = NN.name, 2 === arguments.length && (KN = nN, HN = !0)) : (ON = NN, VN = nN, uN = tN, arguments.length > 2 && (KN = eN, HN = !0)), ON = "" + ON, VN = "" + VN, void 0 !== uN && (uN = "" + uN);
          let fN = rN(this._isDirected, ON, VN, uN);
          if (fN in this._edgeLabels) return HN && (this._edgeLabels[fN] = KN), this;
          if (void 0 !== uN && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(ON), this.setNode(VN), this._edgeLabels[fN] = HN ? KN : this._defaultEdgeLabelFn(ON, VN, uN);
          let dN = function(NN, nN, eN, tN) {
            let ON = "" + nN,
              VN = "" + eN;
            if (!NN && ON > VN) {
              let NN = ON;
              ON = VN, VN = NN
            }
            let uN = {
              v: ON,
              w: VN
            };
            return tN && (uN.name = tN), uN
          }(this._isDirected, ON, VN, uN);
          return ON = dN.v, VN = dN.w, Object.freeze(dN), this._edgeObjs[fN] = dN, FN(this._preds[VN], ON), FN(this._sucs[ON], VN), this._in[VN][fN] = dN, this._out[ON][fN] = dN, this._edgeCount++, this
        }
        edge(NN, nN, eN) {
          let tN = 1 === arguments.length ? dN(this._isDirected, NN) : rN(this._isDirected, NN, nN, eN);
          return this._edgeLabels[tN]
        }
        edgeAsObj(NN, nN, eN) {
          let tN = 1 === arguments.length ? this.edge(NN) : this.edge(NN, nN, eN);
          return "object" != typeof tN || null === tN ? {
            label: tN
          } : tN
        }
        hasEdge(NN, nN, eN) {
          return (1 === arguments.length ? dN(this._isDirected, NN) : rN(this._isDirected, NN, nN, eN)) in this._edgeLabels
        }
        removeEdge(NN, nN, eN) {
          let tN = 1 === arguments.length ? dN(this._isDirected, NN) : rN(this._isDirected, NN, nN, eN),
            ON = this._edgeObjs[tN];
          if (ON) {
            let NN = ON.v,
              nN = ON.w;
            delete this._edgeLabels[tN], delete this._edgeObjs[tN], fN(this._preds[nN], NN), fN(this._sucs[NN], nN), delete this._in[nN][tN], delete this._out[NN][tN], this._edgeCount--
          }
          return this
        }
        inEdges(NN, nN) {
          return this.isDirected() ? this.filterEdges(this._in[NN], NN, nN) : this.nodeEdges(NN, nN)
        }
        outEdges(NN, nN) {
          return this.isDirected() ? this.filterEdges(this._out[NN], NN, nN) : this.nodeEdges(NN, nN)
        }
        nodeEdges(NN, nN) {
          if (NN in this._nodes) return this.filterEdges({
            ...this._in[NN],
            ...this._out[NN]
          }, NN, nN)
        }
        _removeFromParentsChildList(NN) {
          delete this._children[this._parent[NN]][NN]
        }
        filterEdges(NN, nN, eN) {
          if (!NN) return;
          let tN = Object.values(NN);
          return eN ? tN.filter((NN => NN.v === nN && NN.w === eN || NN.v === eN && NN.w === nN)) : tN
        }
      };

    function FN(NN, nN) {
      NN[nN] ? NN[nN]++ : NN[nN] = 1
    }

    function fN(NN, nN) {
      void 0 !== NN[nN] && !--NN[nN] && delete NN[nN]
    }

    function rN(NN, nN, eN, tN) {
      let ON = "" + nN,
        VN = "" + eN;
      if (!NN && ON > VN) {
        let NN = ON;
        ON = VN, VN = NN
      }
      return ON + "\x01" + VN + "\x01" + (void 0 === tN ? "\0" : tN)
    }

    function dN(NN, nN) {
      return rN(NN, nN.v, nN.w, nN.name)
    }

    function LN(NN) {
      let nN = {
          options: {
            directed: NN.isDirected(),
            multigraph: NN.isMultigraph(),
            compound: NN.isCompound()
          },
          nodes: BN(NN),
          edges: jN(NN)
        },
        eN = NN.graph();
      return void 0 !== eN && (nN.value = structuredClone(eN)), nN
    }

    function BN(NN) {
      return NN.nodes().map((nN => {
        let eN = NN.node(nN),
          tN = NN.parent(nN),
          ON = {
            v: nN
          };
        return void 0 !== eN && (ON.value = eN), void 0 !== tN && (ON.parent = tN), ON
      }))
    }

    function jN(NN) {
      return NN.edges().map((nN => {
        let eN = NN.edge(nN),
          tN = {
            v: nN.v,
            w: nN.w
          };
        return void 0 !== nN.name && (tN.name = nN.name), void 0 !== eN && (tN.value = eN), tN
      }))
    }

    function TN(NN) {
      let nN = new HN(NN.options);
      return void 0 !== NN.value && nN.setGraph(NN.value), NN.nodes.forEach((NN => {
        nN.setNode(NN.v, NN.value), NN.parent && nN.setParent(NN.v, NN.parent)
      })), NN.edges.forEach((NN => {
        nN.setEdge({
          v: NN.v,
          w: NN.w,
          name: NN.name
        }, NN.value)
      })), nN
    }
    KN({}, {
      read: () => TN,
      write: () => LN
    });
    var hN = {};
    KN(hN, {
      CycleException: () => cN,
      bellmanFord: () => XN,
      components: () => YN,
      dijkstra: () => iN,
      dijkstraAll: () => wN,
      findCycles: () => bN,
      floydWarshall: () => sN,
      isAcyclic: () => yN,
      postorder: () => pN,
      preorder: () => vN,
      prim: () => IN,
      shortestPaths: () => SN,
      tarjan: () => ZN,
      topsort: () => oN
    });
    var RN = () => 1;

    function XN(NN, nN, eN, tN) {
      return function(NN, nN, eN, tN) {
        let ON, VN = {},
          uN = 0,
          KN = NN.nodes(),
          HN = function(NN) {
            let nN = VN[NN.v],
              tN = VN[NN.w];
            if (!nN || !tN) return;
            let uN = eN(NN);
            nN.fL + uN < tN.fL && (VN[NN.w] = {
              fL: nN.fL + uN,
              predecessor: NN.v
            }, ON = !0)
          },
          FN = function() {
            KN.forEach((function(NN) {
              tN(NN).forEach((function(nN) {
                let eN = nN.v === NN ? nN.v : nN.w,
                  tN = eN === nN.v ? nN.w : nN.v;
                HN({
                  v: eN,
                  w: tN
                })
              }))
            }))
          };
        KN.forEach((function(NN) {
          let eN = NN === nN ? 0 : Number.POSITIVE_INFINITY;
          VN[NN] = {
            fL: eN,
            predecessor: ""
          }
        }));
        let fN = KN.length;
        for (let rN = 1; rN < fN && (ON = !1, uN++, FN(), ON); rN++);
        if (uN === fN - 1 && (ON = !1, FN(), ON)) throw new Error("The graph contains a negative weight cycle");
        return VN
      }(NN, String(nN), eN || RN, tN || function(nN) {
        var eN;
        return null != (eN = NN.outEdges(nN)) ? eN : []
      })
    }

    function YN(NN) {
      let nN, eN = {},
        tN = [];

      function ON(tN) {
        var VN, uN;
        tN in eN || (eN[tN] = !0, nN.push(tN), null == (VN = NN.successors(tN)) || VN.forEach(ON), null == (uN = NN.predecessors(tN)) || uN.forEach(ON))
      }
      return NN.nodes().forEach((function(NN) {
        nN = [], ON(NN), nN.length && tN.push(nN)
      })), tN
    }
    var gN = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((NN => NN.key))
        }
        has(NN) {
          return NN in this._keyIndices
        }
        priority(NN) {
          let nN = this._keyIndices[NN];
          if (void 0 !== nN) return this._arr[nN].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(NN, nN) {
          let eN = this._keyIndices,
            tN = String(NN);
          if (!(tN in eN)) {
            let NN = this._arr,
              ON = NN.length;
            return eN[tN] = ON, NN.push({
              key: tN,
              priority: nN
            }), this._decrease(ON), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let NN = this._arr.pop();
          return delete this._keyIndices[NN.key], this._heapify(0), NN.key
        }
        decrease(NN, nN) {
          let eN = this._keyIndices[NN];
          if (void 0 === eN) throw new Error(`Key not found: ${NN}`);
          let tN = this._arr[eN].priority;
          if (nN > tN) throw new Error(`New priority is greater than current priority. Key: ${NN} Old: ${tN} New: ${nN}`);
          this._arr[eN].priority = nN, this._decrease(eN)
        }
        _heapify(NN) {
          let nN = this._arr,
            eN = 2 * NN,
            tN = eN + 1,
            ON = NN;
          eN < nN.length && (ON = nN[eN].priority < nN[ON].priority ? eN : ON, tN < nN.length && (ON = nN[tN].priority < nN[ON].priority ? tN : ON), ON !== NN && (this._swap(NN, ON), this._heapify(ON)))
        }
        _decrease(NN) {
          let nN, eN = this._arr,
            tN = eN[NN].priority;
          for (; 0 !== NN && (nN = NN >> 1, !(eN[nN].priority < tN));) this._swap(NN, nN), NN = nN
        }
        _swap(NN, nN) {
          let eN = this._arr,
            tN = this._keyIndices,
            ON = eN[NN],
            VN = eN[nN];
          eN[NN] = VN, eN[nN] = ON, tN[VN.key] = NN, tN[ON.key] = nN
        }
      },
      JN = () => 1;

    function iN(NN, nN, eN, tN) {
      return function(NN, nN, eN, tN) {
        let ON, VN, uN = {},
          KN = new gN,
          HN = function(NN) {
            let nN = NN.v !== ON ? NN.v : NN.w,
              tN = uN[nN];
            if (!tN) return;
            let HN = eN(NN),
              FN = VN.fL + HN;
            if (HN < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + NN + " Weight: " + HN);
            FN < tN.fL && (tN.fL = FN, tN.predecessor = ON, KN.decrease(nN, FN))
          };
        for (NN.nodes().forEach((function(NN) {
            let eN = NN === nN ? 0 : Number.POSITIVE_INFINITY;
            uN[NN] = {
              fL: eN,
              predecessor: ""
            }, KN.add(NN, eN)
          })); KN.size() > 0;) {
          ON = KN.removeMin();
          let NN = uN[ON];
          if (!NN || NN.fL === Number.POSITIVE_INFINITY) break;
          VN = NN, tN(ON).forEach(HN)
        }
        return uN
      }(NN, String(nN), eN || JN, tN || function(nN) {
        var eN;
        return null != (eN = NN.outEdges(nN)) ? eN : []
      })
    }

    function wN(NN, nN, eN) {
      return NN.nodes().reduce((function(tN, ON) {
        return tN[ON] = iN(NN, ON, nN, eN), tN
      }), {})
    }

    function ZN(NN) {
      let nN = 0,
        eN = [],
        tN = {},
        ON = [];

      function VN(uN) {
        var KN;
        let HN = tN[uN] = {
          onStack: !0,
          lowlink: nN,
          index: nN++
        };
        if (eN.push(uN), null == (KN = NN.successors(uN)) || KN.forEach((function(NN) {
            if (NN in tN) {
              let nN = tN[NN];
              null != nN && nN.onStack && (HN.lowlink = Math.min(HN.lowlink, nN.index))
            } else {
              VN(NN);
              let nN = tN[NN];
              nN && (HN.lowlink = Math.min(HN.lowlink, nN.lowlink))
            }
          })), HN.lowlink === HN.index) {
          let NN, nN = [];
          do {
            NN = eN.pop();
            let ON = tN[NN];
            ON && (ON.onStack = !1), nN.push(NN)
          } while (uN !== NN);
          ON.push(nN)
        }
      }
      return NN.nodes().forEach((function(NN) {
        NN in tN || VN(NN)
      })), ON
    }

    function bN(NN) {
      return ZN(NN).filter((function(nN) {
        var eN;
        let tN = nN[0];
        return !!tN && (nN.length > 1 || 1 === nN.length && (null != (eN = NN.outEdges(tN, tN)) ? eN : []).length > 0)
      }))
    }
    var GN = () => 1;

    function sN(NN, nN, eN) {
      return function(NN, nN, eN) {
        let tN = {},
          ON = NN.nodes();
        return ON.forEach((function(NN) {
          let VN = {};
          tN[NN] = VN, VN[NN] = {
            fL: 0,
            predecessor: ""
          }, ON.forEach((function(nN) {
            NN !== nN && (VN[nN] = {
              fL: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), eN(NN).forEach((function(eN) {
            let tN = eN.v === NN ? eN.w : eN.v,
              ON = nN(eN);
            VN[tN] = {
              fL: ON,
              predecessor: NN
            }
          }))
        })), ON.forEach((function(NN) {
          let nN = tN[NN];
          nN && ON.forEach((function(eN) {
            let VN = tN[eN];
            VN && ON.forEach((function(eN) {
              let tN = VN[NN],
                ON = nN[eN],
                uN = VN[eN];
              if (tN && ON && uN) {
                let NN = tN.fL + ON.fL;
                NN < uN.fL && (uN.fL = NN, uN.predecessor = ON.predecessor)
              }
            }))
          }))
        })), tN
      }(NN, nN || GN, eN || function(nN) {
        var eN;
        return null != (eN = NN.outEdges(nN)) ? eN : []
      })
    }
    var cN = class extends Error {
      constructor(NN) {
        super(NN), this.name = "CycleException"
      }
    };

    function oN(NN) {
      let nN = {},
        eN = {},
        tN = [];
      if (NN.sinks().forEach((function ON(VN) {
          var uN;
          if (VN in eN) throw new cN;
          VN in nN || (eN[VN] = !0, nN[VN] = !0, null == (uN = NN.predecessors(VN)) || uN.forEach(ON), delete eN[VN], tN.push(VN))
        })), Object.keys(nN).length !== NN.nodeCount()) throw new cN;
      return tN
    }

    function yN(NN) {
      try {
        oN(NN)
      } catch (nN) {
        if (nN instanceof cN) return !1;
        throw nN
      }
      return !0
    }

    function CN(NN, nN, eN, tN, ON) {
      Array.isArray(nN) || (nN = [nN]);
      let VN = nN => {
          var eN;
          return null != (eN = NN.isDirected() ? NN.successors(nN) : NN.neighbors(nN)) ? eN : []
        },
        uN = {};
      return nN.forEach((function(nN) {
        if (!NN.hasNode(nN)) throw new Error("Graph does not have node: " + nN);
        ON = MN(NN, nN, "post" === eN, uN, VN, tN, ON)
      })), ON
    }

    function MN(NN, nN, eN, tN, ON, VN, uN) {
      return nN in tN || (tN[nN] = !0, eN || (uN = VN(uN, nN)), ON(nN).forEach((function(nN) {
        uN = MN(NN, nN, eN, tN, ON, VN, uN)
      })), eN && (uN = VN(uN, nN))), uN
    }

    function DN(NN, nN, eN) {
      return CN(NN, nN, eN, (function(NN, nN) {
        return NN.push(nN), NN
      }), [])
    }

    function pN(NN, nN) {
      return DN(NN, nN, "post")
    }

    function vN(NN, nN) {
      return DN(NN, nN, "pre")
    }

    function IN(NN, nN) {
      var eN;
      let tN, ON = new HN,
        VN = {},
        uN = new gN;

      function KN(NN) {
        let eN = NN.v === tN ? NN.w : NN.v,
          ON = uN.priority(eN);
        if (void 0 !== ON) {
          let KN = nN(NN);
          KN < ON && (VN[eN] = tN, uN.decrease(eN, KN))
        }
      }
      if (0 === NN.nodeCount()) return ON;
      NN.nodes().forEach((function(NN) {
        uN.add(NN, Number.POSITIVE_INFINITY), ON.setNode(NN)
      }));
      let FN = NN.nodes()[0];
      void 0 !== FN && uN.decrease(FN, 0);
      let fN = !1;
      for (; uN.size() > 0;) {
        if (tN = uN.removeMin(), tN in VN) ON.setEdge(tN, VN[tN]);
        else {
          if (fN) throw new Error("Input graph is not connected: " + NN);
          fN = !0
        }
        null == (eN = NN.nodeEdges(tN)) || eN.forEach(KN)
      }
      return ON
    }

    function SN(NN, nN, eN, tN) {
      return function(NN, nN, eN, tN) {
        if (void 0 === eN) return iN(NN, nN, eN, tN);
        let ON = !1,
          VN = NN.nodes();
        for (let uN = 0; uN < VN.length; uN++) {
          let KN = VN[uN];
          if (void 0 === KN) continue;
          let HN = tN(KN);
          for (let NN = 0; NN < HN.length; NN++) {
            let nN = HN[NN];
            if (!nN) continue;
            let tN = nN.v === KN ? nN.v : nN.w;
            eN({
              v: tN,
              w: tN === nN.v ? nN.w : nN.v
            }) < 0 && (ON = !0)
          }
          if (ON) return XN(NN, nN, eN, tN)
        }
        return iN(NN, nN, eN, tN)
      }(NN, nN, eN, null != tN ? tN : nN => {
        var eN;
        return null != (eN = NN.outEdges(nN)) ? eN : []
      })
    }
    var kN = HN;

    function UN(NN, nN, eN, tN) {
      let ON = tN;
      for (; NN.hasNode(ON);) ON = AN(tN);
      return eN.dummy = nN, NN.setNode(ON, eN), ON
    }

    function QN(NN) {
      let nN = new kN({
        multigraph: NN.isMultigraph()
      }).setGraph(NN.graph());
      return NN.nodes().forEach((eN => {
        NN.children(eN).length || nN.setNode(eN, NN.node(eN))
      })), NN.edges().forEach((eN => {
        nN.setEdge(eN, NN.edge(eN))
      })), nN
    }

    function lN(NN, nN) {
      let eN, tN, ON = NN.x,
        VN = NN.y,
        uN = nN.x - ON,
        KN = nN.y - VN,
        HN = NN.width / 2,
        FN = NN.height / 2;
      if (!uN && !KN) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(KN) * HN > Math.abs(uN) * FN ? (KN < 0 && (FN = -FN), eN = FN * uN / KN, tN = FN) : (uN < 0 && (HN = -HN), eN = HN, tN = HN * KN / uN), {
        x: ON + eN,
        y: VN + tN
      }
    }

    function xN(NN) {
      let nN = Nn(mN(NN) + 1).map((() => []));
      return NN.nodes().forEach((eN => {
        let tN = NN.node(eN),
          ON = tN.rank;
        void 0 !== ON && (nN[ON] || (nN[ON] = []), nN[ON][tN.order] = eN)
      })), nN
    }

    function aN(NN, nN, eN, tN) {
      let ON = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (ON.rank = eN, ON.order = tN), UN(NN, "border", ON, nN)
    }
    var PN = 65535;

    function EN(NN, nN) {
      if (nN.length > PN) {
        let eN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PN,
            eN = [];
          for (let tN = 0; tN < NN.length; tN += nN) {
            let ON = NN.slice(tN, tN + nN);
            eN.push(ON)
          }
          return eN
        }(nN);
        return NN(...eN.map((nN => NN(...nN))))
      }
      return NN(...nN)
    }

    function mN(NN) {
      let nN = NN.nodes().map((nN => {
        let eN = NN.node(nN).rank;
        return void 0 === eN ? Number.MIN_VALUE : eN
      }));
      return EN(Math.max, nN)
    }

    function WN(NN, nN) {
      let eN = Date.now();
      try {
        return nN()
      } finally {
        console.log(NN + " time: " + (Date.now() - eN) + "ms")
      }
    }

    function zN(NN, nN) {
      return nN()
    }
    var qN = 0;

    function AN(NN) {
      return NN + "" + ++qN
    }

    function Nn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == nN && (nN = NN, NN = 0);
      let tN = NN => NN < nN;
      eN < 0 && (tN = NN => nN < NN);
      let ON = [];
      for (let VN = NN; tN(VN); VN += eN) ON.push(VN);
      return ON
    }

    function nn(NN, nN) {
      let eN = {};
      for (let tN of nN) void 0 !== NN[tN] && (eN[tN] = NN[tN]);
      return eN
    }

    function en(NN, nN) {
      let eN;
      return eN = "string" == typeof nN ? NN => NN[nN] : nN, Object.entries(NN).reduce(((NN, nN) => {
        let [tN, ON] = nN;
        return NN[tN] = eN(ON, tN), NN
      }), {})
    }
    var tn = "\0";

    function On(NN, nN, eN) {
      var tN, ON, VN, uN, KN, HN;
      if (!(NN && nN && eN && "edge" === nN.dummy && "edge" === eN.dummy && nN.edgeObj && eN.edgeObj && NN[nN.edgeObj.v] && NN[eN.edgeObj.v] && NN[nN.edgeObj.w] && NN[eN.edgeObj.w])) return 0;
      let FN = !0;
      nN.edgeObj.w === eN.edgeObj.w && (FN = !1);
      let fN = FN ? null != (ON = null == (tN = NN[nN.edgeObj.v]) ? void 0 : tN.rank) ? ON : NaN : null != (uN = null == (VN = NN[nN.edgeObj.w]) ? void 0 : VN.rank) ? uN : NaN,
        rN = Object.entries(NN).find((NN => {
          var eN, tN;
          return (null == (eN = NN[1].edgeObj) ? void 0 : eN.v) === nN.edgeObj.v && (null == (tN = NN[1].edgeObj) ? void 0 : tN.w) === nN.edgeObj.w && NN[1].rank === fN
        })),
        dN = Object.entries(NN).find((NN => {
          var nN, tN;
          return (null == (nN = NN[1].edgeObj) ? void 0 : nN.v) === eN.edgeObj.v && (null == (tN = NN[1].edgeObj) ? void 0 : tN.w) === eN.edgeObj.w && NN[1].rank === fN
        }));
      if (!rN || !dN) return 0;
      let LN = null != (KN = rN[1].order) ? KN : NaN,
        BN = null != (HN = dN[1].order) ? HN : NaN;
      return isNaN(LN - BN) ? 0 : LN - BN
    }
    var Vn = "3.1.1";

    function un(NN) {
      NN._prev._next = NN._next, NN._next._prev = NN._prev, delete NN._next, delete NN._prev
    }

    function Kn(NN, nN) {
      if ("_next" !== NN && "_prev" !== NN) return nN
    }
    var Hn = class {
        constructor() {
          ON(this, "_sentinel");
          let NN = {};
          NN._next = NN._prev = NN, this._sentinel = NN
        }
        dequeue() {
          let NN = this._sentinel,
            nN = NN._prev;
          if (nN !== NN) return un(nN), nN
        }
        enqueue(NN) {
          let nN = this._sentinel;
          NN._prev && NN._next && un(NN), NN._next = nN._next, nN._next._prev = NN, nN._next = NN, NN._prev = nN
        }
        toString() {
          let NN = [],
            nN = this._sentinel,
            eN = nN._prev;
          for (; eN !== nN;) NN.push(JSON.stringify(eN, Kn)), eN = eN._prev;
          return "[" + NN.join(", ") + "]"
        }
      },
      Fn = () => 1;

    function fn(NN, nN) {
      if (NN.nodeCount() <= 1) return [];
      let eN = function(NN, nN) {
        let eN = new kN,
          tN = 0,
          ON = 0;
        NN.nodes().forEach((NN => {
          eN.setNode(NN, {
            v: NN,
            in: 0,
            out: 0
          })
        })), NN.edges().forEach((NN => {
          let VN = eN.edge(NN.v, NN.w) || 0,
            uN = nN(NN),
            KN = VN + uN;
          eN.setEdge(NN.v, NN.w, KN);
          let HN = eN.node(NN.v),
            FN = eN.node(NN.w);
          ON = Math.max(ON, HN.out += uN), tN = Math.max(tN, FN.in += uN)
        }));
        let VN = function(NN) {
            let nN = [];
            for (let eN = 0; eN < NN; eN++) nN.push(eN);
            return nN
          }(ON + tN + 3).map((() => new Hn)),
          uN = tN + 1;
        return eN.nodes().forEach((NN => {
          dn(VN, uN, eN.node(NN))
        })), {
          graph: eN,
          buckets: VN,
          zeroIdx: uN
        }
      }(NN, nN || Fn);
      return function(NN, nN, eN) {
        var tN;
        let ON, VN = [],
          uN = nN[nN.length - 1],
          KN = nN[0];
        for (; NN.nodeCount();) {
          for (; ON = KN.dequeue();) rn(NN, nN, eN, ON);
          for (; ON = uN.dequeue();) rn(NN, nN, eN, ON);
          if (NN.nodeCount())
            for (let uN = nN.length - 2; uN > 0; --uN)
              if (ON = null == (tN = nN[uN]) ? void 0 : tN.dequeue(), ON) {
                VN = VN.concat(rn(NN, nN, eN, ON, !0) || []);
                break
              }
        }
        return VN
      }(eN.graph, eN.buckets, eN.zeroIdx).flatMap((nN => NN.outEdges(nN.v, nN.w) || []))
    }

    function rn(NN, nN, eN, tN, ON) {
      let VN = [],
        uN = ON ? VN : void 0;
      return (NN.inEdges(tN.v) || []).forEach((tN => {
        let uN = NN.edge(tN),
          KN = NN.node(tN.v);
        ON && VN.push({
          v: tN.v,
          w: tN.w
        }), KN.out -= uN, dn(nN, eN, KN)
      })), (NN.outEdges(tN.v) || []).forEach((tN => {
        let ON = NN.edge(tN),
          VN = tN.w,
          uN = NN.node(VN);
        uN.in -= ON, dn(nN, eN, uN)
      })), NN.removeNode(tN.v), uN
    }

    function dn(NN, nN, eN) {
      var tN, ON, VN;
      eN.out ? eN.in ? null == (VN = NN[eN.out - eN.in + nN]) || VN.enqueue(eN) : null == (ON = NN[NN.length - 1]) || ON.enqueue(eN) : null == (tN = NN[0]) || tN.enqueue(eN)
    }

    function Ln(NN, nN) {
      var eN;
      ("greedy" === NN.graph().acyclicer ? fn(NN, (eN = NN, NN => eN.edge(NN).weight)) : function(NN, nN) {
        let eN = [],
          tN = {},
          ON = {};

        function VN(nN) {
          Object.hasOwn(ON, nN) || (ON[nN] = !0, tN[nN] = !0, NN.outEdges(nN).forEach((NN => {
            Object.hasOwn(tN, NN.w) ? eN.push(NN) : VN(NN.w)
          })), delete tN[nN])
        }

        function uN(VN) {
          var KN;
          Object.hasOwn(ON, VN) || (ON[VN] = !0, tN[VN] = !0, null == (KN = NN.outEdges(VN)) || KN.forEach((ON => {
            var KN, HN;
            Object.hasOwn(tN, ON.w) || (null == (KN = nN.node(VN)) ? void 0 : KN.rank) > (null == (HN = nN.node(ON.w)) ? void 0 : HN.rank) && function(NN, nN, eN) {
              let tN = new Set;

              function ON(nN) {
                var VN;
                if (NN.sources().includes(nN)) return !0;
                tN.add(nN);
                for (let uN of null != (VN = NN.inEdges(nN)) ? VN : [])
                  if ((uN.v !== eN.v || uN.w !== eN.w) && !tN.has(uN.v) && ON(uN.v)) return !0;
                return !1
              }
              return ON(nN)
            }(NN, ON.w, ON) ? eN.push(ON) : uN(ON.w)
          })), delete tN[VN])
        }
        let KN = VN;
        return nN && "function" == typeof nN.node && (KN = uN), NN.sources().forEach(KN), NN.nodes().forEach(KN), eN
      }(NN, null != nN ? nN : null)).forEach((nN => {
        let eN = NN.edge(nN);
        NN.removeEdge(nN), eN.forwardName = nN.name, eN.reversed = !0, NN.setEdge(nN.w, nN.v, eN, AN("rev"))
      }))
    }

    function Bn(NN) {
      NN.graph().dummyChains = [], NN.edges().forEach((nN => function(NN, nN) {
        let eN, tN, ON, VN = nN.v,
          uN = NN.node(VN).rank,
          KN = nN.w,
          HN = NN.node(KN).rank,
          FN = nN.name,
          fN = NN.edge(nN),
          rN = fN.labelRank;
        if (HN === uN + 1) return;
        for (NN.removeEdge(nN), ON = 0, ++uN; uN < HN; ++ON, ++uN) fN.points = [], tN = {
          width: 0,
          height: 0,
          edgeLabel: fN,
          edgeObj: nN,
          rank: uN
        }, eN = UN(NN, "edge", tN, "_d"), uN === rN && (tN.width = fN.width, tN.height = fN.height, tN.dummy = "edge-label", tN.labelpos = fN.labelpos), NN.setEdge(VN, eN, {
          weight: fN.weight
        }, FN), 0 === ON && NN.graph().dummyChains.push(eN), VN = eN;
        NN.setEdge(VN, KN, {
          weight: fN.weight
        }, FN)
      }(NN, nN)))
    }

    function jn(NN) {
      let nN = {};
      NN.sources().forEach((function eN(tN) {
        let ON = NN.node(tN);
        if (Object.hasOwn(nN, tN)) return ON.rank;
        nN[tN] = !0;
        let VN = NN.outEdges(tN),
          uN = VN ? VN.map((nN => null == nN ? Number.POSITIVE_INFINITY : eN(nN.w) - NN.edge(nN).minlen)) : [],
          KN = EN(Math.min, uN);
        return KN === Number.POSITIVE_INFINITY && (KN = 0), ON.rank = KN
      }))
    }

    function Tn(NN, nN) {
      return NN.node(nN.w).rank - NN.node(nN.v).rank - NN.edge(nN).minlen
    }
    var hn = function(NN) {
      let nN = new kN({
          directed: !1
        }),
        eN = NN.nodes();
      if (0 === eN.length) throw new Error("Graph must have at least one node");
      let tN, ON, VN = eN[0],
        uN = NN.nodeCount();
      for (nN.setNode(VN, {}); Rn(nN, NN) < uN && (tN = Xn(nN, NN), tN);) ON = nN.hasNode(tN.v) ? Tn(NN, tN) : -Tn(NN, tN), Yn(nN, NN, ON);
      return nN
    };

    function Rn(NN, nN) {
      return NN.nodes().forEach((function eN(tN) {
        let ON = nN.nodeEdges(tN);
        ON && ON.forEach((ON => {
          let VN = ON.v,
            uN = tN === VN ? ON.w : VN;
          !NN.hasNode(uN) && !Tn(nN, ON) && (NN.setNode(uN, {}), NN.setEdge(tN, uN, {}), eN(uN))
        }))
      })), NN.nodeCount()
    }

    function Xn(NN, nN) {
      return nN.edges().reduce(((eN, tN) => {
        let ON = Number.POSITIVE_INFINITY;
        return NN.hasNode(tN.v) !== NN.hasNode(tN.w) && (ON = Tn(nN, tN)), ON < eN[0] ? [ON, tN] : eN
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Yn(NN, nN, eN) {
      NN.nodes().forEach((NN => nN.node(NN).rank += eN))
    }
    var {
      preorder: gn,
      postorder: Jn
    } = hN, wn = Zn;

    function Zn(NN) {
      NN = function(NN) {
        let nN = (new kN).setGraph(NN.graph());
        return NN.nodes().forEach((eN => nN.setNode(eN, NN.node(eN)))), NN.edges().forEach((eN => {
          let tN = nN.edge(eN.v, eN.w) || {
              weight: 0,
              minlen: 1
            },
            ON = NN.edge(eN);
          nN.setEdge(eN.v, eN.w, {
            weight: tN.weight + ON.weight,
            minlen: Math.max(tN.minlen, ON.minlen)
          })
        })), nN
      }(NN), jn(NN);
      let nN, eN, tN = hn(NN);
      for (sn(tN), bn(tN, NN); nN = yn(tN);) eN = Cn(tN, NN, nN), Mn(tN, NN, nN, eN)
    }

    function bn(NN, nN) {
      let eN = Jn(NN, NN.nodes());
      eN = eN.slice(0, eN.length - 1), eN.forEach((eN => function(NN, nN, eN) {
        let tN = NN.node(eN).parent,
          ON = NN.edge(eN, tN);
        ON.cutvalue = Gn(NN, nN, eN)
      }(NN, nN, eN)))
    }

    function Gn(NN, nN, eN) {
      let tN = NN.node(eN).parent,
        ON = !0,
        VN = nN.edge(eN, tN),
        uN = 0;
      VN || (ON = !1, VN = nN.edge(tN, eN)), uN = VN.weight;
      let KN = nN.nodeEdges(eN);
      return KN && KN.forEach((VN => {
        let KN = VN.v === eN,
          HN = KN ? VN.w : VN.v;
        if (HN !== tN) {
          let tN = KN === ON,
            FN = nN.edge(VN).weight;
          if (uN += tN ? FN : -FN, function(NN, nN, eN) {
              return NN.hasEdge(nN, eN)
            }(NN, eN, HN)) {
            let nN = NN.edge(eN, HN).cutvalue;
            uN += tN ? -nN : nN
          }
        }
      })), uN
    }

    function sn(NN, nN) {
      arguments.length < 2 && (nN = NN.nodes()[0]), cn(NN, {}, 1, nN)
    }

    function cn(NN, nN, eN, tN, ON) {
      let VN = eN,
        uN = NN.node(tN);
      nN[tN] = !0;
      let KN = NN.neighbors(tN);
      return KN && KN.forEach((ON => {
        Object.hasOwn(nN, ON) || (eN = cn(NN, nN, eN, ON, tN))
      })), uN.low = VN, uN.lim = eN++, ON ? uN.parent = ON : delete uN.parent, eN
    }

    function yn(NN) {
      return NN.edges().find((nN => NN.edge(nN).cutvalue < 0))
    }

    function Cn(NN, nN, eN) {
      let tN = eN.v,
        ON = eN.w;
      nN.hasEdge(tN, ON) || (tN = eN.w, ON = eN.v);
      let VN = NN.node(tN),
        uN = NN.node(ON),
        KN = VN,
        HN = !1;
      return VN.lim > uN.lim && (KN = uN, HN = !0), nN.edges().filter((nN => HN === Dn(NN, NN.node(nN.v), KN) && HN !== Dn(NN, NN.node(nN.w), KN))).reduce(((NN, eN) => Tn(nN, eN) < Tn(nN, NN) ? eN : NN))
    }

    function Mn(NN, nN, eN, tN) {
      let ON = eN.v,
        VN = eN.w;
      NN.removeEdge(ON, VN), NN.setEdge(tN.v, tN.w, {}), sn(NN), bn(NN, nN),
        function(NN, nN) {
          let eN = NN.nodes().find((nN => !NN.node(nN).parent));
          if (!eN) return;
          let tN = gn(NN, [eN]);
          tN = tN.slice(1), tN.forEach((eN => {
            let tN = NN.node(eN).parent,
              ON = nN.edge(eN, tN),
              VN = !1;
            ON || (ON = nN.edge(tN, eN), VN = !0), nN.node(eN).rank = nN.node(tN).rank + (VN ? ON.minlen : -ON.minlen)
          }))
        }(NN, nN)
    }

    function Dn(NN, nN, eN) {
      return eN.low <= nN.lim && nN.lim <= eN.lim
    }
    Zn.initLowLimValues = sn, Zn.initCutValues = bn, Zn.calcCutValue = Gn, Zn.leaveEdge = yn, Zn.enterEdge = Cn, Zn.exchangeEdges = Mn;
    var pn = function(NN) {
      let nN = NN.graph().ranker;
      if ("function" == typeof nN) return nN(NN);
      switch (nN) {
        case "network-simplex":
        default:
          In(NN);
          break;
        case "tight-tree":
          ! function(NN) {
            jn(NN), hn(NN)
          }(NN);
          break;
        case "longest-path":
          vn(NN);
        case "none":
      }
    };
    var vn = jn;

    function In(NN) {
      wn(NN)
    }
    var Sn = function(NN) {
      let nN = function(NN) {
          let nN = {},
            eN = 0;

          function tN(ON) {
            let VN = eN;
            NN.children(ON).forEach(tN), nN[ON] = {
              low: VN,
              lim: eN++
            }
          }
          return NN.children(tn).forEach(tN), nN
        }(NN),
        eN = NN.graph();
      if (!Array.isArray(eN.dummyChains)) return;
      eN.dummyChains.forEach((eN => {
        let tN = NN.node(eN),
          ON = tN.edgeObj,
          VN = function(NN, nN, eN, tN) {
            let ON, VN = [],
              uN = [],
              KN = Math.min(nN[eN].low, nN[tN].low),
              HN = Math.max(nN[eN].lim, nN[tN].lim);
            ON = eN;
            do {
              ON = NN.parent(ON), VN.push(ON)
            } while (ON && (nN[ON].low > KN || HN > nN[ON].lim));
            let FN = ON,
              fN = tN;
            for (;
              (fN = NN.parent(fN)) !== FN;) uN.push(fN);
            return {
              path: VN.concat(uN.reverse()),
              lca: FN
            }
          }(NN, nN, ON.v, ON.w),
          uN = VN.path,
          KN = VN.lca,
          HN = 0,
          FN = uN[HN],
          fN = !0;
        for (; eN !== ON.w;) {
          if (tN = NN.node(eN), fN) {
            for (;
              (FN = uN[HN]) !== KN && NN.node(FN).maxRank < tN.rank;) HN++;
            FN === KN && (fN = !1)
          }
          if (!fN) {
            for (; HN < uN.length - 1 && NN.node(uN[HN + 1]).minRank <= tN.rank;) HN++;
            FN = uN[HN]
          }
          void 0 !== FN && NN.setParent(eN, FN), eN = NN.successors(eN)[0]
        }
      }))
    };

    function kn(NN) {
      let nN = UN(NN, "root", {}, "_root"),
        eN = function(NN) {
          let nN = {};

          function eN(tN, ON) {
            let VN = NN.children(tN);
            VN && VN.length && VN.forEach((NN => eN(NN, ON + 1))), nN[tN] = ON
          }
          return NN.children(tn).forEach((NN => eN(NN, 1))), nN
        }(NN),
        tN = Object.values(eN),
        ON = EN(Math.max, tN) - 1,
        VN = 2 * ON + 1;
      NN.graph().nestingRoot = nN, NN.edges().forEach((nN => NN.edge(nN).minlen *= VN));
      let uN = function(NN) {
        return NN.edges().reduce(((nN, eN) => nN + NN.edge(eN).weight), 0)
      }(NN) + 1;
      NN.children(tn).forEach((tN => {
        Un(NN, nN, VN, uN, ON, eN, tN)
      })), NN.graph().nodeRankFactor = VN
    }

    function Un(NN, nN, eN, tN, ON, VN, uN) {
      var KN;
      let HN = NN.children(uN);
      if (!HN.length) return void(uN !== nN && NN.setEdge(nN, uN, {
        weight: 0,
        minlen: eN
      }));
      let FN = aN(NN, "_bt"),
        fN = aN(NN, "_bb"),
        rN = NN.node(uN);
      NN.setParent(FN, uN), rN.borderTop = FN, NN.setParent(fN, uN), rN.borderBottom = fN, HN.forEach((KN => {
        var HN;
        Un(NN, nN, eN, tN, ON, VN, KN);
        let rN = NN.node(KN),
          dN = rN.borderTop ? rN.borderTop : KN,
          LN = rN.borderBottom ? rN.borderBottom : KN,
          BN = rN.borderTop ? tN : 2 * tN,
          jN = dN !== LN ? 1 : ON - (null != (HN = VN[uN]) ? HN : 0) + 1;
        NN.setEdge(FN, dN, {
          weight: BN,
          minlen: jN,
          nestingEdge: !0
        }), NN.setEdge(LN, fN, {
          weight: BN,
          minlen: jN,
          nestingEdge: !0
        })
      })), NN.parent(uN) || NN.setEdge(nN, FN, {
        weight: 0,
        minlen: ON + (null != (KN = VN[uN]) ? KN : 0)
      })
    }
    var Qn = function(NN) {
      NN.children(tn).forEach((function nN(eN) {
        let tN = NN.children(eN),
          ON = NN.node(eN);
        if (tN.length && tN.forEach(nN), ON && Object.hasOwn(ON, "minRank")) {
          ON.borderLeft = [], ON.borderRight = [];
          for (let nN = ON.minRank, tN = ON.maxRank + 1; nN < tN; ++nN) xn(NN, "borderLeft", "_bl", eN, ON, nN), xn(NN, "borderRight", "_br", eN, ON, nN)
        }
      }))
    };

    function xn(NN, nN, eN, tN, ON, VN) {
      let uN = {
          width: 0,
          height: 0,
          rank: VN,
          borderType: nN
        },
        KN = ON[nN][VN - 1],
        HN = UN(NN, "border", uN, eN);
      ON[nN][VN] = HN, NN.setParent(HN, tN), KN && NN.setEdge(KN, HN, {
        weight: 1
      })
    }

    function an(NN) {
      var nN;
      let eN = null == (nN = NN.graph().rankdir) ? void 0 : nN.toLowerCase();
      ("bt" === eN || "rl" === eN) && function(NN) {
        NN.nodes().forEach((nN => mn(NN.node(nN)))), NN.edges().forEach((nN => {
          var eN;
          let tN = NN.edge(nN);
          null == (eN = tN.points) || eN.forEach(mn), Object.hasOwn(tN, "y") && mn(tN)
        }))
      }(NN), ("lr" === eN || "rl" === eN) && (function(NN) {
        NN.nodes().forEach((nN => Wn(NN.node(nN)))), NN.edges().forEach((nN => {
          var eN;
          let tN = NN.edge(nN);
          null == (eN = tN.points) || eN.forEach(Wn), Object.hasOwn(tN, "x") && Wn(tN)
        }))
      }(NN), Pn(NN))
    }

    function Pn(NN) {
      NN.nodes().forEach((nN => En(NN.node(nN)))), NN.edges().forEach((nN => En(NN.edge(nN))))
    }

    function En(NN) {
      let nN = NN.width;
      NN.width = NN.height, NN.height = nN
    }

    function mn(NN) {
      NN.y = -NN.y
    }

    function Wn(NN) {
      let nN = NN.x;
      NN.x = NN.y, NN.y = nN
    }

    function zn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eN = {},
        tN = NN.nodes().filter((nN => !NN.children(nN).length)),
        ON = tN.map((nN => NN.node(nN).rank)),
        VN = Nn(EN(Math.max, ON) + 1).map((() => []));
      return tN.sort(((nN, eN) => NN.node(nN).rank - NN.node(eN).rank)).forEach((function tN(ON) {
        if (eN[ON]) return;
        eN[ON] = !0;
        let uN = NN.node(ON);
        VN[uN.rank].push(ON);
        let KN = NN.successors(ON);
        KN && [...KN].sort(((eN, tN) => function(eN, tN) {
          let ON = NN.node(eN),
            VN = NN.node(tN);
          return On(nN, ON, VN)
        }(eN, tN))).forEach(tN)
      })), VN
    }

    function qn(NN, nN) {
      let eN = 0;
      for (let tN = 1; tN < nN.length; ++tN) eN += An(NN, nN[tN - 1], nN[tN]);
      return eN
    }

    function An(NN, nN, eN) {
      let tN = function(NN, nN) {
          return NN.reduce(((NN, eN, tN) => (NN[eN] = nN[tN], NN)), {})
        }(eN, eN.map(((NN, nN) => nN))),
        ON = nN.flatMap((nN => {
          let eN = NN.outEdges(nN);
          return eN ? eN.map((nN => ({
            pos: tN[nN.w],
            weight: NN.edge(nN).weight
          }))).sort(((NN, nN) => NN.pos - nN.pos)) : []
        })),
        VN = 1;
      for (; VN < eN.length;) VN <<= 1;
      let uN = 2 * VN - 1;
      VN -= 1;
      let KN = new Array(uN).fill(0),
        HN = 0;
      return ON.forEach((NN => {
        let nN = NN.pos + VN;
        KN[nN] += NN.weight;
        let eN = 0;
        for (; nN > 0;) nN % 2 && (eN += KN[nN + 1]), nN = nN - 1 >> 1, KN[nN] += NN.weight;
        HN += NN.weight * eN
      })), HN
    }

    function Ne(NN, nN) {
      let eN = {};
      return NN.forEach(((NN, nN) => {
          let tN = {
            indegree: 0,
            in: [],
            out: [],
            vs: [NN.v],
            i: nN
          };
          void 0 !== NN.barycenter && (tN.barycenter = NN.barycenter, tN.weight = NN.weight), eN[NN.v] = tN
        })), nN.edges().forEach((NN => {
          let nN = eN[NN.v],
            tN = eN[NN.w];
          void 0 !== nN && void 0 !== tN && (tN.indegree++, nN.out.push(tN))
        })),
        function(NN) {
          let nN = [];

          function eN(NN) {
            return nN => {
              nN.merged || (void 0 === nN.barycenter || void 0 === NN.barycenter || nN.barycenter >= NN.barycenter) && function(NN, nN) {
                let eN = 0,
                  tN = 0;
                NN.weight && (eN += NN.barycenter * NN.weight, tN += NN.weight), nN.weight && (eN += nN.barycenter * nN.weight, tN += nN.weight), NN.vs = nN.vs.concat(NN.vs), NN.barycenter = eN / tN, NN.weight = tN, NN.i = Math.min(nN.i, NN.i), nN.merged = !0
              }(NN, nN)
            }
          }

          function tN(nN) {
            return eN => {
              eN.in.push(nN), 0 === --eN.indegree && NN.push(eN)
            }
          }
          for (; NN.length;) {
            let ON = NN.pop();
            nN.push(ON), ON.in.reverse().forEach(eN(ON)), ON.out.forEach(tN(ON))
          }
          return nN.filter((NN => !NN.merged)).map((NN => nn(NN, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(eN).filter((NN => !NN.indegree)))
    }

    function ne(NN, nN, eN, tN, ON) {
      let VN = {},
        uN = null,
        KN = null,
        HN = ON;
      "boolean" == typeof nN ? (HN = nN, VN = {}) : nN && (VN = nN, uN = null != eN ? eN : null, KN = null != tN ? tN : null);
      let FN = function(NN, nN) {
          let eN = {
            lhs: [],
            rhs: []
          };
          return NN.forEach((NN => {
            nN(NN) ? eN.lhs.push(NN) : eN.rhs.push(NN)
          })), eN
        }(NN, (NN => Object.hasOwn(NN, "barycenter"))),
        fN = FN.lhs,
        rN = FN.rhs.sort(((NN, nN) => nN.i - NN.i)),
        dN = [],
        LN = 0,
        BN = 0,
        jN = 0;
      fN.sort(function(NN, nN, eN) {
        return (tN, ON) => {
          if (tN.barycenter < ON.barycenter) return -1;
          if (tN.barycenter > ON.barycenter) return 1;
          if (NN && ("string" == typeof tN.vs[0] || "string" == typeof ON.vs[0])) {
            let eN = NN.node(tN.vs[0]),
              VN = NN.node(ON.vs[0]),
              uN = On(nN, eN, VN);
            if (0 !== uN) return uN
          }
          return eN ? ON.i - tN.i : tN.i - ON.i
        }
      }(KN, uN, !!HN));
      for (let [hN, RN] of Object.entries(VN)) {
        let NN = fN.findIndex((NN => NN.vs[0] === hN));
        fN.splice(NN + 1, 0, RN)
      }
      jN = ee(dN, rN, jN), fN.forEach((NN => {
        jN += NN.vs.length, dN.push(NN.vs), LN += NN.barycenter * NN.weight, BN += NN.weight, jN = ee(dN, rN, jN)
      }));
      let TN = {
        vs: dN.flat(1)
      };
      return BN && (TN.barycenter = LN / BN, TN.weight = BN), TN
    }

    function ee(NN, nN, eN) {
      let tN;
      for (; nN.length && (tN = nN[nN.length - 1]).i <= eN;) nN.pop(), NN.push(tN.vs), eN++;
      return eN
    }

    function te(NN, nN, eN, tN, ON) {
      var VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN;
      let TN = null,
        hN = ON;
      "boolean" == typeof tN ? (hN = tN, TN = null) : void 0 !== tN && (TN = tN);
      let RN = NN.children(nN),
        XN = NN.node(nN),
        YN = XN ? XN.borderLeft : void 0,
        gN = XN ? XN.borderRight : void 0,
        JN = {};
      YN && (RN = RN.filter((NN => NN !== YN && NN !== gN)));
      let iN = function(NN) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((nN => {
          let eN = NN.inEdges(nN);
          if (!eN || !eN.length) return {
            v: nN
          };
          {
            let tN = eN.reduce(((nN, eN) => {
              let tN = NN.edge(eN),
                ON = NN.node(eN.v);
              return {
                sum: nN.sum + tN.weight * ON.order,
                weight: nN.weight + tN.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: nN,
              barycenter: tN.sum / tN.weight,
              weight: tN.weight
            }
          }
        }))
      }(NN, RN);
      iN.forEach((nN => {
        if (NN.children(nN.v).length) {
          let {
            result: tN
          } = te(NN, nN.v, eN, TN, hN);
          JN[nN.v] = tN, Object.hasOwn(tN, "barycenter") && function(NN, nN) {
            void 0 !== NN.barycenter ? (NN.barycenter = (NN.barycenter * NN.weight + nN.barycenter * nN.weight) / (NN.weight + nN.weight), NN.weight += nN.weight) : (NN.barycenter = nN.barycenter, NN.weight = nN.weight)
          }(nN, tN)
        }
      }));
      let wN = Ne(iN, eN);
      ! function(NN, nN) {
        NN.forEach((NN => {
          NN.vs = NN.vs.flatMap((NN => nN[NN] ? nN[NN].vs : NN))
        }))
      }(wN, JN);
      let ZN = {},
        bN = !1;
      for (let sN = 0; sN < wN.length; sN++)
        for (let nN = sN + 1; nN < wN.length; nN++)
          if (wN[sN] && wN[nN] && null != (VN = wN[sN]) && VN.barycenter && null != (uN = wN[nN]) && uN.barycenter && (null == (KN = wN[sN]) ? void 0 : KN.barycenter) === wN[nN].barycenter) {
            let eN = null != (FN = null == (HN = wN[sN]) ? void 0 : HN.vs[0]) ? FN : "",
              tN = null != (rN = null == (fN = wN[nN]) ? void 0 : fN.vs[0]) ? rN : "",
              ON = NN.node(eN),
              VN = NN.node(tN);
            if ("edge" === ON.dummy && "edge" === VN.dummy && (null == (dN = ON.edgeObj) ? void 0 : dN.v) === (null == (LN = VN.edgeObj) ? void 0 : LN.v) && (null == (BN = ON.edgeObj) ? void 0 : BN.w) === (null == (jN = VN.edgeObj) ? void 0 : jN.w)) {
              if (ON.edgeLabel.reversed) {
                ZN[tN] = wN[sN], wN.splice(sN, 1), sN--;
                break
              }
              ZN[eN] = wN[nN], wN.splice(nN, 1), nN--
            } else bN = !0
          } let GN = ne(wN, ZN, TN, NN, hN);
      if (YN && gN) {
        GN.vs = [YN, GN.vs, gN].flat(1);
        let nN = NN.predecessors(YN);
        if (nN && nN.length) {
          let eN = NN.node(nN[0]),
            tN = NN.predecessors(gN),
            ON = NN.node(tN[0]);
          Object.hasOwn(GN, "barycenter") || (GN.barycenter = 0, GN.weight = 0), GN.barycenter = (GN.barycenter * GN.weight + eN.order + ON.order) / (GN.weight + 2), GN.weight += 2
        }
      }
      return Object.defineProperty(GN, "result", {
        value: GN,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(GN, "usedBias", {
        value: bN,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), GN
    }

    function Oe(NN, nN, eN, tN) {
      tN || (tN = NN.nodes());
      let ON = function(NN) {
          let nN;
          for (; NN.hasNode(nN = AN("_root")););
          return nN
        }(NN),
        VN = new kN({
          compound: !0
        }).setGraph({
          root: ON
        }).setDefaultNodeLabel((nN => NN.node(nN)));
      return tN.forEach((tN => {
        let uN = NN.node(tN),
          KN = NN.parent(tN);
        if (uN.rank === nN || uN.minRank <= nN && nN <= uN.maxRank) {
          VN.setNode(tN), VN.setParent(tN, KN || ON);
          let HN = NN[eN](tN);
          HN && HN.forEach((nN => {
            let eN = nN.v === tN ? nN.w : nN.v,
              ON = VN.edge(eN, tN),
              uN = void 0 !== ON ? ON.weight : 0;
            VN.setEdge(eN, tN, {
              weight: NN.edge(nN).weight + uN
            })
          })), Object.hasOwn(uN, "minRank") && VN.setNode(tN, {
            borderLeft: uN.borderLeft[nN],
            borderRight: uN.borderRight[nN]
          })
        }
      })), VN
    }

    function Ve(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof nN.customOrder) return void nN.customOrder(NN, Ve);
      let tN = mN(NN),
        ON = ue(NN, Nn(1, tN + 1), "inEdges"),
        VN = ue(NN, Nn(tN - 1, -1, -1), "outEdges"),
        uN = zn(NN, eN);
      if (He(NN, uN), nN.disableOptimalOrderHeuristic) return;
      let KN, HN = Number.POSITIVE_INFINITY,
        FN = nN.constraints || [];
      for (let fN = 0, rN = 0; rN < 4; ++fN, ++rN) {
        Ke(fN % 2 ? ON : VN, fN % 4 >= 2, FN, eN), uN = xN(NN);
        let nN = qn(NN, uN);
        nN < HN ? (rN = 0, KN = Object.assign({}, uN), HN = nN) : nN === HN && (KN = structuredClone(uN))
      }
      He(NN, KN)
    }

    function ue(NN, nN, eN) {
      let tN = new Map,
        ON = (NN, nN) => {
          tN.has(NN) || tN.set(NN, []), tN.get(NN).push(nN)
        };
      for (let VN of NN.nodes()) {
        let nN = NN.node(VN);
        if ("number" == typeof nN.rank && ON(nN.rank, VN), "number" == typeof nN.minRank && "number" == typeof nN.maxRank)
          for (let NN = nN.minRank; NN <= nN.maxRank; NN++) NN !== nN.rank && ON(NN, VN)
      }
      return nN.map((function(nN) {
        return Oe(NN, nN, eN, tN.get(nN) || [])
      }))
    }

    function Ke(NN, nN, eN, tN) {
      let ON = !0,
        VN = new kN;
      NN.forEach((function(NN) {
        eN.forEach((NN => VN.setEdge(NN.left, NN.right)));
        let uN = NN.graph().root,
          {
            result: KN,
            usedBias: HN
          } = te(NN, uN, VN, tN, ON);
        nN && HN && (ON = !ON), KN.vs.forEach(((nN, eN) => NN.node(nN).order = eN)),
          function(NN, nN, eN) {
            let tN, ON = {};
            eN.forEach((eN => {
              let VN, uN, KN = NN.parent(eN);
              for (; KN;) {
                if (VN = NN.parent(KN), VN ? (uN = ON[VN], ON[VN] = KN) : (uN = tN, tN = KN), uN && uN !== KN) return void nN.setEdge(uN, KN);
                KN = VN
              }
            }))
          }(NN, VN, KN.vs)
      }))
    }

    function He(NN, nN) {
      Object.values(nN).forEach((nN => nN.forEach(((nN, eN) => NN.node(nN).order = eN))))
    }

    function Fe(NN, nN, eN) {
      if (nN > eN) {
        let NN = nN;
        nN = eN, eN = NN
      }
      let tN = NN[nN];
      tN || (NN[nN] = tN = {}), tN[eN] = !0
    }

    function fe(NN, nN, eN) {
      if (nN > eN) {
        let NN = nN;
        nN = eN, eN = NN
      }
      let tN = NN[nN];
      return void 0 !== tN && Object.hasOwn(tN, eN)
    }

    function re(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        VN = {},
        uN = function(NN, nN, eN, tN) {
          let ON = new kN,
            VN = NN.graph(),
            uN = function(NN, nN, eN) {
              return (tN, ON, VN) => {
                let uN, KN = tN.node(ON),
                  HN = tN.node(VN),
                  FN = 0;
                if (FN += KN.width / 2, Object.hasOwn(KN, "labelpos")) switch (KN.labelpos.toLowerCase()) {
                  case "l":
                    uN = -KN.width / 2;
                    break;
                  case "r":
                    uN = KN.width / 2
                }
                if (uN && (FN += eN ? uN : -uN), uN = void 0, FN += (KN.dummy ? nN : NN) / 2, FN += (HN.dummy ? nN : NN) / 2, FN += HN.width / 2, Object.hasOwn(HN, "labelpos")) switch (HN.labelpos.toLowerCase()) {
                  case "l":
                    uN = HN.width / 2;
                    break;
                  case "r":
                    uN = -HN.width / 2
                }
                return uN && (FN += eN ? uN : -uN), FN
              }
            }(VN.nodesep, VN.edgesep, tN);
          return nN.forEach((nN => {
            let tN;
            nN.forEach((nN => {
              let VN = eN[nN];
              if (void 0 !== VN) {
                if (ON.setNode(VN), void 0 !== tN) {
                  let KN = eN[tN];
                  if (void 0 !== KN) {
                    let eN = ON.edge(KN, VN);
                    ON.setEdge(KN, VN, Math.max(uN(NN, nN, tN), eN || 0))
                  }
                }
                tN = nN
              }
            }))
          })), ON
        }(NN, nN, eN, ON),
        KN = ON ? "borderLeft" : "borderRight";

      function HN(NN, nN) {
        let eN = uN.nodes().slice(),
          tN = {},
          ON = eN.pop();
        for (; ON;) {
          if (tN[ON]) NN(ON);
          else {
            tN[ON] = !0, eN.push(ON);
            for (let NN of nN(ON)) eN.push(NN)
          }
          ON = eN.pop()
        }
      }
      return HN((function(NN) {
        let nN = uN.inEdges(NN);
        VN[NN] = nN ? nN.reduce(((NN, nN) => {
          var eN;
          let tN = null != (eN = VN[nN.v]) ? eN : 0,
            ON = uN.edge(nN);
          return Math.max(NN, tN + (void 0 !== ON ? ON : 0))
        }), 0) : 0
      }), (function(NN) {
        return uN.predecessors(NN) || []
      })), HN((function(nN) {
        let eN = uN.outEdges(nN),
          tN = Number.POSITIVE_INFINITY;
        eN && (tN = eN.reduce(((NN, nN) => {
          let eN = VN[nN.w],
            tN = uN.edge(nN);
          return Math.min(NN, (void 0 !== eN ? eN : 0) - (void 0 !== tN ? tN : 0))
        }), Number.POSITIVE_INFINITY));
        let ON = NN.node(nN);
        tN !== Number.POSITIVE_INFINITY && ON.borderType !== KN && (VN[nN] = Math.max(void 0 !== VN[nN] ? VN[nN] : 0, tN))
      }), (function(NN) {
        return uN.successors(NN) || []
      })), Object.keys(tN).forEach((NN => {
        var nN;
        let tN = eN[NN];
        void 0 !== tN && (VN[NN] = null != (nN = VN[tN]) ? nN : 0)
      })), VN
    }

    function de(NN, nN) {
      let eN, tN = xN(NN),
        ON = Object.assign(function(NN, nN) {
          let eN = {};
          return nN.length && nN.reduce((function(nN, tN) {
            let ON = 0,
              VN = 0,
              uN = nN.length,
              KN = tN[tN.length - 1];
            return tN.forEach(((nN, HN) => {
              let FN = function(NN, nN) {
                  if (NN.node(nN).dummy) {
                    let eN = NN.predecessors(nN);
                    if (eN) return eN.find((nN => NN.node(nN).dummy))
                  }
                }(NN, nN),
                fN = FN ? NN.node(FN).order : uN;
              (FN || nN === KN) && (tN.slice(VN, HN + 1).forEach((nN => {
                let tN = NN.predecessors(nN);
                tN && tN.forEach((tN => {
                  let VN = NN.node(tN),
                    uN = VN.order;
                  (uN < ON || fN < uN) && (!VN.dummy || !NN.node(nN).dummy) && Fe(eN, tN, nN)
                }))
              })), VN = HN + 1, ON = fN)
            })), tN
          })), eN
        }(NN, tN), function(NN, nN) {
          let eN = {};

          function tN(nN, tN, ON, VN, uN) {
            Nn(tN, ON).forEach((tN => {
              let ON = nN[tN];
              if (void 0 !== ON && NN.node(ON).dummy) {
                let nN = NN.predecessors(ON);
                nN && nN.forEach((nN => {
                  if (void 0 === nN) return;
                  let tN = NN.node(nN);
                  tN.dummy && (tN.order < VN || tN.order > uN) && Fe(eN, nN, ON)
                }))
              }
            }))
          }
          return nN.length && nN.reduce((function(nN, eN) {
            let ON = -1,
              VN = -1,
              uN = 0;
            return eN.forEach(((KN, HN) => {
              if ("border" === NN.node(KN).dummy) {
                let nN = NN.predecessors(KN);
                if (nN && nN.length) {
                  let KN = nN[0];
                  if (void 0 === KN) return;
                  VN = NN.node(KN).order, tN(eN, uN, HN, ON, VN), uN = HN, ON = VN
                }
              }
              tN(eN, uN, eN.length, VN, nN.length)
            })), eN
          })), eN
        }(NN, tN)),
        VN = {};
      ["u", "d"].forEach((uN => {
        eN = "u" === uN ? tN : Object.values(tN).reverse(), ["l", "r"].forEach((tN => {
          "r" === tN && (eN = eN.map((NN => Object.values(NN).reverse())));
          let KN = function(NN, nN, eN, tN, ON) {
              let VN = {},
                uN = {},
                KN = {};
              return nN.forEach((NN => {
                NN.forEach(((NN, nN) => {
                  VN[NN] = NN, uN[NN] = NN, KN[NN] = nN
                }))
              })), nN.forEach((nN => {
                let HN = -1,
                  FN = -1,
                  fN = !1,
                  rN = nN,
                  dN = nN.findIndex((nN => (null == ON ? void 0 : ON.includes(nN)) || Le(nN, NN, ON)));
                dN > 0 && (rN = [nN[dN], ...nN.slice(0, dN), ...nN.slice(dN + 1)], fN = !0), rN.forEach((nN => {
                  var rN;
                  let dN = tN(nN);
                  if (dN && dN.length) {
                    null != ON && ON.includes(nN) && (dN = dN.filter((nN => Le(nN, NN, ON))));
                    let tN = dN.sort(((NN, nN) => {
                        let eN = KN[NN],
                          tN = KN[nN];
                        return (void 0 !== eN ? eN : 0) - (void 0 !== tN ? tN : 0)
                      })),
                      LN = (tN.length - 1) / 2;
                    for (let NN = Math.floor(LN), ON = Math.ceil(LN); NN <= ON; ++NN) {
                      let ON = tN[NN];
                      if (void 0 === ON) continue;
                      let dN = KN[ON];
                      if (void 0 !== dN && uN[nN] === nN && HN < dN && KN[ON] !== FN && !fe(eN, nN, ON)) {
                        let NN = VN[ON];
                        void 0 !== NN && (uN[ON] = nN, uN[nN] = VN[nN] = NN, HN = dN, fN && (HN = -1, FN = null != (rN = KN[ON]) ? rN : -1, fN = !1))
                      }
                    }
                  }
                }))
              })), {
                root: VN,
                align: uN
              }
            }(NN, eN, ON, (nN => ("u" === uN ? NN.predecessors(nN) : NN.successors(nN)) || []), nN),
            HN = re(NN, eN, KN.root, KN.align, "r" === tN);
          "r" === tN && (HN = en(HN, (NN => -NN))), VN[uN + tN] = HN
        }))
      }));
      let uN = function(NN, nN) {
        return Object.values(nN).reduce(((nN, eN) => {
          let tN = Number.NEGATIVE_INFINITY,
            ON = Number.POSITIVE_INFINITY;
          Object.entries(eN).forEach((nN => {
            let [eN, VN] = nN, uN = function(NN, nN) {
              return NN.node(nN).width
            }(NN, eN) / 2;
            tN = Math.max(VN + uN, tN), ON = Math.min(VN - uN, ON)
          }));
          let VN = tN - ON;
          return VN < nN[0] && (nN = [VN, eN]), nN
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(NN, VN);
      return function(NN, nN) {
          let eN = Object.values(nN),
            tN = EN(Math.min, eN),
            ON = EN(Math.max, eN);
          ["u", "d"].forEach((eN => {
            ["l", "r"].forEach((VN => {
              let uN = eN + VN,
                KN = NN[uN];
              if (!KN || KN === nN) return;
              let HN = Object.values(KN),
                FN = tN - EN(Math.min, HN);
              "l" !== VN && (FN = ON - EN(Math.max, HN)), FN && (NN[uN] = en(KN, (NN => NN + FN)))
            }))
          }))
        }(VN, uN),
        function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            eN = NN.ul;
          return eN ? en(eN, ((eN, tN) => {
            var ON, VN;
            if (nN) {
              let eN = nN.toLowerCase(),
                ON = NN[eN];
              if (ON && void 0 !== ON[tN]) return ON[tN]
            }
            let uN = Object.values(NN).map((NN => {
              let nN = NN[tN];
              return void 0 !== nN ? nN : 0
            })).sort(((NN, nN) => NN - nN));
            return ((null != (ON = uN[1]) ? ON : 0) + (null != (VN = uN[2]) ? VN : 0)) / 2
          })) : {}
        }(VN, NN.graph().align)
    }

    function Le(NN, nN, eN) {
      var tN;
      if (!eN) return !1;
      let ON = null == (tN = nN.node(NN)) ? void 0 : tN.edgeObj;
      if (!ON || nN.node(NN).edgeLabel.reversed) return !1;
      let VN = eN.indexOf(null == ON ? void 0 : ON.v),
        uN = eN.indexOf(null == ON ? void 0 : ON.w);
      return -1 !== VN && -1 !== uN && VN === (uN + 1) % eN.length || VN === (uN - 1) % eN.length
    }

    function Be(NN, nN) {
      (function(NN) {
        let nN = xN(NN),
          eN = NN.graph(),
          tN = eN.ranksep,
          ON = eN.rankalign,
          VN = 0;
        nN.forEach((nN => {
          let eN = nN.reduce(((nN, eN) => {
            var tN;
            let ON = null != (tN = NN.node(eN).height) ? tN : 0;
            return nN > ON ? nN : ON
          }), 0);
          nN.forEach((nN => {
            let tN = NN.node(nN);
            tN.y = "top" === ON ? VN + tN.height / 2 : "bottom" === ON ? VN + eN - tN.height / 2 : VN + eN / 2
          })), VN += eN + tN
        }))
      })(NN = QN(NN)), Object.entries(de(NN, nN)).forEach((nN => {
        let [eN, tN] = nN;
        return NN.node(eN).x = tN
      }))
    }
    var je = new WeakMap;

    function Te(NN) {
      return Re(NN, zN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), NN
    }

    function he(NN, nN, eN) {
      let tN = nN;
      for (; void 0 !== tN;) {
        let nN = NN.parent(tN);
        if (nN === eN) return tN;
        tN = nN
      }
    }

    function Re(NN, nN, eN) {
      var tN;
      let ON = NN.nodes().filter((nN => NN.children(nN).length)),
        VN = {};
      ON.forEach((tN => {
        let ON = NN.node(tN);
        if (ON && ON.rankdir) {
          let uN = new kN({
            multigraph: !0,
            compound: !0
          });
          uN.setGraph({
            rankdir: ON.rankdir
          });
          let KN = NN.children(tN);
          KN.forEach((nN => {
            let eN = {
              ...NN.node(nN)
            };
            uN.setNode(nN, eN);
            let ON = NN.parent(nN);
            ON && ON !== tN && KN.includes(ON) && uN.setParent(nN, ON)
          }));
          let HN = new Set;
          NN.edges().forEach((nN => {
            let eN = he(NN, nN.v, tN),
              ON = he(NN, nN.w, tN);
            if (eN && ON && eN !== ON) {
              let tN = `${eN}\0${ON}`;
              HN.has(tN) || (HN.add(tN), uN.setEdge(eN, ON, {
                ...NN.edge(nN)
              }))
            }
          })), Re(uN, nN, eN);
          let FN = ce(uN);
          Xe(FN, nN, eN, null), Ye(uN, FN);
          let fN = 1 / 0,
            rN = 1 / 0,
            dN = -1 / 0,
            LN = -1 / 0;
          uN.nodes().forEach((NN => {
            if (NN === tN) return;
            let nN = uN.node(NN);
            nN && "number" == typeof nN.x && "number" == typeof nN.y && "number" == typeof nN.width && "number" == typeof nN.height && (fN = Math.min(fN, nN.x - nN.width / 2), dN = Math.max(dN, nN.x + nN.width / 2), rN = Math.min(rN, nN.y - nN.height / 2), LN = Math.max(LN, nN.y + nN.height / 2))
          })), (!isFinite(fN) || !isFinite(rN) || !isFinite(dN) || !isFinite(LN)) && (fN = rN = 0, dN = LN = 0);
          let BN = dN - fN,
            jN = LN - rN;
          VN[tN] = {
            minX: fN,
            Ln: rN,
            maxX: dN,
            Bn: LN,
            width: BN,
            height: jN,
            offsetX: fN,
            offsetY: rN
          }, ON._dagreClusterSubgraph = uN
        }
      }));
      let uN = [],
        KN = new Map;
      ON.forEach((nN => {
        let eN = NN.node(nN);
        eN && eN.rankdir && VN[nN] && KN.set(nN, (NN.children(nN) || []).filter((NN => NN !== nN)))
      }));
      let HN = new Set([...KN.values()].flat()),
        FN = new Map;
      KN.forEach(((nN, eN) => {
        HN.has(eN) || FN.set(eN, (nN => {
          let eN = [],
            tN = (NN.children(nN) || []).filter((NN => NN !== nN));
          for (; tN.length > 0;) {
            let nN = tN.shift();
            eN.push(nN), (NN.children(nN) || []).filter((NN => NN !== nN)).forEach((NN => tN.push(NN)))
          }
          return eN
        })(eN))
      }));
      let fN = new Set([...FN.values()].flat()),
        rN = NN => {
          for (let [nN, eN] of FN)
            if (eN.includes(NN)) return nN;
          return NN
        },
        dN = [];
      NN.edges().forEach((nN => {
        (fN.has(nN.v) || fN.has(nN.w)) && dN.push({
          edge: nN,
          label: NN.edge(nN)
        })
      }));
      let LN = new Map;
      fN.forEach((nN => {
        let eN = NN.parent(nN);
        LN.set(nN, "string" == typeof eN ? eN : void 0)
      })), FN.forEach(((nN, eN) => {
        let tN = NN.node(eN),
          ON = [];
        nN.forEach((nN => {
          let eN = NN.node(nN);
          eN && (ON.push({
            id: nN,
            node: eN,
            parent: LN.get(nN)
          }), NN.removeNode(nN))
        }));
        let KN = dN.filter((NN => {
            let {
              edge: eN
            } = NN;
            return nN.includes(eN.v) || nN.includes(eN.w)
          })),
          HN = VN[eN];
        tN && (uN.push({
          clusterId: eN,
          subgraph: tN._dagreClusterSubgraph,
          bounds: HN,
          children: nN,
          removedNodes: ON,
          removedEdges: KN
        }), tN.width = HN.width, tN.height = HN.height)
      }));
      let BN = new Set;
      dN.forEach((nN => {
        let {
          edge: eN,
          label: tN
        } = nN, ON = rN(eN.v), VN = rN(eN.w);
        if (ON !== VN && NN.hasNode(ON) && NN.hasNode(VN)) {
          let nN = `${ON}\0${VN}`;
          BN.has(nN) || (BN.add(nN), NN.setEdge(ON, VN, {
            ...tN,
            width: 0,
            height: 0
          }))
        }
      }));
      let jN = ce(NN),
        TN = Xe(jN, nN, eN, null != (tN = je.get(NN)) ? tN : null);
      je.set(NN, TN), Ye(NN, jN), BN.forEach((nN => {
        let eN = nN.indexOf("\0"),
          tN = nN.slice(0, eN),
          ON = nN.slice(eN + 1);
        NN.hasEdge(tN, ON) && NN.removeEdge(tN, ON)
      })), uN.forEach((nN => {
        let {
          clusterId: eN,
          subgraph: tN,
          bounds: ON,
          removedNodes: VN,
          removedEdges: uN
        } = nN;
        var KN, HN;
        let FN = NN.node(eN),
          fN = null != (KN = null == FN ? void 0 : FN.x) ? KN : 0,
          rN = null != (HN = null == FN ? void 0 : FN.y) ? HN : 0,
          dN = (ON.minX + ON.maxX) / 2,
          LN = (ON.Ln + ON.Bn) / 2;
        VN.forEach((nN => {
          let {
            id: eN,
            node: tN,
            parent: ON
          } = nN;
          NN.setNode(eN, tN), void 0 !== ON && NN.setParent(eN, ON)
        })), uN.forEach((nN => {
          let {
            edge: eN,
            label: tN
          } = nN;
          NN.setEdge(eN, tN)
        })), tN.nodes().forEach((nN => {
          if (nN === eN) return;
          let ON = tN.node(nN),
            VN = NN.node(nN);
          VN && ON && "number" == typeof ON.x && "number" == typeof ON.y && (VN.x = fN + (ON.x - dN), VN.y = rN + (ON.y - LN))
        })), delete FN._dagreClusterSubgraph
      })), ON.forEach((nN => {
        var eN, tN;
        let ON = NN.node(nN),
          uN = VN[nN];
        if (ON && ON.rankdir && ON._dagreClusterSubgraph && uN) {
          let VN = ON._dagreClusterSubgraph,
            KN = null != (eN = ON.x) ? eN : 0,
            HN = null != (tN = ON.y) ? tN : 0,
            FN = (uN.minX + uN.maxX) / 2,
            fN = (uN.Ln + uN.Bn) / 2;
          VN.nodes().forEach((eN => {
            if (eN === nN) return;
            let tN = VN.node(eN),
              ON = NN.node(eN);
            if (ON && tN && "number" == typeof tN.x && "number" == typeof tN.y) {
              let NN = tN.x - FN,
                nN = tN.y - fN;
              ON.x = KN + NN, ON.y = HN + nN
            }
          })), delete ON._dagreClusterSubgraph
        }
      }))
    }

    function Xe(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var ON, VN;
      let uN = !1 !== (null == eN ? void 0 : eN.useDynamic),
        KN = uN && null != (ON = null == tN ? void 0 : tN.graph) ? ON : null,
        HN = uN && null != (VN = null == tN ? void 0 : tN.rawNodes) ? VN : null;
      nN("    makeSpaceForEdgeLabels", (() => function(NN) {
        let nN = NN.graph();
        nN.ranksep /= 2, NN.edges().forEach((eN => {
          var tN;
          let ON = NN.edge(eN);
          ON.minlen *= 2, "c" !== (null != (tN = ON.labelpos) ? tN : "r").toLowerCase() && ("TB" === nN.rankdir || "BT" === nN.rankdir ? ON.width += ON.labeloffset : ON.height += ON.labeloffset)
        }))
      }(NN))), nN("    removeSelfEdges", (() => function(NN) {
        NN.edges().forEach((nN => {
          if (nN.v === nN.w) {
            let eN = NN.node(nN.v);
            eN.selfEdges || (eN.selfEdges = []), eN.selfEdges.push({
              e: nN,
              label: NN.edge(nN)
            }), NN.removeEdge(nN)
          }
        }))
      }(NN))), nN("    acyclic", (() => Ln(NN, KN))), nN("    nestingGraph.run", (() => kn(NN))), nN("    rank", (() => pn(QN(NN)))), nN("    injectEdgeLabelProxies", (() => function(NN) {
        NN.edges().forEach((nN => {
          let eN = NN.edge(nN);
          if (eN.width && eN.height) {
            let eN = NN.node(nN.v),
              tN = {
                rank: (NN.node(nN.w).rank - eN.rank) / 2 + eN.rank,
                e: nN
              };
            UN(NN, "edge-proxy", tN, "_ep")
          }
        }))
      }(NN))), nN("    removeEmptyRanks", (() => function(NN) {
        let nN = NN.nodes().map((nN => NN.node(nN).rank)).filter((NN => void 0 !== NN)),
          eN = EN(Math.min, nN),
          tN = [];
        NN.nodes().forEach((nN => {
          let ON = NN.node(nN).rank - eN;
          tN[ON] || (tN[ON] = []), tN[ON].push(nN)
        }));
        let ON = 0,
          VN = NN.graph().nodeRankFactor;
        Array.from(tN).forEach(((nN, eN) => {
          void 0 === nN && eN % VN !== 0 ? --ON : void 0 !== nN && ON && nN.forEach((nN => NN.node(nN).rank += ON))
        }))
      }(NN))), nN("    nestingGraph.cleanup", (() => function(NN) {
        let nN = NN.graph();
        NN.removeNode(nN.nestingRoot), delete nN.nestingRoot, NN.edges().forEach((nN => {
          NN.edge(nN).nestingEdge && NN.removeEdge(nN)
        }))
      }(NN))), nN("    normalizeRanks", (() => function(NN) {
        let nN = NN.nodes().map((nN => {
            let eN = NN.node(nN).rank;
            return void 0 === eN ? Number.MAX_VALUE : eN
          })),
          eN = EN(Math.min, nN);
        NN.nodes().forEach((nN => {
          let tN = NN.node(nN);
          Object.hasOwn(tN, "rank") && (tN.rank -= eN)
        }))
      }(NN))), nN("    assignRankMinMax", (() => function(NN) {
        let nN = 0;
        NN.nodes().forEach((eN => {
          let tN = NN.node(eN);
          tN.borderTop && (tN.minRank = NN.node(tN.borderTop).rank, tN.maxRank = NN.node(tN.borderBottom).rank, nN = Math.max(nN, tN.maxRank))
        })), NN.graph().maxRank = nN
      }(NN))), nN("    removeEdgeLabelProxies", (() => function(NN) {
        NN.nodes().forEach((nN => {
          let eN = NN.node(nN);
          if ("edge-proxy" === eN.dummy) {
            let tN = eN;
            NN.edge(tN.e).labelRank = eN.rank, NN.removeNode(nN)
          }
        }))
      }(NN))), nN("    normalize.run", (() => Bn(NN))), nN("    parentDummyChains", (() => Sn(NN))), nN("    addBorderSegments", (() => Qn(NN))), nN("    order", (() => Ve(NN, eN, HN))), nN("    insertSelfEdges", (() => function(NN) {
        xN(NN).forEach((nN => {
          let eN = 0;
          nN.forEach(((nN, tN) => {
            let ON = NN.node(nN);
            "number" != typeof ON.rank && (ON.rank = 0), ON.order = tN + eN, (ON.selfEdges || []).forEach((nN => {
              UN(NN, "selfedge", {
                width: nN.label.width,
                height: nN.label.height,
                rank: ON.rank,
                order: tN + ++eN,
                e: nN.e,
                edgeLabel: nN.label
              }, "_se"), (!Array.isArray(nN.label.points) || 7 !== nN.label.points.length) && (nN.label.points = [{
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
            })), delete ON.selfEdges
          }))
        }))
      }(NN))), nN("    adjustCoordinateSystem", (() => function(NN) {
        var nN;
        let eN = null == (nN = NN.graph().rankdir) ? void 0 : nN.toLowerCase();
        ("lr" === eN || "rl" === eN) && Pn(NN)
      }(NN))), nN("    position", (() => Be(NN, eN.corePath))), nN("    positionSelfEdges", (() => function(NN) {
        NN.nodes().forEach((nN => {
          let eN = NN.node(nN),
            tN = NN => "number" == typeof NN && isFinite(NN);
          if ("selfedge" === eN.dummy) {
            let ON = eN,
              VN = NN.node(ON.e.v),
              uN = tN(null == VN ? void 0 : VN.x) ? VN.x : 0,
              KN = tN(null == VN ? void 0 : VN.y) ? VN.y : 0,
              HN = tN(null == VN ? void 0 : VN.width) ? VN.width : 0,
              FN = tN(null == VN ? void 0 : VN.height) ? VN.height : 0,
              fN = tN(eN.x) ? eN.x : uN,
              rN = tN(eN.y) ? eN.y : KN,
              dN = HN / 2,
              LN = FN / 2;
            ON.edgeLabel.points = [{
              x: fN + dN,
              y: rN - LN
            }, {
              x: fN + dN,
              y: rN - LN
            }, {
              x: fN,
              y: rN
            }, {
              x: fN - dN,
              y: rN + LN
            }, {
              x: fN - dN,
              y: rN + LN
            }, {
              x: fN,
              y: rN
            }, {
              x: fN,
              y: rN
            }], ON.edgeLabel.x = fN, ON.edgeLabel.y = rN, NN.setEdge(ON.e, ON.edgeLabel), NN.removeNode(nN)
          } else eN && Array.isArray(eN.selfEdges) && eN.selfEdges.forEach((NN => {
            if (!Array.isArray(NN.label.points) || 7 !== NN.label.points.length) {
              let nN = tN(eN.x) ? eN.x : 0,
                ON = tN(eN.y) ? eN.y : 0,
                VN = (tN(eN.width) ? eN.width : 0) / 2,
                uN = (tN(eN.height) ? eN.height : 0) / 2;
              NN.label.points = [{
                x: nN + VN,
                y: ON - uN
              }, {
                x: nN + VN,
                y: ON - uN
              }, {
                x: nN,
                y: ON
              }, {
                x: nN - VN,
                y: ON + uN
              }, {
                x: nN - VN,
                y: ON + uN
              }, {
                x: nN,
                y: ON
              }, {
                x: nN,
                y: ON
              }]
            }
          }))
        }))
      }(NN)));
      let FN = JSON.parse(JSON.stringify(NN._nodes));
      return nN("    removeBorderNodes", (() => function(NN) {
        NN.nodes().forEach((nN => {
          if (NN.children(nN).length) {
            let eN = NN.node(nN),
              tN = NN.node(eN.borderTop),
              ON = NN.node(eN.borderBottom),
              VN = NN.node(eN.borderLeft[eN.borderLeft.length - 1]),
              uN = NN.node(eN.borderRight[eN.borderRight.length - 1]);
            eN.width = Math.abs(uN.x - VN.x), eN.height = Math.abs(ON.y - tN.y), eN.x = VN.x + eN.width / 2, eN.y = tN.y + eN.height / 2
          }
        })), NN.nodes().forEach((nN => {
          "border" === NN.node(nN).dummy && NN.removeNode(nN)
        }))
      }(NN))), nN("    normalize.undo", (() => function(NN) {
        NN.graph().dummyChains.forEach((nN => {
          let eN, tN = NN.node(nN),
            ON = tN.edgeLabel;
          for (NN.setEdge(tN.edgeObj, ON); tN.dummy;) eN = NN.successors(nN)[0], NN.removeNode(nN), ON.points.push({
            x: tN.x,
            y: tN.y
          }), "edge-label" === tN.dummy && (ON.x = tN.x, ON.y = tN.y, ON.width = tN.width, ON.height = tN.height), nN = eN, tN = NN.node(nN)
        }))
      }(NN))), nN("    fixupEdgeLabelCoords", (() => function(NN) {
        NN.edges().forEach((nN => {
          let eN = NN.edge(nN);
          if (Object.hasOwn(eN, "x")) switch (("l" === eN.labelpos || "r" === eN.labelpos) && (eN.width -= eN.labeloffset), eN.labelpos) {
            case "l":
              eN.x -= eN.width / 2 + eN.labeloffset;
              break;
            case "r":
              eN.x += eN.width / 2 + eN.labeloffset
          }
        }))
      }(NN))), nN("    undoCoordinateSystem", (() => an(NN))), nN("    translateGraph", (() => function(NN) {
        let nN = Number.POSITIVE_INFINITY,
          eN = 0,
          tN = Number.POSITIVE_INFINITY,
          ON = 0,
          VN = NN.graph(),
          uN = VN.marginx || 0,
          KN = VN.marginy || 0;

        function HN(NN) {
          let VN = NN.x,
            uN = NN.y,
            KN = NN.width,
            HN = NN.height;
          nN = Math.min(nN, VN - KN / 2), eN = Math.max(eN, VN + KN / 2), tN = Math.min(tN, uN - HN / 2), ON = Math.max(ON, uN + HN / 2)
        }
        NN.nodes().forEach((nN => HN(NN.node(nN)))), NN.edges().forEach((nN => {
          let eN = NN.edge(nN);
          Object.hasOwn(eN, "x") && HN(eN)
        })), nN -= uN, tN -= KN, NN.nodes().forEach((eN => {
          let ON = NN.node(eN);
          ON.x -= nN, ON.y -= tN
        })), NN.edges().forEach((eN => {
          let ON = NN.edge(eN);
          ON.points.forEach((NN => {
            NN.x -= nN, NN.y -= tN
          })), Object.hasOwn(ON, "x") && (ON.x -= nN), Object.hasOwn(ON, "y") && (ON.y -= tN)
        })), VN.width = eN - nN + uN, VN.height = ON - tN + KN
      }(NN))), nN("    assignNodeIntersects", (() => function(NN) {
        NN.edges().forEach((nN => {
          if (nN.v === nN.w) return;
          let eN, tN, ON = NN.edge(nN),
            VN = NN.node(nN.v),
            uN = NN.node(nN.w);
          ON.points ? (eN = ON.points[0], tN = ON.points[ON.points.length - 1]) : (ON.points = [], eN = uN, tN = VN), ON.points.unshift(lN(VN, eN)), ON.points.push(lN(uN, tN))
        }))
      }(NN))), nN("    reversePoints", (() => function(NN) {
        NN.edges().forEach((nN => {
          let eN = NN.edge(nN);
          eN.reversed && eN.points.reverse()
        }))
      }(NN))), nN("    acyclic.undo", (() => function(NN) {
        NN.edges().forEach((nN => {
          let eN = NN.edge(nN);
          if (eN.reversed) {
            NN.removeEdge(nN);
            let tN = eN.forwardName;
            delete eN.reversed, delete eN.forwardName, NN.setEdge(nN.w, nN.v, eN, tN)
          }
        }))
      }(NN))), {
        graph: NN,
        rawNodes: FN
      }
    }

    function Ye(NN, nN) {
      NN.nodes().forEach((eN => {
        let tN = NN.node(eN),
          ON = nN.node(eN);
        tN && (tN.x = ON.x, tN.y = ON.y, tN.order = ON.order, tN.rank = ON.rank, nN.children(eN).length && (tN.width = ON.width, tN.height = ON.height))
      })), NN.edges().forEach((eN => {
        let tN = NN.edge(eN),
          ON = nN.edge(eN);
        tN.points = ON.points, Object.hasOwn(ON, "x") && (tN.x = ON.x, tN.y = ON.y)
      })), NN.graph().width = nN.graph().width, NN.graph().height = nN.graph().height
    }
    var ge = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Je = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      ie = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      we = ["width", "height", "rank"],
      Ze = {
        width: 0,
        height: 0
      },
      be = ["minlen", "weight", "width", "height", "labeloffset"],
      Ge = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      se = ["labelpos"];

    function ce(NN) {
      let nN = new kN({
          multigraph: !0,
          compound: !0
        }),
        eN = ye(NN.graph());
      return nN.setGraph(Object.assign({}, Je, oe(eN, ge), nn(eN, ie))), NN.nodes().forEach((eN => {
        let tN = oe(ye(NN.node(eN)), we);
        Object.keys(Ze).forEach((NN => {
          void 0 === tN[NN] && (tN[NN] = Ze[NN])
        })), nN.setNode(eN, tN);
        let ON = NN.parent(eN);
        void 0 !== ON && nN.setParent(eN, ON)
      })), NN.edges().forEach((eN => {
        let tN = ye(NN.edge(eN));
        nN.setEdge(eN, Object.assign({}, Ge, oe(tN, be), nn(tN, se)))
      })), nN
    }

    function oe(NN, nN) {
      return en(nn(NN, nN), Number)
    }

    function ye(NN) {
      let nN = {};
      return NN && Object.entries(NN).forEach((NN => {
        let [eN, tN] = NN;
        "string" == typeof eN && (eN = eN.toLowerCase()), nN[eN] = tN
      })), nN
    }

    function Ce(NN) {
      let nN = xN(NN),
        eN = new kN({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return NN.nodes().forEach((nN => {
        eN.setNode(nN, {
          label: nN
        }), eN.setParent(nN, "layer" + NN.node(nN).rank)
      })), NN.edges().forEach((NN => eN.setEdge(NN.v, NN.w, {}, NN.name))), nN.forEach(((NN, nN) => {
        let tN = "layer" + nN;
        eN.setNode(tN, {
          rank: "same"
        }), NN.reduce(((NN, nN) => (eN.setEdge(NN, nN, {
          style: "invis"
        }), nN)))
      })), eN
    }
    var Me = {
        time: WN,
        notime: zN
      },
      De = {
        graphlib: VN,
        version: Vn,
        layout: Te,
        debug: Ce,
        util: {
          time: WN,
          notime: zN
        }
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);