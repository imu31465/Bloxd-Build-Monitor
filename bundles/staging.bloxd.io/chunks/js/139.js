/*! For license information please see tjvbl.139.ee671a85.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8244: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Graph: () => OF,
      debug: () => xI,
      default: () => qI,
      graphlib: () => AF,
      layout: () => QI,
      util: () => aI,
      version: () => Ac
    });
    var KF = Object.defineProperty,
      sF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? KF(FF, cF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: IF
      }) : FF[cF] = IF)(FF, "symbol" != typeof cF ? cF + "" : cF, IF),
      AF = {};
    ((FF, cF) => {
      for (var IF in cF) KF(FF, IF, {
        get: cF[IF],
        enumerable: !0
      })
    })(AF, {
      Graph: () => OF,
      alg: () => JF
    });
    var uF = Object.defineProperty,
      iF = (FF, cF) => {
        for (var IF in cF) uF(FF, IF, {
          get: cF[IF],
          enumerable: !0
        })
      },
      bF = class {
        constructor(FF) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, FF && (this._isDirected = !("directed" in FF) || FF.directed, this._isMultigraph = "multigraph" in FF && FF.multigraph, this._isCompound = "compound" in FF && FF.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(FF) {
          return this._label = FF, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(FF) {
          return this._defaultNodeLabelFn = "function" != typeof FF ? () => FF : FF, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((FF => 0 === Object.keys(this._in[FF]).length))
        }
        sinks() {
          return this.nodes().filter((FF => 0 === Object.keys(this._out[FF]).length))
        }
        setNodes(FF, cF) {
          return FF.forEach((FF => {
            void 0 !== cF ? this.setNode(FF, cF) : this.setNode(FF)
          })), this
        }
        setNode(FF, cF) {
          return FF in this._nodes ? (arguments.length > 1 && (this._nodes[FF] = cF), this) : (this._nodes[FF] = arguments.length > 1 ? cF : this._defaultNodeLabelFn(FF), this._isCompound && (this._parent[FF] = "\0", this._children[FF] = {}, this._children["\0"][FF] = !0), this._in[FF] = {}, this._preds[FF] = {}, this._out[FF] = {}, this._sucs[FF] = {}, ++this._nodeCount, this)
        }
        node(FF) {
          return this._nodes[FF]
        }
        hasNode(FF) {
          return FF in this._nodes
        }
        removeNode(FF) {
          if (FF in this._nodes) {
            let cF = FF => this.removeEdge(this._edgeObjs[FF]);
            delete this._nodes[FF], this._isCompound && (this._removeFromParentsChildList(FF), delete this._parent[FF], this.children(FF).forEach((FF => {
              this.setParent(FF)
            })), delete this._children[FF]), Object.keys(this._in[FF]).forEach(cF), delete this._in[FF], delete this._preds[FF], Object.keys(this._out[FF]).forEach(cF), delete this._out[FF], delete this._sucs[FF], --this._nodeCount
          }
          return this
        }
        setParent(FF, cF) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === cF) cF = "\0";
          else {
            for (let IF = cF += ""; void 0 !== IF; IF = this.parent(IF))
              if (IF === FF) throw new Error("Setting " + cF + " as parent of " + FF + " would create a cycle");
            this.setNode(cF)
          }
          return this.setNode(FF), this._removeFromParentsChildList(FF), this._parent[FF] = cF, this._children[cF][FF] = !0, this
        }
        parent(FF) {
          if (this._isCompound) {
            let cF = this._parent[FF];
            if ("\0" !== cF) return cF
          }
        }
        children() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let cF = this._children[FF];
            if (cF) return Object.keys(cF)
          } else {
            if ("\0" === FF) return this.nodes();
            if (this.hasNode(FF)) return []
          }
          return []
        }
        predecessors(FF) {
          let cF = this._preds[FF];
          if (cF) return Object.keys(cF)
        }
        successors(FF) {
          let cF = this._sucs[FF];
          if (cF) return Object.keys(cF)
        }
        neighbors(FF) {
          let cF = this.predecessors(FF);
          if (cF) {
            let IF = new Set(cF),
              KF = this.successors(FF);
            if (KF)
              for (let FF of KF) IF.add(FF);
            return Array.from(IF.values())
          }
        }
        isLeaf(FF) {
          var cF;
          let IF;
          return IF = this.isDirected() ? this.successors(FF) : this.neighbors(FF), 0 === (null != (cF = null == IF ? void 0 : IF.length) ? cF : 0)
        }
        filterNodes(FF) {
          let cF = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          cF.setGraph(this.graph()), Object.entries(this._nodes).forEach((IF => {
            let [KF, sF] = IF;
            FF(KF) && cF.setNode(KF, sF)
          })), Object.values(this._edgeObjs).forEach((FF => {
            cF.hasNode(FF.v) && cF.hasNode(FF.w) && cF.setEdge(FF, this.edge(FF))
          }));
          let IF = {},
            KF = FF => {
              let sF = this.parent(FF);
              return !sF || cF.hasNode(sF) ? (IF[FF] = sF, sF) : sF in IF ? IF[sF] : KF(sF)
            };
          return this._isCompound && cF.nodes().forEach((FF => cF.setParent(FF, KF(FF)))), cF
        }
        setDefaultEdgeLabel(FF) {
          return this._defaultEdgeLabelFn = "function" != typeof FF ? () => FF : FF, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(FF, cF) {
          return FF.reduce(((FF, IF) => (void 0 !== cF ? this.setEdge(FF, IF, cF) : this.setEdge(FF, IF), IF))), this
        }
        setEdge(FF, cF, IF, KF) {
          let sF, AF, uF, iF, bF = !1;
          "object" == typeof FF && null !== FF && "v" in FF ? (sF = FF.v, AF = FF.w, uF = FF.name, 2 === arguments.length && (iF = cF, bF = !0)) : (sF = FF, AF = cF, uF = KF, arguments.length > 2 && (iF = IF, bF = !0)), sF = "" + sF, AF = "" + AF, void 0 !== uF && (uF = "" + uF);
          let rF = GF(this._isDirected, sF, AF, uF);
          if (rF in this._edgeLabels) return bF && (this._edgeLabels[rF] = iF), this;
          if (void 0 !== uF && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(sF), this.setNode(AF), this._edgeLabels[rF] = bF ? iF : this._defaultEdgeLabelFn(sF, AF, uF);
          let kF = function(FF, cF, IF, KF) {
            let sF = "" + cF,
              AF = "" + IF;
            if (!FF && sF > AF) {
              let FF = sF;
              sF = AF, AF = FF
            }
            let uF = {
              v: sF,
              w: AF
            };
            return KF && (uF.name = KF), uF
          }(this._isDirected, sF, AF, uF);
          return sF = kF.v, AF = kF.w, Object.freeze(kF), this._edgeObjs[rF] = kF, oF(this._preds[AF], sF), oF(this._sucs[sF], AF), this._in[AF][rF] = kF, this._out[sF][rF] = kF, this._edgeCount++, this
        }
        edge(FF, cF, IF) {
          let KF = 1 === arguments.length ? kF(this._isDirected, FF) : GF(this._isDirected, FF, cF, IF);
          return this._edgeLabels[KF]
        }
        edgeAsObj(FF, cF, IF) {
          let KF = 1 === arguments.length ? this.edge(FF) : this.edge(FF, cF, IF);
          return "object" != typeof KF || null === KF ? {
            label: KF
          } : KF
        }
        hasEdge(FF, cF, IF) {
          return (1 === arguments.length ? kF(this._isDirected, FF) : GF(this._isDirected, FF, cF, IF)) in this._edgeLabels
        }
        removeEdge(FF, cF, IF) {
          let KF = 1 === arguments.length ? kF(this._isDirected, FF) : GF(this._isDirected, FF, cF, IF),
            sF = this._edgeObjs[KF];
          if (sF) {
            let FF = sF.v,
              cF = sF.w;
            delete this._edgeLabels[KF], delete this._edgeObjs[KF], rF(this._preds[cF], FF), rF(this._sucs[FF], cF), delete this._in[cF][KF], delete this._out[FF][KF], this._edgeCount--
          }
          return this
        }
        inEdges(FF, cF) {
          return this.isDirected() ? this.filterEdges(this._in[FF], FF, cF) : this.nodeEdges(FF, cF)
        }
        outEdges(FF, cF) {
          return this.isDirected() ? this.filterEdges(this._out[FF], FF, cF) : this.nodeEdges(FF, cF)
        }
        nodeEdges(FF, cF) {
          if (FF in this._nodes) return this.filterEdges({
            ...this._in[FF],
            ...this._out[FF]
          }, FF, cF)
        }
        _removeFromParentsChildList(FF) {
          delete this._children[this._parent[FF]][FF]
        }
        filterEdges(FF, cF, IF) {
          if (!FF) return;
          let KF = Object.values(FF);
          return IF ? KF.filter((FF => FF.v === cF && FF.w === IF || FF.v === IF && FF.w === cF)) : KF
        }
      };

    function oF(FF, cF) {
      FF[cF] ? FF[cF]++ : FF[cF] = 1
    }

    function rF(FF, cF) {
      void 0 !== FF[cF] && !--FF[cF] && delete FF[cF]
    }

    function GF(FF, cF, IF, KF) {
      let sF = "" + cF,
        AF = "" + IF;
      if (!FF && sF > AF) {
        let FF = sF;
        sF = AF, AF = FF
      }
      return sF + "\x01" + AF + "\x01" + (void 0 === KF ? "\0" : KF)
    }

    function kF(FF, cF) {
      return GF(FF, cF.v, cF.w, cF.name)
    }

    function QF(FF) {
      let cF = {
          options: {
            directed: FF.isDirected(),
            multigraph: FF.isMultigraph(),
            compound: FF.isCompound()
          },
          nodes: YF(FF),
          edges: zF(FF)
        },
        IF = FF.graph();
      return void 0 !== IF && (cF.value = structuredClone(IF)), cF
    }

    function YF(FF) {
      return FF.nodes().map((cF => {
        let IF = FF.node(cF),
          KF = FF.parent(cF),
          sF = {
            v: cF
          };
        return void 0 !== IF && (sF.value = IF), void 0 !== KF && (sF.parent = KF), sF
      }))
    }

    function zF(FF) {
      return FF.edges().map((cF => {
        let IF = FF.edge(cF),
          KF = {
            v: cF.v,
            w: cF.w
          };
        return void 0 !== cF.name && (KF.name = cF.name), void 0 !== IF && (KF.value = IF), KF
      }))
    }

    function BF(FF) {
      let cF = new bF(FF.options);
      return void 0 !== FF.value && cF.setGraph(FF.value), FF.nodes.forEach((FF => {
        cF.setNode(FF.v, FF.value), FF.parent && cF.setParent(FF.v, FF.parent)
      })), FF.edges.forEach((FF => {
        cF.setEdge({
          v: FF.v,
          w: FF.w,
          name: FF.name
        }, FF.value)
      })), cF
    }
    iF({}, {
      read: () => BF,
      write: () => QF
    });
    var JF = {};
    iF(JF, {
      CycleException: () => xF,
      bellmanFord: () => VF,
      components: () => tF,
      dijkstra: () => fF,
      dijkstraAll: () => MF,
      findCycles: () => DF,
      floydWarshall: () => CF,
      isAcyclic: () => qF,
      postorder: () => XF,
      preorder: () => yF,
      prim: () => lF,
      shortestPaths: () => HF,
      tarjan: () => eF,
      topsort: () => aF
    });
    var SF = () => 1;

    function VF(FF, cF, IF, KF) {
      return function(FF, cF, IF, KF) {
        let sF, AF = {},
          uF = 0,
          iF = FF.nodes(),
          bF = function(FF) {
            let cF = AF[FF.v],
              KF = AF[FF.w];
            if (!cF || !KF) return;
            let uF = IF(FF);
            cF.distance + uF < KF.distance && (AF[FF.w] = {
              distance: cF.distance + uF,
              predecessor: FF.v
            }, sF = !0)
          },
          oF = function() {
            iF.forEach((function(FF) {
              KF(FF).forEach((function(cF) {
                let IF = cF.v === FF ? cF.v : cF.w,
                  KF = IF === cF.v ? cF.w : cF.v;
                bF({
                  v: IF,
                  w: KF
                })
              }))
            }))
          };
        iF.forEach((function(FF) {
          let IF = FF === cF ? 0 : Number.POSITIVE_INFINITY;
          AF[FF] = {
            distance: IF,
            predecessor: ""
          }
        }));
        let rF = iF.length;
        for (let GF = 1; GF < rF && (sF = !1, uF++, oF(), sF); GF++);
        if (uF === rF - 1 && (sF = !1, oF(), sF)) throw new Error("The graph contains a negative weight cycle");
        return AF
      }(FF, String(cF), IF || SF, KF || function(cF) {
        var IF;
        return null != (IF = FF.outEdges(cF)) ? IF : []
      })
    }

    function tF(FF) {
      let cF, IF = {},
        KF = [];

      function sF(KF) {
        var AF, uF;
        KF in IF || (IF[KF] = !0, cF.push(KF), null == (AF = FF.successors(KF)) || AF.forEach(sF), null == (uF = FF.predecessors(KF)) || uF.forEach(sF))
      }
      return FF.nodes().forEach((function(FF) {
        cF = [], sF(FF), cF.length && KF.push(cF)
      })), KF
    }
    var RF = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((FF => FF.key))
        }
        has(FF) {
          return FF in this._keyIndices
        }
        priority(FF) {
          let cF = this._keyIndices[FF];
          if (void 0 !== cF) return this._arr[cF].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(FF, cF) {
          let IF = this._keyIndices,
            KF = String(FF);
          if (!(KF in IF)) {
            let FF = this._arr,
              sF = FF.length;
            return IF[KF] = sF, FF.push({
              key: KF,
              priority: cF
            }), this._decrease(sF), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let FF = this._arr.pop();
          return delete this._keyIndices[FF.key], this._heapify(0), FF.key
        }
        decrease(FF, cF) {
          let IF = this._keyIndices[FF];
          if (void 0 === IF) throw new Error(`Key not found: ${FF}`);
          let KF = this._arr[IF].priority;
          if (cF > KF) throw new Error(`New priority is greater than current priority. Key: ${FF} Old: ${KF} New: ${cF}`);
          this._arr[IF].priority = cF, this._decrease(IF)
        }
        _heapify(FF) {
          let cF = this._arr,
            IF = 2 * FF,
            KF = IF + 1,
            sF = FF;
          IF < cF.length && (sF = cF[IF].priority < cF[sF].priority ? IF : sF, KF < cF.length && (sF = cF[KF].priority < cF[sF].priority ? KF : sF), sF !== FF && (this._swap(FF, sF), this._heapify(sF)))
        }
        _decrease(FF) {
          let cF, IF = this._arr,
            KF = IF[FF].priority;
          for (; 0 !== FF && (cF = FF >> 1, !(IF[cF].priority < KF));) this._swap(FF, cF), FF = cF
        }
        _swap(FF, cF) {
          let IF = this._arr,
            KF = this._keyIndices,
            sF = IF[FF],
            AF = IF[cF];
          IF[FF] = AF, IF[cF] = sF, KF[AF.key] = FF, KF[sF.key] = cF
        }
      },
      pF = () => 1;

    function fF(FF, cF, IF, KF) {
      return function(FF, cF, IF, KF) {
        let sF, AF, uF = {},
          iF = new RF,
          bF = function(FF) {
            let cF = FF.v !== sF ? FF.v : FF.w,
              KF = uF[cF];
            if (!KF) return;
            let bF = IF(FF),
              oF = AF.distance + bF;
            if (bF < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + FF + " Weight: " + bF);
            oF < KF.distance && (KF.distance = oF, KF.predecessor = sF, iF.decrease(cF, oF))
          };
        for (FF.nodes().forEach((function(FF) {
            let IF = FF === cF ? 0 : Number.POSITIVE_INFINITY;
            uF[FF] = {
              distance: IF,
              predecessor: ""
            }, iF.add(FF, IF)
          })); iF.size() > 0;) {
          sF = iF.removeMin();
          let FF = uF[sF];
          if (!FF || FF.distance === Number.POSITIVE_INFINITY) break;
          AF = FF, KF(sF).forEach(bF)
        }
        return uF
      }(FF, String(cF), IF || pF, KF || function(cF) {
        var IF;
        return null != (IF = FF.outEdges(cF)) ? IF : []
      })
    }

    function MF(FF, cF, IF) {
      return FF.nodes().reduce((function(KF, sF) {
        return KF[sF] = fF(FF, sF, cF, IF), KF
      }), {})
    }

    function eF(FF) {
      let cF = 0,
        IF = [],
        KF = {},
        sF = [];

      function AF(uF) {
        var iF;
        let bF = KF[uF] = {
          onStack: !0,
          lowlink: cF,
          index: cF++
        };
        if (IF.push(uF), null == (iF = FF.successors(uF)) || iF.forEach((function(FF) {
            if (FF in KF) {
              let cF = KF[FF];
              null != cF && cF.onStack && (bF.lowlink = Math.min(bF.lowlink, cF.index))
            } else {
              AF(FF);
              let cF = KF[FF];
              cF && (bF.lowlink = Math.min(bF.lowlink, cF.lowlink))
            }
          })), bF.lowlink === bF.index) {
          let FF, cF = [];
          do {
            FF = IF.pop();
            let sF = KF[FF];
            sF && (sF.onStack = !1), cF.push(FF)
          } while (uF !== FF);
          sF.push(cF)
        }
      }
      return FF.nodes().forEach((function(FF) {
        FF in KF || AF(FF)
      })), sF
    }

    function DF(FF) {
      return eF(FF).filter((function(cF) {
        var IF;
        let KF = cF[0];
        return !!KF && (cF.length > 1 || 1 === cF.length && (null != (IF = FF.outEdges(KF, KF)) ? IF : []).length > 0)
      }))
    }
    var LF = () => 1;

    function CF(FF, cF, IF) {
      return function(FF, cF, IF) {
        let KF = {},
          sF = FF.nodes();
        return sF.forEach((function(FF) {
          let AF = {};
          KF[FF] = AF, AF[FF] = {
            distance: 0,
            predecessor: ""
          }, sF.forEach((function(cF) {
            FF !== cF && (AF[cF] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), IF(FF).forEach((function(IF) {
            let KF = IF.v === FF ? IF.w : IF.v,
              sF = cF(IF);
            AF[KF] = {
              distance: sF,
              predecessor: FF
            }
          }))
        })), sF.forEach((function(FF) {
          let cF = KF[FF];
          cF && sF.forEach((function(IF) {
            let AF = KF[IF];
            AF && sF.forEach((function(IF) {
              let KF = AF[FF],
                sF = cF[IF],
                uF = AF[IF];
              if (KF && sF && uF) {
                let FF = KF.distance + sF.distance;
                FF < uF.distance && (uF.distance = FF, uF.predecessor = sF.predecessor)
              }
            }))
          }))
        })), KF
      }(FF, cF || LF, IF || function(cF) {
        var IF;
        return null != (IF = FF.outEdges(cF)) ? IF : []
      })
    }
    var xF = class extends Error {
      constructor(FF) {
        super(FF), this.name = "CycleException"
      }
    };

    function aF(FF) {
      let cF = {},
        IF = {},
        KF = [];
      if (FF.sinks().forEach((function sF(AF) {
          var uF;
          if (AF in IF) throw new xF;
          AF in cF || (IF[AF] = !0, cF[AF] = !0, null == (uF = FF.predecessors(AF)) || uF.forEach(sF), delete IF[AF], KF.push(AF))
        })), Object.keys(cF).length !== FF.nodeCount()) throw new xF;
      return KF
    }

    function qF(FF) {
      try {
        aF(FF)
      } catch (cF) {
        if (cF instanceof xF) return !1;
        throw cF
      }
      return !0
    }

    function PF(FF, cF, IF, KF, sF) {
      Array.isArray(cF) || (cF = [cF]);
      let AF = cF => {
          var IF;
          return null != (IF = FF.isDirected() ? FF.successors(cF) : FF.neighbors(cF)) ? IF : []
        },
        uF = {};
      return cF.forEach((function(cF) {
        if (!FF.hasNode(cF)) throw new Error("Graph does not have node: " + cF);
        sF = TF(FF, cF, "post" === IF, uF, AF, KF, sF)
      })), sF
    }

    function TF(FF, cF, IF, KF, sF, AF, uF) {
      return cF in KF || (KF[cF] = !0, IF || (uF = AF(uF, cF)), sF(cF).forEach((function(cF) {
        uF = TF(FF, cF, IF, KF, sF, AF, uF)
      })), IF && (uF = AF(uF, cF))), uF
    }

    function dF(FF, cF, IF) {
      return PF(FF, cF, IF, (function(FF, cF) {
        return FF.push(cF), FF
      }), [])
    }

    function XF(FF, cF) {
      return dF(FF, cF, "post")
    }

    function yF(FF, cF) {
      return dF(FF, cF, "pre")
    }

    function lF(FF, cF) {
      var IF;
      let KF, sF = new bF,
        AF = {},
        uF = new RF;

      function iF(FF) {
        let IF = FF.v === KF ? FF.w : FF.v,
          sF = uF.priority(IF);
        if (void 0 !== sF) {
          let iF = cF(FF);
          iF < sF && (AF[IF] = KF, uF.decrease(IF, iF))
        }
      }
      if (0 === FF.nodeCount()) return sF;
      FF.nodes().forEach((function(FF) {
        uF.add(FF, Number.POSITIVE_INFINITY), sF.setNode(FF)
      }));
      let oF = FF.nodes()[0];
      void 0 !== oF && uF.decrease(oF, 0);
      let rF = !1;
      for (; uF.size() > 0;) {
        if (KF = uF.removeMin(), KF in AF) sF.setEdge(KF, AF[KF]);
        else {
          if (rF) throw new Error("Input graph is not connected: " + FF);
          rF = !0
        }
        null == (IF = FF.nodeEdges(KF)) || IF.forEach(iF)
      }
      return sF
    }

    function HF(FF, cF, IF, KF) {
      return function(FF, cF, IF, KF) {
        if (void 0 === IF) return fF(FF, cF, IF, KF);
        let sF = !1,
          AF = FF.nodes();
        for (let uF = 0; uF < AF.length; uF++) {
          let iF = AF[uF];
          if (void 0 === iF) continue;
          let bF = KF(iF);
          for (let FF = 0; FF < bF.length; FF++) {
            let cF = bF[FF];
            if (!cF) continue;
            let KF = cF.v === iF ? cF.v : cF.w;
            IF({
              v: KF,
              w: KF === cF.v ? cF.w : cF.v
            }) < 0 && (sF = !0)
          }
          if (sF) return VF(FF, cF, IF, KF)
        }
        return fF(FF, cF, IF, KF)
      }(FF, cF, IF, null != KF ? KF : cF => {
        var IF;
        return null != (IF = FF.outEdges(cF)) ? IF : []
      })
    }
    var OF = bF;

    function UF(FF, cF, IF, KF) {
      let sF = KF;
      for (; FF.hasNode(sF);) sF = vF(KF);
      return IF.dummy = cF, FF.setNode(sF, IF), sF
    }

    function hF(FF) {
      let cF = new OF({
        multigraph: FF.isMultigraph()
      }).setGraph(FF.graph());
      return FF.nodes().forEach((IF => {
        FF.children(IF).length || cF.setNode(IF, FF.node(IF))
      })), FF.edges().forEach((IF => {
        cF.setEdge(IF, FF.edge(IF))
      })), cF
    }

    function mF(FF, cF) {
      let IF, KF, sF = FF.x,
        AF = FF.y,
        uF = cF.x - sF,
        iF = cF.y - AF,
        bF = FF.width / 2,
        oF = FF.height / 2;
      if (!uF && !iF) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(iF) * bF > Math.abs(uF) * oF ? (iF < 0 && (oF = -oF), IF = oF * uF / iF, KF = oF) : (uF < 0 && (bF = -bF), IF = bF, KF = bF * iF / uF), {
        x: sF + IF,
        y: AF + KF
      }
    }

    function nF(FF) {
      let cF = Fc(wF(FF) + 1).map((() => []));
      return FF.nodes().forEach((IF => {
        let KF = FF.node(IF),
          sF = KF.rank;
        void 0 !== sF && (cF[sF] || (cF[sF] = []), cF[sF][KF.order] = IF)
      })), cF
    }

    function ZF(FF, cF, IF, KF) {
      let sF = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (sF.rank = IF, sF.order = KF), UF(FF, "border", sF, cF)
    }
    var jF = 65535;

    function NF(FF, cF) {
      if (cF.length > jF) {
        let IF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jF,
            IF = [];
          for (let KF = 0; KF < FF.length; KF += cF) {
            let sF = FF.slice(KF, KF + cF);
            IF.push(sF)
          }
          return IF
        }(cF);
        return FF(...IF.map((cF => FF(...cF))))
      }
      return FF(...cF)
    }

    function wF(FF) {
      let cF = FF.nodes().map((cF => {
        let IF = FF.node(cF).rank;
        return void 0 === IF ? Number.MIN_VALUE : IF
      }));
      return NF(Math.max, cF)
    }

    function EF(FF, cF) {
      let IF = Date.now();
      try {
        return cF()
      } finally {
        console.log(FF + " time: " + (Date.now() - IF) + "ms")
      }
    }

    function gF(FF, cF) {
      return cF()
    }
    var WF = 0;

    function vF(FF) {
      return FF + "" + ++WF
    }

    function Fc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == cF && (cF = FF, FF = 0);
      let KF = FF => FF < cF;
      IF < 0 && (KF = FF => cF < FF);
      let sF = [];
      for (let AF = FF; KF(AF); AF += IF) sF.push(AF);
      return sF
    }

    function cc(FF, cF) {
      let IF = {};
      for (let KF of cF) void 0 !== FF[KF] && (IF[KF] = FF[KF]);
      return IF
    }

    function Ic(FF, cF) {
      let IF;
      return IF = "string" == typeof cF ? FF => FF[cF] : cF, Object.entries(FF).reduce(((FF, cF) => {
        let [KF, sF] = cF;
        return FF[KF] = IF(sF, KF), FF
      }), {})
    }
    var Kc = "\0";

    function sc(FF, cF, IF) {
      var KF, sF, AF, uF, iF, bF;
      if (!(FF && cF && IF && "edge" === cF.dummy && "edge" === IF.dummy && cF.edgeObj && IF.edgeObj && FF[cF.edgeObj.v] && FF[IF.edgeObj.v] && FF[cF.edgeObj.w] && FF[IF.edgeObj.w])) return 0;
      let oF = !0;
      cF.edgeObj.w === IF.edgeObj.w && (oF = !1);
      let rF = oF ? null != (sF = null == (KF = FF[cF.edgeObj.v]) ? void 0 : KF.rank) ? sF : NaN : null != (uF = null == (AF = FF[cF.edgeObj.w]) ? void 0 : AF.rank) ? uF : NaN,
        GF = Object.entries(FF).find((FF => {
          var IF, KF;
          return (null == (IF = FF[1].edgeObj) ? void 0 : IF.v) === cF.edgeObj.v && (null == (KF = FF[1].edgeObj) ? void 0 : KF.w) === cF.edgeObj.w && FF[1].rank === rF
        })),
        kF = Object.entries(FF).find((FF => {
          var cF, KF;
          return (null == (cF = FF[1].edgeObj) ? void 0 : cF.v) === IF.edgeObj.v && (null == (KF = FF[1].edgeObj) ? void 0 : KF.w) === IF.edgeObj.w && FF[1].rank === rF
        }));
      if (!GF || !kF) return 0;
      let QF = null != (iF = GF[1].order) ? iF : NaN,
        YF = null != (bF = kF[1].order) ? bF : NaN;
      return isNaN(QF - YF) ? 0 : QF - YF
    }
    var Ac = "3.1.1";

    function uc(FF) {
      FF._prev._next = FF._next, FF._next._prev = FF._prev, delete FF._next, delete FF._prev
    }

    function ic(FF, cF) {
      if ("_next" !== FF && "_prev" !== FF) return cF
    }
    var bc = class {
        constructor() {
          sF(this, "_sentinel");
          let FF = {};
          FF._next = FF._prev = FF, this._sentinel = FF
        }
        dequeue() {
          let FF = this._sentinel,
            cF = FF._prev;
          if (cF !== FF) return uc(cF), cF
        }
        enqueue(FF) {
          let cF = this._sentinel;
          FF._prev && FF._next && uc(FF), FF._next = cF._next, cF._next._prev = FF, cF._next = FF, FF._prev = cF
        }
        toString() {
          let FF = [],
            cF = this._sentinel,
            IF = cF._prev;
          for (; IF !== cF;) FF.push(JSON.stringify(IF, ic)), IF = IF._prev;
          return "[" + FF.join(", ") + "]"
        }
      },
      oc = () => 1;

    function rc(FF, cF) {
      if (FF.nodeCount() <= 1) return [];
      let IF = function(FF, cF) {
        let IF = new OF,
          KF = 0,
          sF = 0;
        FF.nodes().forEach((FF => {
          IF.setNode(FF, {
            v: FF,
            in: 0,
            out: 0
          })
        })), FF.edges().forEach((FF => {
          let AF = IF.edge(FF.v, FF.w) || 0,
            uF = cF(FF),
            iF = AF + uF;
          IF.setEdge(FF.v, FF.w, iF);
          let bF = IF.node(FF.v),
            oF = IF.node(FF.w);
          sF = Math.max(sF, bF.out += uF), KF = Math.max(KF, oF.in += uF)
        }));
        let AF = function(FF) {
            let cF = [];
            for (let IF = 0; IF < FF; IF++) cF.push(IF);
            return cF
          }(sF + KF + 3).map((() => new bc)),
          uF = KF + 1;
        return IF.nodes().forEach((FF => {
          kc(AF, uF, IF.node(FF))
        })), {
          graph: IF,
          buckets: AF,
          zeroIdx: uF
        }
      }(FF, cF || oc);
      return function(FF, cF, IF) {
        var KF;
        let sF, AF = [],
          uF = cF[cF.length - 1],
          iF = cF[0];
        for (; FF.nodeCount();) {
          for (; sF = iF.dequeue();) Gc(FF, cF, IF, sF);
          for (; sF = uF.dequeue();) Gc(FF, cF, IF, sF);
          if (FF.nodeCount())
            for (let uF = cF.length - 2; uF > 0; --uF)
              if (sF = null == (KF = cF[uF]) ? void 0 : KF.dequeue(), sF) {
                AF = AF.concat(Gc(FF, cF, IF, sF, !0) || []);
                break
              }
        }
        return AF
      }(IF.graph, IF.buckets, IF.zeroIdx).flatMap((cF => FF.outEdges(cF.v, cF.w) || []))
    }

    function Gc(FF, cF, IF, KF, sF) {
      let AF = [],
        uF = sF ? AF : void 0;
      return (FF.inEdges(KF.v) || []).forEach((KF => {
        let uF = FF.edge(KF),
          iF = FF.node(KF.v);
        sF && AF.push({
          v: KF.v,
          w: KF.w
        }), iF.out -= uF, kc(cF, IF, iF)
      })), (FF.outEdges(KF.v) || []).forEach((KF => {
        let sF = FF.edge(KF),
          AF = KF.w,
          uF = FF.node(AF);
        uF.in -= sF, kc(cF, IF, uF)
      })), FF.removeNode(KF.v), uF
    }

    function kc(FF, cF, IF) {
      var KF, sF, AF;
      IF.out ? IF.in ? null == (AF = FF[IF.out - IF.in + cF]) || AF.enqueue(IF) : null == (sF = FF[FF.length - 1]) || sF.enqueue(IF) : null == (KF = FF[0]) || KF.enqueue(IF)
    }

    function Qc(FF, cF) {
      var IF;
      ("greedy" === FF.graph().acyclicer ? rc(FF, (IF = FF, FF => IF.edge(FF).weight)) : function(FF, cF) {
        let IF = [],
          KF = {},
          sF = {};

        function AF(cF) {
          Object.hasOwn(sF, cF) || (sF[cF] = !0, KF[cF] = !0, FF.outEdges(cF).forEach((FF => {
            Object.hasOwn(KF, FF.w) ? IF.push(FF) : AF(FF.w)
          })), delete KF[cF])
        }

        function uF(AF) {
          var iF;
          Object.hasOwn(sF, AF) || (sF[AF] = !0, KF[AF] = !0, null == (iF = FF.outEdges(AF)) || iF.forEach((sF => {
            var iF, bF;
            Object.hasOwn(KF, sF.w) || (null == (iF = cF.node(AF)) ? void 0 : iF.rank) > (null == (bF = cF.node(sF.w)) ? void 0 : bF.rank) && function(FF, cF, IF) {
              let KF = new Set;

              function sF(cF) {
                var AF;
                if (FF.sources().includes(cF)) return !0;
                KF.add(cF);
                for (let uF of null != (AF = FF.inEdges(cF)) ? AF : [])
                  if ((uF.v !== IF.v || uF.w !== IF.w) && !KF.has(uF.v) && sF(uF.v)) return !0;
                return !1
              }
              return sF(cF)
            }(FF, sF.w, sF) ? IF.push(sF) : uF(sF.w)
          })), delete KF[AF])
        }
        let iF = AF;
        return cF && "function" == typeof cF.node && (iF = uF), FF.sources().forEach(iF), FF.nodes().forEach(iF), IF
      }(FF, null != cF ? cF : null)).forEach((cF => {
        let IF = FF.edge(cF);
        FF.removeEdge(cF), IF.forwardName = cF.name, IF.reversed = !0, FF.setEdge(cF.w, cF.v, IF, vF("rev"))
      }))
    }

    function Yc(FF) {
      FF.graph().dummyChains = [], FF.edges().forEach((cF => function(FF, cF) {
        let IF, KF, sF, AF = cF.v,
          uF = FF.node(AF).rank,
          iF = cF.w,
          bF = FF.node(iF).rank,
          oF = cF.name,
          rF = FF.edge(cF),
          GF = rF.labelRank;
        if (bF === uF + 1) return;
        for (FF.removeEdge(cF), sF = 0, ++uF; uF < bF; ++sF, ++uF) rF.points = [], KF = {
          width: 0,
          height: 0,
          edgeLabel: rF,
          edgeObj: cF,
          rank: uF
        }, IF = UF(FF, "edge", KF, "_d"), uF === GF && (KF.width = rF.width, KF.height = rF.height, KF.dummy = "edge-label", KF.labelpos = rF.labelpos), FF.setEdge(AF, IF, {
          weight: rF.weight
        }, oF), 0 === sF && FF.graph().dummyChains.push(IF), AF = IF;
        FF.setEdge(AF, iF, {
          weight: rF.weight
        }, oF)
      }(FF, cF)))
    }

    function zc(FF) {
      let cF = {};
      FF.sources().forEach((function IF(KF) {
        let sF = FF.node(KF);
        if (Object.hasOwn(cF, KF)) return sF.rank;
        cF[KF] = !0;
        let AF = FF.outEdges(KF),
          uF = AF ? AF.map((cF => null == cF ? Number.POSITIVE_INFINITY : IF(cF.w) - FF.edge(cF).minlen)) : [],
          iF = NF(Math.min, uF);
        return iF === Number.POSITIVE_INFINITY && (iF = 0), sF.rank = iF
      }))
    }

    function Bc(FF, cF) {
      return FF.node(cF.w).rank - FF.node(cF.v).rank - FF.edge(cF).minlen
    }
    var Jc = function(FF) {
      let cF = new OF({
          directed: !1
        }),
        IF = FF.nodes();
      if (0 === IF.length) throw new Error("Graph must have at least one node");
      let KF, sF, AF = IF[0],
        uF = FF.nodeCount();
      for (cF.setNode(AF, {}); Sc(cF, FF) < uF && (KF = Vc(cF, FF), KF);) sF = cF.hasNode(KF.v) ? Bc(FF, KF) : -Bc(FF, KF), tc(cF, FF, sF);
      return cF
    };

    function Sc(FF, cF) {
      return FF.nodes().forEach((function IF(KF) {
        let sF = cF.nodeEdges(KF);
        sF && sF.forEach((sF => {
          let AF = sF.v,
            uF = KF === AF ? sF.w : AF;
          !FF.hasNode(uF) && !Bc(cF, sF) && (FF.setNode(uF, {}), FF.setEdge(KF, uF, {}), IF(uF))
        }))
      })), FF.nodeCount()
    }

    function Vc(FF, cF) {
      return cF.edges().reduce(((IF, KF) => {
        let sF = Number.POSITIVE_INFINITY;
        return FF.hasNode(KF.v) !== FF.hasNode(KF.w) && (sF = Bc(cF, KF)), sF < IF[0] ? [sF, KF] : IF
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function tc(FF, cF, IF) {
      FF.nodes().forEach((FF => cF.node(FF).rank += IF))
    }
    var {
      preorder: Rc,
      postorder: pc
    } = JF, fc = Mc;

    function Mc(FF) {
      FF = function(FF) {
        let cF = (new OF).setGraph(FF.graph());
        return FF.nodes().forEach((IF => cF.setNode(IF, FF.node(IF)))), FF.edges().forEach((IF => {
          let KF = cF.edge(IF.v, IF.w) || {
              weight: 0,
              minlen: 1
            },
            sF = FF.edge(IF);
          cF.setEdge(IF.v, IF.w, {
            weight: KF.weight + sF.weight,
            minlen: Math.max(KF.minlen, sF.minlen)
          })
        })), cF
      }(FF), zc(FF);
      let cF, IF, KF = Jc(FF);
      for (Lc(KF), ec(KF, FF); cF = xc(KF);) IF = ac(KF, FF, cF), qc(KF, FF, cF, IF)
    }

    function ec(FF, cF) {
      let IF = pc(FF, FF.nodes());
      IF = IF.slice(0, IF.length - 1), IF.forEach((IF => function(FF, cF, IF) {
        let KF = FF.node(IF).parent,
          sF = FF.edge(IF, KF);
        sF.cutvalue = Dc(FF, cF, IF)
      }(FF, cF, IF)))
    }

    function Dc(FF, cF, IF) {
      let KF = FF.node(IF).parent,
        sF = !0,
        AF = cF.edge(IF, KF),
        uF = 0;
      AF || (sF = !1, AF = cF.edge(KF, IF)), uF = AF.weight;
      let iF = cF.nodeEdges(IF);
      return iF && iF.forEach((AF => {
        let iF = AF.v === IF,
          bF = iF ? AF.w : AF.v;
        if (bF !== KF) {
          let KF = iF === sF,
            oF = cF.edge(AF).weight;
          if (uF += KF ? oF : -oF, function(FF, cF, IF) {
              return FF.hasEdge(cF, IF)
            }(FF, IF, bF)) {
            let cF = FF.edge(IF, bF).cutvalue;
            uF += KF ? -cF : cF
          }
        }
      })), uF
    }

    function Lc(FF, cF) {
      arguments.length < 2 && (cF = FF.nodes()[0]), Cc(FF, {}, 1, cF)
    }

    function Cc(FF, cF, IF, KF, sF) {
      let AF = IF,
        uF = FF.node(KF);
      cF[KF] = !0;
      let iF = FF.neighbors(KF);
      return iF && iF.forEach((sF => {
        Object.hasOwn(cF, sF) || (IF = Cc(FF, cF, IF, sF, KF))
      })), uF.low = AF, uF.lim = IF++, sF ? uF.parent = sF : delete uF.parent, IF
    }

    function xc(FF) {
      return FF.edges().find((cF => FF.edge(cF).cutvalue < 0))
    }

    function ac(FF, cF, IF) {
      let KF = IF.v,
        sF = IF.w;
      cF.hasEdge(KF, sF) || (KF = IF.w, sF = IF.v);
      let AF = FF.node(KF),
        uF = FF.node(sF),
        iF = AF,
        bF = !1;
      return AF.lim > uF.lim && (iF = uF, bF = !0), cF.edges().filter((cF => bF === Pc(FF, FF.node(cF.v), iF) && bF !== Pc(FF, FF.node(cF.w), iF))).reduce(((FF, IF) => Bc(cF, IF) < Bc(cF, FF) ? IF : FF))
    }

    function qc(FF, cF, IF, KF) {
      let sF = IF.v,
        AF = IF.w;
      FF.removeEdge(sF, AF), FF.setEdge(KF.v, KF.w, {}), Lc(FF), ec(FF, cF),
        function(FF, cF) {
          let IF = FF.nodes().find((cF => !FF.node(cF).parent));
          if (!IF) return;
          let KF = Rc(FF, [IF]);
          KF = KF.slice(1), KF.forEach((IF => {
            let KF = FF.node(IF).parent,
              sF = cF.edge(IF, KF),
              AF = !1;
            sF || (sF = cF.edge(KF, IF), AF = !0), cF.node(IF).rank = cF.node(KF).rank + (AF ? sF.minlen : -sF.minlen)
          }))
        }(FF, cF)
    }

    function Pc(FF, cF, IF) {
      return IF.low <= cF.lim && cF.lim <= IF.lim
    }
    Mc.initLowLimValues = Lc, Mc.initCutValues = ec, Mc.calcCutValue = Dc, Mc.leaveEdge = xc, Mc.enterEdge = ac, Mc.exchangeEdges = qc;
    var Tc = function(FF) {
      let cF = FF.graph().ranker;
      if ("function" == typeof cF) return cF(FF);
      switch (cF) {
        case "network-simplex":
        default:
          Xc(FF);
          break;
        case "tight-tree":
          ! function(FF) {
            zc(FF), Jc(FF)
          }(FF);
          break;
        case "longest-path":
          dc(FF);
        case "none":
      }
    };
    var dc = zc;

    function Xc(FF) {
      fc(FF)
    }
    var yc = function(FF) {
      let cF = function(FF) {
          let cF = {},
            IF = 0;

          function KF(sF) {
            let AF = IF;
            FF.children(sF).forEach(KF), cF[sF] = {
              low: AF,
              lim: IF++
            }
          }
          return FF.children(Kc).forEach(KF), cF
        }(FF),
        IF = FF.graph();
      if (!Array.isArray(IF.dummyChains)) return;
      IF.dummyChains.forEach((IF => {
        let KF = FF.node(IF),
          sF = KF.edgeObj,
          AF = function(FF, cF, IF, KF) {
            let sF, AF = [],
              uF = [],
              iF = Math.min(cF[IF].low, cF[KF].low),
              bF = Math.max(cF[IF].lim, cF[KF].lim);
            sF = IF;
            do {
              sF = FF.parent(sF), AF.push(sF)
            } while (sF && (cF[sF].low > iF || bF > cF[sF].lim));
            let oF = sF,
              rF = KF;
            for (;
              (rF = FF.parent(rF)) !== oF;) uF.push(rF);
            return {
              path: AF.concat(uF.reverse()),
              lca: oF
            }
          }(FF, cF, sF.v, sF.w),
          uF = AF.path,
          iF = AF.lca,
          bF = 0,
          oF = uF[bF],
          rF = !0;
        for (; IF !== sF.w;) {
          if (KF = FF.node(IF), rF) {
            for (;
              (oF = uF[bF]) !== iF && FF.node(oF).maxRank < KF.rank;) bF++;
            oF === iF && (rF = !1)
          }
          if (!rF) {
            for (; bF < uF.length - 1 && FF.node(uF[bF + 1]).minRank <= KF.rank;) bF++;
            oF = uF[bF]
          }
          void 0 !== oF && FF.setParent(IF, oF), IF = FF.successors(IF)[0]
        }
      }))
    };

    function lc(FF) {
      let cF = UF(FF, "root", {}, "_root"),
        IF = function(FF) {
          let cF = {};

          function IF(KF, sF) {
            let AF = FF.children(KF);
            AF && AF.length && AF.forEach((FF => IF(FF, sF + 1))), cF[KF] = sF
          }
          return FF.children(Kc).forEach((FF => IF(FF, 1))), cF
        }(FF),
        KF = Object.values(IF),
        sF = NF(Math.max, KF) - 1,
        AF = 2 * sF + 1;
      FF.graph().nestingRoot = cF, FF.edges().forEach((cF => FF.edge(cF).minlen *= AF));
      let uF = function(FF) {
        return FF.edges().reduce(((cF, IF) => cF + FF.edge(IF).weight), 0)
      }(FF) + 1;
      FF.children(Kc).forEach((KF => {
        Hc(FF, cF, AF, uF, sF, IF, KF)
      })), FF.graph().nodeRankFactor = AF
    }

    function Hc(FF, cF, IF, KF, sF, AF, uF) {
      var iF;
      let bF = FF.children(uF);
      if (!bF.length) return void(uF !== cF && FF.setEdge(cF, uF, {
        weight: 0,
        minlen: IF
      }));
      let oF = ZF(FF, "_bt"),
        rF = ZF(FF, "_bb"),
        GF = FF.node(uF);
      FF.setParent(oF, uF), GF.borderTop = oF, FF.setParent(rF, uF), GF.borderBottom = rF, bF.forEach((iF => {
        var bF;
        Hc(FF, cF, IF, KF, sF, AF, iF);
        let GF = FF.node(iF),
          kF = GF.borderTop ? GF.borderTop : iF,
          QF = GF.borderBottom ? GF.borderBottom : iF,
          YF = GF.borderTop ? KF : 2 * KF,
          zF = kF !== QF ? 1 : sF - (null != (bF = AF[uF]) ? bF : 0) + 1;
        FF.setEdge(oF, kF, {
          weight: YF,
          minlen: zF,
          nestingEdge: !0
        }), FF.setEdge(QF, rF, {
          weight: YF,
          minlen: zF,
          nestingEdge: !0
        })
      })), FF.parent(uF) || FF.setEdge(cF, oF, {
        weight: 0,
        minlen: sF + (null != (iF = AF[uF]) ? iF : 0)
      })
    }
    var Oc = function(FF) {
      FF.children(Kc).forEach((function cF(IF) {
        let KF = FF.children(IF),
          sF = FF.node(IF);
        if (KF.length && KF.forEach(cF), sF && Object.hasOwn(sF, "minRank")) {
          sF.borderLeft = [], sF.borderRight = [];
          for (let cF = sF.minRank, KF = sF.maxRank + 1; cF < KF; ++cF) Uc(FF, "borderLeft", "_bl", IF, sF, cF), Uc(FF, "borderRight", "_br", IF, sF, cF)
        }
      }))
    };

    function Uc(FF, cF, IF, KF, sF, AF) {
      let uF = {
          width: 0,
          height: 0,
          rank: AF,
          borderType: cF
        },
        iF = sF[cF][AF - 1],
        bF = UF(FF, "border", uF, IF);
      sF[cF][AF] = bF, FF.setParent(bF, KF), iF && FF.setEdge(iF, bF, {
        weight: 1
      })
    }

    function hc(FF) {
      var cF;
      let IF = null == (cF = FF.graph().rankdir) ? void 0 : cF.toLowerCase();
      ("bt" === IF || "rl" === IF) && function(FF) {
        FF.nodes().forEach((cF => Zc(FF.node(cF)))), FF.edges().forEach((cF => {
          var IF;
          let KF = FF.edge(cF);
          null == (IF = KF.points) || IF.forEach(Zc), Object.hasOwn(KF, "y") && Zc(KF)
        }))
      }(FF), ("lr" === IF || "rl" === IF) && (function(FF) {
        FF.nodes().forEach((cF => jc(FF.node(cF)))), FF.edges().forEach((cF => {
          var IF;
          let KF = FF.edge(cF);
          null == (IF = KF.points) || IF.forEach(jc), Object.hasOwn(KF, "x") && jc(KF)
        }))
      }(FF), mc(FF))
    }

    function mc(FF) {
      FF.nodes().forEach((cF => nc(FF.node(cF)))), FF.edges().forEach((cF => nc(FF.edge(cF))))
    }

    function nc(FF) {
      let cF = FF.width;
      FF.width = FF.height, FF.height = cF
    }

    function Zc(FF) {
      FF.y = -FF.y
    }

    function jc(FF) {
      let cF = FF.x;
      FF.x = FF.y, FF.y = cF
    }

    function Nc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        IF = {},
        KF = FF.nodes().filter((cF => !FF.children(cF).length)),
        sF = KF.map((cF => FF.node(cF).rank)),
        AF = Fc(NF(Math.max, sF) + 1).map((() => []));
      return KF.sort(((cF, IF) => FF.node(cF).rank - FF.node(IF).rank)).forEach((function KF(sF) {
        if (IF[sF]) return;
        IF[sF] = !0;
        let uF = FF.node(sF);
        AF[uF.rank].push(sF);
        let iF = FF.successors(sF);
        iF && [...iF].sort(((IF, KF) => function(IF, KF) {
          let sF = FF.node(IF),
            AF = FF.node(KF);
          return sc(cF, sF, AF)
        }(IF, KF))).forEach(KF)
      })), AF
    }

    function wc(FF, cF) {
      let IF = 0;
      for (let KF = 1; KF < cF.length; ++KF) IF += Ec(FF, cF[KF - 1], cF[KF]);
      return IF
    }

    function Ec(FF, cF, IF) {
      let KF = function(FF, cF) {
          return FF.reduce(((FF, IF, KF) => (FF[IF] = cF[KF], FF)), {})
        }(IF, IF.map(((FF, cF) => cF))),
        sF = cF.flatMap((cF => {
          let IF = FF.outEdges(cF);
          return IF ? IF.map((cF => ({
            pos: KF[cF.w],
            weight: FF.edge(cF).weight
          }))).sort(((FF, cF) => FF.pos - cF.pos)) : []
        })),
        AF = 1;
      for (; AF < IF.length;) AF <<= 1;
      let uF = 2 * AF - 1;
      AF -= 1;
      let iF = new Array(uF).fill(0),
        bF = 0;
      return sF.forEach((FF => {
        let cF = FF.pos + AF;
        iF[cF] += FF.weight;
        let IF = 0;
        for (; cF > 0;) cF % 2 && (IF += iF[cF + 1]), cF = cF - 1 >> 1, iF[cF] += FF.weight;
        bF += FF.weight * IF
      })), bF
    }

    function gc(FF, cF) {
      let IF = {};
      return FF.forEach(((FF, cF) => {
          let KF = {
            indegree: 0,
            in: [],
            out: [],
            vs: [FF.v],
            i: cF
          };
          void 0 !== FF.barycenter && (KF.barycenter = FF.barycenter, KF.weight = FF.weight), IF[FF.v] = KF
        })), cF.edges().forEach((FF => {
          let cF = IF[FF.v],
            KF = IF[FF.w];
          void 0 !== cF && void 0 !== KF && (KF.indegree++, cF.out.push(KF))
        })),
        function(FF) {
          let cF = [];

          function IF(FF) {
            return cF => {
              cF.merged || (void 0 === cF.barycenter || void 0 === FF.barycenter || cF.barycenter >= FF.barycenter) && function(FF, cF) {
                let IF = 0,
                  KF = 0;
                FF.weight && (IF += FF.barycenter * FF.weight, KF += FF.weight), cF.weight && (IF += cF.barycenter * cF.weight, KF += cF.weight), FF.vs = cF.vs.concat(FF.vs), FF.barycenter = IF / KF, FF.weight = KF, FF.i = Math.min(cF.i, FF.i), cF.merged = !0
              }(FF, cF)
            }
          }

          function KF(cF) {
            return IF => {
              IF.in.push(cF), 0 === --IF.indegree && FF.push(IF)
            }
          }
          for (; FF.length;) {
            let sF = FF.pop();
            cF.push(sF), sF.in.reverse().forEach(IF(sF)), sF.out.forEach(KF(sF))
          }
          return cF.filter((FF => !FF.merged)).map((FF => cc(FF, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(IF).filter((FF => !FF.indegree)))
    }

    function Wc(FF, cF, IF, KF, sF) {
      let AF = {},
        uF = null,
        iF = null,
        bF = sF;
      "boolean" == typeof cF ? (bF = cF, AF = {}) : cF && (AF = cF, uF = null != IF ? IF : null, iF = null != KF ? KF : null);
      let oF = function(FF, cF) {
          let IF = {
            lhs: [],
            rhs: []
          };
          return FF.forEach((FF => {
            cF(FF) ? IF.lhs.push(FF) : IF.rhs.push(FF)
          })), IF
        }(FF, (FF => Object.hasOwn(FF, "barycenter"))),
        rF = oF.lhs,
        GF = oF.rhs.sort(((FF, cF) => cF.i - FF.i)),
        kF = [],
        QF = 0,
        YF = 0,
        zF = 0;
      rF.sort(function(FF, cF, IF) {
        return (KF, sF) => {
          if (KF.barycenter < sF.barycenter) return -1;
          if (KF.barycenter > sF.barycenter) return 1;
          if (FF && ("string" == typeof KF.vs[0] || "string" == typeof sF.vs[0])) {
            let IF = FF.node(KF.vs[0]),
              AF = FF.node(sF.vs[0]),
              uF = sc(cF, IF, AF);
            if (0 !== uF) return uF
          }
          return IF ? sF.i - KF.i : KF.i - sF.i
        }
      }(iF, uF, !!bF));
      for (let [JF, SF] of Object.entries(AF)) {
        let FF = rF.findIndex((FF => FF.vs[0] === JF));
        rF.splice(FF + 1, 0, SF)
      }
      zF = vc(kF, GF, zF), rF.forEach((FF => {
        zF += FF.vs.length, kF.push(FF.vs), QF += FF.barycenter * FF.weight, YF += FF.weight, zF = vc(kF, GF, zF)
      }));
      let BF = {
        vs: kF.flat(1)
      };
      return YF && (BF.barycenter = QF / YF, BF.weight = YF), BF
    }

    function vc(FF, cF, IF) {
      let KF;
      for (; cF.length && (KF = cF[cF.length - 1]).i <= IF;) cF.pop(), FF.push(KF.vs), IF++;
      return IF
    }

    function FI(FF, cF, IF, KF, sF) {
      var AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF;
      let BF = null,
        JF = sF;
      "boolean" == typeof KF ? (JF = KF, BF = null) : void 0 !== KF && (BF = KF);
      let SF = FF.children(cF),
        VF = FF.node(cF),
        tF = VF ? VF.borderLeft : void 0,
        RF = VF ? VF.borderRight : void 0,
        pF = {};
      tF && (SF = SF.filter((FF => FF !== tF && FF !== RF)));
      let fF = function(FF) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((cF => {
          let IF = FF.inEdges(cF);
          if (!IF || !IF.length) return {
            v: cF
          };
          {
            let KF = IF.reduce(((cF, IF) => {
              let KF = FF.edge(IF),
                sF = FF.node(IF.v);
              return {
                sum: cF.sum + KF.weight * sF.order,
                weight: cF.weight + KF.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: cF,
              barycenter: KF.sum / KF.weight,
              weight: KF.weight
            }
          }
        }))
      }(FF, SF);
      fF.forEach((cF => {
        if (FF.children(cF.v).length) {
          let {
            result: KF
          } = FI(FF, cF.v, IF, BF, JF);
          pF[cF.v] = KF, Object.hasOwn(KF, "barycenter") && function(FF, cF) {
            void 0 !== FF.barycenter ? (FF.barycenter = (FF.barycenter * FF.weight + cF.barycenter * cF.weight) / (FF.weight + cF.weight), FF.weight += cF.weight) : (FF.barycenter = cF.barycenter, FF.weight = cF.weight)
          }(cF, KF)
        }
      }));
      let MF = gc(fF, IF);
      ! function(FF, cF) {
        FF.forEach((FF => {
          FF.vs = FF.vs.flatMap((FF => cF[FF] ? cF[FF].vs : FF))
        }))
      }(MF, pF);
      let eF = {},
        DF = !1;
      for (let CF = 0; CF < MF.length; CF++)
        for (let cF = CF + 1; cF < MF.length; cF++)
          if (MF[CF] && MF[cF] && null != (AF = MF[CF]) && AF.barycenter && null != (uF = MF[cF]) && uF.barycenter && (null == (iF = MF[CF]) ? void 0 : iF.barycenter) === MF[cF].barycenter) {
            let IF = null != (oF = null == (bF = MF[CF]) ? void 0 : bF.vs[0]) ? oF : "",
              KF = null != (GF = null == (rF = MF[cF]) ? void 0 : rF.vs[0]) ? GF : "",
              sF = FF.node(IF),
              AF = FF.node(KF);
            if ("edge" === sF.dummy && "edge" === AF.dummy && (null == (kF = sF.edgeObj) ? void 0 : kF.v) === (null == (QF = AF.edgeObj) ? void 0 : QF.v) && (null == (YF = sF.edgeObj) ? void 0 : YF.w) === (null == (zF = AF.edgeObj) ? void 0 : zF.w)) {
              if (sF.edgeLabel.reversed) {
                eF[KF] = MF[CF], MF.splice(CF, 1), CF--;
                break
              }
              eF[IF] = MF[cF], MF.splice(cF, 1), cF--
            } else DF = !0
          } let LF = Wc(MF, eF, BF, FF, JF);
      if (tF && RF) {
        LF.vs = [tF, LF.vs, RF].flat(1);
        let cF = FF.predecessors(tF);
        if (cF && cF.length) {
          let IF = FF.node(cF[0]),
            KF = FF.predecessors(RF),
            sF = FF.node(KF[0]);
          Object.hasOwn(LF, "barycenter") || (LF.barycenter = 0, LF.weight = 0), LF.barycenter = (LF.barycenter * LF.weight + IF.order + sF.order) / (LF.weight + 2), LF.weight += 2
        }
      }
      return Object.defineProperty(LF, "result", {
        value: LF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(LF, "usedBias", {
        value: DF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), LF
    }

    function cI(FF, cF, IF, KF) {
      KF || (KF = FF.nodes());
      let sF = function(FF) {
          let cF;
          for (; FF.hasNode(cF = vF("_root")););
          return cF
        }(FF),
        AF = new OF({
          compound: !0
        }).setGraph({
          root: sF
        }).setDefaultNodeLabel((cF => FF.node(cF)));
      return KF.forEach((KF => {
        let uF = FF.node(KF),
          iF = FF.parent(KF);
        if (uF.rank === cF || uF.minRank <= cF && cF <= uF.maxRank) {
          AF.setNode(KF), AF.setParent(KF, iF || sF);
          let bF = FF[IF](KF);
          bF && bF.forEach((cF => {
            let IF = cF.v === KF ? cF.w : cF.v,
              sF = AF.edge(IF, KF),
              uF = void 0 !== sF ? sF.weight : 0;
            AF.setEdge(IF, KF, {
              weight: FF.edge(cF).weight + uF
            })
          })), Object.hasOwn(uF, "minRank") && AF.setNode(KF, {
            borderLeft: uF.borderLeft[cF],
            borderRight: uF.borderRight[cF]
          })
        }
      })), AF
    }

    function II(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof cF.customOrder) return void cF.customOrder(FF, II);
      let KF = wF(FF),
        sF = KI(FF, Fc(1, KF + 1), "inEdges"),
        AF = KI(FF, Fc(KF - 1, -1, -1), "outEdges"),
        uF = Nc(FF, IF);
      if (AI(FF, uF), cF.disableOptimalOrderHeuristic) return;
      let iF, bF = Number.POSITIVE_INFINITY,
        oF = cF.constraints || [];
      for (let rF = 0, GF = 0; GF < 4; ++rF, ++GF) {
        sI(rF % 2 ? sF : AF, rF % 4 >= 2, oF, IF), uF = nF(FF);
        let cF = wc(FF, uF);
        cF < bF ? (GF = 0, iF = Object.assign({}, uF), bF = cF) : cF === bF && (iF = structuredClone(uF))
      }
      AI(FF, iF)
    }

    function KI(FF, cF, IF) {
      let KF = new Map,
        sF = (FF, cF) => {
          KF.has(FF) || KF.set(FF, []), KF.get(FF).push(cF)
        };
      for (let AF of FF.nodes()) {
        let cF = FF.node(AF);
        if ("number" == typeof cF.rank && sF(cF.rank, AF), "number" == typeof cF.minRank && "number" == typeof cF.maxRank)
          for (let FF = cF.minRank; FF <= cF.maxRank; FF++) FF !== cF.rank && sF(FF, AF)
      }
      return cF.map((function(cF) {
        return cI(FF, cF, IF, KF.get(cF) || [])
      }))
    }

    function sI(FF, cF, IF, KF) {
      let sF = !0,
        AF = new OF;
      FF.forEach((function(FF) {
        IF.forEach((FF => AF.setEdge(FF.left, FF.right)));
        let uF = FF.graph().root,
          {
            result: iF,
            usedBias: bF
          } = FI(FF, uF, AF, KF, sF);
        cF && bF && (sF = !sF), iF.vs.forEach(((cF, IF) => FF.node(cF).order = IF)),
          function(FF, cF, IF) {
            let KF, sF = {};
            IF.forEach((IF => {
              let AF, uF, iF = FF.parent(IF);
              for (; iF;) {
                if (AF = FF.parent(iF), AF ? (uF = sF[AF], sF[AF] = iF) : (uF = KF, KF = iF), uF && uF !== iF) return void cF.setEdge(uF, iF);
                iF = AF
              }
            }))
          }(FF, AF, iF.vs)
      }))
    }

    function AI(FF, cF) {
      Object.values(cF).forEach((cF => cF.forEach(((cF, IF) => FF.node(cF).order = IF))))
    }

    function uI(FF, cF, IF) {
      if (cF > IF) {
        let FF = cF;
        cF = IF, IF = FF
      }
      let KF = FF[cF];
      KF || (FF[cF] = KF = {}), KF[IF] = !0
    }

    function iI(FF, cF, IF) {
      if (cF > IF) {
        let FF = cF;
        cF = IF, IF = FF
      }
      let KF = FF[cF];
      return void 0 !== KF && Object.hasOwn(KF, IF)
    }

    function bI(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        AF = {},
        uF = function(FF, cF, IF, KF) {
          let sF = new OF,
            AF = FF.graph(),
            uF = function(FF, cF, IF) {
              return (KF, sF, AF) => {
                let uF, iF = KF.node(sF),
                  bF = KF.node(AF),
                  oF = 0;
                if (oF += iF.width / 2, Object.hasOwn(iF, "labelpos")) switch (iF.labelpos.toLowerCase()) {
                  case "l":
                    uF = -iF.width / 2;
                    break;
                  case "r":
                    uF = iF.width / 2
                }
                if (uF && (oF += IF ? uF : -uF), uF = void 0, oF += (iF.dummy ? cF : FF) / 2, oF += (bF.dummy ? cF : FF) / 2, oF += bF.width / 2, Object.hasOwn(bF, "labelpos")) switch (bF.labelpos.toLowerCase()) {
                  case "l":
                    uF = bF.width / 2;
                    break;
                  case "r":
                    uF = -bF.width / 2
                }
                return uF && (oF += IF ? uF : -uF), oF
              }
            }(AF.nodesep, AF.edgesep, KF);
          return cF.forEach((cF => {
            let KF;
            cF.forEach((cF => {
              let AF = IF[cF];
              if (void 0 !== AF) {
                if (sF.setNode(AF), void 0 !== KF) {
                  let iF = IF[KF];
                  if (void 0 !== iF) {
                    let IF = sF.edge(iF, AF);
                    sF.setEdge(iF, AF, Math.max(uF(FF, cF, KF), IF || 0))
                  }
                }
                KF = cF
              }
            }))
          })), sF
        }(FF, cF, IF, sF),
        iF = sF ? "borderLeft" : "borderRight";

      function bF(FF, cF) {
        let IF = uF.nodes().slice(),
          KF = {},
          sF = IF.pop();
        for (; sF;) {
          if (KF[sF]) FF(sF);
          else {
            KF[sF] = !0, IF.push(sF);
            for (let FF of cF(sF)) IF.push(FF)
          }
          sF = IF.pop()
        }
      }
      return bF((function(FF) {
        let cF = uF.inEdges(FF);
        AF[FF] = cF ? cF.reduce(((FF, cF) => {
          var IF;
          let KF = null != (IF = AF[cF.v]) ? IF : 0,
            sF = uF.edge(cF);
          return Math.max(FF, KF + (void 0 !== sF ? sF : 0))
        }), 0) : 0
      }), (function(FF) {
        return uF.predecessors(FF) || []
      })), bF((function(cF) {
        let IF = uF.outEdges(cF),
          KF = Number.POSITIVE_INFINITY;
        IF && (KF = IF.reduce(((FF, cF) => {
          let IF = AF[cF.w],
            KF = uF.edge(cF);
          return Math.min(FF, (void 0 !== IF ? IF : 0) - (void 0 !== KF ? KF : 0))
        }), Number.POSITIVE_INFINITY));
        let sF = FF.node(cF);
        KF !== Number.POSITIVE_INFINITY && sF.borderType !== iF && (AF[cF] = Math.max(void 0 !== AF[cF] ? AF[cF] : 0, KF))
      }), (function(FF) {
        return uF.successors(FF) || []
      })), Object.keys(KF).forEach((FF => {
        var cF;
        let KF = IF[FF];
        void 0 !== KF && (AF[FF] = null != (cF = AF[KF]) ? cF : 0)
      })), AF
    }

    function oI(FF, cF) {
      let IF, KF = nF(FF),
        sF = Object.assign(function(FF, cF) {
          let IF = {};
          return cF.length && cF.reduce((function(cF, KF) {
            let sF = 0,
              AF = 0,
              uF = cF.length,
              iF = KF[KF.length - 1];
            return KF.forEach(((cF, bF) => {
              let oF = function(FF, cF) {
                  if (FF.node(cF).dummy) {
                    let IF = FF.predecessors(cF);
                    if (IF) return IF.find((cF => FF.node(cF).dummy))
                  }
                }(FF, cF),
                rF = oF ? FF.node(oF).order : uF;
              (oF || cF === iF) && (KF.slice(AF, bF + 1).forEach((cF => {
                let KF = FF.predecessors(cF);
                KF && KF.forEach((KF => {
                  let AF = FF.node(KF),
                    uF = AF.order;
                  (uF < sF || rF < uF) && (!AF.dummy || !FF.node(cF).dummy) && uI(IF, KF, cF)
                }))
              })), AF = bF + 1, sF = rF)
            })), KF
          })), IF
        }(FF, KF), function(FF, cF) {
          let IF = {};

          function KF(cF, KF, sF, AF, uF) {
            Fc(KF, sF).forEach((KF => {
              let sF = cF[KF];
              if (void 0 !== sF && FF.node(sF).dummy) {
                let cF = FF.predecessors(sF);
                cF && cF.forEach((cF => {
                  if (void 0 === cF) return;
                  let KF = FF.node(cF);
                  KF.dummy && (KF.order < AF || KF.order > uF) && uI(IF, cF, sF)
                }))
              }
            }))
          }
          return cF.length && cF.reduce((function(cF, IF) {
            let sF = -1,
              AF = -1,
              uF = 0;
            return IF.forEach(((iF, bF) => {
              if ("border" === FF.node(iF).dummy) {
                let cF = FF.predecessors(iF);
                if (cF && cF.length) {
                  let iF = cF[0];
                  if (void 0 === iF) return;
                  AF = FF.node(iF).order, KF(IF, uF, bF, sF, AF), uF = bF, sF = AF
                }
              }
              KF(IF, uF, IF.length, AF, cF.length)
            })), IF
          })), IF
        }(FF, KF)),
        AF = {};
      ["u", "d"].forEach((uF => {
        IF = "u" === uF ? KF : Object.values(KF).reverse(), ["l", "r"].forEach((KF => {
          "r" === KF && (IF = IF.map((FF => Object.values(FF).reverse())));
          let iF = function(FF, cF, IF, KF, sF) {
              let AF = {},
                uF = {},
                iF = {};
              return cF.forEach((FF => {
                FF.forEach(((FF, cF) => {
                  AF[FF] = FF, uF[FF] = FF, iF[FF] = cF
                }))
              })), cF.forEach((cF => {
                let bF = -1,
                  oF = -1,
                  rF = !1,
                  GF = cF,
                  kF = cF.findIndex((cF => (null == sF ? void 0 : sF.includes(cF)) || rI(cF, FF, sF)));
                kF > 0 && (GF = [cF[kF], ...cF.slice(0, kF), ...cF.slice(kF + 1)], rF = !0), GF.forEach((cF => {
                  var GF;
                  let kF = KF(cF);
                  if (kF && kF.length) {
                    null != sF && sF.includes(cF) && (kF = kF.filter((cF => rI(cF, FF, sF))));
                    let KF = kF.sort(((FF, cF) => {
                        let IF = iF[FF],
                          KF = iF[cF];
                        return (void 0 !== IF ? IF : 0) - (void 0 !== KF ? KF : 0)
                      })),
                      QF = (KF.length - 1) / 2;
                    for (let FF = Math.floor(QF), sF = Math.ceil(QF); FF <= sF; ++FF) {
                      let sF = KF[FF];
                      if (void 0 === sF) continue;
                      let kF = iF[sF];
                      if (void 0 !== kF && uF[cF] === cF && bF < kF && iF[sF] !== oF && !iI(IF, cF, sF)) {
                        let FF = AF[sF];
                        void 0 !== FF && (uF[sF] = cF, uF[cF] = AF[cF] = FF, bF = kF, rF && (bF = -1, oF = null != (GF = iF[sF]) ? GF : -1, rF = !1))
                      }
                    }
                  }
                }))
              })), {
                root: AF,
                align: uF
              }
            }(FF, IF, sF, (cF => ("u" === uF ? FF.predecessors(cF) : FF.successors(cF)) || []), cF),
            bF = bI(FF, IF, iF.root, iF.align, "r" === KF);
          "r" === KF && (bF = Ic(bF, (FF => -FF))), AF[uF + KF] = bF
        }))
      }));
      let uF = function(FF, cF) {
        return Object.values(cF).reduce(((cF, IF) => {
          let KF = Number.NEGATIVE_INFINITY,
            sF = Number.POSITIVE_INFINITY;
          Object.entries(IF).forEach((cF => {
            let [IF, AF] = cF, uF = function(FF, cF) {
              return FF.node(cF).width
            }(FF, IF) / 2;
            KF = Math.max(AF + uF, KF), sF = Math.min(AF - uF, sF)
          }));
          let AF = KF - sF;
          return AF < cF[0] && (cF = [AF, IF]), cF
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(FF, AF);
      return function(FF, cF) {
          let IF = Object.values(cF),
            KF = NF(Math.min, IF),
            sF = NF(Math.max, IF);
          ["u", "d"].forEach((IF => {
            ["l", "r"].forEach((AF => {
              let uF = IF + AF,
                iF = FF[uF];
              if (!iF || iF === cF) return;
              let bF = Object.values(iF),
                oF = KF - NF(Math.min, bF);
              "l" !== AF && (oF = sF - NF(Math.max, bF)), oF && (FF[uF] = Ic(iF, (FF => FF + oF)))
            }))
          }))
        }(AF, uF),
        function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            IF = FF.ul;
          return IF ? Ic(IF, ((IF, KF) => {
            var sF, AF;
            if (cF) {
              let IF = cF.toLowerCase(),
                sF = FF[IF];
              if (sF && void 0 !== sF[KF]) return sF[KF]
            }
            let uF = Object.values(FF).map((FF => {
              let cF = FF[KF];
              return void 0 !== cF ? cF : 0
            })).sort(((FF, cF) => FF - cF));
            return ((null != (sF = uF[1]) ? sF : 0) + (null != (AF = uF[2]) ? AF : 0)) / 2
          })) : {}
        }(AF, FF.graph().align)
    }

    function rI(FF, cF, IF) {
      var KF;
      if (!IF) return !1;
      let sF = null == (KF = cF.node(FF)) ? void 0 : KF.edgeObj;
      if (!sF || cF.node(FF).edgeLabel.reversed) return !1;
      let AF = IF.indexOf(null == sF ? void 0 : sF.v),
        uF = IF.indexOf(null == sF ? void 0 : sF.w);
      return -1 !== AF && -1 !== uF && AF === (uF + 1) % IF.length || AF === (uF - 1) % IF.length
    }

    function GI(FF, cF) {
      (function(FF) {
        let cF = nF(FF),
          IF = FF.graph(),
          KF = IF.ranksep,
          sF = IF.rankalign,
          AF = 0;
        cF.forEach((cF => {
          let IF = cF.reduce(((cF, IF) => {
            var KF;
            let sF = null != (KF = FF.node(IF).height) ? KF : 0;
            return cF > sF ? cF : sF
          }), 0);
          cF.forEach((cF => {
            let KF = FF.node(cF);
            KF.y = "top" === sF ? AF + KF.height / 2 : "bottom" === sF ? AF + IF - KF.height / 2 : AF + IF / 2
          })), AF += IF + KF
        }))
      })(FF = hF(FF)), Object.entries(oI(FF, cF)).forEach((cF => {
        let [IF, KF] = cF;
        return FF.node(IF).x = KF
      }))
    }
    var kI = new WeakMap;

    function QI(FF) {
      return zI(FF, gF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), FF
    }

    function YI(FF, cF, IF) {
      let KF = cF;
      for (; void 0 !== KF;) {
        let cF = FF.parent(KF);
        if (cF === IF) return KF;
        KF = cF
      }
    }

    function zI(FF, cF, IF) {
      var KF;
      let sF = FF.nodes().filter((cF => FF.children(cF).length)),
        AF = {};
      sF.forEach((KF => {
        let sF = FF.node(KF);
        if (sF && sF.rankdir) {
          let uF = new OF({
            multigraph: !0,
            compound: !0
          });
          uF.setGraph({
            rankdir: sF.rankdir
          });
          let iF = FF.children(KF);
          iF.forEach((cF => {
            let IF = {
              ...FF.node(cF)
            };
            uF.setNode(cF, IF);
            let sF = FF.parent(cF);
            sF && sF !== KF && iF.includes(sF) && uF.setParent(cF, sF)
          }));
          let bF = new Set;
          FF.edges().forEach((cF => {
            let IF = YI(FF, cF.v, KF),
              sF = YI(FF, cF.w, KF);
            if (IF && sF && IF !== sF) {
              let KF = `${IF}\0${sF}`;
              bF.has(KF) || (bF.add(KF), uF.setEdge(IF, sF, {
                ...FF.edge(cF)
              }))
            }
          })), zI(uF, cF, IF);
          let oF = DI(uF);
          BI(oF, cF, IF, null), JI(uF, oF);
          let rF = 1 / 0,
            GF = 1 / 0,
            kF = -1 / 0,
            QF = -1 / 0;
          uF.nodes().forEach((FF => {
            if (FF === KF) return;
            let cF = uF.node(FF);
            cF && "number" == typeof cF.x && "number" == typeof cF.y && "number" == typeof cF.width && "number" == typeof cF.height && (rF = Math.min(rF, cF.x - cF.width / 2), kF = Math.max(kF, cF.x + cF.width / 2), GF = Math.min(GF, cF.y - cF.height / 2), QF = Math.max(QF, cF.y + cF.height / 2))
          })), (!isFinite(rF) || !isFinite(GF) || !isFinite(kF) || !isFinite(QF)) && (rF = GF = 0, kF = QF = 0);
          let YF = kF - rF,
            zF = QF - GF;
          AF[KF] = {
            minX: rF,
            LK: GF,
            maxX: kF,
            CK: QF,
            width: YF,
            height: zF,
            offsetX: rF,
            offsetY: GF
          }, sF._dagreClusterSubgraph = uF
        }
      }));
      let uF = [],
        iF = new Map;
      sF.forEach((cF => {
        let IF = FF.node(cF);
        IF && IF.rankdir && AF[cF] && iF.set(cF, (FF.children(cF) || []).filter((FF => FF !== cF)))
      }));
      let bF = new Set([...iF.values()].flat()),
        oF = new Map;
      iF.forEach(((cF, IF) => {
        bF.has(IF) || oF.set(IF, (cF => {
          let IF = [],
            KF = (FF.children(cF) || []).filter((FF => FF !== cF));
          for (; KF.length > 0;) {
            let cF = KF.shift();
            IF.push(cF), (FF.children(cF) || []).filter((FF => FF !== cF)).forEach((FF => KF.push(FF)))
          }
          return IF
        })(IF))
      }));
      let rF = new Set([...oF.values()].flat()),
        GF = FF => {
          for (let [cF, IF] of oF)
            if (IF.includes(FF)) return cF;
          return FF
        },
        kF = [];
      FF.edges().forEach((cF => {
        (rF.has(cF.v) || rF.has(cF.w)) && kF.push({
          edge: cF,
          label: FF.edge(cF)
        })
      }));
      let QF = new Map;
      rF.forEach((cF => {
        let IF = FF.parent(cF);
        QF.set(cF, "string" == typeof IF ? IF : void 0)
      })), oF.forEach(((cF, IF) => {
        let KF = FF.node(IF),
          sF = [];
        cF.forEach((cF => {
          let IF = FF.node(cF);
          IF && (sF.push({
            id: cF,
            node: IF,
            parent: QF.get(cF)
          }), FF.removeNode(cF))
        }));
        let iF = kF.filter((FF => {
            let {
              edge: IF
            } = FF;
            return cF.includes(IF.v) || cF.includes(IF.w)
          })),
          bF = AF[IF];
        KF && (uF.push({
          clusterId: IF,
          subgraph: KF._dagreClusterSubgraph,
          bounds: bF,
          children: cF,
          removedNodes: sF,
          removedEdges: iF
        }), KF.width = bF.width, KF.height = bF.height)
      }));
      let YF = new Set;
      kF.forEach((cF => {
        let {
          edge: IF,
          label: KF
        } = cF, sF = GF(IF.v), AF = GF(IF.w);
        if (sF !== AF && FF.hasNode(sF) && FF.hasNode(AF)) {
          let cF = `${sF}\0${AF}`;
          YF.has(cF) || (YF.add(cF), FF.setEdge(sF, AF, {
            ...KF,
            width: 0,
            height: 0
          }))
        }
      }));
      let zF = DI(FF),
        BF = BI(zF, cF, IF, null != (KF = kI.get(FF)) ? KF : null);
      kI.set(FF, BF), JI(FF, zF), YF.forEach((cF => {
        let IF = cF.indexOf("\0"),
          KF = cF.slice(0, IF),
          sF = cF.slice(IF + 1);
        FF.hasEdge(KF, sF) && FF.removeEdge(KF, sF)
      })), uF.forEach((cF => {
        let {
          clusterId: IF,
          subgraph: KF,
          bounds: sF,
          removedNodes: AF,
          removedEdges: uF
        } = cF;
        var iF, bF;
        let oF = FF.node(IF),
          rF = null != (iF = null == oF ? void 0 : oF.x) ? iF : 0,
          GF = null != (bF = null == oF ? void 0 : oF.y) ? bF : 0,
          kF = (sF.minX + sF.maxX) / 2,
          QF = (sF.LK + sF.CK) / 2;
        AF.forEach((cF => {
          let {
            id: IF,
            node: KF,
            parent: sF
          } = cF;
          FF.setNode(IF, KF), void 0 !== sF && FF.setParent(IF, sF)
        })), uF.forEach((cF => {
          let {
            edge: IF,
            label: KF
          } = cF;
          FF.setEdge(IF, KF)
        })), KF.nodes().forEach((cF => {
          if (cF === IF) return;
          let sF = KF.node(cF),
            AF = FF.node(cF);
          AF && sF && "number" == typeof sF.x && "number" == typeof sF.y && (AF.x = rF + (sF.x - kF), AF.y = GF + (sF.y - QF))
        })), delete oF._dagreClusterSubgraph
      })), sF.forEach((cF => {
        var IF, KF;
        let sF = FF.node(cF),
          uF = AF[cF];
        if (sF && sF.rankdir && sF._dagreClusterSubgraph && uF) {
          let AF = sF._dagreClusterSubgraph,
            iF = null != (IF = sF.x) ? IF : 0,
            bF = null != (KF = sF.y) ? KF : 0,
            oF = (uF.minX + uF.maxX) / 2,
            rF = (uF.LK + uF.CK) / 2;
          AF.nodes().forEach((IF => {
            if (IF === cF) return;
            let KF = AF.node(IF),
              sF = FF.node(IF);
            if (sF && KF && "number" == typeof KF.x && "number" == typeof KF.y) {
              let FF = KF.x - oF,
                cF = KF.y - rF;
              sF.x = iF + FF, sF.y = bF + cF
            }
          })), delete sF._dagreClusterSubgraph
        }
      }))
    }

    function BI(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var sF, AF;
      let uF = !1 !== (null == IF ? void 0 : IF.useDynamic),
        iF = uF && null != (sF = null == KF ? void 0 : KF.graph) ? sF : null,
        bF = uF && null != (AF = null == KF ? void 0 : KF.rawNodes) ? AF : null;
      cF("    makeSpaceForEdgeLabels", (() => function(FF) {
        let cF = FF.graph();
        cF.ranksep /= 2, FF.edges().forEach((IF => {
          var KF;
          let sF = FF.edge(IF);
          sF.minlen *= 2, "c" !== (null != (KF = sF.labelpos) ? KF : "r").toLowerCase() && ("TB" === cF.rankdir || "BT" === cF.rankdir ? sF.width += sF.labeloffset : sF.height += sF.labeloffset)
        }))
      }(FF))), cF("    removeSelfEdges", (() => function(FF) {
        FF.edges().forEach((cF => {
          if (cF.v === cF.w) {
            let IF = FF.node(cF.v);
            IF.selfEdges || (IF.selfEdges = []), IF.selfEdges.push({
              e: cF,
              label: FF.edge(cF)
            }), FF.removeEdge(cF)
          }
        }))
      }(FF))), cF("    acyclic", (() => Qc(FF, iF))), cF("    nestingGraph.run", (() => lc(FF))), cF("    rank", (() => Tc(hF(FF)))), cF("    injectEdgeLabelProxies", (() => function(FF) {
        FF.edges().forEach((cF => {
          let IF = FF.edge(cF);
          if (IF.width && IF.height) {
            let IF = FF.node(cF.v),
              KF = {
                rank: (FF.node(cF.w).rank - IF.rank) / 2 + IF.rank,
                e: cF
              };
            UF(FF, "edge-proxy", KF, "_ep")
          }
        }))
      }(FF))), cF("    removeEmptyRanks", (() => function(FF) {
        let cF = FF.nodes().map((cF => FF.node(cF).rank)).filter((FF => void 0 !== FF)),
          IF = NF(Math.min, cF),
          KF = [];
        FF.nodes().forEach((cF => {
          let sF = FF.node(cF).rank - IF;
          KF[sF] || (KF[sF] = []), KF[sF].push(cF)
        }));
        let sF = 0,
          AF = FF.graph().nodeRankFactor;
        Array.from(KF).forEach(((cF, IF) => {
          void 0 === cF && IF % AF !== 0 ? --sF : void 0 !== cF && sF && cF.forEach((cF => FF.node(cF).rank += sF))
        }))
      }(FF))), cF("    nestingGraph.cleanup", (() => function(FF) {
        let cF = FF.graph();
        FF.removeNode(cF.nestingRoot), delete cF.nestingRoot, FF.edges().forEach((cF => {
          FF.edge(cF).nestingEdge && FF.removeEdge(cF)
        }))
      }(FF))), cF("    normalizeRanks", (() => function(FF) {
        let cF = FF.nodes().map((cF => {
            let IF = FF.node(cF).rank;
            return void 0 === IF ? Number.MAX_VALUE : IF
          })),
          IF = NF(Math.min, cF);
        FF.nodes().forEach((cF => {
          let KF = FF.node(cF);
          Object.hasOwn(KF, "rank") && (KF.rank -= IF)
        }))
      }(FF))), cF("    assignRankMinMax", (() => function(FF) {
        let cF = 0;
        FF.nodes().forEach((IF => {
          let KF = FF.node(IF);
          KF.borderTop && (KF.minRank = FF.node(KF.borderTop).rank, KF.maxRank = FF.node(KF.borderBottom).rank, cF = Math.max(cF, KF.maxRank))
        })), FF.graph().maxRank = cF
      }(FF))), cF("    removeEdgeLabelProxies", (() => function(FF) {
        FF.nodes().forEach((cF => {
          let IF = FF.node(cF);
          if ("edge-proxy" === IF.dummy) {
            let KF = IF;
            FF.edge(KF.e).labelRank = IF.rank, FF.removeNode(cF)
          }
        }))
      }(FF))), cF("    normalize.run", (() => Yc(FF))), cF("    parentDummyChains", (() => yc(FF))), cF("    addBorderSegments", (() => Oc(FF))), cF("    order", (() => II(FF, IF, bF))), cF("    insertSelfEdges", (() => function(FF) {
        nF(FF).forEach((cF => {
          let IF = 0;
          cF.forEach(((cF, KF) => {
            let sF = FF.node(cF);
            "number" != typeof sF.rank && (sF.rank = 0), sF.order = KF + IF, (sF.selfEdges || []).forEach((cF => {
              UF(FF, "selfedge", {
                width: cF.label.width,
                height: cF.label.height,
                rank: sF.rank,
                order: KF + ++IF,
                e: cF.e,
                edgeLabel: cF.label
              }, "_se"), (!Array.isArray(cF.label.points) || 7 !== cF.label.points.length) && (cF.label.points = [{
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
            })), delete sF.selfEdges
          }))
        }))
      }(FF))), cF("    adjustCoordinateSystem", (() => function(FF) {
        var cF;
        let IF = null == (cF = FF.graph().rankdir) ? void 0 : cF.toLowerCase();
        ("lr" === IF || "rl" === IF) && mc(FF)
      }(FF))), cF("    position", (() => GI(FF, IF.corePath))), cF("    positionSelfEdges", (() => function(FF) {
        FF.nodes().forEach((cF => {
          let IF = FF.node(cF),
            KF = FF => "number" == typeof FF && isFinite(FF);
          if ("selfedge" === IF.dummy) {
            let sF = IF,
              AF = FF.node(sF.e.v),
              uF = KF(null == AF ? void 0 : AF.x) ? AF.x : 0,
              iF = KF(null == AF ? void 0 : AF.y) ? AF.y : 0,
              bF = KF(null == AF ? void 0 : AF.width) ? AF.width : 0,
              oF = KF(null == AF ? void 0 : AF.height) ? AF.height : 0,
              rF = KF(IF.x) ? IF.x : uF,
              GF = KF(IF.y) ? IF.y : iF,
              kF = bF / 2,
              QF = oF / 2;
            sF.edgeLabel.points = [{
              x: rF + kF,
              y: GF - QF
            }, {
              x: rF + kF,
              y: GF - QF
            }, {
              x: rF,
              y: GF
            }, {
              x: rF - kF,
              y: GF + QF
            }, {
              x: rF - kF,
              y: GF + QF
            }, {
              x: rF,
              y: GF
            }, {
              x: rF,
              y: GF
            }], sF.edgeLabel.x = rF, sF.edgeLabel.y = GF, FF.setEdge(sF.e, sF.edgeLabel), FF.removeNode(cF)
          } else IF && Array.isArray(IF.selfEdges) && IF.selfEdges.forEach((FF => {
            if (!Array.isArray(FF.label.points) || 7 !== FF.label.points.length) {
              let cF = KF(IF.x) ? IF.x : 0,
                sF = KF(IF.y) ? IF.y : 0,
                AF = (KF(IF.width) ? IF.width : 0) / 2,
                uF = (KF(IF.height) ? IF.height : 0) / 2;
              FF.label.points = [{
                x: cF + AF,
                y: sF - uF
              }, {
                x: cF + AF,
                y: sF - uF
              }, {
                x: cF,
                y: sF
              }, {
                x: cF - AF,
                y: sF + uF
              }, {
                x: cF - AF,
                y: sF + uF
              }, {
                x: cF,
                y: sF
              }, {
                x: cF,
                y: sF
              }]
            }
          }))
        }))
      }(FF)));
      let oF = JSON.parse(JSON.stringify(FF._nodes));
      return cF("    removeBorderNodes", (() => function(FF) {
        FF.nodes().forEach((cF => {
          if (FF.children(cF).length) {
            let IF = FF.node(cF),
              KF = FF.node(IF.borderTop),
              sF = FF.node(IF.borderBottom),
              AF = FF.node(IF.borderLeft[IF.borderLeft.length - 1]),
              uF = FF.node(IF.borderRight[IF.borderRight.length - 1]);
            IF.width = Math.abs(uF.x - AF.x), IF.height = Math.abs(sF.y - KF.y), IF.x = AF.x + IF.width / 2, IF.y = KF.y + IF.height / 2
          }
        })), FF.nodes().forEach((cF => {
          "border" === FF.node(cF).dummy && FF.removeNode(cF)
        }))
      }(FF))), cF("    normalize.undo", (() => function(FF) {
        FF.graph().dummyChains.forEach((cF => {
          let IF, KF = FF.node(cF),
            sF = KF.edgeLabel;
          for (FF.setEdge(KF.edgeObj, sF); KF.dummy;) IF = FF.successors(cF)[0], FF.removeNode(cF), sF.points.push({
            x: KF.x,
            y: KF.y
          }), "edge-label" === KF.dummy && (sF.x = KF.x, sF.y = KF.y, sF.width = KF.width, sF.height = KF.height), cF = IF, KF = FF.node(cF)
        }))
      }(FF))), cF("    fixupEdgeLabelCoords", (() => function(FF) {
        FF.edges().forEach((cF => {
          let IF = FF.edge(cF);
          if (Object.hasOwn(IF, "x")) switch (("l" === IF.labelpos || "r" === IF.labelpos) && (IF.width -= IF.labeloffset), IF.labelpos) {
            case "l":
              IF.x -= IF.width / 2 + IF.labeloffset;
              break;
            case "r":
              IF.x += IF.width / 2 + IF.labeloffset
          }
        }))
      }(FF))), cF("    undoCoordinateSystem", (() => hc(FF))), cF("    translateGraph", (() => function(FF) {
        let cF = Number.POSITIVE_INFINITY,
          IF = 0,
          KF = Number.POSITIVE_INFINITY,
          sF = 0,
          AF = FF.graph(),
          uF = AF.marginx || 0,
          iF = AF.marginy || 0;

        function bF(FF) {
          let AF = FF.x,
            uF = FF.y,
            iF = FF.width,
            bF = FF.height;
          cF = Math.min(cF, AF - iF / 2), IF = Math.max(IF, AF + iF / 2), KF = Math.min(KF, uF - bF / 2), sF = Math.max(sF, uF + bF / 2)
        }
        FF.nodes().forEach((cF => bF(FF.node(cF)))), FF.edges().forEach((cF => {
          let IF = FF.edge(cF);
          Object.hasOwn(IF, "x") && bF(IF)
        })), cF -= uF, KF -= iF, FF.nodes().forEach((IF => {
          let sF = FF.node(IF);
          sF.x -= cF, sF.y -= KF
        })), FF.edges().forEach((IF => {
          let sF = FF.edge(IF);
          sF.points.forEach((FF => {
            FF.x -= cF, FF.y -= KF
          })), Object.hasOwn(sF, "x") && (sF.x -= cF), Object.hasOwn(sF, "y") && (sF.y -= KF)
        })), AF.width = IF - cF + uF, AF.height = sF - KF + iF
      }(FF))), cF("    assignNodeIntersects", (() => function(FF) {
        FF.edges().forEach((cF => {
          if (cF.v === cF.w) return;
          let IF, KF, sF = FF.edge(cF),
            AF = FF.node(cF.v),
            uF = FF.node(cF.w);
          sF.points ? (IF = sF.points[0], KF = sF.points[sF.points.length - 1]) : (sF.points = [], IF = uF, KF = AF), sF.points.unshift(mF(AF, IF)), sF.points.push(mF(uF, KF))
        }))
      }(FF))), cF("    reversePoints", (() => function(FF) {
        FF.edges().forEach((cF => {
          let IF = FF.edge(cF);
          IF.reversed && IF.points.reverse()
        }))
      }(FF))), cF("    acyclic.undo", (() => function(FF) {
        FF.edges().forEach((cF => {
          let IF = FF.edge(cF);
          if (IF.reversed) {
            FF.removeEdge(cF);
            let KF = IF.forwardName;
            delete IF.reversed, delete IF.forwardName, FF.setEdge(cF.w, cF.v, IF, KF)
          }
        }))
      }(FF))), {
        graph: FF,
        rawNodes: oF
      }
    }

    function JI(FF, cF) {
      FF.nodes().forEach((IF => {
        let KF = FF.node(IF),
          sF = cF.node(IF);
        KF && (KF.x = sF.x, KF.y = sF.y, KF.order = sF.order, KF.rank = sF.rank, cF.children(IF).length && (KF.width = sF.width, KF.height = sF.height))
      })), FF.edges().forEach((IF => {
        let KF = FF.edge(IF),
          sF = cF.edge(IF);
        KF.points = sF.points, Object.hasOwn(sF, "x") && (KF.x = sF.x, KF.y = sF.y)
      })), FF.graph().width = cF.graph().width, FF.graph().height = cF.graph().height
    }
    var SI = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      VI = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      tI = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      RI = ["width", "height", "rank"],
      pI = {
        width: 0,
        height: 0
      },
      fI = ["minlen", "weight", "width", "height", "labeloffset"],
      MI = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      eI = ["labelpos"];

    function DI(FF) {
      let cF = new OF({
          multigraph: !0,
          compound: !0
        }),
        IF = CI(FF.graph());
      return cF.setGraph(Object.assign({}, VI, LI(IF, SI), cc(IF, tI))), FF.nodes().forEach((IF => {
        let KF = LI(CI(FF.node(IF)), RI);
        Object.keys(pI).forEach((FF => {
          void 0 === KF[FF] && (KF[FF] = pI[FF])
        })), cF.setNode(IF, KF);
        let sF = FF.parent(IF);
        void 0 !== sF && cF.setParent(IF, sF)
      })), FF.edges().forEach((IF => {
        let KF = CI(FF.edge(IF));
        cF.setEdge(IF, Object.assign({}, MI, LI(KF, fI), cc(KF, eI)))
      })), cF
    }

    function LI(FF, cF) {
      return Ic(cc(FF, cF), Number)
    }

    function CI(FF) {
      let cF = {};
      return FF && Object.entries(FF).forEach((FF => {
        let [IF, KF] = FF;
        "string" == typeof IF && (IF = IF.toLowerCase()), cF[IF] = KF
      })), cF
    }

    function xI(FF) {
      let cF = nF(FF),
        IF = new OF({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return FF.nodes().forEach((cF => {
        IF.setNode(cF, {
          label: cF
        }), IF.setParent(cF, "layer" + FF.node(cF).rank)
      })), FF.edges().forEach((FF => IF.setEdge(FF.v, FF.w, {}, FF.name))), cF.forEach(((FF, cF) => {
        let KF = "layer" + cF;
        IF.setNode(KF, {
          rank: "same"
        }), FF.reduce(((FF, cF) => (IF.setEdge(FF, cF, {
          style: "invis"
        }), cF)))
      })), IF
    }
    var aI = {
        time: EF,
        notime: gF
      },
      qI = {
        graphlib: AF,
        version: Ac,
        layout: QI,
        debug: xI,
        util: {
          time: EF,
          notime: gF
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);