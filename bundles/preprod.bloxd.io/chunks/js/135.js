/*! For license information please see pvr3rl.135.1e9696b5.chunk.js.LICENSE.txt */
export const id = 135;
export const ids = [135];
export const modules = {
  7725: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Graph: () => BF,
      debug: () => Mp,
      default: () => Lp,
      graphlib: () => vF,
      layout: () => ip,
      util: () => Tp,
      version: () => vj
    });
    var HF = Object.defineProperty,
      oF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? HF(FF, jF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: pF
      }) : FF[jF] = pF)(FF, "symbol" != typeof jF ? jF + "" : jF, pF),
      vF = {};
    ((FF, jF) => {
      for (var pF in jF) HF(FF, pF, {
        get: jF[pF],
        enumerable: !0
      })
    })(vF, {
      Graph: () => BF,
      alg: () => yF
    });
    var WF = Object.defineProperty,
      tF = (FF, jF) => {
        for (var pF in jF) WF(FF, pF, {
          get: jF[pF],
          enumerable: !0
        })
      },
      KF = class {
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
        setNodes(FF, jF) {
          return FF.forEach((FF => {
            void 0 !== jF ? this.setNode(FF, jF) : this.setNode(FF)
          })), this
        }
        setNode(FF, jF) {
          return FF in this._nodes ? (arguments.length > 1 && (this._nodes[FF] = jF), this) : (this._nodes[FF] = arguments.length > 1 ? jF : this._defaultNodeLabelFn(FF), this._isCompound && (this._parent[FF] = "\0", this._children[FF] = {}, this._children["\0"][FF] = !0), this._in[FF] = {}, this._preds[FF] = {}, this._out[FF] = {}, this._sucs[FF] = {}, ++this._nodeCount, this)
        }
        node(FF) {
          return this._nodes[FF]
        }
        hasNode(FF) {
          return FF in this._nodes
        }
        removeNode(FF) {
          if (FF in this._nodes) {
            let jF = FF => this.removeEdge(this._edgeObjs[FF]);
            delete this._nodes[FF], this._isCompound && (this._removeFromParentsChildList(FF), delete this._parent[FF], this.children(FF).forEach((FF => {
              this.setParent(FF)
            })), delete this._children[FF]), Object.keys(this._in[FF]).forEach(jF), delete this._in[FF], delete this._preds[FF], Object.keys(this._out[FF]).forEach(jF), delete this._out[FF], delete this._sucs[FF], --this._nodeCount
          }
          return this
        }
        setParent(FF, jF) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === jF) jF = "\0";
          else {
            for (let pF = jF += ""; void 0 !== pF; pF = this.parent(pF))
              if (pF === FF) throw new Error("Setting " + jF + " as parent of " + FF + " would create a cycle");
            this.setNode(jF)
          }
          return this.setNode(FF), this._removeFromParentsChildList(FF), this._parent[FF] = jF, this._children[jF][FF] = !0, this
        }
        parent(FF) {
          if (this._isCompound) {
            let jF = this._parent[FF];
            if ("\0" !== jF) return jF
          }
        }
        children() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let jF = this._children[FF];
            if (jF) return Object.keys(jF)
          } else {
            if ("\0" === FF) return this.nodes();
            if (this.hasNode(FF)) return []
          }
          return []
        }
        predecessors(FF) {
          let jF = this._preds[FF];
          if (jF) return Object.keys(jF)
        }
        successors(FF) {
          let jF = this._sucs[FF];
          if (jF) return Object.keys(jF)
        }
        neighbors(FF) {
          let jF = this.predecessors(FF);
          if (jF) {
            let pF = new Set(jF),
              HF = this.successors(FF);
            if (HF)
              for (let FF of HF) pF.add(FF);
            return Array.from(pF.values())
          }
        }
        isLeaf(FF) {
          var jF;
          let pF;
          return pF = this.isDirected() ? this.successors(FF) : this.neighbors(FF), 0 === (null != (jF = null == pF ? void 0 : pF.length) ? jF : 0)
        }
        filterNodes(FF) {
          let jF = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          jF.setGraph(this.graph()), Object.entries(this._nodes).forEach((pF => {
            let [HF, oF] = pF;
            FF(HF) && jF.setNode(HF, oF)
          })), Object.values(this._edgeObjs).forEach((FF => {
            jF.hasNode(FF.v) && jF.hasNode(FF.w) && jF.setEdge(FF, this.edge(FF))
          }));
          let pF = {},
            HF = FF => {
              let oF = this.parent(FF);
              return !oF || jF.hasNode(oF) ? (pF[FF] = oF, oF) : oF in pF ? pF[oF] : HF(oF)
            };
          return this._isCompound && jF.nodes().forEach((FF => jF.setParent(FF, HF(FF)))), jF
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
        setPath(FF, jF) {
          return FF.reduce(((FF, pF) => (void 0 !== jF ? this.setEdge(FF, pF, jF) : this.setEdge(FF, pF), pF))), this
        }
        setEdge(FF, jF, pF, HF) {
          let oF, vF, WF, tF, KF = !1;
          "object" == typeof FF && null !== FF && "v" in FF ? (oF = FF.v, vF = FF.w, WF = FF.name, 2 === arguments.length && (tF = jF, KF = !0)) : (oF = FF, vF = jF, WF = HF, arguments.length > 2 && (tF = pF, KF = !0)), oF = "" + oF, vF = "" + vF, void 0 !== WF && (WF = "" + WF);
          let CF = qF(this._isDirected, oF, vF, WF);
          if (CF in this._edgeLabels) return KF && (this._edgeLabels[CF] = tF), this;
          if (void 0 !== WF && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(oF), this.setNode(vF), this._edgeLabels[CF] = KF ? tF : this._defaultEdgeLabelFn(oF, vF, WF);
          let gF = function(FF, jF, pF, HF) {
            let oF = "" + jF,
              vF = "" + pF;
            if (!FF && oF > vF) {
              let FF = oF;
              oF = vF, vF = FF
            }
            let WF = {
              v: oF,
              w: vF
            };
            return HF && (WF.name = HF), WF
          }(this._isDirected, oF, vF, WF);
          return oF = gF.v, vF = gF.w, Object.freeze(gF), this._edgeObjs[CF] = gF, zF(this._preds[vF], oF), zF(this._sucs[oF], vF), this._in[vF][CF] = gF, this._out[oF][CF] = gF, this._edgeCount++, this
        }
        edge(FF, jF, pF) {
          let HF = 1 === arguments.length ? gF(this._isDirected, FF) : qF(this._isDirected, FF, jF, pF);
          return this._edgeLabels[HF]
        }
        edgeAsObj(FF, jF, pF) {
          let HF = 1 === arguments.length ? this.edge(FF) : this.edge(FF, jF, pF);
          return "object" != typeof HF || null === HF ? {
            label: HF
          } : HF
        }
        hasEdge(FF, jF, pF) {
          return (1 === arguments.length ? gF(this._isDirected, FF) : qF(this._isDirected, FF, jF, pF)) in this._edgeLabels
        }
        removeEdge(FF, jF, pF) {
          let HF = 1 === arguments.length ? gF(this._isDirected, FF) : qF(this._isDirected, FF, jF, pF),
            oF = this._edgeObjs[HF];
          if (oF) {
            let FF = oF.v,
              jF = oF.w;
            delete this._edgeLabels[HF], delete this._edgeObjs[HF], CF(this._preds[jF], FF), CF(this._sucs[FF], jF), delete this._in[jF][HF], delete this._out[FF][HF], this._edgeCount--
          }
          return this
        }
        inEdges(FF, jF) {
          return this.isDirected() ? this.filterEdges(this._in[FF], FF, jF) : this.nodeEdges(FF, jF)
        }
        outEdges(FF, jF) {
          return this.isDirected() ? this.filterEdges(this._out[FF], FF, jF) : this.nodeEdges(FF, jF)
        }
        nodeEdges(FF, jF) {
          if (FF in this._nodes) return this.filterEdges({
            ...this._in[FF],
            ...this._out[FF]
          }, FF, jF)
        }
        _removeFromParentsChildList(FF) {
          delete this._children[this._parent[FF]][FF]
        }
        filterEdges(FF, jF, pF) {
          if (!FF) return;
          let HF = Object.values(FF);
          return pF ? HF.filter((FF => FF.v === jF && FF.w === pF || FF.v === pF && FF.w === jF)) : HF
        }
      };

    function zF(FF, jF) {
      FF[jF] ? FF[jF]++ : FF[jF] = 1
    }

    function CF(FF, jF) {
      void 0 !== FF[jF] && !--FF[jF] && delete FF[jF]
    }

    function qF(FF, jF, pF, HF) {
      let oF = "" + jF,
        vF = "" + pF;
      if (!FF && oF > vF) {
        let FF = oF;
        oF = vF, vF = FF
      }
      return oF + "\x01" + vF + "\x01" + (void 0 === HF ? "\0" : HF)
    }

    function gF(FF, jF) {
      return qF(FF, jF.v, jF.w, jF.name)
    }

    function iF(FF) {
      let jF = {
          options: {
            directed: FF.isDirected(),
            multigraph: FF.isMultigraph(),
            compound: FF.isCompound()
          },
          nodes: lF(FF),
          edges: sF(FF)
        },
        pF = FF.graph();
      return void 0 !== pF && (jF.value = structuredClone(pF)), jF
    }

    function lF(FF) {
      return FF.nodes().map((jF => {
        let pF = FF.node(jF),
          HF = FF.parent(jF),
          oF = {
            v: jF
          };
        return void 0 !== pF && (oF.value = pF), void 0 !== HF && (oF.parent = HF), oF
      }))
    }

    function sF(FF) {
      return FF.edges().map((jF => {
        let pF = FF.edge(jF),
          HF = {
            v: jF.v,
            w: jF.w
          };
        return void 0 !== jF.name && (HF.name = jF.name), void 0 !== pF && (HF.value = pF), HF
      }))
    }

    function ZF(FF) {
      let jF = new KF(FF.options);
      return void 0 !== FF.value && jF.setGraph(FF.value), FF.nodes.forEach((FF => {
        jF.setNode(FF.v, FF.value), FF.parent && jF.setParent(FF.v, FF.parent)
      })), FF.edges.forEach((FF => {
        jF.setEdge({
          v: FF.v,
          w: FF.w,
          name: FF.name
        }, FF.value)
      })), jF
    }
    tF({}, {
      read: () => ZF,
      write: () => iF
    });
    var yF = {};
    tF(yF, {
      CycleException: () => MF,
      bellmanFord: () => RF,
      components: () => DF,
      dijkstra: () => OF,
      dijkstraAll: () => YF,
      findCycles: () => QF,
      floydWarshall: () => IF,
      isAcyclic: () => LF,
      postorder: () => VF,
      preorder: () => EF,
      prim: () => dF,
      shortestPaths: () => nF,
      tarjan: () => XF,
      topsort: () => TF
    });
    var JF = () => 1;

    function RF(FF, jF, pF, HF) {
      return function(FF, jF, pF, HF) {
        let oF, vF = {},
          WF = 0,
          tF = FF.nodes(),
          KF = function(FF) {
            let jF = vF[FF.v],
              HF = vF[FF.w];
            if (!jF || !HF) return;
            let WF = pF(FF);
            jF.distance + WF < HF.distance && (vF[FF.w] = {
              distance: jF.distance + WF,
              predecessor: FF.v
            }, oF = !0)
          },
          zF = function() {
            tF.forEach((function(FF) {
              HF(FF).forEach((function(jF) {
                let pF = jF.v === FF ? jF.v : jF.w,
                  HF = pF === jF.v ? jF.w : jF.v;
                KF({
                  v: pF,
                  w: HF
                })
              }))
            }))
          };
        tF.forEach((function(FF) {
          let pF = FF === jF ? 0 : Number.POSITIVE_INFINITY;
          vF[FF] = {
            distance: pF,
            predecessor: ""
          }
        }));
        let CF = tF.length;
        for (let qF = 1; qF < CF && (oF = !1, WF++, zF(), oF); qF++);
        if (WF === CF - 1 && (oF = !1, zF(), oF)) throw new Error("The graph contains a negative weight cycle");
        return vF
      }(FF, String(jF), pF || JF, HF || function(jF) {
        var pF;
        return null != (pF = FF.outEdges(jF)) ? pF : []
      })
    }

    function DF(FF) {
      let jF, pF = {},
        HF = [];

      function oF(HF) {
        var vF, WF;
        HF in pF || (pF[HF] = !0, jF.push(HF), null == (vF = FF.successors(HF)) || vF.forEach(oF), null == (WF = FF.predecessors(HF)) || WF.forEach(oF))
      }
      return FF.nodes().forEach((function(FF) {
        jF = [], oF(FF), jF.length && HF.push(jF)
      })), HF
    }
    var hF = class {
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
          let jF = this._keyIndices[FF];
          if (void 0 !== jF) return this._arr[jF].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(FF, jF) {
          let pF = this._keyIndices,
            HF = String(FF);
          if (!(HF in pF)) {
            let FF = this._arr,
              oF = FF.length;
            return pF[HF] = oF, FF.push({
              key: HF,
              priority: jF
            }), this._decrease(oF), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let FF = this._arr.pop();
          return delete this._keyIndices[FF.key], this._heapify(0), FF.key
        }
        decrease(FF, jF) {
          let pF = this._keyIndices[FF];
          if (void 0 === pF) throw new Error(`Key not found: ${FF}`);
          let HF = this._arr[pF].priority;
          if (jF > HF) throw new Error(`New priority is greater than current priority. Key: ${FF} Old: ${HF} New: ${jF}`);
          this._arr[pF].priority = jF, this._decrease(pF)
        }
        _heapify(FF) {
          let jF = this._arr,
            pF = 2 * FF,
            HF = pF + 1,
            oF = FF;
          pF < jF.length && (oF = jF[pF].priority < jF[oF].priority ? pF : oF, HF < jF.length && (oF = jF[HF].priority < jF[oF].priority ? HF : oF), oF !== FF && (this._swap(FF, oF), this._heapify(oF)))
        }
        _decrease(FF) {
          let jF, pF = this._arr,
            HF = pF[FF].priority;
          for (; 0 !== FF && (jF = FF >> 1, !(pF[jF].priority < HF));) this._swap(FF, jF), FF = jF
        }
        _swap(FF, jF) {
          let pF = this._arr,
            HF = this._keyIndices,
            oF = pF[FF],
            vF = pF[jF];
          pF[FF] = vF, pF[jF] = oF, HF[vF.key] = FF, HF[oF.key] = jF
        }
      },
      bF = () => 1;

    function OF(FF, jF, pF, HF) {
      return function(FF, jF, pF, HF) {
        let oF, vF, WF = {},
          tF = new hF,
          KF = function(FF) {
            let jF = FF.v !== oF ? FF.v : FF.w,
              HF = WF[jF];
            if (!HF) return;
            let KF = pF(FF),
              zF = vF.distance + KF;
            if (KF < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + FF + " Weight: " + KF);
            zF < HF.distance && (HF.distance = zF, HF.predecessor = oF, tF.decrease(jF, zF))
          };
        for (FF.nodes().forEach((function(FF) {
            let pF = FF === jF ? 0 : Number.POSITIVE_INFINITY;
            WF[FF] = {
              distance: pF,
              predecessor: ""
            }, tF.add(FF, pF)
          })); tF.size() > 0;) {
          oF = tF.removeMin();
          let FF = WF[oF];
          if (!FF || FF.distance === Number.POSITIVE_INFINITY) break;
          vF = FF, HF(oF).forEach(KF)
        }
        return WF
      }(FF, String(jF), pF || bF, HF || function(jF) {
        var pF;
        return null != (pF = FF.outEdges(jF)) ? pF : []
      })
    }

    function YF(FF, jF, pF) {
      return FF.nodes().reduce((function(HF, oF) {
        return HF[oF] = OF(FF, oF, jF, pF), HF
      }), {})
    }

    function XF(FF) {
      let jF = 0,
        pF = [],
        HF = {},
        oF = [];

      function vF(WF) {
        var tF;
        let KF = HF[WF] = {
          onStack: !0,
          lowlink: jF,
          index: jF++
        };
        if (pF.push(WF), null == (tF = FF.successors(WF)) || tF.forEach((function(FF) {
            if (FF in HF) {
              let jF = HF[FF];
              null != jF && jF.onStack && (KF.lowlink = Math.min(KF.lowlink, jF.index))
            } else {
              vF(FF);
              let jF = HF[FF];
              jF && (KF.lowlink = Math.min(KF.lowlink, jF.lowlink))
            }
          })), KF.lowlink === KF.index) {
          let FF, jF = [];
          do {
            FF = pF.pop();
            let oF = HF[FF];
            oF && (oF.onStack = !1), jF.push(FF)
          } while (WF !== FF);
          oF.push(jF)
        }
      }
      return FF.nodes().forEach((function(FF) {
        FF in HF || vF(FF)
      })), oF
    }

    function QF(FF) {
      return XF(FF).filter((function(jF) {
        var pF;
        let HF = jF[0];
        return !!HF && (jF.length > 1 || 1 === jF.length && (null != (pF = FF.outEdges(HF, HF)) ? pF : []).length > 0)
      }))
    }
    var mF = () => 1;

    function IF(FF, jF, pF) {
      return function(FF, jF, pF) {
        let HF = {},
          oF = FF.nodes();
        return oF.forEach((function(FF) {
          let vF = {};
          HF[FF] = vF, vF[FF] = {
            distance: 0,
            predecessor: ""
          }, oF.forEach((function(jF) {
            FF !== jF && (vF[jF] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), pF(FF).forEach((function(pF) {
            let HF = pF.v === FF ? pF.w : pF.v,
              oF = jF(pF);
            vF[HF] = {
              distance: oF,
              predecessor: FF
            }
          }))
        })), oF.forEach((function(FF) {
          let jF = HF[FF];
          jF && oF.forEach((function(pF) {
            let vF = HF[pF];
            vF && oF.forEach((function(pF) {
              let HF = vF[FF],
                oF = jF[pF],
                WF = vF[pF];
              if (HF && oF && WF) {
                let FF = HF.distance + oF.distance;
                FF < WF.distance && (WF.distance = FF, WF.predecessor = oF.predecessor)
              }
            }))
          }))
        })), HF
      }(FF, jF || mF, pF || function(jF) {
        var pF;
        return null != (pF = FF.outEdges(jF)) ? pF : []
      })
    }
    var MF = class extends Error {
      constructor(FF) {
        super(FF), this.name = "CycleException"
      }
    };

    function TF(FF) {
      let jF = {},
        pF = {},
        HF = [];
      if (FF.sinks().forEach((function oF(vF) {
          var WF;
          if (vF in pF) throw new MF;
          vF in jF || (pF[vF] = !0, jF[vF] = !0, null == (WF = FF.predecessors(vF)) || WF.forEach(oF), delete pF[vF], HF.push(vF))
        })), Object.keys(jF).length !== FF.nodeCount()) throw new MF;
      return HF
    }

    function LF(FF) {
      try {
        TF(FF)
      } catch (jF) {
        if (jF instanceof MF) return !1;
        throw jF
      }
      return !0
    }

    function xF(FF, jF, pF, HF, oF) {
      Array.isArray(jF) || (jF = [jF]);
      let vF = jF => {
          var pF;
          return null != (pF = FF.isDirected() ? FF.successors(jF) : FF.neighbors(jF)) ? pF : []
        },
        WF = {};
      return jF.forEach((function(jF) {
        if (!FF.hasNode(jF)) throw new Error("Graph does not have node: " + jF);
        oF = fF(FF, jF, "post" === pF, WF, vF, HF, oF)
      })), oF
    }

    function fF(FF, jF, pF, HF, oF, vF, WF) {
      return jF in HF || (HF[jF] = !0, pF || (WF = vF(WF, jF)), oF(jF).forEach((function(jF) {
        WF = fF(FF, jF, pF, HF, oF, vF, WF)
      })), pF && (WF = vF(WF, jF))), WF
    }

    function aF(FF, jF, pF) {
      return xF(FF, jF, pF, (function(FF, jF) {
        return FF.push(jF), FF
      }), [])
    }

    function VF(FF, jF) {
      return aF(FF, jF, "post")
    }

    function EF(FF, jF) {
      return aF(FF, jF, "pre")
    }

    function dF(FF, jF) {
      var pF;
      let HF, oF = new KF,
        vF = {},
        WF = new hF;

      function tF(FF) {
        let pF = FF.v === HF ? FF.w : FF.v,
          oF = WF.priority(pF);
        if (void 0 !== oF) {
          let tF = jF(FF);
          tF < oF && (vF[pF] = HF, WF.decrease(pF, tF))
        }
      }
      if (0 === FF.nodeCount()) return oF;
      FF.nodes().forEach((function(FF) {
        WF.add(FF, Number.POSITIVE_INFINITY), oF.setNode(FF)
      }));
      let zF = FF.nodes()[0];
      void 0 !== zF && WF.decrease(zF, 0);
      let CF = !1;
      for (; WF.size() > 0;) {
        if (HF = WF.removeMin(), HF in vF) oF.setEdge(HF, vF[HF]);
        else {
          if (CF) throw new Error("Input graph is not connected: " + FF);
          CF = !0
        }
        null == (pF = FF.nodeEdges(HF)) || pF.forEach(tF)
      }
      return oF
    }

    function nF(FF, jF, pF, HF) {
      return function(FF, jF, pF, HF) {
        if (void 0 === pF) return OF(FF, jF, pF, HF);
        let oF = !1,
          vF = FF.nodes();
        for (let WF = 0; WF < vF.length; WF++) {
          let tF = vF[WF];
          if (void 0 === tF) continue;
          let KF = HF(tF);
          for (let FF = 0; FF < KF.length; FF++) {
            let jF = KF[FF];
            if (!jF) continue;
            let HF = jF.v === tF ? jF.v : jF.w;
            pF({
              v: HF,
              w: HF === jF.v ? jF.w : jF.v
            }) < 0 && (oF = !0)
          }
          if (oF) return RF(FF, jF, pF, HF)
        }
        return OF(FF, jF, pF, HF)
      }(FF, jF, pF, null != HF ? HF : jF => {
        var pF;
        return null != (pF = FF.outEdges(jF)) ? pF : []
      })
    }
    var BF = KF;

    function AF(FF, jF, pF, HF) {
      let oF = HF;
      for (; FF.hasNode(oF);) oF = NF(HF);
      return pF.dummy = jF, FF.setNode(oF, pF), oF
    }

    function UF(FF) {
      let jF = new BF({
        multigraph: FF.isMultigraph()
      }).setGraph(FF.graph());
      return FF.nodes().forEach((pF => {
        FF.children(pF).length || jF.setNode(pF, FF.node(pF))
      })), FF.edges().forEach((pF => {
        jF.setEdge(pF, FF.edge(pF))
      })), jF
    }

    function eF(FF, jF) {
      let pF, HF, oF = FF.x,
        vF = FF.y,
        WF = jF.x - oF,
        tF = jF.y - vF,
        KF = FF.width / 2,
        zF = FF.height / 2;
      if (!WF && !tF) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(tF) * KF > Math.abs(WF) * zF ? (tF < 0 && (zF = -zF), pF = zF * WF / tF, HF = zF) : (WF < 0 && (KF = -KF), pF = KF, HF = KF * tF / WF), {
        x: oF + pF,
        y: vF + HF
      }
    }

    function GF(FF) {
      let jF = Fj(uF(FF) + 1).map((() => []));
      return FF.nodes().forEach((pF => {
        let HF = FF.node(pF),
          oF = HF.rank;
        void 0 !== oF && (jF[oF] || (jF[oF] = []), jF[oF][HF.order] = pF)
      })), jF
    }

    function SF(FF, jF, pF, HF) {
      let oF = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (oF.rank = pF, oF.order = HF), AF(FF, "border", oF, jF)
    }
    var wF = 65535;

    function cF(FF, jF) {
      if (jF.length > wF) {
        let pF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wF,
            pF = [];
          for (let HF = 0; HF < FF.length; HF += jF) {
            let oF = FF.slice(HF, HF + jF);
            pF.push(oF)
          }
          return pF
        }(jF);
        return FF(...pF.map((jF => FF(...jF))))
      }
      return FF(...jF)
    }

    function uF(FF) {
      let jF = FF.nodes().map((jF => {
        let pF = FF.node(jF).rank;
        return void 0 === pF ? Number.MIN_VALUE : pF
      }));
      return cF(Math.max, jF)
    }

    function rF(FF, jF) {
      let pF = Date.now();
      try {
        return jF()
      } finally {
        console.log(FF + " time: " + (Date.now() - pF) + "ms")
      }
    }

    function kF(FF, jF) {
      return jF()
    }
    var PF = 0;

    function NF(FF) {
      return FF + "" + ++PF
    }

    function Fj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == jF && (jF = FF, FF = 0);
      let HF = FF => FF < jF;
      pF < 0 && (HF = FF => jF < FF);
      let oF = [];
      for (let vF = FF; HF(vF); vF += pF) oF.push(vF);
      return oF
    }

    function jj(FF, jF) {
      let pF = {};
      for (let HF of jF) void 0 !== FF[HF] && (pF[HF] = FF[HF]);
      return pF
    }

    function pj(FF, jF) {
      let pF;
      return pF = "string" == typeof jF ? FF => FF[jF] : jF, Object.entries(FF).reduce(((FF, jF) => {
        let [HF, oF] = jF;
        return FF[HF] = pF(oF, HF), FF
      }), {})
    }
    var Hj = "\0";

    function oj(FF, jF, pF) {
      var HF, oF, vF, WF, tF, KF;
      if (!(FF && jF && pF && "edge" === jF.dummy && "edge" === pF.dummy && jF.edgeObj && pF.edgeObj && FF[jF.edgeObj.v] && FF[pF.edgeObj.v] && FF[jF.edgeObj.w] && FF[pF.edgeObj.w])) return 0;
      let zF = !0;
      jF.edgeObj.w === pF.edgeObj.w && (zF = !1);
      let CF = zF ? null != (oF = null == (HF = FF[jF.edgeObj.v]) ? void 0 : HF.rank) ? oF : NaN : null != (WF = null == (vF = FF[jF.edgeObj.w]) ? void 0 : vF.rank) ? WF : NaN,
        qF = Object.entries(FF).find((FF => {
          var pF, HF;
          return (null == (pF = FF[1].edgeObj) ? void 0 : pF.v) === jF.edgeObj.v && (null == (HF = FF[1].edgeObj) ? void 0 : HF.w) === jF.edgeObj.w && FF[1].rank === CF
        })),
        gF = Object.entries(FF).find((FF => {
          var jF, HF;
          return (null == (jF = FF[1].edgeObj) ? void 0 : jF.v) === pF.edgeObj.v && (null == (HF = FF[1].edgeObj) ? void 0 : HF.w) === pF.edgeObj.w && FF[1].rank === CF
        }));
      if (!qF || !gF) return 0;
      let iF = null != (tF = qF[1].order) ? tF : NaN,
        lF = null != (KF = gF[1].order) ? KF : NaN;
      return isNaN(iF - lF) ? 0 : iF - lF
    }
    var vj = "3.1.1";

    function Wj(FF) {
      FF._prev._next = FF._next, FF._next._prev = FF._prev, delete FF._next, delete FF._prev
    }

    function tj(FF, jF) {
      if ("_next" !== FF && "_prev" !== FF) return jF
    }
    var Kj = class {
        constructor() {
          oF(this, "_sentinel");
          let FF = {};
          FF._next = FF._prev = FF, this._sentinel = FF
        }
        dequeue() {
          let FF = this._sentinel,
            jF = FF._prev;
          if (jF !== FF) return Wj(jF), jF
        }
        enqueue(FF) {
          let jF = this._sentinel;
          FF._prev && FF._next && Wj(FF), FF._next = jF._next, jF._next._prev = FF, jF._next = FF, FF._prev = jF
        }
        toString() {
          let FF = [],
            jF = this._sentinel,
            pF = jF._prev;
          for (; pF !== jF;) FF.push(JSON.stringify(pF, tj)), pF = pF._prev;
          return "[" + FF.join(", ") + "]"
        }
      },
      zj = () => 1;

    function Cj(FF, jF) {
      if (FF.nodeCount() <= 1) return [];
      let pF = function(FF, jF) {
        let pF = new BF,
          HF = 0,
          oF = 0;
        FF.nodes().forEach((FF => {
          pF.setNode(FF, {
            v: FF,
            in: 0,
            out: 0
          })
        })), FF.edges().forEach((FF => {
          let vF = pF.edge(FF.v, FF.w) || 0,
            WF = jF(FF),
            tF = vF + WF;
          pF.setEdge(FF.v, FF.w, tF);
          let KF = pF.node(FF.v),
            zF = pF.node(FF.w);
          oF = Math.max(oF, KF.out += WF), HF = Math.max(HF, zF.in += WF)
        }));
        let vF = function(FF) {
            let jF = [];
            for (let pF = 0; pF < FF; pF++) jF.push(pF);
            return jF
          }(oF + HF + 3).map((() => new Kj)),
          WF = HF + 1;
        return pF.nodes().forEach((FF => {
          gj(vF, WF, pF.node(FF))
        })), {
          graph: pF,
          buckets: vF,
          zeroIdx: WF
        }
      }(FF, jF || zj);
      return function(FF, jF, pF) {
        var HF;
        let oF, vF = [],
          WF = jF[jF.length - 1],
          tF = jF[0];
        for (; FF.nodeCount();) {
          for (; oF = tF.dequeue();) qj(FF, jF, pF, oF);
          for (; oF = WF.dequeue();) qj(FF, jF, pF, oF);
          if (FF.nodeCount())
            for (let WF = jF.length - 2; WF > 0; --WF)
              if (oF = null == (HF = jF[WF]) ? void 0 : HF.dequeue(), oF) {
                vF = vF.concat(qj(FF, jF, pF, oF, !0) || []);
                break
              }
        }
        return vF
      }(pF.graph, pF.buckets, pF.zeroIdx).flatMap((jF => FF.outEdges(jF.v, jF.w) || []))
    }

    function qj(FF, jF, pF, HF, oF) {
      let vF = [],
        WF = oF ? vF : void 0;
      return (FF.inEdges(HF.v) || []).forEach((HF => {
        let WF = FF.edge(HF),
          tF = FF.node(HF.v);
        oF && vF.push({
          v: HF.v,
          w: HF.w
        }), tF.out -= WF, gj(jF, pF, tF)
      })), (FF.outEdges(HF.v) || []).forEach((HF => {
        let oF = FF.edge(HF),
          vF = HF.w,
          WF = FF.node(vF);
        WF.in -= oF, gj(jF, pF, WF)
      })), FF.removeNode(HF.v), WF
    }

    function gj(FF, jF, pF) {
      var HF, oF, vF;
      pF.out ? pF.in ? null == (vF = FF[pF.out - pF.in + jF]) || vF.enqueue(pF) : null == (oF = FF[FF.length - 1]) || oF.enqueue(pF) : null == (HF = FF[0]) || HF.enqueue(pF)
    }

    function ij(FF, jF) {
      var pF;
      ("greedy" === FF.graph().acyclicer ? Cj(FF, (pF = FF, FF => pF.edge(FF).weight)) : function(FF, jF) {
        let pF = [],
          HF = {},
          oF = {};

        function vF(jF) {
          Object.hasOwn(oF, jF) || (oF[jF] = !0, HF[jF] = !0, FF.outEdges(jF).forEach((FF => {
            Object.hasOwn(HF, FF.w) ? pF.push(FF) : vF(FF.w)
          })), delete HF[jF])
        }

        function WF(vF) {
          var tF;
          Object.hasOwn(oF, vF) || (oF[vF] = !0, HF[vF] = !0, null == (tF = FF.outEdges(vF)) || tF.forEach((oF => {
            var tF, KF;
            Object.hasOwn(HF, oF.w) || (null == (tF = jF.node(vF)) ? void 0 : tF.rank) > (null == (KF = jF.node(oF.w)) ? void 0 : KF.rank) && function(FF, jF, pF) {
              let HF = new Set;

              function oF(jF) {
                var vF;
                if (FF.sources().includes(jF)) return !0;
                HF.add(jF);
                for (let WF of null != (vF = FF.inEdges(jF)) ? vF : [])
                  if ((WF.v !== pF.v || WF.w !== pF.w) && !HF.has(WF.v) && oF(WF.v)) return !0;
                return !1
              }
              return oF(jF)
            }(FF, oF.w, oF) ? pF.push(oF) : WF(oF.w)
          })), delete HF[vF])
        }
        let tF = vF;
        return jF && "function" == typeof jF.node && (tF = WF), FF.sources().forEach(tF), FF.nodes().forEach(tF), pF
      }(FF, null != jF ? jF : null)).forEach((jF => {
        let pF = FF.edge(jF);
        FF.removeEdge(jF), pF.forwardName = jF.name, pF.reversed = !0, FF.setEdge(jF.w, jF.v, pF, NF("rev"))
      }))
    }

    function lj(FF) {
      FF.graph().dummyChains = [], FF.edges().forEach((jF => function(FF, jF) {
        let pF, HF, oF, vF = jF.v,
          WF = FF.node(vF).rank,
          tF = jF.w,
          KF = FF.node(tF).rank,
          zF = jF.name,
          CF = FF.edge(jF),
          qF = CF.labelRank;
        if (KF === WF + 1) return;
        for (FF.removeEdge(jF), oF = 0, ++WF; WF < KF; ++oF, ++WF) CF.points = [], HF = {
          width: 0,
          height: 0,
          edgeLabel: CF,
          edgeObj: jF,
          rank: WF
        }, pF = AF(FF, "edge", HF, "_d"), WF === qF && (HF.width = CF.width, HF.height = CF.height, HF.dummy = "edge-label", HF.labelpos = CF.labelpos), FF.setEdge(vF, pF, {
          weight: CF.weight
        }, zF), 0 === oF && FF.graph().dummyChains.push(pF), vF = pF;
        FF.setEdge(vF, tF, {
          weight: CF.weight
        }, zF)
      }(FF, jF)))
    }

    function sj(FF) {
      let jF = {};
      FF.sources().forEach((function pF(HF) {
        let oF = FF.node(HF);
        if (Object.hasOwn(jF, HF)) return oF.rank;
        jF[HF] = !0;
        let vF = FF.outEdges(HF),
          WF = vF ? vF.map((jF => null == jF ? Number.POSITIVE_INFINITY : pF(jF.w) - FF.edge(jF).minlen)) : [],
          tF = cF(Math.min, WF);
        return tF === Number.POSITIVE_INFINITY && (tF = 0), oF.rank = tF
      }))
    }

    function Zj(FF, jF) {
      return FF.node(jF.w).rank - FF.node(jF.v).rank - FF.edge(jF).minlen
    }
    var yj = function(FF) {
      let jF = new BF({
          directed: !1
        }),
        pF = FF.nodes();
      if (0 === pF.length) throw new Error("Graph must have at least one node");
      let HF, oF, vF = pF[0],
        WF = FF.nodeCount();
      for (jF.setNode(vF, {}); Jj(jF, FF) < WF && (HF = Rj(jF, FF), HF);) oF = jF.hasNode(HF.v) ? Zj(FF, HF) : -Zj(FF, HF), Dj(jF, FF, oF);
      return jF
    };

    function Jj(FF, jF) {
      return FF.nodes().forEach((function pF(HF) {
        let oF = jF.nodeEdges(HF);
        oF && oF.forEach((oF => {
          let vF = oF.v,
            WF = HF === vF ? oF.w : vF;
          !FF.hasNode(WF) && !Zj(jF, oF) && (FF.setNode(WF, {}), FF.setEdge(HF, WF, {}), pF(WF))
        }))
      })), FF.nodeCount()
    }

    function Rj(FF, jF) {
      return jF.edges().reduce(((pF, HF) => {
        let oF = Number.POSITIVE_INFINITY;
        return FF.hasNode(HF.v) !== FF.hasNode(HF.w) && (oF = Zj(jF, HF)), oF < pF[0] ? [oF, HF] : pF
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Dj(FF, jF, pF) {
      FF.nodes().forEach((FF => jF.node(FF).rank += pF))
    }
    var {
      preorder: hj,
      postorder: bj
    } = yF, Oj = Yj;

    function Yj(FF) {
      FF = function(FF) {
        let jF = (new BF).setGraph(FF.graph());
        return FF.nodes().forEach((pF => jF.setNode(pF, FF.node(pF)))), FF.edges().forEach((pF => {
          let HF = jF.edge(pF.v, pF.w) || {
              weight: 0,
              minlen: 1
            },
            oF = FF.edge(pF);
          jF.setEdge(pF.v, pF.w, {
            weight: HF.weight + oF.weight,
            minlen: Math.max(HF.minlen, oF.minlen)
          })
        })), jF
      }(FF), sj(FF);
      let jF, pF, HF = yj(FF);
      for (mj(HF), Xj(HF, FF); jF = Mj(HF);) pF = Tj(HF, FF, jF), Lj(HF, FF, jF, pF)
    }

    function Xj(FF, jF) {
      let pF = bj(FF, FF.nodes());
      pF = pF.slice(0, pF.length - 1), pF.forEach((pF => function(FF, jF, pF) {
        let HF = FF.node(pF).parent,
          oF = FF.edge(pF, HF);
        oF.cutvalue = Qj(FF, jF, pF)
      }(FF, jF, pF)))
    }

    function Qj(FF, jF, pF) {
      let HF = FF.node(pF).parent,
        oF = !0,
        vF = jF.edge(pF, HF),
        WF = 0;
      vF || (oF = !1, vF = jF.edge(HF, pF)), WF = vF.weight;
      let tF = jF.nodeEdges(pF);
      return tF && tF.forEach((vF => {
        let tF = vF.v === pF,
          KF = tF ? vF.w : vF.v;
        if (KF !== HF) {
          let HF = tF === oF,
            zF = jF.edge(vF).weight;
          if (WF += HF ? zF : -zF, function(FF, jF, pF) {
              return FF.hasEdge(jF, pF)
            }(FF, pF, KF)) {
            let jF = FF.edge(pF, KF).cutvalue;
            WF += HF ? -jF : jF
          }
        }
      })), WF
    }

    function mj(FF, jF) {
      arguments.length < 2 && (jF = FF.nodes()[0]), Ij(FF, {}, 1, jF)
    }

    function Ij(FF, jF, pF, HF, oF) {
      let vF = pF,
        WF = FF.node(HF);
      jF[HF] = !0;
      let tF = FF.neighbors(HF);
      return tF && tF.forEach((oF => {
        Object.hasOwn(jF, oF) || (pF = Ij(FF, jF, pF, oF, HF))
      })), WF.low = vF, WF.lim = pF++, oF ? WF.parent = oF : delete WF.parent, pF
    }

    function Mj(FF) {
      return FF.edges().find((jF => FF.edge(jF).cutvalue < 0))
    }

    function Tj(FF, jF, pF) {
      let HF = pF.v,
        oF = pF.w;
      jF.hasEdge(HF, oF) || (HF = pF.w, oF = pF.v);
      let vF = FF.node(HF),
        WF = FF.node(oF),
        tF = vF,
        KF = !1;
      return vF.lim > WF.lim && (tF = WF, KF = !0), jF.edges().filter((jF => KF === xj(FF, FF.node(jF.v), tF) && KF !== xj(FF, FF.node(jF.w), tF))).reduce(((FF, pF) => Zj(jF, pF) < Zj(jF, FF) ? pF : FF))
    }

    function Lj(FF, jF, pF, HF) {
      let oF = pF.v,
        vF = pF.w;
      FF.removeEdge(oF, vF), FF.setEdge(HF.v, HF.w, {}), mj(FF), Xj(FF, jF),
        function(FF, jF) {
          let pF = FF.nodes().find((jF => !FF.node(jF).parent));
          if (!pF) return;
          let HF = hj(FF, [pF]);
          HF = HF.slice(1), HF.forEach((pF => {
            let HF = FF.node(pF).parent,
              oF = jF.edge(pF, HF),
              vF = !1;
            oF || (oF = jF.edge(HF, pF), vF = !0), jF.node(pF).rank = jF.node(HF).rank + (vF ? oF.minlen : -oF.minlen)
          }))
        }(FF, jF)
    }

    function xj(FF, jF, pF) {
      return pF.low <= jF.lim && jF.lim <= pF.lim
    }
    Yj.initLowLimValues = mj, Yj.initCutValues = Xj, Yj.calcCutValue = Qj, Yj.leaveEdge = Mj, Yj.enterEdge = Tj, Yj.exchangeEdges = Lj;
    var fj = function(FF) {
      let jF = FF.graph().ranker;
      if ("function" == typeof jF) return jF(FF);
      switch (jF) {
        case "network-simplex":
        default:
          Vj(FF);
          break;
        case "tight-tree":
          ! function(FF) {
            sj(FF), yj(FF)
          }(FF);
          break;
        case "longest-path":
          aj(FF);
        case "none":
      }
    };
    var aj = sj;

    function Vj(FF) {
      Oj(FF)
    }
    var Ej = function(FF) {
      let jF = function(FF) {
          let jF = {},
            pF = 0;

          function HF(oF) {
            let vF = pF;
            FF.children(oF).forEach(HF), jF[oF] = {
              low: vF,
              lim: pF++
            }
          }
          return FF.children(Hj).forEach(HF), jF
        }(FF),
        pF = FF.graph();
      if (!Array.isArray(pF.dummyChains)) return;
      pF.dummyChains.forEach((pF => {
        let HF = FF.node(pF),
          oF = HF.edgeObj,
          vF = function(FF, jF, pF, HF) {
            let oF, vF = [],
              WF = [],
              tF = Math.min(jF[pF].low, jF[HF].low),
              KF = Math.max(jF[pF].lim, jF[HF].lim);
            oF = pF;
            do {
              oF = FF.parent(oF), vF.push(oF)
            } while (oF && (jF[oF].low > tF || KF > jF[oF].lim));
            let zF = oF,
              CF = HF;
            for (;
              (CF = FF.parent(CF)) !== zF;) WF.push(CF);
            return {
              path: vF.concat(WF.reverse()),
              lca: zF
            }
          }(FF, jF, oF.v, oF.w),
          WF = vF.path,
          tF = vF.lca,
          KF = 0,
          zF = WF[KF],
          CF = !0;
        for (; pF !== oF.w;) {
          if (HF = FF.node(pF), CF) {
            for (;
              (zF = WF[KF]) !== tF && FF.node(zF).maxRank < HF.rank;) KF++;
            zF === tF && (CF = !1)
          }
          if (!CF) {
            for (; KF < WF.length - 1 && FF.node(WF[KF + 1]).minRank <= HF.rank;) KF++;
            zF = WF[KF]
          }
          void 0 !== zF && FF.setParent(pF, zF), pF = FF.successors(pF)[0]
        }
      }))
    };

    function dj(FF) {
      let jF = AF(FF, "root", {}, "_root"),
        pF = function(FF) {
          let jF = {};

          function pF(HF, oF) {
            let vF = FF.children(HF);
            vF && vF.length && vF.forEach((FF => pF(FF, oF + 1))), jF[HF] = oF
          }
          return FF.children(Hj).forEach((FF => pF(FF, 1))), jF
        }(FF),
        HF = Object.values(pF),
        oF = cF(Math.max, HF) - 1,
        vF = 2 * oF + 1;
      FF.graph().nestingRoot = jF, FF.edges().forEach((jF => FF.edge(jF).minlen *= vF));
      let WF = function(FF) {
        return FF.edges().reduce(((jF, pF) => jF + FF.edge(pF).weight), 0)
      }(FF) + 1;
      FF.children(Hj).forEach((HF => {
        nj(FF, jF, vF, WF, oF, pF, HF)
      })), FF.graph().nodeRankFactor = vF
    }

    function nj(FF, jF, pF, HF, oF, vF, WF) {
      var tF;
      let KF = FF.children(WF);
      if (!KF.length) return void(WF !== jF && FF.setEdge(jF, WF, {
        weight: 0,
        minlen: pF
      }));
      let zF = SF(FF, "_bt"),
        CF = SF(FF, "_bb"),
        qF = FF.node(WF);
      FF.setParent(zF, WF), qF.borderTop = zF, FF.setParent(CF, WF), qF.borderBottom = CF, KF.forEach((tF => {
        var KF;
        nj(FF, jF, pF, HF, oF, vF, tF);
        let qF = FF.node(tF),
          gF = qF.borderTop ? qF.borderTop : tF,
          iF = qF.borderBottom ? qF.borderBottom : tF,
          lF = qF.borderTop ? HF : 2 * HF,
          sF = gF !== iF ? 1 : oF - (null != (KF = vF[WF]) ? KF : 0) + 1;
        FF.setEdge(zF, gF, {
          weight: lF,
          minlen: sF,
          nestingEdge: !0
        }), FF.setEdge(iF, CF, {
          weight: lF,
          minlen: sF,
          nestingEdge: !0
        })
      })), FF.parent(WF) || FF.setEdge(jF, zF, {
        weight: 0,
        minlen: oF + (null != (tF = vF[WF]) ? tF : 0)
      })
    }
    var Bj = function(FF) {
      FF.children(Hj).forEach((function jF(pF) {
        let HF = FF.children(pF),
          oF = FF.node(pF);
        if (HF.length && HF.forEach(jF), oF && Object.hasOwn(oF, "minRank")) {
          oF.borderLeft = [], oF.borderRight = [];
          for (let jF = oF.minRank, HF = oF.maxRank + 1; jF < HF; ++jF) Aj(FF, "borderLeft", "_bl", pF, oF, jF), Aj(FF, "borderRight", "_br", pF, oF, jF)
        }
      }))
    };

    function Aj(FF, jF, pF, HF, oF, vF) {
      let WF = {
          width: 0,
          height: 0,
          rank: vF,
          borderType: jF
        },
        tF = oF[jF][vF - 1],
        KF = AF(FF, "border", WF, pF);
      oF[jF][vF] = KF, FF.setParent(KF, HF), tF && FF.setEdge(tF, KF, {
        weight: 1
      })
    }

    function Uj(FF) {
      var jF;
      let pF = null == (jF = FF.graph().rankdir) ? void 0 : jF.toLowerCase();
      ("bt" === pF || "rl" === pF) && function(FF) {
        FF.nodes().forEach((jF => Sj(FF.node(jF)))), FF.edges().forEach((jF => {
          var pF;
          let HF = FF.edge(jF);
          null == (pF = HF.points) || pF.forEach(Sj), Object.hasOwn(HF, "y") && Sj(HF)
        }))
      }(FF), ("lr" === pF || "rl" === pF) && (function(FF) {
        FF.nodes().forEach((jF => wj(FF.node(jF)))), FF.edges().forEach((jF => {
          var pF;
          let HF = FF.edge(jF);
          null == (pF = HF.points) || pF.forEach(wj), Object.hasOwn(HF, "x") && wj(HF)
        }))
      }(FF), ej(FF))
    }

    function ej(FF) {
      FF.nodes().forEach((jF => Gj(FF.node(jF)))), FF.edges().forEach((jF => Gj(FF.edge(jF))))
    }

    function Gj(FF) {
      let jF = FF.width;
      FF.width = FF.height, FF.height = jF
    }

    function Sj(FF) {
      FF.y = -FF.y
    }

    function wj(FF) {
      let jF = FF.x;
      FF.x = FF.y, FF.y = jF
    }

    function cj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        pF = {},
        HF = FF.nodes().filter((jF => !FF.children(jF).length)),
        oF = HF.map((jF => FF.node(jF).rank)),
        vF = Fj(cF(Math.max, oF) + 1).map((() => []));
      return HF.sort(((jF, pF) => FF.node(jF).rank - FF.node(pF).rank)).forEach((function HF(oF) {
        if (pF[oF]) return;
        pF[oF] = !0;
        let WF = FF.node(oF);
        vF[WF.rank].push(oF);
        let tF = FF.successors(oF);
        tF && [...tF].sort(((pF, HF) => function(pF, HF) {
          let oF = FF.node(pF),
            vF = FF.node(HF);
          return oj(jF, oF, vF)
        }(pF, HF))).forEach(HF)
      })), vF
    }

    function uj(FF, jF) {
      let pF = 0;
      for (let HF = 1; HF < jF.length; ++HF) pF += rj(FF, jF[HF - 1], jF[HF]);
      return pF
    }

    function rj(FF, jF, pF) {
      let HF = function(FF, jF) {
          return FF.reduce(((FF, pF, HF) => (FF[pF] = jF[HF], FF)), {})
        }(pF, pF.map(((FF, jF) => jF))),
        oF = jF.flatMap((jF => {
          let pF = FF.outEdges(jF);
          return pF ? pF.map((jF => ({
            pos: HF[jF.w],
            weight: FF.edge(jF).weight
          }))).sort(((FF, jF) => FF.pos - jF.pos)) : []
        })),
        vF = 1;
      for (; vF < pF.length;) vF <<= 1;
      let WF = 2 * vF - 1;
      vF -= 1;
      let tF = new Array(WF).fill(0),
        KF = 0;
      return oF.forEach((FF => {
        let jF = FF.pos + vF;
        tF[jF] += FF.weight;
        let pF = 0;
        for (; jF > 0;) jF % 2 && (pF += tF[jF + 1]), jF = jF - 1 >> 1, tF[jF] += FF.weight;
        KF += FF.weight * pF
      })), KF
    }

    function kj(FF, jF) {
      let pF = {};
      return FF.forEach(((FF, jF) => {
          let HF = {
            indegree: 0,
            in: [],
            out: [],
            vs: [FF.v],
            i: jF
          };
          void 0 !== FF.barycenter && (HF.barycenter = FF.barycenter, HF.weight = FF.weight), pF[FF.v] = HF
        })), jF.edges().forEach((FF => {
          let jF = pF[FF.v],
            HF = pF[FF.w];
          void 0 !== jF && void 0 !== HF && (HF.indegree++, jF.out.push(HF))
        })),
        function(FF) {
          let jF = [];

          function pF(FF) {
            return jF => {
              jF.merged || (void 0 === jF.barycenter || void 0 === FF.barycenter || jF.barycenter >= FF.barycenter) && function(FF, jF) {
                let pF = 0,
                  HF = 0;
                FF.weight && (pF += FF.barycenter * FF.weight, HF += FF.weight), jF.weight && (pF += jF.barycenter * jF.weight, HF += jF.weight), FF.vs = jF.vs.concat(FF.vs), FF.barycenter = pF / HF, FF.weight = HF, FF.i = Math.min(jF.i, FF.i), jF.merged = !0
              }(FF, jF)
            }
          }

          function HF(jF) {
            return pF => {
              pF.in.push(jF), 0 === --pF.indegree && FF.push(pF)
            }
          }
          for (; FF.length;) {
            let oF = FF.pop();
            jF.push(oF), oF.in.reverse().forEach(pF(oF)), oF.out.forEach(HF(oF))
          }
          return jF.filter((FF => !FF.merged)).map((FF => jj(FF, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(pF).filter((FF => !FF.indegree)))
    }

    function Pj(FF, jF, pF, HF, oF) {
      let vF = {},
        WF = null,
        tF = null,
        KF = oF;
      "boolean" == typeof jF ? (KF = jF, vF = {}) : jF && (vF = jF, WF = null != pF ? pF : null, tF = null != HF ? HF : null);
      let zF = function(FF, jF) {
          let pF = {
            lhs: [],
            rhs: []
          };
          return FF.forEach((FF => {
            jF(FF) ? pF.lhs.push(FF) : pF.rhs.push(FF)
          })), pF
        }(FF, (FF => Object.hasOwn(FF, "barycenter"))),
        CF = zF.lhs,
        qF = zF.rhs.sort(((FF, jF) => jF.i - FF.i)),
        gF = [],
        iF = 0,
        lF = 0,
        sF = 0;
      CF.sort(function(FF, jF, pF) {
        return (HF, oF) => {
          if (HF.barycenter < oF.barycenter) return -1;
          if (HF.barycenter > oF.barycenter) return 1;
          if (FF && ("string" == typeof HF.vs[0] || "string" == typeof oF.vs[0])) {
            let pF = FF.node(HF.vs[0]),
              vF = FF.node(oF.vs[0]),
              WF = oj(jF, pF, vF);
            if (0 !== WF) return WF
          }
          return pF ? oF.i - HF.i : HF.i - oF.i
        }
      }(tF, WF, !!KF));
      for (let [yF, JF] of Object.entries(vF)) {
        let FF = CF.findIndex((FF => FF.vs[0] === yF));
        CF.splice(FF + 1, 0, JF)
      }
      sF = Nj(gF, qF, sF), CF.forEach((FF => {
        sF += FF.vs.length, gF.push(FF.vs), iF += FF.barycenter * FF.weight, lF += FF.weight, sF = Nj(gF, qF, sF)
      }));
      let ZF = {
        vs: gF.flat(1)
      };
      return lF && (ZF.barycenter = iF / lF, ZF.weight = lF), ZF
    }

    function Nj(FF, jF, pF) {
      let HF;
      for (; jF.length && (HF = jF[jF.length - 1]).i <= pF;) jF.pop(), FF.push(HF.vs), pF++;
      return pF
    }

    function Fp(FF, jF, pF, HF, oF) {
      var vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF;
      let ZF = null,
        yF = oF;
      "boolean" == typeof HF ? (yF = HF, ZF = null) : void 0 !== HF && (ZF = HF);
      let JF = FF.children(jF),
        RF = FF.node(jF),
        DF = RF ? RF.borderLeft : void 0,
        hF = RF ? RF.borderRight : void 0,
        bF = {};
      DF && (JF = JF.filter((FF => FF !== DF && FF !== hF)));
      let OF = function(FF) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((jF => {
          let pF = FF.inEdges(jF);
          if (!pF || !pF.length) return {
            v: jF
          };
          {
            let HF = pF.reduce(((jF, pF) => {
              let HF = FF.edge(pF),
                oF = FF.node(pF.v);
              return {
                sum: jF.sum + HF.weight * oF.order,
                weight: jF.weight + HF.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: jF,
              barycenter: HF.sum / HF.weight,
              weight: HF.weight
            }
          }
        }))
      }(FF, JF);
      OF.forEach((jF => {
        if (FF.children(jF.v).length) {
          let {
            result: HF
          } = Fp(FF, jF.v, pF, ZF, yF);
          bF[jF.v] = HF, Object.hasOwn(HF, "barycenter") && function(FF, jF) {
            void 0 !== FF.barycenter ? (FF.barycenter = (FF.barycenter * FF.weight + jF.barycenter * jF.weight) / (FF.weight + jF.weight), FF.weight += jF.weight) : (FF.barycenter = jF.barycenter, FF.weight = jF.weight)
          }(jF, HF)
        }
      }));
      let YF = kj(OF, pF);
      ! function(FF, jF) {
        FF.forEach((FF => {
          FF.vs = FF.vs.flatMap((FF => jF[FF] ? jF[FF].vs : FF))
        }))
      }(YF, bF);
      let XF = {},
        QF = !1;
      for (let IF = 0; IF < YF.length; IF++)
        for (let jF = IF + 1; jF < YF.length; jF++)
          if (YF[IF] && YF[jF] && null != (vF = YF[IF]) && vF.barycenter && null != (WF = YF[jF]) && WF.barycenter && (null == (tF = YF[IF]) ? void 0 : tF.barycenter) === YF[jF].barycenter) {
            let pF = null != (zF = null == (KF = YF[IF]) ? void 0 : KF.vs[0]) ? zF : "",
              HF = null != (qF = null == (CF = YF[jF]) ? void 0 : CF.vs[0]) ? qF : "",
              oF = FF.node(pF),
              vF = FF.node(HF);
            if ("edge" === oF.dummy && "edge" === vF.dummy && (null == (gF = oF.edgeObj) ? void 0 : gF.v) === (null == (iF = vF.edgeObj) ? void 0 : iF.v) && (null == (lF = oF.edgeObj) ? void 0 : lF.w) === (null == (sF = vF.edgeObj) ? void 0 : sF.w)) {
              if (oF.edgeLabel.reversed) {
                XF[HF] = YF[IF], YF.splice(IF, 1), IF--;
                break
              }
              XF[pF] = YF[jF], YF.splice(jF, 1), jF--
            } else QF = !0
          } let mF = Pj(YF, XF, ZF, FF, yF);
      if (DF && hF) {
        mF.vs = [DF, mF.vs, hF].flat(1);
        let jF = FF.predecessors(DF);
        if (jF && jF.length) {
          let pF = FF.node(jF[0]),
            HF = FF.predecessors(hF),
            oF = FF.node(HF[0]);
          Object.hasOwn(mF, "barycenter") || (mF.barycenter = 0, mF.weight = 0), mF.barycenter = (mF.barycenter * mF.weight + pF.order + oF.order) / (mF.weight + 2), mF.weight += 2
        }
      }
      return Object.defineProperty(mF, "result", {
        value: mF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(mF, "usedBias", {
        value: QF,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), mF
    }

    function jp(FF, jF, pF, HF) {
      HF || (HF = FF.nodes());
      let oF = function(FF) {
          let jF;
          for (; FF.hasNode(jF = NF("_root")););
          return jF
        }(FF),
        vF = new BF({
          compound: !0
        }).setGraph({
          root: oF
        }).setDefaultNodeLabel((jF => FF.node(jF)));
      return HF.forEach((HF => {
        let WF = FF.node(HF),
          tF = FF.parent(HF);
        if (WF.rank === jF || WF.minRank <= jF && jF <= WF.maxRank) {
          vF.setNode(HF), vF.setParent(HF, tF || oF);
          let KF = FF[pF](HF);
          KF && KF.forEach((jF => {
            let pF = jF.v === HF ? jF.w : jF.v,
              oF = vF.edge(pF, HF),
              WF = void 0 !== oF ? oF.weight : 0;
            vF.setEdge(pF, HF, {
              weight: FF.edge(jF).weight + WF
            })
          })), Object.hasOwn(WF, "minRank") && vF.setNode(HF, {
            borderLeft: WF.borderLeft[jF],
            borderRight: WF.borderRight[jF]
          })
        }
      })), vF
    }

    function pp(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof jF.customOrder) return void jF.customOrder(FF, pp);
      let HF = uF(FF),
        oF = Hp(FF, Fj(1, HF + 1), "inEdges"),
        vF = Hp(FF, Fj(HF - 1, -1, -1), "outEdges"),
        WF = cj(FF, pF);
      if (vp(FF, WF), jF.disableOptimalOrderHeuristic) return;
      let tF, KF = Number.POSITIVE_INFINITY,
        zF = jF.constraints || [];
      for (let CF = 0, qF = 0; qF < 4; ++CF, ++qF) {
        op(CF % 2 ? oF : vF, CF % 4 >= 2, zF, pF), WF = GF(FF);
        let jF = uj(FF, WF);
        jF < KF ? (qF = 0, tF = Object.assign({}, WF), KF = jF) : jF === KF && (tF = structuredClone(WF))
      }
      vp(FF, tF)
    }

    function Hp(FF, jF, pF) {
      let HF = new Map,
        oF = (FF, jF) => {
          HF.has(FF) || HF.set(FF, []), HF.get(FF).push(jF)
        };
      for (let vF of FF.nodes()) {
        let jF = FF.node(vF);
        if ("number" == typeof jF.rank && oF(jF.rank, vF), "number" == typeof jF.minRank && "number" == typeof jF.maxRank)
          for (let FF = jF.minRank; FF <= jF.maxRank; FF++) FF !== jF.rank && oF(FF, vF)
      }
      return jF.map((function(jF) {
        return jp(FF, jF, pF, HF.get(jF) || [])
      }))
    }

    function op(FF, jF, pF, HF) {
      let oF = !0,
        vF = new BF;
      FF.forEach((function(FF) {
        pF.forEach((FF => vF.setEdge(FF.left, FF.right)));
        let WF = FF.graph().root,
          {
            result: tF,
            usedBias: KF
          } = Fp(FF, WF, vF, HF, oF);
        jF && KF && (oF = !oF), tF.vs.forEach(((jF, pF) => FF.node(jF).order = pF)),
          function(FF, jF, pF) {
            let HF, oF = {};
            pF.forEach((pF => {
              let vF, WF, tF = FF.parent(pF);
              for (; tF;) {
                if (vF = FF.parent(tF), vF ? (WF = oF[vF], oF[vF] = tF) : (WF = HF, HF = tF), WF && WF !== tF) return void jF.setEdge(WF, tF);
                tF = vF
              }
            }))
          }(FF, vF, tF.vs)
      }))
    }

    function vp(FF, jF) {
      Object.values(jF).forEach((jF => jF.forEach(((jF, pF) => FF.node(jF).order = pF))))
    }

    function Wp(FF, jF, pF) {
      if (jF > pF) {
        let FF = jF;
        jF = pF, pF = FF
      }
      let HF = FF[jF];
      HF || (FF[jF] = HF = {}), HF[pF] = !0
    }

    function tp(FF, jF, pF) {
      if (jF > pF) {
        let FF = jF;
        jF = pF, pF = FF
      }
      let HF = FF[jF];
      return void 0 !== HF && Object.hasOwn(HF, pF)
    }

    function Kp(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vF = {},
        WF = function(FF, jF, pF, HF) {
          let oF = new BF,
            vF = FF.graph(),
            WF = function(FF, jF, pF) {
              return (HF, oF, vF) => {
                let WF, tF = HF.node(oF),
                  KF = HF.node(vF),
                  zF = 0;
                if (zF += tF.width / 2, Object.hasOwn(tF, "labelpos")) switch (tF.labelpos.toLowerCase()) {
                  case "l":
                    WF = -tF.width / 2;
                    break;
                  case "r":
                    WF = tF.width / 2
                }
                if (WF && (zF += pF ? WF : -WF), WF = void 0, zF += (tF.dummy ? jF : FF) / 2, zF += (KF.dummy ? jF : FF) / 2, zF += KF.width / 2, Object.hasOwn(KF, "labelpos")) switch (KF.labelpos.toLowerCase()) {
                  case "l":
                    WF = KF.width / 2;
                    break;
                  case "r":
                    WF = -KF.width / 2
                }
                return WF && (zF += pF ? WF : -WF), zF
              }
            }(vF.nodesep, vF.edgesep, HF);
          return jF.forEach((jF => {
            let HF;
            jF.forEach((jF => {
              let vF = pF[jF];
              if (void 0 !== vF) {
                if (oF.setNode(vF), void 0 !== HF) {
                  let tF = pF[HF];
                  if (void 0 !== tF) {
                    let pF = oF.edge(tF, vF);
                    oF.setEdge(tF, vF, Math.max(WF(FF, jF, HF), pF || 0))
                  }
                }
                HF = jF
              }
            }))
          })), oF
        }(FF, jF, pF, oF),
        tF = oF ? "borderLeft" : "borderRight";

      function KF(FF, jF) {
        let pF = WF.nodes().slice(),
          HF = {},
          oF = pF.pop();
        for (; oF;) {
          if (HF[oF]) FF(oF);
          else {
            HF[oF] = !0, pF.push(oF);
            for (let FF of jF(oF)) pF.push(FF)
          }
          oF = pF.pop()
        }
      }
      return KF((function(FF) {
        let jF = WF.inEdges(FF);
        vF[FF] = jF ? jF.reduce(((FF, jF) => {
          var pF;
          let HF = null != (pF = vF[jF.v]) ? pF : 0,
            oF = WF.edge(jF);
          return Math.max(FF, HF + (void 0 !== oF ? oF : 0))
        }), 0) : 0
      }), (function(FF) {
        return WF.predecessors(FF) || []
      })), KF((function(jF) {
        let pF = WF.outEdges(jF),
          HF = Number.POSITIVE_INFINITY;
        pF && (HF = pF.reduce(((FF, jF) => {
          let pF = vF[jF.w],
            HF = WF.edge(jF);
          return Math.min(FF, (void 0 !== pF ? pF : 0) - (void 0 !== HF ? HF : 0))
        }), Number.POSITIVE_INFINITY));
        let oF = FF.node(jF);
        HF !== Number.POSITIVE_INFINITY && oF.borderType !== tF && (vF[jF] = Math.max(void 0 !== vF[jF] ? vF[jF] : 0, HF))
      }), (function(FF) {
        return WF.successors(FF) || []
      })), Object.keys(HF).forEach((FF => {
        var jF;
        let HF = pF[FF];
        void 0 !== HF && (vF[FF] = null != (jF = vF[HF]) ? jF : 0)
      })), vF
    }

    function zp(FF, jF) {
      let pF, HF = GF(FF),
        oF = Object.assign(function(FF, jF) {
          let pF = {};
          return jF.length && jF.reduce((function(jF, HF) {
            let oF = 0,
              vF = 0,
              WF = jF.length,
              tF = HF[HF.length - 1];
            return HF.forEach(((jF, KF) => {
              let zF = function(FF, jF) {
                  if (FF.node(jF).dummy) {
                    let pF = FF.predecessors(jF);
                    if (pF) return pF.find((jF => FF.node(jF).dummy))
                  }
                }(FF, jF),
                CF = zF ? FF.node(zF).order : WF;
              (zF || jF === tF) && (HF.slice(vF, KF + 1).forEach((jF => {
                let HF = FF.predecessors(jF);
                HF && HF.forEach((HF => {
                  let vF = FF.node(HF),
                    WF = vF.order;
                  (WF < oF || CF < WF) && (!vF.dummy || !FF.node(jF).dummy) && Wp(pF, HF, jF)
                }))
              })), vF = KF + 1, oF = CF)
            })), HF
          })), pF
        }(FF, HF), function(FF, jF) {
          let pF = {};

          function HF(jF, HF, oF, vF, WF) {
            Fj(HF, oF).forEach((HF => {
              let oF = jF[HF];
              if (void 0 !== oF && FF.node(oF).dummy) {
                let jF = FF.predecessors(oF);
                jF && jF.forEach((jF => {
                  if (void 0 === jF) return;
                  let HF = FF.node(jF);
                  HF.dummy && (HF.order < vF || HF.order > WF) && Wp(pF, jF, oF)
                }))
              }
            }))
          }
          return jF.length && jF.reduce((function(jF, pF) {
            let oF = -1,
              vF = -1,
              WF = 0;
            return pF.forEach(((tF, KF) => {
              if ("border" === FF.node(tF).dummy) {
                let jF = FF.predecessors(tF);
                if (jF && jF.length) {
                  let tF = jF[0];
                  if (void 0 === tF) return;
                  vF = FF.node(tF).order, HF(pF, WF, KF, oF, vF), WF = KF, oF = vF
                }
              }
              HF(pF, WF, pF.length, vF, jF.length)
            })), pF
          })), pF
        }(FF, HF)),
        vF = {};
      ["u", "d"].forEach((WF => {
        pF = "u" === WF ? HF : Object.values(HF).reverse(), ["l", "r"].forEach((HF => {
          "r" === HF && (pF = pF.map((FF => Object.values(FF).reverse())));
          let tF = function(FF, jF, pF, HF, oF) {
              let vF = {},
                WF = {},
                tF = {};
              return jF.forEach((FF => {
                FF.forEach(((FF, jF) => {
                  vF[FF] = FF, WF[FF] = FF, tF[FF] = jF
                }))
              })), jF.forEach((jF => {
                let KF = -1,
                  zF = -1,
                  CF = !1,
                  qF = jF,
                  gF = jF.findIndex((jF => (null == oF ? void 0 : oF.includes(jF)) || Cp(jF, FF, oF)));
                gF > 0 && (qF = [jF[gF], ...jF.slice(0, gF), ...jF.slice(gF + 1)], CF = !0), qF.forEach((jF => {
                  var qF;
                  let gF = HF(jF);
                  if (gF && gF.length) {
                    null != oF && oF.includes(jF) && (gF = gF.filter((jF => Cp(jF, FF, oF))));
                    let HF = gF.sort(((FF, jF) => {
                        let pF = tF[FF],
                          HF = tF[jF];
                        return (void 0 !== pF ? pF : 0) - (void 0 !== HF ? HF : 0)
                      })),
                      iF = (HF.length - 1) / 2;
                    for (let FF = Math.floor(iF), oF = Math.ceil(iF); FF <= oF; ++FF) {
                      let oF = HF[FF];
                      if (void 0 === oF) continue;
                      let gF = tF[oF];
                      if (void 0 !== gF && WF[jF] === jF && KF < gF && tF[oF] !== zF && !tp(pF, jF, oF)) {
                        let FF = vF[oF];
                        void 0 !== FF && (WF[oF] = jF, WF[jF] = vF[jF] = FF, KF = gF, CF && (KF = -1, zF = null != (qF = tF[oF]) ? qF : -1, CF = !1))
                      }
                    }
                  }
                }))
              })), {
                root: vF,
                align: WF
              }
            }(FF, pF, oF, (jF => ("u" === WF ? FF.predecessors(jF) : FF.successors(jF)) || []), jF),
            KF = Kp(FF, pF, tF.root, tF.align, "r" === HF);
          "r" === HF && (KF = pj(KF, (FF => -FF))), vF[WF + HF] = KF
        }))
      }));
      let WF = function(FF, jF) {
        return Object.values(jF).reduce(((jF, pF) => {
          let HF = Number.NEGATIVE_INFINITY,
            oF = Number.POSITIVE_INFINITY;
          Object.entries(pF).forEach((jF => {
            let [pF, vF] = jF, WF = function(FF, jF) {
              return FF.node(jF).width
            }(FF, pF) / 2;
            HF = Math.max(vF + WF, HF), oF = Math.min(vF - WF, oF)
          }));
          let vF = HF - oF;
          return vF < jF[0] && (jF = [vF, pF]), jF
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(FF, vF);
      return function(FF, jF) {
          let pF = Object.values(jF),
            HF = cF(Math.min, pF),
            oF = cF(Math.max, pF);
          ["u", "d"].forEach((pF => {
            ["l", "r"].forEach((vF => {
              let WF = pF + vF,
                tF = FF[WF];
              if (!tF || tF === jF) return;
              let KF = Object.values(tF),
                zF = HF - cF(Math.min, KF);
              "l" !== vF && (zF = oF - cF(Math.max, KF)), zF && (FF[WF] = pj(tF, (FF => FF + zF)))
            }))
          }))
        }(vF, WF),
        function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            pF = FF.ul;
          return pF ? pj(pF, ((pF, HF) => {
            var oF, vF;
            if (jF) {
              let pF = jF.toLowerCase(),
                oF = FF[pF];
              if (oF && void 0 !== oF[HF]) return oF[HF]
            }
            let WF = Object.values(FF).map((FF => {
              let jF = FF[HF];
              return void 0 !== jF ? jF : 0
            })).sort(((FF, jF) => FF - jF));
            return ((null != (oF = WF[1]) ? oF : 0) + (null != (vF = WF[2]) ? vF : 0)) / 2
          })) : {}
        }(vF, FF.graph().align)
    }

    function Cp(FF, jF, pF) {
      var HF;
      if (!pF) return !1;
      let oF = null == (HF = jF.node(FF)) ? void 0 : HF.edgeObj;
      if (!oF || jF.node(FF).edgeLabel.reversed) return !1;
      let vF = pF.indexOf(null == oF ? void 0 : oF.v),
        WF = pF.indexOf(null == oF ? void 0 : oF.w);
      return -1 !== vF && -1 !== WF && vF === (WF + 1) % pF.length || vF === (WF - 1) % pF.length
    }

    function qp(FF, jF) {
      (function(FF) {
        let jF = GF(FF),
          pF = FF.graph(),
          HF = pF.ranksep,
          oF = pF.rankalign,
          vF = 0;
        jF.forEach((jF => {
          let pF = jF.reduce(((jF, pF) => {
            var HF;
            let oF = null != (HF = FF.node(pF).height) ? HF : 0;
            return jF > oF ? jF : oF
          }), 0);
          jF.forEach((jF => {
            let HF = FF.node(jF);
            HF.y = "top" === oF ? vF + HF.height / 2 : "bottom" === oF ? vF + pF - HF.height / 2 : vF + pF / 2
          })), vF += pF + HF
        }))
      })(FF = UF(FF)), Object.entries(zp(FF, jF)).forEach((jF => {
        let [pF, HF] = jF;
        return FF.node(pF).x = HF
      }))
    }
    var gp = new WeakMap;

    function ip(FF) {
      return sp(FF, kF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), FF
    }

    function lp(FF, jF, pF) {
      let HF = jF;
      for (; void 0 !== HF;) {
        let jF = FF.parent(HF);
        if (jF === pF) return HF;
        HF = jF
      }
    }

    function sp(FF, jF, pF) {
      var HF;
      let oF = FF.nodes().filter((jF => FF.children(jF).length)),
        vF = {};
      oF.forEach((HF => {
        let oF = FF.node(HF);
        if (oF && oF.rankdir) {
          let WF = new BF({
            multigraph: !0,
            compound: !0
          });
          WF.setGraph({
            rankdir: oF.rankdir
          });
          let tF = FF.children(HF);
          tF.forEach((jF => {
            let pF = {
              ...FF.node(jF)
            };
            WF.setNode(jF, pF);
            let oF = FF.parent(jF);
            oF && oF !== HF && tF.includes(oF) && WF.setParent(jF, oF)
          }));
          let KF = new Set;
          FF.edges().forEach((jF => {
            let pF = lp(FF, jF.v, HF),
              oF = lp(FF, jF.w, HF);
            if (pF && oF && pF !== oF) {
              let HF = `${pF}\0${oF}`;
              KF.has(HF) || (KF.add(HF), WF.setEdge(pF, oF, {
                ...FF.edge(jF)
              }))
            }
          })), sp(WF, jF, pF);
          let zF = Qp(WF);
          Zp(zF, jF, pF, null), yp(WF, zF);
          let CF = 1 / 0,
            qF = 1 / 0,
            gF = -1 / 0,
            iF = -1 / 0;
          WF.nodes().forEach((FF => {
            if (FF === HF) return;
            let jF = WF.node(FF);
            jF && "number" == typeof jF.x && "number" == typeof jF.y && "number" == typeof jF.width && "number" == typeof jF.height && (CF = Math.min(CF, jF.x - jF.width / 2), gF = Math.max(gF, jF.x + jF.width / 2), qF = Math.min(qF, jF.y - jF.height / 2), iF = Math.max(iF, jF.y + jF.height / 2))
          })), (!isFinite(CF) || !isFinite(qF) || !isFinite(gF) || !isFinite(iF)) && (CF = qF = 0, gF = iF = 0);
          let lF = gF - CF,
            sF = iF - qF;
          vF[HF] = {
            minX: CF,
            lj: qF,
            maxX: gF,
            sj: iF,
            width: lF,
            height: sF,
            offsetX: CF,
            offsetY: qF
          }, oF._dagreClusterSubgraph = WF
        }
      }));
      let WF = [],
        tF = new Map;
      oF.forEach((jF => {
        let pF = FF.node(jF);
        pF && pF.rankdir && vF[jF] && tF.set(jF, (FF.children(jF) || []).filter((FF => FF !== jF)))
      }));
      let KF = new Set([...tF.values()].flat()),
        zF = new Map;
      tF.forEach(((jF, pF) => {
        KF.has(pF) || zF.set(pF, (jF => {
          let pF = [],
            HF = (FF.children(jF) || []).filter((FF => FF !== jF));
          for (; HF.length > 0;) {
            let jF = HF.shift();
            pF.push(jF), (FF.children(jF) || []).filter((FF => FF !== jF)).forEach((FF => HF.push(FF)))
          }
          return pF
        })(pF))
      }));
      let CF = new Set([...zF.values()].flat()),
        qF = FF => {
          for (let [jF, pF] of zF)
            if (pF.includes(FF)) return jF;
          return FF
        },
        gF = [];
      FF.edges().forEach((jF => {
        (CF.has(jF.v) || CF.has(jF.w)) && gF.push({
          edge: jF,
          label: FF.edge(jF)
        })
      }));
      let iF = new Map;
      CF.forEach((jF => {
        let pF = FF.parent(jF);
        iF.set(jF, "string" == typeof pF ? pF : void 0)
      })), zF.forEach(((jF, pF) => {
        let HF = FF.node(pF),
          oF = [];
        jF.forEach((jF => {
          let pF = FF.node(jF);
          pF && (oF.push({
            id: jF,
            node: pF,
            parent: iF.get(jF)
          }), FF.removeNode(jF))
        }));
        let tF = gF.filter((FF => {
            let {
              edge: pF
            } = FF;
            return jF.includes(pF.v) || jF.includes(pF.w)
          })),
          KF = vF[pF];
        HF && (WF.push({
          clusterId: pF,
          subgraph: HF._dagreClusterSubgraph,
          bounds: KF,
          children: jF,
          removedNodes: oF,
          removedEdges: tF
        }), HF.width = KF.width, HF.height = KF.height)
      }));
      let lF = new Set;
      gF.forEach((jF => {
        let {
          edge: pF,
          label: HF
        } = jF, oF = qF(pF.v), vF = qF(pF.w);
        if (oF !== vF && FF.hasNode(oF) && FF.hasNode(vF)) {
          let jF = `${oF}\0${vF}`;
          lF.has(jF) || (lF.add(jF), FF.setEdge(oF, vF, {
            ...HF,
            width: 0,
            height: 0
          }))
        }
      }));
      let sF = Qp(FF),
        ZF = Zp(sF, jF, pF, null != (HF = gp.get(FF)) ? HF : null);
      gp.set(FF, ZF), yp(FF, sF), lF.forEach((jF => {
        let pF = jF.indexOf("\0"),
          HF = jF.slice(0, pF),
          oF = jF.slice(pF + 1);
        FF.hasEdge(HF, oF) && FF.removeEdge(HF, oF)
      })), WF.forEach((jF => {
        let {
          clusterId: pF,
          subgraph: HF,
          bounds: oF,
          removedNodes: vF,
          removedEdges: WF
        } = jF;
        var tF, KF;
        let zF = FF.node(pF),
          CF = null != (tF = null == zF ? void 0 : zF.x) ? tF : 0,
          qF = null != (KF = null == zF ? void 0 : zF.y) ? KF : 0,
          gF = (oF.minX + oF.maxX) / 2,
          iF = (oF.lj + oF.sj) / 2;
        vF.forEach((jF => {
          let {
            id: pF,
            node: HF,
            parent: oF
          } = jF;
          FF.setNode(pF, HF), void 0 !== oF && FF.setParent(pF, oF)
        })), WF.forEach((jF => {
          let {
            edge: pF,
            label: HF
          } = jF;
          FF.setEdge(pF, HF)
        })), HF.nodes().forEach((jF => {
          if (jF === pF) return;
          let oF = HF.node(jF),
            vF = FF.node(jF);
          vF && oF && "number" == typeof oF.x && "number" == typeof oF.y && (vF.x = CF + (oF.x - gF), vF.y = qF + (oF.y - iF))
        })), delete zF._dagreClusterSubgraph
      })), oF.forEach((jF => {
        var pF, HF;
        let oF = FF.node(jF),
          WF = vF[jF];
        if (oF && oF.rankdir && oF._dagreClusterSubgraph && WF) {
          let vF = oF._dagreClusterSubgraph,
            tF = null != (pF = oF.x) ? pF : 0,
            KF = null != (HF = oF.y) ? HF : 0,
            zF = (WF.minX + WF.maxX) / 2,
            CF = (WF.lj + WF.sj) / 2;
          vF.nodes().forEach((pF => {
            if (pF === jF) return;
            let HF = vF.node(pF),
              oF = FF.node(pF);
            if (oF && HF && "number" == typeof HF.x && "number" == typeof HF.y) {
              let FF = HF.x - zF,
                jF = HF.y - CF;
              oF.x = tF + FF, oF.y = KF + jF
            }
          })), delete oF._dagreClusterSubgraph
        }
      }))
    }

    function Zp(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var oF, vF;
      let WF = !1 !== (null == pF ? void 0 : pF.useDynamic),
        tF = WF && null != (oF = null == HF ? void 0 : HF.graph) ? oF : null,
        KF = WF && null != (vF = null == HF ? void 0 : HF.rawNodes) ? vF : null;
      jF("    makeSpaceForEdgeLabels", (() => function(FF) {
        let jF = FF.graph();
        jF.ranksep /= 2, FF.edges().forEach((pF => {
          var HF;
          let oF = FF.edge(pF);
          oF.minlen *= 2, "c" !== (null != (HF = oF.labelpos) ? HF : "r").toLowerCase() && ("TB" === jF.rankdir || "BT" === jF.rankdir ? oF.width += oF.labeloffset : oF.height += oF.labeloffset)
        }))
      }(FF))), jF("    removeSelfEdges", (() => function(FF) {
        FF.edges().forEach((jF => {
          if (jF.v === jF.w) {
            let pF = FF.node(jF.v);
            pF.selfEdges || (pF.selfEdges = []), pF.selfEdges.push({
              e: jF,
              label: FF.edge(jF)
            }), FF.removeEdge(jF)
          }
        }))
      }(FF))), jF("    acyclic", (() => ij(FF, tF))), jF("    nestingGraph.run", (() => dj(FF))), jF("    rank", (() => fj(UF(FF)))), jF("    injectEdgeLabelProxies", (() => function(FF) {
        FF.edges().forEach((jF => {
          let pF = FF.edge(jF);
          if (pF.width && pF.height) {
            let pF = FF.node(jF.v),
              HF = {
                rank: (FF.node(jF.w).rank - pF.rank) / 2 + pF.rank,
                e: jF
              };
            AF(FF, "edge-proxy", HF, "_ep")
          }
        }))
      }(FF))), jF("    removeEmptyRanks", (() => function(FF) {
        let jF = FF.nodes().map((jF => FF.node(jF).rank)).filter((FF => void 0 !== FF)),
          pF = cF(Math.min, jF),
          HF = [];
        FF.nodes().forEach((jF => {
          let oF = FF.node(jF).rank - pF;
          HF[oF] || (HF[oF] = []), HF[oF].push(jF)
        }));
        let oF = 0,
          vF = FF.graph().nodeRankFactor;
        Array.from(HF).forEach(((jF, pF) => {
          void 0 === jF && pF % vF !== 0 ? --oF : void 0 !== jF && oF && jF.forEach((jF => FF.node(jF).rank += oF))
        }))
      }(FF))), jF("    nestingGraph.cleanup", (() => function(FF) {
        let jF = FF.graph();
        FF.removeNode(jF.nestingRoot), delete jF.nestingRoot, FF.edges().forEach((jF => {
          FF.edge(jF).nestingEdge && FF.removeEdge(jF)
        }))
      }(FF))), jF("    normalizeRanks", (() => function(FF) {
        let jF = FF.nodes().map((jF => {
            let pF = FF.node(jF).rank;
            return void 0 === pF ? Number.MAX_VALUE : pF
          })),
          pF = cF(Math.min, jF);
        FF.nodes().forEach((jF => {
          let HF = FF.node(jF);
          Object.hasOwn(HF, "rank") && (HF.rank -= pF)
        }))
      }(FF))), jF("    assignRankMinMax", (() => function(FF) {
        let jF = 0;
        FF.nodes().forEach((pF => {
          let HF = FF.node(pF);
          HF.borderTop && (HF.minRank = FF.node(HF.borderTop).rank, HF.maxRank = FF.node(HF.borderBottom).rank, jF = Math.max(jF, HF.maxRank))
        })), FF.graph().maxRank = jF
      }(FF))), jF("    removeEdgeLabelProxies", (() => function(FF) {
        FF.nodes().forEach((jF => {
          let pF = FF.node(jF);
          if ("edge-proxy" === pF.dummy) {
            let HF = pF;
            FF.edge(HF.e).labelRank = pF.rank, FF.removeNode(jF)
          }
        }))
      }(FF))), jF("    normalize.run", (() => lj(FF))), jF("    parentDummyChains", (() => Ej(FF))), jF("    addBorderSegments", (() => Bj(FF))), jF("    order", (() => pp(FF, pF, KF))), jF("    insertSelfEdges", (() => function(FF) {
        GF(FF).forEach((jF => {
          let pF = 0;
          jF.forEach(((jF, HF) => {
            let oF = FF.node(jF);
            "number" != typeof oF.rank && (oF.rank = 0), oF.order = HF + pF, (oF.selfEdges || []).forEach((jF => {
              AF(FF, "selfedge", {
                width: jF.label.width,
                height: jF.label.height,
                rank: oF.rank,
                order: HF + ++pF,
                e: jF.e,
                edgeLabel: jF.label
              }, "_se"), (!Array.isArray(jF.label.points) || 7 !== jF.label.points.length) && (jF.label.points = [{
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
            })), delete oF.selfEdges
          }))
        }))
      }(FF))), jF("    adjustCoordinateSystem", (() => function(FF) {
        var jF;
        let pF = null == (jF = FF.graph().rankdir) ? void 0 : jF.toLowerCase();
        ("lr" === pF || "rl" === pF) && ej(FF)
      }(FF))), jF("    position", (() => qp(FF, pF.corePath))), jF("    positionSelfEdges", (() => function(FF) {
        FF.nodes().forEach((jF => {
          let pF = FF.node(jF),
            HF = FF => "number" == typeof FF && isFinite(FF);
          if ("selfedge" === pF.dummy) {
            let oF = pF,
              vF = FF.node(oF.e.v),
              WF = HF(null == vF ? void 0 : vF.x) ? vF.x : 0,
              tF = HF(null == vF ? void 0 : vF.y) ? vF.y : 0,
              KF = HF(null == vF ? void 0 : vF.width) ? vF.width : 0,
              zF = HF(null == vF ? void 0 : vF.height) ? vF.height : 0,
              CF = HF(pF.x) ? pF.x : WF,
              qF = HF(pF.y) ? pF.y : tF,
              gF = KF / 2,
              iF = zF / 2;
            oF.edgeLabel.points = [{
              x: CF + gF,
              y: qF - iF
            }, {
              x: CF + gF,
              y: qF - iF
            }, {
              x: CF,
              y: qF
            }, {
              x: CF - gF,
              y: qF + iF
            }, {
              x: CF - gF,
              y: qF + iF
            }, {
              x: CF,
              y: qF
            }, {
              x: CF,
              y: qF
            }], oF.edgeLabel.x = CF, oF.edgeLabel.y = qF, FF.setEdge(oF.e, oF.edgeLabel), FF.removeNode(jF)
          } else pF && Array.isArray(pF.selfEdges) && pF.selfEdges.forEach((FF => {
            if (!Array.isArray(FF.label.points) || 7 !== FF.label.points.length) {
              let jF = HF(pF.x) ? pF.x : 0,
                oF = HF(pF.y) ? pF.y : 0,
                vF = (HF(pF.width) ? pF.width : 0) / 2,
                WF = (HF(pF.height) ? pF.height : 0) / 2;
              FF.label.points = [{
                x: jF + vF,
                y: oF - WF
              }, {
                x: jF + vF,
                y: oF - WF
              }, {
                x: jF,
                y: oF
              }, {
                x: jF - vF,
                y: oF + WF
              }, {
                x: jF - vF,
                y: oF + WF
              }, {
                x: jF,
                y: oF
              }, {
                x: jF,
                y: oF
              }]
            }
          }))
        }))
      }(FF)));
      let zF = JSON.parse(JSON.stringify(FF._nodes));
      return jF("    removeBorderNodes", (() => function(FF) {
        FF.nodes().forEach((jF => {
          if (FF.children(jF).length) {
            let pF = FF.node(jF),
              HF = FF.node(pF.borderTop),
              oF = FF.node(pF.borderBottom),
              vF = FF.node(pF.borderLeft[pF.borderLeft.length - 1]),
              WF = FF.node(pF.borderRight[pF.borderRight.length - 1]);
            pF.width = Math.abs(WF.x - vF.x), pF.height = Math.abs(oF.y - HF.y), pF.x = vF.x + pF.width / 2, pF.y = HF.y + pF.height / 2
          }
        })), FF.nodes().forEach((jF => {
          "border" === FF.node(jF).dummy && FF.removeNode(jF)
        }))
      }(FF))), jF("    normalize.undo", (() => function(FF) {
        FF.graph().dummyChains.forEach((jF => {
          let pF, HF = FF.node(jF),
            oF = HF.edgeLabel;
          for (FF.setEdge(HF.edgeObj, oF); HF.dummy;) pF = FF.successors(jF)[0], FF.removeNode(jF), oF.points.push({
            x: HF.x,
            y: HF.y
          }), "edge-label" === HF.dummy && (oF.x = HF.x, oF.y = HF.y, oF.width = HF.width, oF.height = HF.height), jF = pF, HF = FF.node(jF)
        }))
      }(FF))), jF("    fixupEdgeLabelCoords", (() => function(FF) {
        FF.edges().forEach((jF => {
          let pF = FF.edge(jF);
          if (Object.hasOwn(pF, "x")) switch (("l" === pF.labelpos || "r" === pF.labelpos) && (pF.width -= pF.labeloffset), pF.labelpos) {
            case "l":
              pF.x -= pF.width / 2 + pF.labeloffset;
              break;
            case "r":
              pF.x += pF.width / 2 + pF.labeloffset
          }
        }))
      }(FF))), jF("    undoCoordinateSystem", (() => Uj(FF))), jF("    translateGraph", (() => function(FF) {
        let jF = Number.POSITIVE_INFINITY,
          pF = 0,
          HF = Number.POSITIVE_INFINITY,
          oF = 0,
          vF = FF.graph(),
          WF = vF.marginx || 0,
          tF = vF.marginy || 0;

        function KF(FF) {
          let vF = FF.x,
            WF = FF.y,
            tF = FF.width,
            KF = FF.height;
          jF = Math.min(jF, vF - tF / 2), pF = Math.max(pF, vF + tF / 2), HF = Math.min(HF, WF - KF / 2), oF = Math.max(oF, WF + KF / 2)
        }
        FF.nodes().forEach((jF => KF(FF.node(jF)))), FF.edges().forEach((jF => {
          let pF = FF.edge(jF);
          Object.hasOwn(pF, "x") && KF(pF)
        })), jF -= WF, HF -= tF, FF.nodes().forEach((pF => {
          let oF = FF.node(pF);
          oF.x -= jF, oF.y -= HF
        })), FF.edges().forEach((pF => {
          let oF = FF.edge(pF);
          oF.points.forEach((FF => {
            FF.x -= jF, FF.y -= HF
          })), Object.hasOwn(oF, "x") && (oF.x -= jF), Object.hasOwn(oF, "y") && (oF.y -= HF)
        })), vF.width = pF - jF + WF, vF.height = oF - HF + tF
      }(FF))), jF("    assignNodeIntersects", (() => function(FF) {
        FF.edges().forEach((jF => {
          if (jF.v === jF.w) return;
          let pF, HF, oF = FF.edge(jF),
            vF = FF.node(jF.v),
            WF = FF.node(jF.w);
          oF.points ? (pF = oF.points[0], HF = oF.points[oF.points.length - 1]) : (oF.points = [], pF = WF, HF = vF), oF.points.unshift(eF(vF, pF)), oF.points.push(eF(WF, HF))
        }))
      }(FF))), jF("    reversePoints", (() => function(FF) {
        FF.edges().forEach((jF => {
          let pF = FF.edge(jF);
          pF.reversed && pF.points.reverse()
        }))
      }(FF))), jF("    acyclic.undo", (() => function(FF) {
        FF.edges().forEach((jF => {
          let pF = FF.edge(jF);
          if (pF.reversed) {
            FF.removeEdge(jF);
            let HF = pF.forwardName;
            delete pF.reversed, delete pF.forwardName, FF.setEdge(jF.w, jF.v, pF, HF)
          }
        }))
      }(FF))), {
        graph: FF,
        rawNodes: zF
      }
    }

    function yp(FF, jF) {
      FF.nodes().forEach((pF => {
        let HF = FF.node(pF),
          oF = jF.node(pF);
        HF && (HF.x = oF.x, HF.y = oF.y, HF.order = oF.order, HF.rank = oF.rank, jF.children(pF).length && (HF.width = oF.width, HF.height = oF.height))
      })), FF.edges().forEach((pF => {
        let HF = FF.edge(pF),
          oF = jF.edge(pF);
        HF.points = oF.points, Object.hasOwn(oF, "x") && (HF.x = oF.x, HF.y = oF.y)
      })), FF.graph().width = jF.graph().width, FF.graph().height = jF.graph().height
    }
    var Jp = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Rp = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Dp = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      hp = ["width", "height", "rank"],
      bp = {
        width: 0,
        height: 0
      },
      Op = ["minlen", "weight", "width", "height", "labeloffset"],
      Yp = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Xp = ["labelpos"];

    function Qp(FF) {
      let jF = new BF({
          multigraph: !0,
          compound: !0
        }),
        pF = Ip(FF.graph());
      return jF.setGraph(Object.assign({}, Rp, mp(pF, Jp), jj(pF, Dp))), FF.nodes().forEach((pF => {
        let HF = mp(Ip(FF.node(pF)), hp);
        Object.keys(bp).forEach((FF => {
          void 0 === HF[FF] && (HF[FF] = bp[FF])
        })), jF.setNode(pF, HF);
        let oF = FF.parent(pF);
        void 0 !== oF && jF.setParent(pF, oF)
      })), FF.edges().forEach((pF => {
        let HF = Ip(FF.edge(pF));
        jF.setEdge(pF, Object.assign({}, Yp, mp(HF, Op), jj(HF, Xp)))
      })), jF
    }

    function mp(FF, jF) {
      return pj(jj(FF, jF), Number)
    }

    function Ip(FF) {
      let jF = {};
      return FF && Object.entries(FF).forEach((FF => {
        let [pF, HF] = FF;
        "string" == typeof pF && (pF = pF.toLowerCase()), jF[pF] = HF
      })), jF
    }

    function Mp(FF) {
      let jF = GF(FF),
        pF = new BF({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return FF.nodes().forEach((jF => {
        pF.setNode(jF, {
          label: jF
        }), pF.setParent(jF, "layer" + FF.node(jF).rank)
      })), FF.edges().forEach((FF => pF.setEdge(FF.v, FF.w, {}, FF.name))), jF.forEach(((FF, jF) => {
        let HF = "layer" + jF;
        pF.setNode(HF, {
          rank: "same"
        }), FF.reduce(((FF, jF) => (pF.setEdge(FF, jF, {
          style: "invis"
        }), jF)))
      })), pF
    }
    var Tp = {
        time: rF,
        notime: kF
      },
      Lp = {
        graphlib: vF,
        version: vj,
        layout: ip,
        debug: Mp,
        util: {
          time: rF,
          notime: kF
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);