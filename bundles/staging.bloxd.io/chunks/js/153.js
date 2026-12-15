/*! For license information please see bgtm8b.153.73eb4cad.chunk.js.LICENSE.txt */
export const id = 153;
export const ids = [153];
export const modules = {
  8926: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Graph: () => NO,
      debug: () => mE,
      default: () => sE,
      graphlib: () => zO,
      layout: () => tE,
      util: () => jE,
      version: () => zy
    });
    var kO = Object.defineProperty,
      LO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? kO(OO, yO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: EO
      }) : OO[yO] = EO)(OO, "symbol" != typeof yO ? yO + "" : yO, EO),
      zO = {};
    ((OO, yO) => {
      for (var EO in yO) kO(OO, EO, {
        get: yO[EO],
        enumerable: !0
      })
    })(zO, {
      Graph: () => NO,
      alg: () => DO
    });
    var nO = Object.defineProperty,
      dO = (OO, yO) => {
        for (var EO in yO) nO(OO, EO, {
          get: yO[EO],
          enumerable: !0
        })
      },
      BO = class {
        constructor(OO) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, OO && (this._isDirected = !("directed" in OO) || OO.directed, this._isMultigraph = "multigraph" in OO && OO.multigraph, this._isCompound = "compound" in OO && OO.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(OO) {
          return this._label = OO, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(OO) {
          return this._defaultNodeLabelFn = "function" != typeof OO ? () => OO : OO, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((OO => 0 === Object.keys(this._in[OO]).length))
        }
        sinks() {
          return this.nodes().filter((OO => 0 === Object.keys(this._out[OO]).length))
        }
        setNodes(OO, yO) {
          return OO.forEach((OO => {
            void 0 !== yO ? this.setNode(OO, yO) : this.setNode(OO)
          })), this
        }
        setNode(OO, yO) {
          return OO in this._nodes ? (arguments.length > 1 && (this._nodes[OO] = yO), this) : (this._nodes[OO] = arguments.length > 1 ? yO : this._defaultNodeLabelFn(OO), this._isCompound && (this._parent[OO] = "\0", this._children[OO] = {}, this._children["\0"][OO] = !0), this._in[OO] = {}, this._preds[OO] = {}, this._out[OO] = {}, this._sucs[OO] = {}, ++this._nodeCount, this)
        }
        node(OO) {
          return this._nodes[OO]
        }
        hasNode(OO) {
          return OO in this._nodes
        }
        removeNode(OO) {
          if (OO in this._nodes) {
            let yO = OO => this.removeEdge(this._edgeObjs[OO]);
            delete this._nodes[OO], this._isCompound && (this._removeFromParentsChildList(OO), delete this._parent[OO], this.children(OO).forEach((OO => {
              this.setParent(OO)
            })), delete this._children[OO]), Object.keys(this._in[OO]).forEach(yO), delete this._in[OO], delete this._preds[OO], Object.keys(this._out[OO]).forEach(yO), delete this._out[OO], delete this._sucs[OO], --this._nodeCount
          }
          return this
        }
        setParent(OO, yO) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === yO) yO = "\0";
          else {
            for (let EO = yO += ""; void 0 !== EO; EO = this.parent(EO))
              if (EO === OO) throw new Error("Setting " + yO + " as parent of " + OO + " would create a cycle");
            this.setNode(yO)
          }
          return this.setNode(OO), this._removeFromParentsChildList(OO), this._parent[OO] = yO, this._children[yO][OO] = !0, this
        }
        parent(OO) {
          if (this._isCompound) {
            let yO = this._parent[OO];
            if ("\0" !== yO) return yO
          }
        }
        children() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let yO = this._children[OO];
            if (yO) return Object.keys(yO)
          } else {
            if ("\0" === OO) return this.nodes();
            if (this.hasNode(OO)) return []
          }
          return []
        }
        predecessors(OO) {
          let yO = this._preds[OO];
          if (yO) return Object.keys(yO)
        }
        successors(OO) {
          let yO = this._sucs[OO];
          if (yO) return Object.keys(yO)
        }
        neighbors(OO) {
          let yO = this.predecessors(OO);
          if (yO) {
            let EO = new Set(yO),
              kO = this.successors(OO);
            if (kO)
              for (let OO of kO) EO.add(OO);
            return Array.from(EO.values())
          }
        }
        isLeaf(OO) {
          var yO;
          let EO;
          return EO = this.isDirected() ? this.successors(OO) : this.neighbors(OO), 0 === (null != (yO = null == EO ? void 0 : EO.length) ? yO : 0)
        }
        filterNodes(OO) {
          let yO = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          yO.setGraph(this.graph()), Object.entries(this._nodes).forEach((EO => {
            let [kO, LO] = EO;
            OO(kO) && yO.setNode(kO, LO)
          })), Object.values(this._edgeObjs).forEach((OO => {
            yO.hasNode(OO.v) && yO.hasNode(OO.w) && yO.setEdge(OO, this.edge(OO))
          }));
          let EO = {},
            kO = OO => {
              let LO = this.parent(OO);
              return !LO || yO.hasNode(LO) ? (EO[OO] = LO, LO) : LO in EO ? EO[LO] : kO(LO)
            };
          return this._isCompound && yO.nodes().forEach((OO => yO.setParent(OO, kO(OO)))), yO
        }
        setDefaultEdgeLabel(OO) {
          return this._defaultEdgeLabelFn = "function" != typeof OO ? () => OO : OO, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(OO, yO) {
          return OO.reduce(((OO, EO) => (void 0 !== yO ? this.setEdge(OO, EO, yO) : this.setEdge(OO, EO), EO))), this
        }
        setEdge(OO, yO, EO, kO) {
          let LO, zO, nO, dO, BO = !1;
          "object" == typeof OO && null !== OO && "v" in OO ? (LO = OO.v, zO = OO.w, nO = OO.name, 2 === arguments.length && (dO = yO, BO = !0)) : (LO = OO, zO = yO, nO = kO, arguments.length > 2 && (dO = EO, BO = !0)), LO = "" + LO, zO = "" + zO, void 0 !== nO && (nO = "" + nO);
          let QO = hO(this._isDirected, LO, zO, nO);
          if (QO in this._edgeLabels) return BO && (this._edgeLabels[QO] = dO), this;
          if (void 0 !== nO && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(LO), this.setNode(zO), this._edgeLabels[QO] = BO ? dO : this._defaultEdgeLabelFn(LO, zO, nO);
          let VO = function(OO, yO, EO, kO) {
            let LO = "" + yO,
              zO = "" + EO;
            if (!OO && LO > zO) {
              let OO = LO;
              LO = zO, zO = OO
            }
            let nO = {
              v: LO,
              w: zO
            };
            return kO && (nO.name = kO), nO
          }(this._isDirected, LO, zO, nO);
          return LO = VO.v, zO = VO.w, Object.freeze(VO), this._edgeObjs[QO] = VO, HO(this._preds[zO], LO), HO(this._sucs[LO], zO), this._in[zO][QO] = VO, this._out[LO][QO] = VO, this._edgeCount++, this
        }
        edge(OO, yO, EO) {
          let kO = 1 === arguments.length ? VO(this._isDirected, OO) : hO(this._isDirected, OO, yO, EO);
          return this._edgeLabels[kO]
        }
        edgeAsObj(OO, yO, EO) {
          let kO = 1 === arguments.length ? this.edge(OO) : this.edge(OO, yO, EO);
          return "object" != typeof kO || null === kO ? {
            label: kO
          } : kO
        }
        hasEdge(OO, yO, EO) {
          return (1 === arguments.length ? VO(this._isDirected, OO) : hO(this._isDirected, OO, yO, EO)) in this._edgeLabels
        }
        removeEdge(OO, yO, EO) {
          let kO = 1 === arguments.length ? VO(this._isDirected, OO) : hO(this._isDirected, OO, yO, EO),
            LO = this._edgeObjs[kO];
          if (LO) {
            let OO = LO.v,
              yO = LO.w;
            delete this._edgeLabels[kO], delete this._edgeObjs[kO], QO(this._preds[yO], OO), QO(this._sucs[OO], yO), delete this._in[yO][kO], delete this._out[OO][kO], this._edgeCount--
          }
          return this
        }
        inEdges(OO, yO) {
          return this.isDirected() ? this.filterEdges(this._in[OO], OO, yO) : this.nodeEdges(OO, yO)
        }
        outEdges(OO, yO) {
          return this.isDirected() ? this.filterEdges(this._out[OO], OO, yO) : this.nodeEdges(OO, yO)
        }
        nodeEdges(OO, yO) {
          if (OO in this._nodes) return this.filterEdges({
            ...this._in[OO],
            ...this._out[OO]
          }, OO, yO)
        }
        _removeFromParentsChildList(OO) {
          delete this._children[this._parent[OO]][OO]
        }
        filterEdges(OO, yO, EO) {
          if (!OO) return;
          let kO = Object.values(OO);
          return EO ? kO.filter((OO => OO.v === yO && OO.w === EO || OO.v === EO && OO.w === yO)) : kO
        }
      };

    function HO(OO, yO) {
      OO[yO] ? OO[yO]++ : OO[yO] = 1
    }

    function QO(OO, yO) {
      void 0 !== OO[yO] && !--OO[yO] && delete OO[yO]
    }

    function hO(OO, yO, EO, kO) {
      let LO = "" + yO,
        zO = "" + EO;
      if (!OO && LO > zO) {
        let OO = LO;
        LO = zO, zO = OO
      }
      return LO + "\x01" + zO + "\x01" + (void 0 === kO ? "\0" : kO)
    }

    function VO(OO, yO) {
      return hO(OO, yO.v, yO.w, yO.name)
    }

    function tO(OO) {
      let yO = {
          options: {
            directed: OO.isDirected(),
            multigraph: OO.isMultigraph(),
            compound: OO.isCompound()
          },
          nodes: gO(OO),
          edges: wO(OO)
        },
        EO = OO.graph();
      return void 0 !== EO && (yO.value = structuredClone(EO)), yO
    }

    function gO(OO) {
      return OO.nodes().map((yO => {
        let EO = OO.node(yO),
          kO = OO.parent(yO),
          LO = {
            v: yO
          };
        return void 0 !== EO && (LO.value = EO), void 0 !== kO && (LO.parent = kO), LO
      }))
    }

    function wO(OO) {
      return OO.edges().map((yO => {
        let EO = OO.edge(yO),
          kO = {
            v: yO.v,
            w: yO.w
          };
        return void 0 !== yO.name && (kO.name = yO.name), void 0 !== EO && (kO.value = EO), kO
      }))
    }

    function bO(OO) {
      let yO = new BO(OO.options);
      return void 0 !== OO.value && yO.setGraph(OO.value), OO.nodes.forEach((OO => {
        yO.setNode(OO.v, OO.value), OO.parent && yO.setParent(OO.v, OO.parent)
      })), OO.edges.forEach((OO => {
        yO.setEdge({
          v: OO.v,
          w: OO.w,
          name: OO.name
        }, OO.value)
      })), yO
    }
    dO({}, {
      read: () => bO,
      write: () => tO
    });
    var DO = {};
    dO(DO, {
      CycleException: () => mO,
      bellmanFord: () => RO,
      components: () => KO,
      dijkstra: () => fO,
      dijkstraAll: () => GO,
      findCycles: () => vO,
      floydWarshall: () => pO,
      isAcyclic: () => sO,
      postorder: () => TO,
      preorder: () => uO,
      prim: () => qO,
      shortestPaths: () => xO,
      tarjan: () => ZO,
      topsort: () => jO
    });
    var UO = () => 1;

    function RO(OO, yO, EO, kO) {
      return function(OO, yO, EO, kO) {
        let LO, zO = {},
          nO = 0,
          dO = OO.nodes(),
          BO = function(OO) {
            let yO = zO[OO.v],
              kO = zO[OO.w];
            if (!yO || !kO) return;
            let nO = EO(OO);
            yO.distance + nO < kO.distance && (zO[OO.w] = {
              distance: yO.distance + nO,
              predecessor: OO.v
            }, LO = !0)
          },
          HO = function() {
            dO.forEach((function(OO) {
              kO(OO).forEach((function(yO) {
                let EO = yO.v === OO ? yO.v : yO.w,
                  kO = EO === yO.v ? yO.w : yO.v;
                BO({
                  v: EO,
                  w: kO
                })
              }))
            }))
          };
        dO.forEach((function(OO) {
          let EO = OO === yO ? 0 : Number.POSITIVE_INFINITY;
          zO[OO] = {
            distance: EO,
            predecessor: ""
          }
        }));
        let QO = dO.length;
        for (let hO = 1; hO < QO && (LO = !1, nO++, HO(), LO); hO++);
        if (nO === QO - 1 && (LO = !1, HO(), LO)) throw new Error("The graph contains a negative weight cycle");
        return zO
      }(OO, String(yO), EO || UO, kO || function(yO) {
        var EO;
        return null != (EO = OO.outEdges(yO)) ? EO : []
      })
    }

    function KO(OO) {
      let yO, EO = {},
        kO = [];

      function LO(kO) {
        var zO, nO;
        kO in EO || (EO[kO] = !0, yO.push(kO), null == (zO = OO.successors(kO)) || zO.forEach(LO), null == (nO = OO.predecessors(kO)) || nO.forEach(LO))
      }
      return OO.nodes().forEach((function(OO) {
        yO = [], LO(OO), yO.length && kO.push(yO)
      })), kO
    }
    var cO = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((OO => OO.key))
        }
        has(OO) {
          return OO in this._keyIndices
        }
        priority(OO) {
          let yO = this._keyIndices[OO];
          if (void 0 !== yO) return this._arr[yO].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(OO, yO) {
          let EO = this._keyIndices,
            kO = String(OO);
          if (!(kO in EO)) {
            let OO = this._arr,
              LO = OO.length;
            return EO[kO] = LO, OO.push({
              key: kO,
              priority: yO
            }), this._decrease(LO), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let OO = this._arr.pop();
          return delete this._keyIndices[OO.key], this._heapify(0), OO.key
        }
        decrease(OO, yO) {
          let EO = this._keyIndices[OO];
          if (void 0 === EO) throw new Error(`Key not found: ${OO}`);
          let kO = this._arr[EO].priority;
          if (yO > kO) throw new Error(`New priority is greater than current priority. Key: ${OO} Old: ${kO} New: ${yO}`);
          this._arr[EO].priority = yO, this._decrease(EO)
        }
        _heapify(OO) {
          let yO = this._arr,
            EO = 2 * OO,
            kO = EO + 1,
            LO = OO;
          EO < yO.length && (LO = yO[EO].priority < yO[LO].priority ? EO : LO, kO < yO.length && (LO = yO[kO].priority < yO[LO].priority ? kO : LO), LO !== OO && (this._swap(OO, LO), this._heapify(LO)))
        }
        _decrease(OO) {
          let yO, EO = this._arr,
            kO = EO[OO].priority;
          for (; 0 !== OO && (yO = OO >> 1, !(EO[yO].priority < kO));) this._swap(OO, yO), OO = yO
        }
        _swap(OO, yO) {
          let EO = this._arr,
            kO = this._keyIndices,
            LO = EO[OO],
            zO = EO[yO];
          EO[OO] = zO, EO[yO] = LO, kO[zO.key] = OO, kO[LO.key] = yO
        }
      },
      FO = () => 1;

    function fO(OO, yO, EO, kO) {
      return function(OO, yO, EO, kO) {
        let LO, zO, nO = {},
          dO = new cO,
          BO = function(OO) {
            let yO = OO.v !== LO ? OO.v : OO.w,
              kO = nO[yO];
            if (!kO) return;
            let BO = EO(OO),
              HO = zO.distance + BO;
            if (BO < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + OO + " Weight: " + BO);
            HO < kO.distance && (kO.distance = HO, kO.predecessor = LO, dO.decrease(yO, HO))
          };
        for (OO.nodes().forEach((function(OO) {
            let EO = OO === yO ? 0 : Number.POSITIVE_INFINITY;
            nO[OO] = {
              distance: EO,
              predecessor: ""
            }, dO.add(OO, EO)
          })); dO.size() > 0;) {
          LO = dO.removeMin();
          let OO = nO[LO];
          if (!OO || OO.distance === Number.POSITIVE_INFINITY) break;
          zO = OO, kO(LO).forEach(BO)
        }
        return nO
      }(OO, String(yO), EO || FO, kO || function(yO) {
        var EO;
        return null != (EO = OO.outEdges(yO)) ? EO : []
      })
    }

    function GO(OO, yO, EO) {
      return OO.nodes().reduce((function(kO, LO) {
        return kO[LO] = fO(OO, LO, yO, EO), kO
      }), {})
    }

    function ZO(OO) {
      let yO = 0,
        EO = [],
        kO = {},
        LO = [];

      function zO(nO) {
        var dO;
        let BO = kO[nO] = {
          onStack: !0,
          lowlink: yO,
          index: yO++
        };
        if (EO.push(nO), null == (dO = OO.successors(nO)) || dO.forEach((function(OO) {
            if (OO in kO) {
              let yO = kO[OO];
              null != yO && yO.onStack && (BO.lowlink = Math.min(BO.lowlink, yO.index))
            } else {
              zO(OO);
              let yO = kO[OO];
              yO && (BO.lowlink = Math.min(BO.lowlink, yO.lowlink))
            }
          })), BO.lowlink === BO.index) {
          let OO, yO = [];
          do {
            OO = EO.pop();
            let LO = kO[OO];
            LO && (LO.onStack = !1), yO.push(OO)
          } while (nO !== OO);
          LO.push(yO)
        }
      }
      return OO.nodes().forEach((function(OO) {
        OO in kO || zO(OO)
      })), LO
    }

    function vO(OO) {
      return ZO(OO).filter((function(yO) {
        var EO;
        let kO = yO[0];
        return !!kO && (yO.length > 1 || 1 === yO.length && (null != (EO = OO.outEdges(kO, kO)) ? EO : []).length > 0)
      }))
    }
    var JO = () => 1;

    function pO(OO, yO, EO) {
      return function(OO, yO, EO) {
        let kO = {},
          LO = OO.nodes();
        return LO.forEach((function(OO) {
          let zO = {};
          kO[OO] = zO, zO[OO] = {
            distance: 0,
            predecessor: ""
          }, LO.forEach((function(yO) {
            OO !== yO && (zO[yO] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), EO(OO).forEach((function(EO) {
            let kO = EO.v === OO ? EO.w : EO.v,
              LO = yO(EO);
            zO[kO] = {
              distance: LO,
              predecessor: OO
            }
          }))
        })), LO.forEach((function(OO) {
          let yO = kO[OO];
          yO && LO.forEach((function(EO) {
            let zO = kO[EO];
            zO && LO.forEach((function(EO) {
              let kO = zO[OO],
                LO = yO[EO],
                nO = zO[EO];
              if (kO && LO && nO) {
                let OO = kO.distance + LO.distance;
                OO < nO.distance && (nO.distance = OO, nO.predecessor = LO.predecessor)
              }
            }))
          }))
        })), kO
      }(OO, yO || JO, EO || function(yO) {
        var EO;
        return null != (EO = OO.outEdges(yO)) ? EO : []
      })
    }
    var mO = class extends Error {
      constructor(OO) {
        super(OO), this.name = "CycleException"
      }
    };

    function jO(OO) {
      let yO = {},
        EO = {},
        kO = [];
      if (OO.sinks().forEach((function LO(zO) {
          var nO;
          if (zO in EO) throw new mO;
          zO in yO || (EO[zO] = !0, yO[zO] = !0, null == (nO = OO.predecessors(zO)) || nO.forEach(LO), delete EO[zO], kO.push(zO))
        })), Object.keys(yO).length !== OO.nodeCount()) throw new mO;
      return kO
    }

    function sO(OO) {
      try {
        jO(OO)
      } catch (yO) {
        if (yO instanceof mO) return !1;
        throw yO
      }
      return !0
    }

    function oO(OO, yO, EO, kO, LO) {
      Array.isArray(yO) || (yO = [yO]);
      let zO = yO => {
          var EO;
          return null != (EO = OO.isDirected() ? OO.successors(yO) : OO.neighbors(yO)) ? EO : []
        },
        nO = {};
      return yO.forEach((function(yO) {
        if (!OO.hasNode(yO)) throw new Error("Graph does not have node: " + yO);
        LO = iO(OO, yO, "post" === EO, nO, zO, kO, LO)
      })), LO
    }

    function iO(OO, yO, EO, kO, LO, zO, nO) {
      return yO in kO || (kO[yO] = !0, EO || (nO = zO(nO, yO)), LO(yO).forEach((function(yO) {
        nO = iO(OO, yO, EO, kO, LO, zO, nO)
      })), EO && (nO = zO(nO, yO))), nO
    }

    function lO(OO, yO, EO) {
      return oO(OO, yO, EO, (function(OO, yO) {
        return OO.push(yO), OO
      }), [])
    }

    function TO(OO, yO) {
      return lO(OO, yO, "post")
    }

    function uO(OO, yO) {
      return lO(OO, yO, "pre")
    }

    function qO(OO, yO) {
      var EO;
      let kO, LO = new BO,
        zO = {},
        nO = new cO;

      function dO(OO) {
        let EO = OO.v === kO ? OO.w : OO.v,
          LO = nO.priority(EO);
        if (void 0 !== LO) {
          let dO = yO(OO);
          dO < LO && (zO[EO] = kO, nO.decrease(EO, dO))
        }
      }
      if (0 === OO.nodeCount()) return LO;
      OO.nodes().forEach((function(OO) {
        nO.add(OO, Number.POSITIVE_INFINITY), LO.setNode(OO)
      }));
      let HO = OO.nodes()[0];
      void 0 !== HO && nO.decrease(HO, 0);
      let QO = !1;
      for (; nO.size() > 0;) {
        if (kO = nO.removeMin(), kO in zO) LO.setEdge(kO, zO[kO]);
        else {
          if (QO) throw new Error("Input graph is not connected: " + OO);
          QO = !0
        }
        null == (EO = OO.nodeEdges(kO)) || EO.forEach(dO)
      }
      return LO
    }

    function xO(OO, yO, EO, kO) {
      return function(OO, yO, EO, kO) {
        if (void 0 === EO) return fO(OO, yO, EO, kO);
        let LO = !1,
          zO = OO.nodes();
        for (let nO = 0; nO < zO.length; nO++) {
          let dO = zO[nO];
          if (void 0 === dO) continue;
          let BO = kO(dO);
          for (let OO = 0; OO < BO.length; OO++) {
            let yO = BO[OO];
            if (!yO) continue;
            let kO = yO.v === dO ? yO.v : yO.w;
            EO({
              v: kO,
              w: kO === yO.v ? yO.w : yO.v
            }) < 0 && (LO = !0)
          }
          if (LO) return RO(OO, yO, EO, kO)
        }
        return fO(OO, yO, EO, kO)
      }(OO, yO, EO, null != kO ? kO : yO => {
        var EO;
        return null != (EO = OO.outEdges(yO)) ? EO : []
      })
    }
    var NO = BO;

    function IO(OO, yO, EO, kO) {
      let LO = kO;
      for (; OO.hasNode(LO);) LO = MO(kO);
      return EO.dummy = yO, OO.setNode(LO, EO), LO
    }

    function YO(OO) {
      let yO = new NO({
        multigraph: OO.isMultigraph()
      }).setGraph(OO.graph());
      return OO.nodes().forEach((EO => {
        OO.children(EO).length || yO.setNode(EO, OO.node(EO))
      })), OO.edges().forEach((EO => {
        yO.setEdge(EO, OO.edge(EO))
      })), yO
    }

    function XO(OO, yO) {
      let EO, kO, LO = OO.x,
        zO = OO.y,
        nO = yO.x - LO,
        dO = yO.y - zO,
        BO = OO.width / 2,
        HO = OO.height / 2;
      if (!nO && !dO) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(dO) * BO > Math.abs(nO) * HO ? (dO < 0 && (HO = -HO), EO = HO * nO / dO, kO = HO) : (nO < 0 && (BO = -BO), EO = BO, kO = BO * dO / nO), {
        x: LO + EO,
        y: zO + kO
      }
    }

    function aO(OO) {
      let yO = Oy(WO(OO) + 1).map((() => []));
      return OO.nodes().forEach((EO => {
        let kO = OO.node(EO),
          LO = kO.rank;
        void 0 !== LO && (yO[LO] || (yO[LO] = []), yO[LO][kO.order] = EO)
      })), yO
    }

    function CO(OO, yO, EO, kO) {
      let LO = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (LO.rank = EO, LO.order = kO), IO(OO, "border", LO, yO)
    }
    var PO = 65535;

    function rO(OO, yO) {
      if (yO.length > PO) {
        let EO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO,
            EO = [];
          for (let kO = 0; kO < OO.length; kO += yO) {
            let LO = OO.slice(kO, kO + yO);
            EO.push(LO)
          }
          return EO
        }(yO);
        return OO(...EO.map((yO => OO(...yO))))
      }
      return OO(...yO)
    }

    function WO(OO) {
      let yO = OO.nodes().map((yO => {
        let EO = OO.node(yO).rank;
        return void 0 === EO ? Number.MIN_VALUE : EO
      }));
      return rO(Math.max, yO)
    }

    function AO(OO, yO) {
      let EO = Date.now();
      try {
        return yO()
      } finally {
        console.log(OO + " time: " + (Date.now() - EO) + "ms")
      }
    }

    function eO(OO, yO) {
      return yO()
    }
    var SO = 0;

    function MO(OO) {
      return OO + "" + ++SO
    }

    function Oy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == yO && (yO = OO, OO = 0);
      let kO = OO => OO < yO;
      EO < 0 && (kO = OO => yO < OO);
      let LO = [];
      for (let zO = OO; kO(zO); zO += EO) LO.push(zO);
      return LO
    }

    function yy(OO, yO) {
      let EO = {};
      for (let kO of yO) void 0 !== OO[kO] && (EO[kO] = OO[kO]);
      return EO
    }

    function Ey(OO, yO) {
      let EO;
      return EO = "string" == typeof yO ? OO => OO[yO] : yO, Object.entries(OO).reduce(((OO, yO) => {
        let [kO, LO] = yO;
        return OO[kO] = EO(LO, kO), OO
      }), {})
    }
    var ky = "\0";

    function Ly(OO, yO, EO) {
      var kO, LO, zO, nO, dO, BO;
      if (!(OO && yO && EO && "edge" === yO.dummy && "edge" === EO.dummy && yO.edgeObj && EO.edgeObj && OO[yO.edgeObj.v] && OO[EO.edgeObj.v] && OO[yO.edgeObj.w] && OO[EO.edgeObj.w])) return 0;
      let HO = !0;
      yO.edgeObj.w === EO.edgeObj.w && (HO = !1);
      let QO = HO ? null != (LO = null == (kO = OO[yO.edgeObj.v]) ? void 0 : kO.rank) ? LO : NaN : null != (nO = null == (zO = OO[yO.edgeObj.w]) ? void 0 : zO.rank) ? nO : NaN,
        hO = Object.entries(OO).find((OO => {
          var EO, kO;
          return (null == (EO = OO[1].edgeObj) ? void 0 : EO.v) === yO.edgeObj.v && (null == (kO = OO[1].edgeObj) ? void 0 : kO.w) === yO.edgeObj.w && OO[1].rank === QO
        })),
        VO = Object.entries(OO).find((OO => {
          var yO, kO;
          return (null == (yO = OO[1].edgeObj) ? void 0 : yO.v) === EO.edgeObj.v && (null == (kO = OO[1].edgeObj) ? void 0 : kO.w) === EO.edgeObj.w && OO[1].rank === QO
        }));
      if (!hO || !VO) return 0;
      let tO = null != (dO = hO[1].order) ? dO : NaN,
        gO = null != (BO = VO[1].order) ? BO : NaN;
      return isNaN(tO - gO) ? 0 : tO - gO
    }
    var zy = "3.1.1";

    function ny(OO) {
      OO._prev._next = OO._next, OO._next._prev = OO._prev, delete OO._next, delete OO._prev
    }

    function dy(OO, yO) {
      if ("_next" !== OO && "_prev" !== OO) return yO
    }
    var By = class {
        constructor() {
          LO(this, "_sentinel");
          let OO = {};
          OO._next = OO._prev = OO, this._sentinel = OO
        }
        dequeue() {
          let OO = this._sentinel,
            yO = OO._prev;
          if (yO !== OO) return ny(yO), yO
        }
        enqueue(OO) {
          let yO = this._sentinel;
          OO._prev && OO._next && ny(OO), OO._next = yO._next, yO._next._prev = OO, yO._next = OO, OO._prev = yO
        }
        toString() {
          let OO = [],
            yO = this._sentinel,
            EO = yO._prev;
          for (; EO !== yO;) OO.push(JSON.stringify(EO, dy)), EO = EO._prev;
          return "[" + OO.join(", ") + "]"
        }
      },
      Hy = () => 1;

    function Qy(OO, yO) {
      if (OO.nodeCount() <= 1) return [];
      let EO = function(OO, yO) {
        let EO = new NO,
          kO = 0,
          LO = 0;
        OO.nodes().forEach((OO => {
          EO.setNode(OO, {
            v: OO,
            in: 0,
            out: 0
          })
        })), OO.edges().forEach((OO => {
          let zO = EO.edge(OO.v, OO.w) || 0,
            nO = yO(OO),
            dO = zO + nO;
          EO.setEdge(OO.v, OO.w, dO);
          let BO = EO.node(OO.v),
            HO = EO.node(OO.w);
          LO = Math.max(LO, BO.out += nO), kO = Math.max(kO, HO.in += nO)
        }));
        let zO = function(OO) {
            let yO = [];
            for (let EO = 0; EO < OO; EO++) yO.push(EO);
            return yO
          }(LO + kO + 3).map((() => new By)),
          nO = kO + 1;
        return EO.nodes().forEach((OO => {
          Vy(zO, nO, EO.node(OO))
        })), {
          graph: EO,
          buckets: zO,
          zeroIdx: nO
        }
      }(OO, yO || Hy);
      return function(OO, yO, EO) {
        var kO;
        let LO, zO = [],
          nO = yO[yO.length - 1],
          dO = yO[0];
        for (; OO.nodeCount();) {
          for (; LO = dO.dequeue();) hy(OO, yO, EO, LO);
          for (; LO = nO.dequeue();) hy(OO, yO, EO, LO);
          if (OO.nodeCount())
            for (let nO = yO.length - 2; nO > 0; --nO)
              if (LO = null == (kO = yO[nO]) ? void 0 : kO.dequeue(), LO) {
                zO = zO.concat(hy(OO, yO, EO, LO, !0) || []);
                break
              }
        }
        return zO
      }(EO.graph, EO.buckets, EO.zeroIdx).flatMap((yO => OO.outEdges(yO.v, yO.w) || []))
    }

    function hy(OO, yO, EO, kO, LO) {
      let zO = [],
        nO = LO ? zO : void 0;
      return (OO.inEdges(kO.v) || []).forEach((kO => {
        let nO = OO.edge(kO),
          dO = OO.node(kO.v);
        LO && zO.push({
          v: kO.v,
          w: kO.w
        }), dO.out -= nO, Vy(yO, EO, dO)
      })), (OO.outEdges(kO.v) || []).forEach((kO => {
        let LO = OO.edge(kO),
          zO = kO.w,
          nO = OO.node(zO);
        nO.in -= LO, Vy(yO, EO, nO)
      })), OO.removeNode(kO.v), nO
    }

    function Vy(OO, yO, EO) {
      var kO, LO, zO;
      EO.out ? EO.in ? null == (zO = OO[EO.out - EO.in + yO]) || zO.enqueue(EO) : null == (LO = OO[OO.length - 1]) || LO.enqueue(EO) : null == (kO = OO[0]) || kO.enqueue(EO)
    }

    function ty(OO, yO) {
      var EO;
      ("greedy" === OO.graph().acyclicer ? Qy(OO, (EO = OO, OO => EO.edge(OO).weight)) : function(OO, yO) {
        let EO = [],
          kO = {},
          LO = {};

        function zO(yO) {
          Object.hasOwn(LO, yO) || (LO[yO] = !0, kO[yO] = !0, OO.outEdges(yO).forEach((OO => {
            Object.hasOwn(kO, OO.w) ? EO.push(OO) : zO(OO.w)
          })), delete kO[yO])
        }

        function nO(zO) {
          var dO;
          Object.hasOwn(LO, zO) || (LO[zO] = !0, kO[zO] = !0, null == (dO = OO.outEdges(zO)) || dO.forEach((LO => {
            var dO, BO;
            Object.hasOwn(kO, LO.w) || (null == (dO = yO.node(zO)) ? void 0 : dO.rank) > (null == (BO = yO.node(LO.w)) ? void 0 : BO.rank) && function(OO, yO, EO) {
              let kO = new Set;

              function LO(yO) {
                var zO;
                if (OO.sources().includes(yO)) return !0;
                kO.add(yO);
                for (let nO of null != (zO = OO.inEdges(yO)) ? zO : [])
                  if ((nO.v !== EO.v || nO.w !== EO.w) && !kO.has(nO.v) && LO(nO.v)) return !0;
                return !1
              }
              return LO(yO)
            }(OO, LO.w, LO) ? EO.push(LO) : nO(LO.w)
          })), delete kO[zO])
        }
        let dO = zO;
        return yO && "function" == typeof yO.node && (dO = nO), OO.sources().forEach(dO), OO.nodes().forEach(dO), EO
      }(OO, null != yO ? yO : null)).forEach((yO => {
        let EO = OO.edge(yO);
        OO.removeEdge(yO), EO.forwardName = yO.name, EO.reversed = !0, OO.setEdge(yO.w, yO.v, EO, MO("rev"))
      }))
    }

    function gy(OO) {
      OO.graph().dummyChains = [], OO.edges().forEach((yO => function(OO, yO) {
        let EO, kO, LO, zO = yO.v,
          nO = OO.node(zO).rank,
          dO = yO.w,
          BO = OO.node(dO).rank,
          HO = yO.name,
          QO = OO.edge(yO),
          hO = QO.labelRank;
        if (BO === nO + 1) return;
        for (OO.removeEdge(yO), LO = 0, ++nO; nO < BO; ++LO, ++nO) QO.points = [], kO = {
          width: 0,
          height: 0,
          edgeLabel: QO,
          edgeObj: yO,
          rank: nO
        }, EO = IO(OO, "edge", kO, "_d"), nO === hO && (kO.width = QO.width, kO.height = QO.height, kO.dummy = "edge-label", kO.labelpos = QO.labelpos), OO.setEdge(zO, EO, {
          weight: QO.weight
        }, HO), 0 === LO && OO.graph().dummyChains.push(EO), zO = EO;
        OO.setEdge(zO, dO, {
          weight: QO.weight
        }, HO)
      }(OO, yO)))
    }

    function wy(OO) {
      let yO = {};
      OO.sources().forEach((function EO(kO) {
        let LO = OO.node(kO);
        if (Object.hasOwn(yO, kO)) return LO.rank;
        yO[kO] = !0;
        let zO = OO.outEdges(kO),
          nO = zO ? zO.map((yO => null == yO ? Number.POSITIVE_INFINITY : EO(yO.w) - OO.edge(yO).minlen)) : [],
          dO = rO(Math.min, nO);
        return dO === Number.POSITIVE_INFINITY && (dO = 0), LO.rank = dO
      }))
    }

    function by(OO, yO) {
      return OO.node(yO.w).rank - OO.node(yO.v).rank - OO.edge(yO).minlen
    }
    var Dy = function(OO) {
      let yO = new NO({
          directed: !1
        }),
        EO = OO.nodes();
      if (0 === EO.length) throw new Error("Graph must have at least one node");
      let kO, LO, zO = EO[0],
        nO = OO.nodeCount();
      for (yO.setNode(zO, {}); Uy(yO, OO) < nO && (kO = Ry(yO, OO), kO);) LO = yO.hasNode(kO.v) ? by(OO, kO) : -by(OO, kO), Ky(yO, OO, LO);
      return yO
    };

    function Uy(OO, yO) {
      return OO.nodes().forEach((function EO(kO) {
        let LO = yO.nodeEdges(kO);
        LO && LO.forEach((LO => {
          let zO = LO.v,
            nO = kO === zO ? LO.w : zO;
          !OO.hasNode(nO) && !by(yO, LO) && (OO.setNode(nO, {}), OO.setEdge(kO, nO, {}), EO(nO))
        }))
      })), OO.nodeCount()
    }

    function Ry(OO, yO) {
      return yO.edges().reduce(((EO, kO) => {
        let LO = Number.POSITIVE_INFINITY;
        return OO.hasNode(kO.v) !== OO.hasNode(kO.w) && (LO = by(yO, kO)), LO < EO[0] ? [LO, kO] : EO
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Ky(OO, yO, EO) {
      OO.nodes().forEach((OO => yO.node(OO).rank += EO))
    }
    var {
      preorder: cy,
      postorder: Fy
    } = DO, fy = Gy;

    function Gy(OO) {
      OO = function(OO) {
        let yO = (new NO).setGraph(OO.graph());
        return OO.nodes().forEach((EO => yO.setNode(EO, OO.node(EO)))), OO.edges().forEach((EO => {
          let kO = yO.edge(EO.v, EO.w) || {
              weight: 0,
              minlen: 1
            },
            LO = OO.edge(EO);
          yO.setEdge(EO.v, EO.w, {
            weight: kO.weight + LO.weight,
            minlen: Math.max(kO.minlen, LO.minlen)
          })
        })), yO
      }(OO), wy(OO);
      let yO, EO, kO = Dy(OO);
      for (Jy(kO), Zy(kO, OO); yO = my(kO);) EO = jy(kO, OO, yO), sy(kO, OO, yO, EO)
    }

    function Zy(OO, yO) {
      let EO = Fy(OO, OO.nodes());
      EO = EO.slice(0, EO.length - 1), EO.forEach((EO => function(OO, yO, EO) {
        let kO = OO.node(EO).parent,
          LO = OO.edge(EO, kO);
        LO.cutvalue = vy(OO, yO, EO)
      }(OO, yO, EO)))
    }

    function vy(OO, yO, EO) {
      let kO = OO.node(EO).parent,
        LO = !0,
        zO = yO.edge(EO, kO),
        nO = 0;
      zO || (LO = !1, zO = yO.edge(kO, EO)), nO = zO.weight;
      let dO = yO.nodeEdges(EO);
      return dO && dO.forEach((zO => {
        let dO = zO.v === EO,
          BO = dO ? zO.w : zO.v;
        if (BO !== kO) {
          let kO = dO === LO,
            HO = yO.edge(zO).weight;
          if (nO += kO ? HO : -HO, function(OO, yO, EO) {
              return OO.hasEdge(yO, EO)
            }(OO, EO, BO)) {
            let yO = OO.edge(EO, BO).cutvalue;
            nO += kO ? -yO : yO
          }
        }
      })), nO
    }

    function Jy(OO, yO) {
      arguments.length < 2 && (yO = OO.nodes()[0]), py(OO, {}, 1, yO)
    }

    function py(OO, yO, EO, kO, LO) {
      let zO = EO,
        nO = OO.node(kO);
      yO[kO] = !0;
      let dO = OO.neighbors(kO);
      return dO && dO.forEach((LO => {
        Object.hasOwn(yO, LO) || (EO = py(OO, yO, EO, LO, kO))
      })), nO.low = zO, nO.lim = EO++, LO ? nO.parent = LO : delete nO.parent, EO
    }

    function my(OO) {
      return OO.edges().find((yO => OO.edge(yO).cutvalue < 0))
    }

    function jy(OO, yO, EO) {
      let kO = EO.v,
        LO = EO.w;
      yO.hasEdge(kO, LO) || (kO = EO.w, LO = EO.v);
      let zO = OO.node(kO),
        nO = OO.node(LO),
        dO = zO,
        BO = !1;
      return zO.lim > nO.lim && (dO = nO, BO = !0), yO.edges().filter((yO => BO === oy(OO, OO.node(yO.v), dO) && BO !== oy(OO, OO.node(yO.w), dO))).reduce(((OO, EO) => by(yO, EO) < by(yO, OO) ? EO : OO))
    }

    function sy(OO, yO, EO, kO) {
      let LO = EO.v,
        zO = EO.w;
      OO.removeEdge(LO, zO), OO.setEdge(kO.v, kO.w, {}), Jy(OO), Zy(OO, yO),
        function(OO, yO) {
          let EO = OO.nodes().find((yO => !OO.node(yO).parent));
          if (!EO) return;
          let kO = cy(OO, [EO]);
          kO = kO.slice(1), kO.forEach((EO => {
            let kO = OO.node(EO).parent,
              LO = yO.edge(EO, kO),
              zO = !1;
            LO || (LO = yO.edge(kO, EO), zO = !0), yO.node(EO).rank = yO.node(kO).rank + (zO ? LO.minlen : -LO.minlen)
          }))
        }(OO, yO)
    }

    function oy(OO, yO, EO) {
      return EO.low <= yO.lim && yO.lim <= EO.lim
    }
    Gy.initLowLimValues = Jy, Gy.initCutValues = Zy, Gy.calcCutValue = vy, Gy.leaveEdge = my, Gy.enterEdge = jy, Gy.exchangeEdges = sy;
    var iy = function(OO) {
      let yO = OO.graph().ranker;
      if ("function" == typeof yO) return yO(OO);
      switch (yO) {
        case "network-simplex":
        default:
          Ty(OO);
          break;
        case "tight-tree":
          ! function(OO) {
            wy(OO), Dy(OO)
          }(OO);
          break;
        case "longest-path":
          ly(OO);
        case "none":
      }
    };
    var ly = wy;

    function Ty(OO) {
      fy(OO)
    }
    var uy = function(OO) {
      let yO = function(OO) {
          let yO = {},
            EO = 0;

          function kO(LO) {
            let zO = EO;
            OO.children(LO).forEach(kO), yO[LO] = {
              low: zO,
              lim: EO++
            }
          }
          return OO.children(ky).forEach(kO), yO
        }(OO),
        EO = OO.graph();
      if (!Array.isArray(EO.dummyChains)) return;
      EO.dummyChains.forEach((EO => {
        let kO = OO.node(EO),
          LO = kO.edgeObj,
          zO = function(OO, yO, EO, kO) {
            let LO, zO = [],
              nO = [],
              dO = Math.min(yO[EO].low, yO[kO].low),
              BO = Math.max(yO[EO].lim, yO[kO].lim);
            LO = EO;
            do {
              LO = OO.parent(LO), zO.push(LO)
            } while (LO && (yO[LO].low > dO || BO > yO[LO].lim));
            let HO = LO,
              QO = kO;
            for (;
              (QO = OO.parent(QO)) !== HO;) nO.push(QO);
            return {
              path: zO.concat(nO.reverse()),
              lca: HO
            }
          }(OO, yO, LO.v, LO.w),
          nO = zO.path,
          dO = zO.lca,
          BO = 0,
          HO = nO[BO],
          QO = !0;
        for (; EO !== LO.w;) {
          if (kO = OO.node(EO), QO) {
            for (;
              (HO = nO[BO]) !== dO && OO.node(HO).maxRank < kO.rank;) BO++;
            HO === dO && (QO = !1)
          }
          if (!QO) {
            for (; BO < nO.length - 1 && OO.node(nO[BO + 1]).minRank <= kO.rank;) BO++;
            HO = nO[BO]
          }
          void 0 !== HO && OO.setParent(EO, HO), EO = OO.successors(EO)[0]
        }
      }))
    };

    function qy(OO) {
      let yO = IO(OO, "root", {}, "_root"),
        EO = function(OO) {
          let yO = {};

          function EO(kO, LO) {
            let zO = OO.children(kO);
            zO && zO.length && zO.forEach((OO => EO(OO, LO + 1))), yO[kO] = LO
          }
          return OO.children(ky).forEach((OO => EO(OO, 1))), yO
        }(OO),
        kO = Object.values(EO),
        LO = rO(Math.max, kO) - 1,
        zO = 2 * LO + 1;
      OO.graph().nestingRoot = yO, OO.edges().forEach((yO => OO.edge(yO).minlen *= zO));
      let nO = function(OO) {
        return OO.edges().reduce(((yO, EO) => yO + OO.edge(EO).weight), 0)
      }(OO) + 1;
      OO.children(ky).forEach((kO => {
        xy(OO, yO, zO, nO, LO, EO, kO)
      })), OO.graph().nodeRankFactor = zO
    }

    function xy(OO, yO, EO, kO, LO, zO, nO) {
      var dO;
      let BO = OO.children(nO);
      if (!BO.length) return void(nO !== yO && OO.setEdge(yO, nO, {
        weight: 0,
        minlen: EO
      }));
      let HO = CO(OO, "_bt"),
        QO = CO(OO, "_bb"),
        hO = OO.node(nO);
      OO.setParent(HO, nO), hO.borderTop = HO, OO.setParent(QO, nO), hO.borderBottom = QO, BO.forEach((dO => {
        var BO;
        xy(OO, yO, EO, kO, LO, zO, dO);
        let hO = OO.node(dO),
          VO = hO.borderTop ? hO.borderTop : dO,
          tO = hO.borderBottom ? hO.borderBottom : dO,
          gO = hO.borderTop ? kO : 2 * kO,
          wO = VO !== tO ? 1 : LO - (null != (BO = zO[nO]) ? BO : 0) + 1;
        OO.setEdge(HO, VO, {
          weight: gO,
          minlen: wO,
          nestingEdge: !0
        }), OO.setEdge(tO, QO, {
          weight: gO,
          minlen: wO,
          nestingEdge: !0
        })
      })), OO.parent(nO) || OO.setEdge(yO, HO, {
        weight: 0,
        minlen: LO + (null != (dO = zO[nO]) ? dO : 0)
      })
    }
    var Ny = function(OO) {
      OO.children(ky).forEach((function yO(EO) {
        let kO = OO.children(EO),
          LO = OO.node(EO);
        if (kO.length && kO.forEach(yO), LO && Object.hasOwn(LO, "minRank")) {
          LO.borderLeft = [], LO.borderRight = [];
          for (let yO = LO.minRank, kO = LO.maxRank + 1; yO < kO; ++yO) Iy(OO, "borderLeft", "_bl", EO, LO, yO), Iy(OO, "borderRight", "_br", EO, LO, yO)
        }
      }))
    };

    function Iy(OO, yO, EO, kO, LO, zO) {
      let nO = {
          width: 0,
          height: 0,
          rank: zO,
          borderType: yO
        },
        dO = LO[yO][zO - 1],
        BO = IO(OO, "border", nO, EO);
      LO[yO][zO] = BO, OO.setParent(BO, kO), dO && OO.setEdge(dO, BO, {
        weight: 1
      })
    }

    function Yy(OO) {
      var yO;
      let EO = null == (yO = OO.graph().rankdir) ? void 0 : yO.toLowerCase();
      ("bt" === EO || "rl" === EO) && function(OO) {
        OO.nodes().forEach((yO => Cy(OO.node(yO)))), OO.edges().forEach((yO => {
          var EO;
          let kO = OO.edge(yO);
          null == (EO = kO.points) || EO.forEach(Cy), Object.hasOwn(kO, "y") && Cy(kO)
        }))
      }(OO), ("lr" === EO || "rl" === EO) && (function(OO) {
        OO.nodes().forEach((yO => Py(OO.node(yO)))), OO.edges().forEach((yO => {
          var EO;
          let kO = OO.edge(yO);
          null == (EO = kO.points) || EO.forEach(Py), Object.hasOwn(kO, "x") && Py(kO)
        }))
      }(OO), Xy(OO))
    }

    function Xy(OO) {
      OO.nodes().forEach((yO => ay(OO.node(yO)))), OO.edges().forEach((yO => ay(OO.edge(yO))))
    }

    function ay(OO) {
      let yO = OO.width;
      OO.width = OO.height, OO.height = yO
    }

    function Cy(OO) {
      OO.y = -OO.y
    }

    function Py(OO) {
      let yO = OO.x;
      OO.x = OO.y, OO.y = yO
    }

    function ry(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        EO = {},
        kO = OO.nodes().filter((yO => !OO.children(yO).length)),
        LO = kO.map((yO => OO.node(yO).rank)),
        zO = Oy(rO(Math.max, LO) + 1).map((() => []));
      return kO.sort(((yO, EO) => OO.node(yO).rank - OO.node(EO).rank)).forEach((function kO(LO) {
        if (EO[LO]) return;
        EO[LO] = !0;
        let nO = OO.node(LO);
        zO[nO.rank].push(LO);
        let dO = OO.successors(LO);
        dO && [...dO].sort(((EO, kO) => function(EO, kO) {
          let LO = OO.node(EO),
            zO = OO.node(kO);
          return Ly(yO, LO, zO)
        }(EO, kO))).forEach(kO)
      })), zO
    }

    function Wy(OO, yO) {
      let EO = 0;
      for (let kO = 1; kO < yO.length; ++kO) EO += Ay(OO, yO[kO - 1], yO[kO]);
      return EO
    }

    function Ay(OO, yO, EO) {
      let kO = function(OO, yO) {
          return OO.reduce(((OO, EO, kO) => (OO[EO] = yO[kO], OO)), {})
        }(EO, EO.map(((OO, yO) => yO))),
        LO = yO.flatMap((yO => {
          let EO = OO.outEdges(yO);
          return EO ? EO.map((yO => ({
            pos: kO[yO.w],
            weight: OO.edge(yO).weight
          }))).sort(((OO, yO) => OO.pos - yO.pos)) : []
        })),
        zO = 1;
      for (; zO < EO.length;) zO <<= 1;
      let nO = 2 * zO - 1;
      zO -= 1;
      let dO = new Array(nO).fill(0),
        BO = 0;
      return LO.forEach((OO => {
        let yO = OO.pos + zO;
        dO[yO] += OO.weight;
        let EO = 0;
        for (; yO > 0;) yO % 2 && (EO += dO[yO + 1]), yO = yO - 1 >> 1, dO[yO] += OO.weight;
        BO += OO.weight * EO
      })), BO
    }

    function ey(OO, yO) {
      let EO = {};
      return OO.forEach(((OO, yO) => {
          let kO = {
            indegree: 0,
            in: [],
            out: [],
            vs: [OO.v],
            i: yO
          };
          void 0 !== OO.barycenter && (kO.barycenter = OO.barycenter, kO.weight = OO.weight), EO[OO.v] = kO
        })), yO.edges().forEach((OO => {
          let yO = EO[OO.v],
            kO = EO[OO.w];
          void 0 !== yO && void 0 !== kO && (kO.indegree++, yO.out.push(kO))
        })),
        function(OO) {
          let yO = [];

          function EO(OO) {
            return yO => {
              yO.merged || (void 0 === yO.barycenter || void 0 === OO.barycenter || yO.barycenter >= OO.barycenter) && function(OO, yO) {
                let EO = 0,
                  kO = 0;
                OO.weight && (EO += OO.barycenter * OO.weight, kO += OO.weight), yO.weight && (EO += yO.barycenter * yO.weight, kO += yO.weight), OO.vs = yO.vs.concat(OO.vs), OO.barycenter = EO / kO, OO.weight = kO, OO.i = Math.min(yO.i, OO.i), yO.merged = !0
              }(OO, yO)
            }
          }

          function kO(yO) {
            return EO => {
              EO.in.push(yO), 0 === --EO.indegree && OO.push(EO)
            }
          }
          for (; OO.length;) {
            let LO = OO.pop();
            yO.push(LO), LO.in.reverse().forEach(EO(LO)), LO.out.forEach(kO(LO))
          }
          return yO.filter((OO => !OO.merged)).map((OO => yy(OO, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(EO).filter((OO => !OO.indegree)))
    }

    function Sy(OO, yO, EO, kO, LO) {
      let zO = {},
        nO = null,
        dO = null,
        BO = LO;
      "boolean" == typeof yO ? (BO = yO, zO = {}) : yO && (zO = yO, nO = null != EO ? EO : null, dO = null != kO ? kO : null);
      let HO = function(OO, yO) {
          let EO = {
            lhs: [],
            rhs: []
          };
          return OO.forEach((OO => {
            yO(OO) ? EO.lhs.push(OO) : EO.rhs.push(OO)
          })), EO
        }(OO, (OO => Object.hasOwn(OO, "barycenter"))),
        QO = HO.lhs,
        hO = HO.rhs.sort(((OO, yO) => yO.i - OO.i)),
        VO = [],
        tO = 0,
        gO = 0,
        wO = 0;
      QO.sort(function(OO, yO, EO) {
        return (kO, LO) => {
          if (kO.barycenter < LO.barycenter) return -1;
          if (kO.barycenter > LO.barycenter) return 1;
          if (OO && ("string" == typeof kO.vs[0] || "string" == typeof LO.vs[0])) {
            let EO = OO.node(kO.vs[0]),
              zO = OO.node(LO.vs[0]),
              nO = Ly(yO, EO, zO);
            if (0 !== nO) return nO
          }
          return EO ? LO.i - kO.i : kO.i - LO.i
        }
      }(dO, nO, !!BO));
      for (let [DO, UO] of Object.entries(zO)) {
        let OO = QO.findIndex((OO => OO.vs[0] === DO));
        QO.splice(OO + 1, 0, UO)
      }
      wO = My(VO, hO, wO), QO.forEach((OO => {
        wO += OO.vs.length, VO.push(OO.vs), tO += OO.barycenter * OO.weight, gO += OO.weight, wO = My(VO, hO, wO)
      }));
      let bO = {
        vs: VO.flat(1)
      };
      return gO && (bO.barycenter = tO / gO, bO.weight = gO), bO
    }

    function My(OO, yO, EO) {
      let kO;
      for (; yO.length && (kO = yO[yO.length - 1]).i <= EO;) yO.pop(), OO.push(kO.vs), EO++;
      return EO
    }

    function OE(OO, yO, EO, kO, LO) {
      var zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO;
      let bO = null,
        DO = LO;
      "boolean" == typeof kO ? (DO = kO, bO = null) : void 0 !== kO && (bO = kO);
      let UO = OO.children(yO),
        RO = OO.node(yO),
        KO = RO ? RO.borderLeft : void 0,
        cO = RO ? RO.borderRight : void 0,
        FO = {};
      KO && (UO = UO.filter((OO => OO !== KO && OO !== cO)));
      let fO = function(OO) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((yO => {
          let EO = OO.inEdges(yO);
          if (!EO || !EO.length) return {
            v: yO
          };
          {
            let kO = EO.reduce(((yO, EO) => {
              let kO = OO.edge(EO),
                LO = OO.node(EO.v);
              return {
                sum: yO.sum + kO.weight * LO.order,
                weight: yO.weight + kO.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: yO,
              barycenter: kO.sum / kO.weight,
              weight: kO.weight
            }
          }
        }))
      }(OO, UO);
      fO.forEach((yO => {
        if (OO.children(yO.v).length) {
          let {
            result: kO
          } = OE(OO, yO.v, EO, bO, DO);
          FO[yO.v] = kO, Object.hasOwn(kO, "barycenter") && function(OO, yO) {
            void 0 !== OO.barycenter ? (OO.barycenter = (OO.barycenter * OO.weight + yO.barycenter * yO.weight) / (OO.weight + yO.weight), OO.weight += yO.weight) : (OO.barycenter = yO.barycenter, OO.weight = yO.weight)
          }(yO, kO)
        }
      }));
      let GO = ey(fO, EO);
      ! function(OO, yO) {
        OO.forEach((OO => {
          OO.vs = OO.vs.flatMap((OO => yO[OO] ? yO[OO].vs : OO))
        }))
      }(GO, FO);
      let ZO = {},
        vO = !1;
      for (let pO = 0; pO < GO.length; pO++)
        for (let yO = pO + 1; yO < GO.length; yO++)
          if (GO[pO] && GO[yO] && null != (zO = GO[pO]) && zO.barycenter && null != (nO = GO[yO]) && nO.barycenter && (null == (dO = GO[pO]) ? void 0 : dO.barycenter) === GO[yO].barycenter) {
            let EO = null != (HO = null == (BO = GO[pO]) ? void 0 : BO.vs[0]) ? HO : "",
              kO = null != (hO = null == (QO = GO[yO]) ? void 0 : QO.vs[0]) ? hO : "",
              LO = OO.node(EO),
              zO = OO.node(kO);
            if ("edge" === LO.dummy && "edge" === zO.dummy && (null == (VO = LO.edgeObj) ? void 0 : VO.v) === (null == (tO = zO.edgeObj) ? void 0 : tO.v) && (null == (gO = LO.edgeObj) ? void 0 : gO.w) === (null == (wO = zO.edgeObj) ? void 0 : wO.w)) {
              if (LO.edgeLabel.reversed) {
                ZO[kO] = GO[pO], GO.splice(pO, 1), pO--;
                break
              }
              ZO[EO] = GO[yO], GO.splice(yO, 1), yO--
            } else vO = !0
          } let JO = Sy(GO, ZO, bO, OO, DO);
      if (KO && cO) {
        JO.vs = [KO, JO.vs, cO].flat(1);
        let yO = OO.predecessors(KO);
        if (yO && yO.length) {
          let EO = OO.node(yO[0]),
            kO = OO.predecessors(cO),
            LO = OO.node(kO[0]);
          Object.hasOwn(JO, "barycenter") || (JO.barycenter = 0, JO.weight = 0), JO.barycenter = (JO.barycenter * JO.weight + EO.order + LO.order) / (JO.weight + 2), JO.weight += 2
        }
      }
      return Object.defineProperty(JO, "result", {
        value: JO,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(JO, "usedBias", {
        value: vO,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), JO
    }

    function yE(OO, yO, EO, kO) {
      kO || (kO = OO.nodes());
      let LO = function(OO) {
          let yO;
          for (; OO.hasNode(yO = MO("_root")););
          return yO
        }(OO),
        zO = new NO({
          compound: !0
        }).setGraph({
          root: LO
        }).setDefaultNodeLabel((yO => OO.node(yO)));
      return kO.forEach((kO => {
        let nO = OO.node(kO),
          dO = OO.parent(kO);
        if (nO.rank === yO || nO.minRank <= yO && yO <= nO.maxRank) {
          zO.setNode(kO), zO.setParent(kO, dO || LO);
          let BO = OO[EO](kO);
          BO && BO.forEach((yO => {
            let EO = yO.v === kO ? yO.w : yO.v,
              LO = zO.edge(EO, kO),
              nO = void 0 !== LO ? LO.weight : 0;
            zO.setEdge(EO, kO, {
              weight: OO.edge(yO).weight + nO
            })
          })), Object.hasOwn(nO, "minRank") && zO.setNode(kO, {
            borderLeft: nO.borderLeft[yO],
            borderRight: nO.borderRight[yO]
          })
        }
      })), zO
    }

    function EE(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof yO.customOrder) return void yO.customOrder(OO, EE);
      let kO = WO(OO),
        LO = kE(OO, Oy(1, kO + 1), "inEdges"),
        zO = kE(OO, Oy(kO - 1, -1, -1), "outEdges"),
        nO = ry(OO, EO);
      if (zE(OO, nO), yO.disableOptimalOrderHeuristic) return;
      let dO, BO = Number.POSITIVE_INFINITY,
        HO = yO.constraints || [];
      for (let QO = 0, hO = 0; hO < 4; ++QO, ++hO) {
        LE(QO % 2 ? LO : zO, QO % 4 >= 2, HO, EO), nO = aO(OO);
        let yO = Wy(OO, nO);
        yO < BO ? (hO = 0, dO = Object.assign({}, nO), BO = yO) : yO === BO && (dO = structuredClone(nO))
      }
      zE(OO, dO)
    }

    function kE(OO, yO, EO) {
      let kO = new Map,
        LO = (OO, yO) => {
          kO.has(OO) || kO.set(OO, []), kO.get(OO).push(yO)
        };
      for (let zO of OO.nodes()) {
        let yO = OO.node(zO);
        if ("number" == typeof yO.rank && LO(yO.rank, zO), "number" == typeof yO.minRank && "number" == typeof yO.maxRank)
          for (let OO = yO.minRank; OO <= yO.maxRank; OO++) OO !== yO.rank && LO(OO, zO)
      }
      return yO.map((function(yO) {
        return yE(OO, yO, EO, kO.get(yO) || [])
      }))
    }

    function LE(OO, yO, EO, kO) {
      let LO = !0,
        zO = new NO;
      OO.forEach((function(OO) {
        EO.forEach((OO => zO.setEdge(OO.left, OO.right)));
        let nO = OO.graph().root,
          {
            result: dO,
            usedBias: BO
          } = OE(OO, nO, zO, kO, LO);
        yO && BO && (LO = !LO), dO.vs.forEach(((yO, EO) => OO.node(yO).order = EO)),
          function(OO, yO, EO) {
            let kO, LO = {};
            EO.forEach((EO => {
              let zO, nO, dO = OO.parent(EO);
              for (; dO;) {
                if (zO = OO.parent(dO), zO ? (nO = LO[zO], LO[zO] = dO) : (nO = kO, kO = dO), nO && nO !== dO) return void yO.setEdge(nO, dO);
                dO = zO
              }
            }))
          }(OO, zO, dO.vs)
      }))
    }

    function zE(OO, yO) {
      Object.values(yO).forEach((yO => yO.forEach(((yO, EO) => OO.node(yO).order = EO))))
    }

    function nE(OO, yO, EO) {
      if (yO > EO) {
        let OO = yO;
        yO = EO, EO = OO
      }
      let kO = OO[yO];
      kO || (OO[yO] = kO = {}), kO[EO] = !0
    }

    function dE(OO, yO, EO) {
      if (yO > EO) {
        let OO = yO;
        yO = EO, EO = OO
      }
      let kO = OO[yO];
      return void 0 !== kO && Object.hasOwn(kO, EO)
    }

    function BE(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        zO = {},
        nO = function(OO, yO, EO, kO) {
          let LO = new NO,
            zO = OO.graph(),
            nO = function(OO, yO, EO) {
              return (kO, LO, zO) => {
                let nO, dO = kO.node(LO),
                  BO = kO.node(zO),
                  HO = 0;
                if (HO += dO.width / 2, Object.hasOwn(dO, "labelpos")) switch (dO.labelpos.toLowerCase()) {
                  case "l":
                    nO = -dO.width / 2;
                    break;
                  case "r":
                    nO = dO.width / 2
                }
                if (nO && (HO += EO ? nO : -nO), nO = void 0, HO += (dO.dummy ? yO : OO) / 2, HO += (BO.dummy ? yO : OO) / 2, HO += BO.width / 2, Object.hasOwn(BO, "labelpos")) switch (BO.labelpos.toLowerCase()) {
                  case "l":
                    nO = BO.width / 2;
                    break;
                  case "r":
                    nO = -BO.width / 2
                }
                return nO && (HO += EO ? nO : -nO), HO
              }
            }(zO.nodesep, zO.edgesep, kO);
          return yO.forEach((yO => {
            let kO;
            yO.forEach((yO => {
              let zO = EO[yO];
              if (void 0 !== zO) {
                if (LO.setNode(zO), void 0 !== kO) {
                  let dO = EO[kO];
                  if (void 0 !== dO) {
                    let EO = LO.edge(dO, zO);
                    LO.setEdge(dO, zO, Math.max(nO(OO, yO, kO), EO || 0))
                  }
                }
                kO = yO
              }
            }))
          })), LO
        }(OO, yO, EO, LO),
        dO = LO ? "borderLeft" : "borderRight";

      function BO(OO, yO) {
        let EO = nO.nodes().slice(),
          kO = {},
          LO = EO.pop();
        for (; LO;) {
          if (kO[LO]) OO(LO);
          else {
            kO[LO] = !0, EO.push(LO);
            for (let OO of yO(LO)) EO.push(OO)
          }
          LO = EO.pop()
        }
      }
      return BO((function(OO) {
        let yO = nO.inEdges(OO);
        zO[OO] = yO ? yO.reduce(((OO, yO) => {
          var EO;
          let kO = null != (EO = zO[yO.v]) ? EO : 0,
            LO = nO.edge(yO);
          return Math.max(OO, kO + (void 0 !== LO ? LO : 0))
        }), 0) : 0
      }), (function(OO) {
        return nO.predecessors(OO) || []
      })), BO((function(yO) {
        let EO = nO.outEdges(yO),
          kO = Number.POSITIVE_INFINITY;
        EO && (kO = EO.reduce(((OO, yO) => {
          let EO = zO[yO.w],
            kO = nO.edge(yO);
          return Math.min(OO, (void 0 !== EO ? EO : 0) - (void 0 !== kO ? kO : 0))
        }), Number.POSITIVE_INFINITY));
        let LO = OO.node(yO);
        kO !== Number.POSITIVE_INFINITY && LO.borderType !== dO && (zO[yO] = Math.max(void 0 !== zO[yO] ? zO[yO] : 0, kO))
      }), (function(OO) {
        return nO.successors(OO) || []
      })), Object.keys(kO).forEach((OO => {
        var yO;
        let kO = EO[OO];
        void 0 !== kO && (zO[OO] = null != (yO = zO[kO]) ? yO : 0)
      })), zO
    }

    function HE(OO, yO) {
      let EO, kO = aO(OO),
        LO = Object.assign(function(OO, yO) {
          let EO = {};
          return yO.length && yO.reduce((function(yO, kO) {
            let LO = 0,
              zO = 0,
              nO = yO.length,
              dO = kO[kO.length - 1];
            return kO.forEach(((yO, BO) => {
              let HO = function(OO, yO) {
                  if (OO.node(yO).dummy) {
                    let EO = OO.predecessors(yO);
                    if (EO) return EO.find((yO => OO.node(yO).dummy))
                  }
                }(OO, yO),
                QO = HO ? OO.node(HO).order : nO;
              (HO || yO === dO) && (kO.slice(zO, BO + 1).forEach((yO => {
                let kO = OO.predecessors(yO);
                kO && kO.forEach((kO => {
                  let zO = OO.node(kO),
                    nO = zO.order;
                  (nO < LO || QO < nO) && (!zO.dummy || !OO.node(yO).dummy) && nE(EO, kO, yO)
                }))
              })), zO = BO + 1, LO = QO)
            })), kO
          })), EO
        }(OO, kO), function(OO, yO) {
          let EO = {};

          function kO(yO, kO, LO, zO, nO) {
            Oy(kO, LO).forEach((kO => {
              let LO = yO[kO];
              if (void 0 !== LO && OO.node(LO).dummy) {
                let yO = OO.predecessors(LO);
                yO && yO.forEach((yO => {
                  if (void 0 === yO) return;
                  let kO = OO.node(yO);
                  kO.dummy && (kO.order < zO || kO.order > nO) && nE(EO, yO, LO)
                }))
              }
            }))
          }
          return yO.length && yO.reduce((function(yO, EO) {
            let LO = -1,
              zO = -1,
              nO = 0;
            return EO.forEach(((dO, BO) => {
              if ("border" === OO.node(dO).dummy) {
                let yO = OO.predecessors(dO);
                if (yO && yO.length) {
                  let dO = yO[0];
                  if (void 0 === dO) return;
                  zO = OO.node(dO).order, kO(EO, nO, BO, LO, zO), nO = BO, LO = zO
                }
              }
              kO(EO, nO, EO.length, zO, yO.length)
            })), EO
          })), EO
        }(OO, kO)),
        zO = {};
      ["u", "d"].forEach((nO => {
        EO = "u" === nO ? kO : Object.values(kO).reverse(), ["l", "r"].forEach((kO => {
          "r" === kO && (EO = EO.map((OO => Object.values(OO).reverse())));
          let dO = function(OO, yO, EO, kO, LO) {
              let zO = {},
                nO = {},
                dO = {};
              return yO.forEach((OO => {
                OO.forEach(((OO, yO) => {
                  zO[OO] = OO, nO[OO] = OO, dO[OO] = yO
                }))
              })), yO.forEach((yO => {
                let BO = -1,
                  HO = -1,
                  QO = !1,
                  hO = yO,
                  VO = yO.findIndex((yO => (null == LO ? void 0 : LO.includes(yO)) || QE(yO, OO, LO)));
                VO > 0 && (hO = [yO[VO], ...yO.slice(0, VO), ...yO.slice(VO + 1)], QO = !0), hO.forEach((yO => {
                  var hO;
                  let VO = kO(yO);
                  if (VO && VO.length) {
                    null != LO && LO.includes(yO) && (VO = VO.filter((yO => QE(yO, OO, LO))));
                    let kO = VO.sort(((OO, yO) => {
                        let EO = dO[OO],
                          kO = dO[yO];
                        return (void 0 !== EO ? EO : 0) - (void 0 !== kO ? kO : 0)
                      })),
                      tO = (kO.length - 1) / 2;
                    for (let OO = Math.floor(tO), LO = Math.ceil(tO); OO <= LO; ++OO) {
                      let LO = kO[OO];
                      if (void 0 === LO) continue;
                      let VO = dO[LO];
                      if (void 0 !== VO && nO[yO] === yO && BO < VO && dO[LO] !== HO && !dE(EO, yO, LO)) {
                        let OO = zO[LO];
                        void 0 !== OO && (nO[LO] = yO, nO[yO] = zO[yO] = OO, BO = VO, QO && (BO = -1, HO = null != (hO = dO[LO]) ? hO : -1, QO = !1))
                      }
                    }
                  }
                }))
              })), {
                root: zO,
                align: nO
              }
            }(OO, EO, LO, (yO => ("u" === nO ? OO.predecessors(yO) : OO.successors(yO)) || []), yO),
            BO = BE(OO, EO, dO.root, dO.align, "r" === kO);
          "r" === kO && (BO = Ey(BO, (OO => -OO))), zO[nO + kO] = BO
        }))
      }));
      let nO = function(OO, yO) {
        return Object.values(yO).reduce(((yO, EO) => {
          let kO = Number.NEGATIVE_INFINITY,
            LO = Number.POSITIVE_INFINITY;
          Object.entries(EO).forEach((yO => {
            let [EO, zO] = yO, nO = function(OO, yO) {
              return OO.node(yO).width
            }(OO, EO) / 2;
            kO = Math.max(zO + nO, kO), LO = Math.min(zO - nO, LO)
          }));
          let zO = kO - LO;
          return zO < yO[0] && (yO = [zO, EO]), yO
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(OO, zO);
      return function(OO, yO) {
          let EO = Object.values(yO),
            kO = rO(Math.min, EO),
            LO = rO(Math.max, EO);
          ["u", "d"].forEach((EO => {
            ["l", "r"].forEach((zO => {
              let nO = EO + zO,
                dO = OO[nO];
              if (!dO || dO === yO) return;
              let BO = Object.values(dO),
                HO = kO - rO(Math.min, BO);
              "l" !== zO && (HO = LO - rO(Math.max, BO)), HO && (OO[nO] = Ey(dO, (OO => OO + HO)))
            }))
          }))
        }(zO, nO),
        function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            EO = OO.ul;
          return EO ? Ey(EO, ((EO, kO) => {
            var LO, zO;
            if (yO) {
              let EO = yO.toLowerCase(),
                LO = OO[EO];
              if (LO && void 0 !== LO[kO]) return LO[kO]
            }
            let nO = Object.values(OO).map((OO => {
              let yO = OO[kO];
              return void 0 !== yO ? yO : 0
            })).sort(((OO, yO) => OO - yO));
            return ((null != (LO = nO[1]) ? LO : 0) + (null != (zO = nO[2]) ? zO : 0)) / 2
          })) : {}
        }(zO, OO.graph().align)
    }

    function QE(OO, yO, EO) {
      var kO;
      if (!EO) return !1;
      let LO = null == (kO = yO.node(OO)) ? void 0 : kO.edgeObj;
      if (!LO || yO.node(OO).edgeLabel.reversed) return !1;
      let zO = EO.indexOf(null == LO ? void 0 : LO.v),
        nO = EO.indexOf(null == LO ? void 0 : LO.w);
      return -1 !== zO && -1 !== nO && zO === (nO + 1) % EO.length || zO === (nO - 1) % EO.length
    }

    function hE(OO, yO) {
      (function(OO) {
        let yO = aO(OO),
          EO = OO.graph(),
          kO = EO.ranksep,
          LO = EO.rankalign,
          zO = 0;
        yO.forEach((yO => {
          let EO = yO.reduce(((yO, EO) => {
            var kO;
            let LO = null != (kO = OO.node(EO).height) ? kO : 0;
            return yO > LO ? yO : LO
          }), 0);
          yO.forEach((yO => {
            let kO = OO.node(yO);
            kO.y = "top" === LO ? zO + kO.height / 2 : "bottom" === LO ? zO + EO - kO.height / 2 : zO + EO / 2
          })), zO += EO + kO
        }))
      })(OO = YO(OO)), Object.entries(HE(OO, yO)).forEach((yO => {
        let [EO, kO] = yO;
        return OO.node(EO).x = kO
      }))
    }
    var VE = new WeakMap;

    function tE(OO) {
      return wE(OO, eO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), OO
    }

    function gE(OO, yO, EO) {
      let kO = yO;
      for (; void 0 !== kO;) {
        let yO = OO.parent(kO);
        if (yO === EO) return kO;
        kO = yO
      }
    }

    function wE(OO, yO, EO) {
      var kO;
      let LO = OO.nodes().filter((yO => OO.children(yO).length)),
        zO = {};
      LO.forEach((kO => {
        let LO = OO.node(kO);
        if (LO && LO.rankdir) {
          let nO = new NO({
            multigraph: !0,
            compound: !0
          });
          nO.setGraph({
            rankdir: LO.rankdir
          });
          let dO = OO.children(kO);
          dO.forEach((yO => {
            let EO = {
              ...OO.node(yO)
            };
            nO.setNode(yO, EO);
            let LO = OO.parent(yO);
            LO && LO !== kO && dO.includes(LO) && nO.setParent(yO, LO)
          }));
          let BO = new Set;
          OO.edges().forEach((yO => {
            let EO = gE(OO, yO.v, kO),
              LO = gE(OO, yO.w, kO);
            if (EO && LO && EO !== LO) {
              let kO = `${EO}\0${LO}`;
              BO.has(kO) || (BO.add(kO), nO.setEdge(EO, LO, {
                ...OO.edge(yO)
              }))
            }
          })), wE(nO, yO, EO);
          let HO = vE(nO);
          bE(HO, yO, EO, null), DE(nO, HO);
          let QO = 1 / 0,
            hO = 1 / 0,
            VO = -1 / 0,
            tO = -1 / 0;
          nO.nodes().forEach((OO => {
            if (OO === kO) return;
            let yO = nO.node(OO);
            yO && "number" == typeof yO.x && "number" == typeof yO.y && "number" == typeof yO.width && "number" == typeof yO.height && (QO = Math.min(QO, yO.x - yO.width / 2), VO = Math.max(VO, yO.x + yO.width / 2), hO = Math.min(hO, yO.y - yO.height / 2), tO = Math.max(tO, yO.y + yO.height / 2))
          })), (!isFinite(QO) || !isFinite(hO) || !isFinite(VO) || !isFinite(tO)) && (QO = hO = 0, VO = tO = 0);
          let gO = VO - QO,
            wO = tO - hO;
          zO[kO] = {
            minX: QO,
            Zk: hO,
            maxX: VO,
            vk: tO,
            width: gO,
            height: wO,
            offsetX: QO,
            offsetY: hO
          }, LO._dagreClusterSubgraph = nO
        }
      }));
      let nO = [],
        dO = new Map;
      LO.forEach((yO => {
        let EO = OO.node(yO);
        EO && EO.rankdir && zO[yO] && dO.set(yO, (OO.children(yO) || []).filter((OO => OO !== yO)))
      }));
      let BO = new Set([...dO.values()].flat()),
        HO = new Map;
      dO.forEach(((yO, EO) => {
        BO.has(EO) || HO.set(EO, (yO => {
          let EO = [],
            kO = (OO.children(yO) || []).filter((OO => OO !== yO));
          for (; kO.length > 0;) {
            let yO = kO.shift();
            EO.push(yO), (OO.children(yO) || []).filter((OO => OO !== yO)).forEach((OO => kO.push(OO)))
          }
          return EO
        })(EO))
      }));
      let QO = new Set([...HO.values()].flat()),
        hO = OO => {
          for (let [yO, EO] of HO)
            if (EO.includes(OO)) return yO;
          return OO
        },
        VO = [];
      OO.edges().forEach((yO => {
        (QO.has(yO.v) || QO.has(yO.w)) && VO.push({
          edge: yO,
          label: OO.edge(yO)
        })
      }));
      let tO = new Map;
      QO.forEach((yO => {
        let EO = OO.parent(yO);
        tO.set(yO, "string" == typeof EO ? EO : void 0)
      })), HO.forEach(((yO, EO) => {
        let kO = OO.node(EO),
          LO = [];
        yO.forEach((yO => {
          let EO = OO.node(yO);
          EO && (LO.push({
            id: yO,
            node: EO,
            parent: tO.get(yO)
          }), OO.removeNode(yO))
        }));
        let dO = VO.filter((OO => {
            let {
              edge: EO
            } = OO;
            return yO.includes(EO.v) || yO.includes(EO.w)
          })),
          BO = zO[EO];
        kO && (nO.push({
          clusterId: EO,
          subgraph: kO._dagreClusterSubgraph,
          bounds: BO,
          children: yO,
          removedNodes: LO,
          removedEdges: dO
        }), kO.width = BO.width, kO.height = BO.height)
      }));
      let gO = new Set;
      VO.forEach((yO => {
        let {
          edge: EO,
          label: kO
        } = yO, LO = hO(EO.v), zO = hO(EO.w);
        if (LO !== zO && OO.hasNode(LO) && OO.hasNode(zO)) {
          let yO = `${LO}\0${zO}`;
          gO.has(yO) || (gO.add(yO), OO.setEdge(LO, zO, {
            ...kO,
            width: 0,
            height: 0
          }))
        }
      }));
      let wO = vE(OO),
        bO = bE(wO, yO, EO, null != (kO = VE.get(OO)) ? kO : null);
      VE.set(OO, bO), DE(OO, wO), gO.forEach((yO => {
        let EO = yO.indexOf("\0"),
          kO = yO.slice(0, EO),
          LO = yO.slice(EO + 1);
        OO.hasEdge(kO, LO) && OO.removeEdge(kO, LO)
      })), nO.forEach((yO => {
        let {
          clusterId: EO,
          subgraph: kO,
          bounds: LO,
          removedNodes: zO,
          removedEdges: nO
        } = yO;
        var dO, BO;
        let HO = OO.node(EO),
          QO = null != (dO = null == HO ? void 0 : HO.x) ? dO : 0,
          hO = null != (BO = null == HO ? void 0 : HO.y) ? BO : 0,
          VO = (LO.minX + LO.maxX) / 2,
          tO = (LO.Zk + LO.vk) / 2;
        zO.forEach((yO => {
          let {
            id: EO,
            node: kO,
            parent: LO
          } = yO;
          OO.setNode(EO, kO), void 0 !== LO && OO.setParent(EO, LO)
        })), nO.forEach((yO => {
          let {
            edge: EO,
            label: kO
          } = yO;
          OO.setEdge(EO, kO)
        })), kO.nodes().forEach((yO => {
          if (yO === EO) return;
          let LO = kO.node(yO),
            zO = OO.node(yO);
          zO && LO && "number" == typeof LO.x && "number" == typeof LO.y && (zO.x = QO + (LO.x - VO), zO.y = hO + (LO.y - tO))
        })), delete HO._dagreClusterSubgraph
      })), LO.forEach((yO => {
        var EO, kO;
        let LO = OO.node(yO),
          nO = zO[yO];
        if (LO && LO.rankdir && LO._dagreClusterSubgraph && nO) {
          let zO = LO._dagreClusterSubgraph,
            dO = null != (EO = LO.x) ? EO : 0,
            BO = null != (kO = LO.y) ? kO : 0,
            HO = (nO.minX + nO.maxX) / 2,
            QO = (nO.Zk + nO.vk) / 2;
          zO.nodes().forEach((EO => {
            if (EO === yO) return;
            let kO = zO.node(EO),
              LO = OO.node(EO);
            if (LO && kO && "number" == typeof kO.x && "number" == typeof kO.y) {
              let OO = kO.x - HO,
                yO = kO.y - QO;
              LO.x = dO + OO, LO.y = BO + yO
            }
          })), delete LO._dagreClusterSubgraph
        }
      }))
    }

    function bE(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var LO, zO;
      let nO = !1 !== (null == EO ? void 0 : EO.useDynamic),
        dO = nO && null != (LO = null == kO ? void 0 : kO.graph) ? LO : null,
        BO = nO && null != (zO = null == kO ? void 0 : kO.rawNodes) ? zO : null;
      yO("    makeSpaceForEdgeLabels", (() => function(OO) {
        let yO = OO.graph();
        yO.ranksep /= 2, OO.edges().forEach((EO => {
          var kO;
          let LO = OO.edge(EO);
          LO.minlen *= 2, "c" !== (null != (kO = LO.labelpos) ? kO : "r").toLowerCase() && ("TB" === yO.rankdir || "BT" === yO.rankdir ? LO.width += LO.labeloffset : LO.height += LO.labeloffset)
        }))
      }(OO))), yO("    removeSelfEdges", (() => function(OO) {
        OO.edges().forEach((yO => {
          if (yO.v === yO.w) {
            let EO = OO.node(yO.v);
            EO.selfEdges || (EO.selfEdges = []), EO.selfEdges.push({
              e: yO,
              label: OO.edge(yO)
            }), OO.removeEdge(yO)
          }
        }))
      }(OO))), yO("    acyclic", (() => ty(OO, dO))), yO("    nestingGraph.run", (() => qy(OO))), yO("    rank", (() => iy(YO(OO)))), yO("    injectEdgeLabelProxies", (() => function(OO) {
        OO.edges().forEach((yO => {
          let EO = OO.edge(yO);
          if (EO.width && EO.height) {
            let EO = OO.node(yO.v),
              kO = {
                rank: (OO.node(yO.w).rank - EO.rank) / 2 + EO.rank,
                e: yO
              };
            IO(OO, "edge-proxy", kO, "_ep")
          }
        }))
      }(OO))), yO("    removeEmptyRanks", (() => function(OO) {
        let yO = OO.nodes().map((yO => OO.node(yO).rank)).filter((OO => void 0 !== OO)),
          EO = rO(Math.min, yO),
          kO = [];
        OO.nodes().forEach((yO => {
          let LO = OO.node(yO).rank - EO;
          kO[LO] || (kO[LO] = []), kO[LO].push(yO)
        }));
        let LO = 0,
          zO = OO.graph().nodeRankFactor;
        Array.from(kO).forEach(((yO, EO) => {
          void 0 === yO && EO % zO !== 0 ? --LO : void 0 !== yO && LO && yO.forEach((yO => OO.node(yO).rank += LO))
        }))
      }(OO))), yO("    nestingGraph.cleanup", (() => function(OO) {
        let yO = OO.graph();
        OO.removeNode(yO.nestingRoot), delete yO.nestingRoot, OO.edges().forEach((yO => {
          OO.edge(yO).nestingEdge && OO.removeEdge(yO)
        }))
      }(OO))), yO("    normalizeRanks", (() => function(OO) {
        let yO = OO.nodes().map((yO => {
            let EO = OO.node(yO).rank;
            return void 0 === EO ? Number.MAX_VALUE : EO
          })),
          EO = rO(Math.min, yO);
        OO.nodes().forEach((yO => {
          let kO = OO.node(yO);
          Object.hasOwn(kO, "rank") && (kO.rank -= EO)
        }))
      }(OO))), yO("    assignRankMinMax", (() => function(OO) {
        let yO = 0;
        OO.nodes().forEach((EO => {
          let kO = OO.node(EO);
          kO.borderTop && (kO.minRank = OO.node(kO.borderTop).rank, kO.maxRank = OO.node(kO.borderBottom).rank, yO = Math.max(yO, kO.maxRank))
        })), OO.graph().maxRank = yO
      }(OO))), yO("    removeEdgeLabelProxies", (() => function(OO) {
        OO.nodes().forEach((yO => {
          let EO = OO.node(yO);
          if ("edge-proxy" === EO.dummy) {
            let kO = EO;
            OO.edge(kO.e).labelRank = EO.rank, OO.removeNode(yO)
          }
        }))
      }(OO))), yO("    normalize.run", (() => gy(OO))), yO("    parentDummyChains", (() => uy(OO))), yO("    addBorderSegments", (() => Ny(OO))), yO("    order", (() => EE(OO, EO, BO))), yO("    insertSelfEdges", (() => function(OO) {
        aO(OO).forEach((yO => {
          let EO = 0;
          yO.forEach(((yO, kO) => {
            let LO = OO.node(yO);
            "number" != typeof LO.rank && (LO.rank = 0), LO.order = kO + EO, (LO.selfEdges || []).forEach((yO => {
              IO(OO, "selfedge", {
                width: yO.label.width,
                height: yO.label.height,
                rank: LO.rank,
                order: kO + ++EO,
                e: yO.e,
                edgeLabel: yO.label
              }, "_se"), (!Array.isArray(yO.label.points) || 7 !== yO.label.points.length) && (yO.label.points = [{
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
            })), delete LO.selfEdges
          }))
        }))
      }(OO))), yO("    adjustCoordinateSystem", (() => function(OO) {
        var yO;
        let EO = null == (yO = OO.graph().rankdir) ? void 0 : yO.toLowerCase();
        ("lr" === EO || "rl" === EO) && Xy(OO)
      }(OO))), yO("    position", (() => hE(OO, EO.corePath))), yO("    positionSelfEdges", (() => function(OO) {
        OO.nodes().forEach((yO => {
          let EO = OO.node(yO),
            kO = OO => "number" == typeof OO && isFinite(OO);
          if ("selfedge" === EO.dummy) {
            let LO = EO,
              zO = OO.node(LO.e.v),
              nO = kO(null == zO ? void 0 : zO.x) ? zO.x : 0,
              dO = kO(null == zO ? void 0 : zO.y) ? zO.y : 0,
              BO = kO(null == zO ? void 0 : zO.width) ? zO.width : 0,
              HO = kO(null == zO ? void 0 : zO.height) ? zO.height : 0,
              QO = kO(EO.x) ? EO.x : nO,
              hO = kO(EO.y) ? EO.y : dO,
              VO = BO / 2,
              tO = HO / 2;
            LO.edgeLabel.points = [{
              x: QO + VO,
              y: hO - tO
            }, {
              x: QO + VO,
              y: hO - tO
            }, {
              x: QO,
              y: hO
            }, {
              x: QO - VO,
              y: hO + tO
            }, {
              x: QO - VO,
              y: hO + tO
            }, {
              x: QO,
              y: hO
            }, {
              x: QO,
              y: hO
            }], LO.edgeLabel.x = QO, LO.edgeLabel.y = hO, OO.setEdge(LO.e, LO.edgeLabel), OO.removeNode(yO)
          } else EO && Array.isArray(EO.selfEdges) && EO.selfEdges.forEach((OO => {
            if (!Array.isArray(OO.label.points) || 7 !== OO.label.points.length) {
              let yO = kO(EO.x) ? EO.x : 0,
                LO = kO(EO.y) ? EO.y : 0,
                zO = (kO(EO.width) ? EO.width : 0) / 2,
                nO = (kO(EO.height) ? EO.height : 0) / 2;
              OO.label.points = [{
                x: yO + zO,
                y: LO - nO
              }, {
                x: yO + zO,
                y: LO - nO
              }, {
                x: yO,
                y: LO
              }, {
                x: yO - zO,
                y: LO + nO
              }, {
                x: yO - zO,
                y: LO + nO
              }, {
                x: yO,
                y: LO
              }, {
                x: yO,
                y: LO
              }]
            }
          }))
        }))
      }(OO)));
      let HO = JSON.parse(JSON.stringify(OO._nodes));
      return yO("    removeBorderNodes", (() => function(OO) {
        OO.nodes().forEach((yO => {
          if (OO.children(yO).length) {
            let EO = OO.node(yO),
              kO = OO.node(EO.borderTop),
              LO = OO.node(EO.borderBottom),
              zO = OO.node(EO.borderLeft[EO.borderLeft.length - 1]),
              nO = OO.node(EO.borderRight[EO.borderRight.length - 1]);
            EO.width = Math.abs(nO.x - zO.x), EO.height = Math.abs(LO.y - kO.y), EO.x = zO.x + EO.width / 2, EO.y = kO.y + EO.height / 2
          }
        })), OO.nodes().forEach((yO => {
          "border" === OO.node(yO).dummy && OO.removeNode(yO)
        }))
      }(OO))), yO("    normalize.undo", (() => function(OO) {
        OO.graph().dummyChains.forEach((yO => {
          let EO, kO = OO.node(yO),
            LO = kO.edgeLabel;
          for (OO.setEdge(kO.edgeObj, LO); kO.dummy;) EO = OO.successors(yO)[0], OO.removeNode(yO), LO.points.push({
            x: kO.x,
            y: kO.y
          }), "edge-label" === kO.dummy && (LO.x = kO.x, LO.y = kO.y, LO.width = kO.width, LO.height = kO.height), yO = EO, kO = OO.node(yO)
        }))
      }(OO))), yO("    fixupEdgeLabelCoords", (() => function(OO) {
        OO.edges().forEach((yO => {
          let EO = OO.edge(yO);
          if (Object.hasOwn(EO, "x")) switch (("l" === EO.labelpos || "r" === EO.labelpos) && (EO.width -= EO.labeloffset), EO.labelpos) {
            case "l":
              EO.x -= EO.width / 2 + EO.labeloffset;
              break;
            case "r":
              EO.x += EO.width / 2 + EO.labeloffset
          }
        }))
      }(OO))), yO("    undoCoordinateSystem", (() => Yy(OO))), yO("    translateGraph", (() => function(OO) {
        let yO = Number.POSITIVE_INFINITY,
          EO = 0,
          kO = Number.POSITIVE_INFINITY,
          LO = 0,
          zO = OO.graph(),
          nO = zO.marginx || 0,
          dO = zO.marginy || 0;

        function BO(OO) {
          let zO = OO.x,
            nO = OO.y,
            dO = OO.width,
            BO = OO.height;
          yO = Math.min(yO, zO - dO / 2), EO = Math.max(EO, zO + dO / 2), kO = Math.min(kO, nO - BO / 2), LO = Math.max(LO, nO + BO / 2)
        }
        OO.nodes().forEach((yO => BO(OO.node(yO)))), OO.edges().forEach((yO => {
          let EO = OO.edge(yO);
          Object.hasOwn(EO, "x") && BO(EO)
        })), yO -= nO, kO -= dO, OO.nodes().forEach((EO => {
          let LO = OO.node(EO);
          LO.x -= yO, LO.y -= kO
        })), OO.edges().forEach((EO => {
          let LO = OO.edge(EO);
          LO.points.forEach((OO => {
            OO.x -= yO, OO.y -= kO
          })), Object.hasOwn(LO, "x") && (LO.x -= yO), Object.hasOwn(LO, "y") && (LO.y -= kO)
        })), zO.width = EO - yO + nO, zO.height = LO - kO + dO
      }(OO))), yO("    assignNodeIntersects", (() => function(OO) {
        OO.edges().forEach((yO => {
          if (yO.v === yO.w) return;
          let EO, kO, LO = OO.edge(yO),
            zO = OO.node(yO.v),
            nO = OO.node(yO.w);
          LO.points ? (EO = LO.points[0], kO = LO.points[LO.points.length - 1]) : (LO.points = [], EO = nO, kO = zO), LO.points.unshift(XO(zO, EO)), LO.points.push(XO(nO, kO))
        }))
      }(OO))), yO("    reversePoints", (() => function(OO) {
        OO.edges().forEach((yO => {
          let EO = OO.edge(yO);
          EO.reversed && EO.points.reverse()
        }))
      }(OO))), yO("    acyclic.undo", (() => function(OO) {
        OO.edges().forEach((yO => {
          let EO = OO.edge(yO);
          if (EO.reversed) {
            OO.removeEdge(yO);
            let kO = EO.forwardName;
            delete EO.reversed, delete EO.forwardName, OO.setEdge(yO.w, yO.v, EO, kO)
          }
        }))
      }(OO))), {
        graph: OO,
        rawNodes: HO
      }
    }

    function DE(OO, yO) {
      OO.nodes().forEach((EO => {
        let kO = OO.node(EO),
          LO = yO.node(EO);
        kO && (kO.x = LO.x, kO.y = LO.y, kO.order = LO.order, kO.rank = LO.rank, yO.children(EO).length && (kO.width = LO.width, kO.height = LO.height))
      })), OO.edges().forEach((EO => {
        let kO = OO.edge(EO),
          LO = yO.edge(EO);
        kO.points = LO.points, Object.hasOwn(LO, "x") && (kO.x = LO.x, kO.y = LO.y)
      })), OO.graph().width = yO.graph().width, OO.graph().height = yO.graph().height
    }
    var UE = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      RE = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      KE = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      cE = ["width", "height", "rank"],
      FE = {
        width: 0,
        height: 0
      },
      fE = ["minlen", "weight", "width", "height", "labeloffset"],
      GE = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      ZE = ["labelpos"];

    function vE(OO) {
      let yO = new NO({
          multigraph: !0,
          compound: !0
        }),
        EO = pE(OO.graph());
      return yO.setGraph(Object.assign({}, RE, JE(EO, UE), yy(EO, KE))), OO.nodes().forEach((EO => {
        let kO = JE(pE(OO.node(EO)), cE);
        Object.keys(FE).forEach((OO => {
          void 0 === kO[OO] && (kO[OO] = FE[OO])
        })), yO.setNode(EO, kO);
        let LO = OO.parent(EO);
        void 0 !== LO && yO.setParent(EO, LO)
      })), OO.edges().forEach((EO => {
        let kO = pE(OO.edge(EO));
        yO.setEdge(EO, Object.assign({}, GE, JE(kO, fE), yy(kO, ZE)))
      })), yO
    }

    function JE(OO, yO) {
      return Ey(yy(OO, yO), Number)
    }

    function pE(OO) {
      let yO = {};
      return OO && Object.entries(OO).forEach((OO => {
        let [EO, kO] = OO;
        "string" == typeof EO && (EO = EO.toLowerCase()), yO[EO] = kO
      })), yO
    }

    function mE(OO) {
      let yO = aO(OO),
        EO = new NO({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return OO.nodes().forEach((yO => {
        EO.setNode(yO, {
          label: yO
        }), EO.setParent(yO, "layer" + OO.node(yO).rank)
      })), OO.edges().forEach((OO => EO.setEdge(OO.v, OO.w, {}, OO.name))), yO.forEach(((OO, yO) => {
        let kO = "layer" + yO;
        EO.setNode(kO, {
          rank: "same"
        }), OO.reduce(((OO, yO) => (EO.setEdge(OO, yO, {
          style: "invis"
        }), yO)))
      })), EO
    }
    var jE = {
        time: AO,
        notime: eO
      },
      sE = {
        graphlib: zO,
        version: zy,
        layout: tE,
        debug: mE,
        util: {
          time: AO,
          notime: eO
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);