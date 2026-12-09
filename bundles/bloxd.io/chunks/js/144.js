/*! For license information please see pj3onf.144.0087cb53.chunk.js.LICENSE.txt */
export const id = 144;
export const ids = [144];
export const modules = {
  8446: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Graph: () => He,
      debug: () => zj,
      default: () => Tj,
      graphlib: () => ae,
      layout: () => Aj,
      util: () => Lj,
      version: () => aQ
    });
    var le = Object.defineProperty,
      Me = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? le(ee, Qe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: je
      }) : ee[Qe] = je)(ee, "symbol" != typeof Qe ? Qe + "" : Qe, je),
      ae = {};
    ((ee, Qe) => {
      for (var je in Qe) le(ee, je, {
        get: Qe[je],
        enumerable: !0
      })
    })(ae, {
      Graph: () => He,
      alg: () => Pe
    });
    var Re = Object.defineProperty,
      ne = (ee, Qe) => {
        for (var je in Qe) Re(ee, je, {
          get: Qe[je],
          enumerable: !0
        })
      },
      Ye = class {
        constructor(ee) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ee && (this._isDirected = !("directed" in ee) || ee.directed, this._isMultigraph = "multigraph" in ee && ee.multigraph, this._isCompound = "compound" in ee && ee.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ee) {
          return this._label = ee, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ee) {
          return this._defaultNodeLabelFn = "function" != typeof ee ? () => ee : ee, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ee => 0 === Object.keys(this._in[ee]).length))
        }
        sinks() {
          return this.nodes().filter((ee => 0 === Object.keys(this._out[ee]).length))
        }
        setNodes(ee, Qe) {
          return ee.forEach((ee => {
            void 0 !== Qe ? this.setNode(ee, Qe) : this.setNode(ee)
          })), this
        }
        setNode(ee, Qe) {
          return ee in this._nodes ? (arguments.length > 1 && (this._nodes[ee] = Qe), this) : (this._nodes[ee] = arguments.length > 1 ? Qe : this._defaultNodeLabelFn(ee), this._isCompound && (this._parent[ee] = "\0", this._children[ee] = {}, this._children["\0"][ee] = !0), this._in[ee] = {}, this._preds[ee] = {}, this._out[ee] = {}, this._sucs[ee] = {}, ++this._nodeCount, this)
        }
        node(ee) {
          return this._nodes[ee]
        }
        hasNode(ee) {
          return ee in this._nodes
        }
        removeNode(ee) {
          if (ee in this._nodes) {
            let Qe = ee => this.removeEdge(this._edgeObjs[ee]);
            delete this._nodes[ee], this._isCompound && (this._removeFromParentsChildList(ee), delete this._parent[ee], this.children(ee).forEach((ee => {
              this.setParent(ee)
            })), delete this._children[ee]), Object.keys(this._in[ee]).forEach(Qe), delete this._in[ee], delete this._preds[ee], Object.keys(this._out[ee]).forEach(Qe), delete this._out[ee], delete this._sucs[ee], --this._nodeCount
          }
          return this
        }
        setParent(ee, Qe) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Qe) Qe = "\0";
          else {
            for (let je = Qe += ""; void 0 !== je; je = this.parent(je))
              if (je === ee) throw new Error("Setting " + Qe + " as parent of " + ee + " would create a cycle");
            this.setNode(Qe)
          }
          return this.setNode(ee), this._removeFromParentsChildList(ee), this._parent[ee] = Qe, this._children[Qe][ee] = !0, this
        }
        parent(ee) {
          if (this._isCompound) {
            let Qe = this._parent[ee];
            if ("\0" !== Qe) return Qe
          }
        }
        children() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Qe = this._children[ee];
            if (Qe) return Object.keys(Qe)
          } else {
            if ("\0" === ee) return this.nodes();
            if (this.hasNode(ee)) return []
          }
          return []
        }
        predecessors(ee) {
          let Qe = this._preds[ee];
          if (Qe) return Object.keys(Qe)
        }
        successors(ee) {
          let Qe = this._sucs[ee];
          if (Qe) return Object.keys(Qe)
        }
        neighbors(ee) {
          let Qe = this.predecessors(ee);
          if (Qe) {
            let je = new Set(Qe),
              le = this.successors(ee);
            if (le)
              for (let ee of le) je.add(ee);
            return Array.from(je.values())
          }
        }
        isLeaf(ee) {
          var Qe;
          let je;
          return je = this.isDirected() ? this.successors(ee) : this.neighbors(ee), 0 === (null != (Qe = null == je ? void 0 : je.length) ? Qe : 0)
        }
        filterNodes(ee) {
          let Qe = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Qe.setGraph(this.graph()), Object.entries(this._nodes).forEach((je => {
            let [le, Me] = je;
            ee(le) && Qe.setNode(le, Me)
          })), Object.values(this._edgeObjs).forEach((ee => {
            Qe.hasNode(ee.v) && Qe.hasNode(ee.w) && Qe.setEdge(ee, this.edge(ee))
          }));
          let je = {},
            le = ee => {
              let Me = this.parent(ee);
              return !Me || Qe.hasNode(Me) ? (je[ee] = Me, Me) : Me in je ? je[Me] : le(Me)
            };
          return this._isCompound && Qe.nodes().forEach((ee => Qe.setParent(ee, le(ee)))), Qe
        }
        setDefaultEdgeLabel(ee) {
          return this._defaultEdgeLabelFn = "function" != typeof ee ? () => ee : ee, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ee, Qe) {
          return ee.reduce(((ee, je) => (void 0 !== Qe ? this.setEdge(ee, je, Qe) : this.setEdge(ee, je), je))), this
        }
        setEdge(ee, Qe, je, le) {
          let Me, ae, Re, ne, Ye = !1;
          "object" == typeof ee && null !== ee && "v" in ee ? (Me = ee.v, ae = ee.w, Re = ee.name, 2 === arguments.length && (ne = Qe, Ye = !0)) : (Me = ee, ae = Qe, Re = le, arguments.length > 2 && (ne = je, Ye = !0)), Me = "" + Me, ae = "" + ae, void 0 !== Re && (Re = "" + Re);
          let oe = Ke(this._isDirected, Me, ae, Re);
          if (oe in this._edgeLabels) return Ye && (this._edgeLabels[oe] = ne), this;
          if (void 0 !== Re && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Me), this.setNode(ae), this._edgeLabels[oe] = Ye ? ne : this._defaultEdgeLabelFn(Me, ae, Re);
          let ie = function(ee, Qe, je, le) {
            let Me = "" + Qe,
              ae = "" + je;
            if (!ee && Me > ae) {
              let ee = Me;
              Me = ae, ae = ee
            }
            let Re = {
              v: Me,
              w: ae
            };
            return le && (Re.name = le), Re
          }(this._isDirected, Me, ae, Re);
          return Me = ie.v, ae = ie.w, Object.freeze(ie), this._edgeObjs[oe] = ie, re(this._preds[ae], Me), re(this._sucs[Me], ae), this._in[ae][oe] = ie, this._out[Me][oe] = ie, this._edgeCount++, this
        }
        edge(ee, Qe, je) {
          let le = 1 === arguments.length ? ie(this._isDirected, ee) : Ke(this._isDirected, ee, Qe, je);
          return this._edgeLabels[le]
        }
        edgeAsObj(ee, Qe, je) {
          let le = 1 === arguments.length ? this.edge(ee) : this.edge(ee, Qe, je);
          return "object" != typeof le || null === le ? {
            label: le
          } : le
        }
        hasEdge(ee, Qe, je) {
          return (1 === arguments.length ? ie(this._isDirected, ee) : Ke(this._isDirected, ee, Qe, je)) in this._edgeLabels
        }
        removeEdge(ee, Qe, je) {
          let le = 1 === arguments.length ? ie(this._isDirected, ee) : Ke(this._isDirected, ee, Qe, je),
            Me = this._edgeObjs[le];
          if (Me) {
            let ee = Me.v,
              Qe = Me.w;
            delete this._edgeLabels[le], delete this._edgeObjs[le], oe(this._preds[Qe], ee), oe(this._sucs[ee], Qe), delete this._in[Qe][le], delete this._out[ee][le], this._edgeCount--
          }
          return this
        }
        inEdges(ee, Qe) {
          return this.isDirected() ? this.filterEdges(this._in[ee], ee, Qe) : this.nodeEdges(ee, Qe)
        }
        outEdges(ee, Qe) {
          return this.isDirected() ? this.filterEdges(this._out[ee], ee, Qe) : this.nodeEdges(ee, Qe)
        }
        nodeEdges(ee, Qe) {
          if (ee in this._nodes) return this.filterEdges({
            ...this._in[ee],
            ...this._out[ee]
          }, ee, Qe)
        }
        _removeFromParentsChildList(ee) {
          delete this._children[this._parent[ee]][ee]
        }
        filterEdges(ee, Qe, je) {
          if (!ee) return;
          let le = Object.values(ee);
          return je ? le.filter((ee => ee.v === Qe && ee.w === je || ee.v === je && ee.w === Qe)) : le
        }
      };

    function re(ee, Qe) {
      ee[Qe] ? ee[Qe]++ : ee[Qe] = 1
    }

    function oe(ee, Qe) {
      void 0 !== ee[Qe] && !--ee[Qe] && delete ee[Qe]
    }

    function Ke(ee, Qe, je, le) {
      let Me = "" + Qe,
        ae = "" + je;
      if (!ee && Me > ae) {
        let ee = Me;
        Me = ae, ae = ee
      }
      return Me + "\x01" + ae + "\x01" + (void 0 === le ? "\0" : le)
    }

    function ie(ee, Qe) {
      return Ke(ee, Qe.v, Qe.w, Qe.name)
    }

    function Ae(ee) {
      let Qe = {
          options: {
            directed: ee.isDirected(),
            multigraph: ee.isMultigraph(),
            compound: ee.isCompound()
          },
          nodes: we(ee),
          edges: fe(ee)
        },
        je = ee.graph();
      return void 0 !== je && (Qe.value = structuredClone(je)), Qe
    }

    function we(ee) {
      return ee.nodes().map((Qe => {
        let je = ee.node(Qe),
          le = ee.parent(Qe),
          Me = {
            v: Qe
          };
        return void 0 !== je && (Me.value = je), void 0 !== le && (Me.parent = le), Me
      }))
    }

    function fe(ee) {
      return ee.edges().map((Qe => {
        let je = ee.edge(Qe),
          le = {
            v: Qe.v,
            w: Qe.w
          };
        return void 0 !== Qe.name && (le.name = Qe.name), void 0 !== je && (le.value = je), le
      }))
    }

    function Ne(ee) {
      let Qe = new Ye(ee.options);
      return void 0 !== ee.value && Qe.setGraph(ee.value), ee.nodes.forEach((ee => {
        Qe.setNode(ee.v, ee.value), ee.parent && Qe.setParent(ee.v, ee.parent)
      })), ee.edges.forEach((ee => {
        Qe.setEdge({
          v: ee.v,
          w: ee.w,
          name: ee.name
        }, ee.value)
      })), Qe
    }
    ne({}, {
      read: () => Ne,
      write: () => Ae
    });
    var Pe = {};
    ne(Pe, {
      CycleException: () => ze,
      bellmanFord: () => pe,
      components: () => ce,
      dijkstra: () => he,
      dijkstraAll: () => Ge,
      findCycles: () => ge,
      floydWarshall: () => Be,
      isAcyclic: () => Te,
      postorder: () => We,
      preorder: () => Ce,
      prim: () => ye,
      shortestPaths: () => Ie,
      tarjan: () => Fe,
      topsort: () => Le
    });
    var me = () => 1;

    function pe(ee, Qe, je, le) {
      return function(ee, Qe, je, le) {
        let Me, ae = {},
          Re = 0,
          ne = ee.nodes(),
          Ye = function(ee) {
            let Qe = ae[ee.v],
              le = ae[ee.w];
            if (!Qe || !le) return;
            let Re = je(ee);
            Qe.distance + Re < le.distance && (ae[ee.w] = {
              distance: Qe.distance + Re,
              predecessor: ee.v
            }, Me = !0)
          },
          re = function() {
            ne.forEach((function(ee) {
              le(ee).forEach((function(Qe) {
                let je = Qe.v === ee ? Qe.v : Qe.w,
                  le = je === Qe.v ? Qe.w : Qe.v;
                Ye({
                  v: je,
                  w: le
                })
              }))
            }))
          };
        ne.forEach((function(ee) {
          let je = ee === Qe ? 0 : Number.POSITIVE_INFINITY;
          ae[ee] = {
            distance: je,
            predecessor: ""
          }
        }));
        let oe = ne.length;
        for (let Ke = 1; Ke < oe && (Me = !1, Re++, re(), Me); Ke++);
        if (Re === oe - 1 && (Me = !1, re(), Me)) throw new Error("The graph contains a negative weight cycle");
        return ae
      }(ee, String(Qe), je || me, le || function(Qe) {
        var je;
        return null != (je = ee.outEdges(Qe)) ? je : []
      })
    }

    function ce(ee) {
      let Qe, je = {},
        le = [];

      function Me(le) {
        var ae, Re;
        le in je || (je[le] = !0, Qe.push(le), null == (ae = ee.successors(le)) || ae.forEach(Me), null == (Re = ee.predecessors(le)) || Re.forEach(Me))
      }
      return ee.nodes().forEach((function(ee) {
        Qe = [], Me(ee), Qe.length && le.push(Qe)
      })), le
    }
    var ve = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ee => ee.key))
        }
        has(ee) {
          return ee in this._keyIndices
        }
        priority(ee) {
          let Qe = this._keyIndices[ee];
          if (void 0 !== Qe) return this._arr[Qe].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ee, Qe) {
          let je = this._keyIndices,
            le = String(ee);
          if (!(le in je)) {
            let ee = this._arr,
              Me = ee.length;
            return je[le] = Me, ee.push({
              key: le,
              priority: Qe
            }), this._decrease(Me), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ee = this._arr.pop();
          return delete this._keyIndices[ee.key], this._heapify(0), ee.key
        }
        decrease(ee, Qe) {
          let je = this._keyIndices[ee];
          if (void 0 === je) throw new Error(`Key not found: ${ee}`);
          let le = this._arr[je].priority;
          if (Qe > le) throw new Error(`New priority is greater than current priority. Key: ${ee} Old: ${le} New: ${Qe}`);
          this._arr[je].priority = Qe, this._decrease(je)
        }
        _heapify(ee) {
          let Qe = this._arr,
            je = 2 * ee,
            le = je + 1,
            Me = ee;
          je < Qe.length && (Me = Qe[je].priority < Qe[Me].priority ? je : Me, le < Qe.length && (Me = Qe[le].priority < Qe[Me].priority ? le : Me), Me !== ee && (this._swap(ee, Me), this._heapify(Me)))
        }
        _decrease(ee) {
          let Qe, je = this._arr,
            le = je[ee].priority;
          for (; 0 !== ee && (Qe = ee >> 1, !(je[Qe].priority < le));) this._swap(ee, Qe), ee = Qe
        }
        _swap(ee, Qe) {
          let je = this._arr,
            le = this._keyIndices,
            Me = je[ee],
            ae = je[Qe];
          je[ee] = ae, je[Qe] = Me, le[ae.key] = ee, le[Me.key] = Qe
        }
      },
      Se = () => 1;

    function he(ee, Qe, je, le) {
      return function(ee, Qe, je, le) {
        let Me, ae, Re = {},
          ne = new ve,
          Ye = function(ee) {
            let Qe = ee.v !== Me ? ee.v : ee.w,
              le = Re[Qe];
            if (!le) return;
            let Ye = je(ee),
              re = ae.distance + Ye;
            if (Ye < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ee + " Weight: " + Ye);
            re < le.distance && (le.distance = re, le.predecessor = Me, ne.decrease(Qe, re))
          };
        for (ee.nodes().forEach((function(ee) {
            let je = ee === Qe ? 0 : Number.POSITIVE_INFINITY;
            Re[ee] = {
              distance: je,
              predecessor: ""
            }, ne.add(ee, je)
          })); ne.size() > 0;) {
          Me = ne.removeMin();
          let ee = Re[Me];
          if (!ee || ee.distance === Number.POSITIVE_INFINITY) break;
          ae = ee, le(Me).forEach(Ye)
        }
        return Re
      }(ee, String(Qe), je || Se, le || function(Qe) {
        var je;
        return null != (je = ee.outEdges(Qe)) ? je : []
      })
    }

    function Ge(ee, Qe, je) {
      return ee.nodes().reduce((function(le, Me) {
        return le[Me] = he(ee, Me, Qe, je), le
      }), {})
    }

    function Fe(ee) {
      let Qe = 0,
        je = [],
        le = {},
        Me = [];

      function ae(Re) {
        var ne;
        let Ye = le[Re] = {
          onStack: !0,
          lowlink: Qe,
          index: Qe++
        };
        if (je.push(Re), null == (ne = ee.successors(Re)) || ne.forEach((function(ee) {
            if (ee in le) {
              let Qe = le[ee];
              null != Qe && Qe.onStack && (Ye.lowlink = Math.min(Ye.lowlink, Qe.index))
            } else {
              ae(ee);
              let Qe = le[ee];
              Qe && (Ye.lowlink = Math.min(Ye.lowlink, Qe.lowlink))
            }
          })), Ye.lowlink === Ye.index) {
          let ee, Qe = [];
          do {
            ee = je.pop();
            let Me = le[ee];
            Me && (Me.onStack = !1), Qe.push(ee)
          } while (Re !== ee);
          Me.push(Qe)
        }
      }
      return ee.nodes().forEach((function(ee) {
        ee in le || ae(ee)
      })), Me
    }

    function ge(ee) {
      return Fe(ee).filter((function(Qe) {
        var je;
        let le = Qe[0];
        return !!le && (Qe.length > 1 || 1 === Qe.length && (null != (je = ee.outEdges(le, le)) ? je : []).length > 0)
      }))
    }
    var te = () => 1;

    function Be(ee, Qe, je) {
      return function(ee, Qe, je) {
        let le = {},
          Me = ee.nodes();
        return Me.forEach((function(ee) {
          let ae = {};
          le[ee] = ae, ae[ee] = {
            distance: 0,
            predecessor: ""
          }, Me.forEach((function(Qe) {
            ee !== Qe && (ae[Qe] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), je(ee).forEach((function(je) {
            let le = je.v === ee ? je.w : je.v,
              Me = Qe(je);
            ae[le] = {
              distance: Me,
              predecessor: ee
            }
          }))
        })), Me.forEach((function(ee) {
          let Qe = le[ee];
          Qe && Me.forEach((function(je) {
            let ae = le[je];
            ae && Me.forEach((function(je) {
              let le = ae[ee],
                Me = Qe[je],
                Re = ae[je];
              if (le && Me && Re) {
                let ee = le.distance + Me.distance;
                ee < Re.distance && (Re.distance = ee, Re.predecessor = Me.predecessor)
              }
            }))
          }))
        })), le
      }(ee, Qe || te, je || function(Qe) {
        var je;
        return null != (je = ee.outEdges(Qe)) ? je : []
      })
    }
    var ze = class extends Error {
      constructor(ee) {
        super(ee), this.name = "CycleException"
      }
    };

    function Le(ee) {
      let Qe = {},
        je = {},
        le = [];
      if (ee.sinks().forEach((function Me(ae) {
          var Re;
          if (ae in je) throw new ze;
          ae in Qe || (je[ae] = !0, Qe[ae] = !0, null == (Re = ee.predecessors(ae)) || Re.forEach(Me), delete je[ae], le.push(ae))
        })), Object.keys(Qe).length !== ee.nodeCount()) throw new ze;
      return le
    }

    function Te(ee) {
      try {
        Le(ee)
      } catch (Qe) {
        if (Qe instanceof ze) return !1;
        throw Qe
      }
      return !0
    }

    function Ue(ee, Qe, je, le, Me) {
      Array.isArray(Qe) || (Qe = [Qe]);
      let ae = Qe => {
          var je;
          return null != (je = ee.isDirected() ? ee.successors(Qe) : ee.neighbors(Qe)) ? je : []
        },
        Re = {};
      return Qe.forEach((function(Qe) {
        if (!ee.hasNode(Qe)) throw new Error("Graph does not have node: " + Qe);
        Me = qe(ee, Qe, "post" === je, Re, ae, le, Me)
      })), Me
    }

    function qe(ee, Qe, je, le, Me, ae, Re) {
      return Qe in le || (le[Qe] = !0, je || (Re = ae(Re, Qe)), Me(Qe).forEach((function(Qe) {
        Re = qe(ee, Qe, je, le, Me, ae, Re)
      })), je && (Re = ae(Re, Qe))), Re
    }

    function Je(ee, Qe, je) {
      return Ue(ee, Qe, je, (function(ee, Qe) {
        return ee.push(Qe), ee
      }), [])
    }

    function We(ee, Qe) {
      return Je(ee, Qe, "post")
    }

    function Ce(ee, Qe) {
      return Je(ee, Qe, "pre")
    }

    function ye(ee, Qe) {
      var je;
      let le, Me = new Ye,
        ae = {},
        Re = new ve;

      function ne(ee) {
        let je = ee.v === le ? ee.w : ee.v,
          Me = Re.priority(je);
        if (void 0 !== Me) {
          let ne = Qe(ee);
          ne < Me && (ae[je] = le, Re.decrease(je, ne))
        }
      }
      if (0 === ee.nodeCount()) return Me;
      ee.nodes().forEach((function(ee) {
        Re.add(ee, Number.POSITIVE_INFINITY), Me.setNode(ee)
      }));
      let re = ee.nodes()[0];
      void 0 !== re && Re.decrease(re, 0);
      let oe = !1;
      for (; Re.size() > 0;) {
        if (le = Re.removeMin(), le in ae) Me.setEdge(le, ae[le]);
        else {
          if (oe) throw new Error("Input graph is not connected: " + ee);
          oe = !0
        }
        null == (je = ee.nodeEdges(le)) || je.forEach(ne)
      }
      return Me
    }

    function Ie(ee, Qe, je, le) {
      return function(ee, Qe, je, le) {
        if (void 0 === je) return he(ee, Qe, je, le);
        let Me = !1,
          ae = ee.nodes();
        for (let Re = 0; Re < ae.length; Re++) {
          let ne = ae[Re];
          if (void 0 === ne) continue;
          let Ye = le(ne);
          for (let ee = 0; ee < Ye.length; ee++) {
            let Qe = Ye[ee];
            if (!Qe) continue;
            let le = Qe.v === ne ? Qe.v : Qe.w;
            je({
              v: le,
              w: le === Qe.v ? Qe.w : Qe.v
            }) < 0 && (Me = !0)
          }
          if (Me) return pe(ee, Qe, je, le)
        }
        return he(ee, Qe, je, le)
      }(ee, Qe, je, null != le ? le : Qe => {
        var je;
        return null != (je = ee.outEdges(Qe)) ? je : []
      })
    }
    var He = Ye;

    function se(ee, Qe, je, le) {
      let Me = le;
      for (; ee.hasNode(Me);) Me = De(le);
      return je.dummy = Qe, ee.setNode(Me, je), Me
    }

    function be(ee) {
      let Qe = new He({
        multigraph: ee.isMultigraph()
      }).setGraph(ee.graph());
      return ee.nodes().forEach((je => {
        ee.children(je).length || Qe.setNode(je, ee.node(je))
      })), ee.edges().forEach((je => {
        Qe.setEdge(je, ee.edge(je))
      })), Qe
    }

    function de(ee, Qe) {
      let je, le, Me = ee.x,
        ae = ee.y,
        Re = Qe.x - Me,
        ne = Qe.y - ae,
        Ye = ee.width / 2,
        re = ee.height / 2;
      if (!Re && !ne) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(ne) * Ye > Math.abs(Re) * re ? (ne < 0 && (re = -re), je = re * Re / ne, le = re) : (Re < 0 && (Ye = -Ye), je = Ye, le = Ye * ne / Re), {
        x: Me + je,
        y: ae + le
      }
    }

    function ke(ee) {
      let Qe = eQ(Ee(ee) + 1).map((() => []));
      return ee.nodes().forEach((je => {
        let le = ee.node(je),
          Me = le.rank;
        void 0 !== Me && (Qe[Me] || (Qe[Me] = []), Qe[Me][le.order] = je)
      })), Qe
    }

    function Oe(ee, Qe, je, le) {
      let Me = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Me.rank = je, Me.order = le), se(ee, "border", Me, Qe)
    }
    var Xe = 65535;

    function xe(ee, Qe) {
      if (Qe.length > Xe) {
        let je = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xe,
            je = [];
          for (let le = 0; le < ee.length; le += Qe) {
            let Me = ee.slice(le, le + Qe);
            je.push(Me)
          }
          return je
        }(Qe);
        return ee(...je.map((Qe => ee(...Qe))))
      }
      return ee(...Qe)
    }

    function Ee(ee) {
      let Qe = ee.nodes().map((Qe => {
        let je = ee.node(Qe).rank;
        return void 0 === je ? Number.MIN_VALUE : je
      }));
      return xe(Math.max, Qe)
    }

    function Ve(ee, Qe) {
      let je = Date.now();
      try {
        return Qe()
      } finally {
        console.log(ee + " time: " + (Date.now() - je) + "ms")
      }
    }

    function ue(ee, Qe) {
      return Qe()
    }
    var Ze = 0;

    function De(ee) {
      return ee + "" + ++Ze
    }

    function eQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Qe && (Qe = ee, ee = 0);
      let le = ee => ee < Qe;
      je < 0 && (le = ee => Qe < ee);
      let Me = [];
      for (let ae = ee; le(ae); ae += je) Me.push(ae);
      return Me
    }

    function QQ(ee, Qe) {
      let je = {};
      for (let le of Qe) void 0 !== ee[le] && (je[le] = ee[le]);
      return je
    }

    function jQ(ee, Qe) {
      let je;
      return je = "string" == typeof Qe ? ee => ee[Qe] : Qe, Object.entries(ee).reduce(((ee, Qe) => {
        let [le, Me] = Qe;
        return ee[le] = je(Me, le), ee
      }), {})
    }
    var lQ = "\0";

    function MQ(ee, Qe, je) {
      var le, Me, ae, Re, ne, Ye;
      if (!(ee && Qe && je && "edge" === Qe.dummy && "edge" === je.dummy && Qe.edgeObj && je.edgeObj && ee[Qe.edgeObj.v] && ee[je.edgeObj.v] && ee[Qe.edgeObj.w] && ee[je.edgeObj.w])) return 0;
      let re = !0;
      Qe.edgeObj.w === je.edgeObj.w && (re = !1);
      let oe = re ? null != (Me = null == (le = ee[Qe.edgeObj.v]) ? void 0 : le.rank) ? Me : NaN : null != (Re = null == (ae = ee[Qe.edgeObj.w]) ? void 0 : ae.rank) ? Re : NaN,
        Ke = Object.entries(ee).find((ee => {
          var je, le;
          return (null == (je = ee[1].edgeObj) ? void 0 : je.v) === Qe.edgeObj.v && (null == (le = ee[1].edgeObj) ? void 0 : le.w) === Qe.edgeObj.w && ee[1].rank === oe
        })),
        ie = Object.entries(ee).find((ee => {
          var Qe, le;
          return (null == (Qe = ee[1].edgeObj) ? void 0 : Qe.v) === je.edgeObj.v && (null == (le = ee[1].edgeObj) ? void 0 : le.w) === je.edgeObj.w && ee[1].rank === oe
        }));
      if (!Ke || !ie) return 0;
      let Ae = null != (ne = Ke[1].order) ? ne : NaN,
        we = null != (Ye = ie[1].order) ? Ye : NaN;
      return isNaN(Ae - we) ? 0 : Ae - we
    }
    var aQ = "3.1.1";

    function RQ(ee) {
      ee._prev._next = ee._next, ee._next._prev = ee._prev, delete ee._next, delete ee._prev
    }

    function nQ(ee, Qe) {
      if ("_next" !== ee && "_prev" !== ee) return Qe
    }
    var YQ = class {
        constructor() {
          Me(this, "_sentinel");
          let ee = {};
          ee._next = ee._prev = ee, this._sentinel = ee
        }
        dequeue() {
          let ee = this._sentinel,
            Qe = ee._prev;
          if (Qe !== ee) return RQ(Qe), Qe
        }
        enqueue(ee) {
          let Qe = this._sentinel;
          ee._prev && ee._next && RQ(ee), ee._next = Qe._next, Qe._next._prev = ee, Qe._next = ee, ee._prev = Qe
        }
        toString() {
          let ee = [],
            Qe = this._sentinel,
            je = Qe._prev;
          for (; je !== Qe;) ee.push(JSON.stringify(je, nQ)), je = je._prev;
          return "[" + ee.join(", ") + "]"
        }
      },
      rQ = () => 1;

    function oQ(ee, Qe) {
      if (ee.nodeCount() <= 1) return [];
      let je = function(ee, Qe) {
        let je = new He,
          le = 0,
          Me = 0;
        ee.nodes().forEach((ee => {
          je.setNode(ee, {
            v: ee,
            in: 0,
            out: 0
          })
        })), ee.edges().forEach((ee => {
          let ae = je.edge(ee.v, ee.w) || 0,
            Re = Qe(ee),
            ne = ae + Re;
          je.setEdge(ee.v, ee.w, ne);
          let Ye = je.node(ee.v),
            re = je.node(ee.w);
          Me = Math.max(Me, Ye.out += Re), le = Math.max(le, re.in += Re)
        }));
        let ae = function(ee) {
            let Qe = [];
            for (let je = 0; je < ee; je++) Qe.push(je);
            return Qe
          }(Me + le + 3).map((() => new YQ)),
          Re = le + 1;
        return je.nodes().forEach((ee => {
          iQ(ae, Re, je.node(ee))
        })), {
          graph: je,
          buckets: ae,
          zeroIdx: Re
        }
      }(ee, Qe || rQ);
      return function(ee, Qe, je) {
        var le;
        let Me, ae = [],
          Re = Qe[Qe.length - 1],
          ne = Qe[0];
        for (; ee.nodeCount();) {
          for (; Me = ne.dequeue();) KQ(ee, Qe, je, Me);
          for (; Me = Re.dequeue();) KQ(ee, Qe, je, Me);
          if (ee.nodeCount())
            for (let Re = Qe.length - 2; Re > 0; --Re)
              if (Me = null == (le = Qe[Re]) ? void 0 : le.dequeue(), Me) {
                ae = ae.concat(KQ(ee, Qe, je, Me, !0) || []);
                break
              }
        }
        return ae
      }(je.graph, je.buckets, je.zeroIdx).flatMap((Qe => ee.outEdges(Qe.v, Qe.w) || []))
    }

    function KQ(ee, Qe, je, le, Me) {
      let ae = [],
        Re = Me ? ae : void 0;
      return (ee.inEdges(le.v) || []).forEach((le => {
        let Re = ee.edge(le),
          ne = ee.node(le.v);
        Me && ae.push({
          v: le.v,
          w: le.w
        }), ne.out -= Re, iQ(Qe, je, ne)
      })), (ee.outEdges(le.v) || []).forEach((le => {
        let Me = ee.edge(le),
          ae = le.w,
          Re = ee.node(ae);
        Re.in -= Me, iQ(Qe, je, Re)
      })), ee.removeNode(le.v), Re
    }

    function iQ(ee, Qe, je) {
      var le, Me, ae;
      je.out ? je.in ? null == (ae = ee[je.out - je.in + Qe]) || ae.enqueue(je) : null == (Me = ee[ee.length - 1]) || Me.enqueue(je) : null == (le = ee[0]) || le.enqueue(je)
    }

    function AQ(ee, Qe) {
      var je;
      ("greedy" === ee.graph().acyclicer ? oQ(ee, (je = ee, ee => je.edge(ee).weight)) : function(ee, Qe) {
        let je = [],
          le = {},
          Me = {};

        function ae(Qe) {
          Object.hasOwn(Me, Qe) || (Me[Qe] = !0, le[Qe] = !0, ee.outEdges(Qe).forEach((ee => {
            Object.hasOwn(le, ee.w) ? je.push(ee) : ae(ee.w)
          })), delete le[Qe])
        }

        function Re(ae) {
          var ne;
          Object.hasOwn(Me, ae) || (Me[ae] = !0, le[ae] = !0, null == (ne = ee.outEdges(ae)) || ne.forEach((Me => {
            var ne, Ye;
            Object.hasOwn(le, Me.w) || (null == (ne = Qe.node(ae)) ? void 0 : ne.rank) > (null == (Ye = Qe.node(Me.w)) ? void 0 : Ye.rank) && function(ee, Qe, je) {
              let le = new Set;

              function Me(Qe) {
                var ae;
                if (ee.sources().includes(Qe)) return !0;
                le.add(Qe);
                for (let Re of null != (ae = ee.inEdges(Qe)) ? ae : [])
                  if ((Re.v !== je.v || Re.w !== je.w) && !le.has(Re.v) && Me(Re.v)) return !0;
                return !1
              }
              return Me(Qe)
            }(ee, Me.w, Me) ? je.push(Me) : Re(Me.w)
          })), delete le[ae])
        }
        let ne = ae;
        return Qe && "function" == typeof Qe.node && (ne = Re), ee.sources().forEach(ne), ee.nodes().forEach(ne), je
      }(ee, null != Qe ? Qe : null)).forEach((Qe => {
        let je = ee.edge(Qe);
        ee.removeEdge(Qe), je.forwardName = Qe.name, je.reversed = !0, ee.setEdge(Qe.w, Qe.v, je, De("rev"))
      }))
    }

    function wQ(ee) {
      ee.graph().dummyChains = [], ee.edges().forEach((Qe => function(ee, Qe) {
        let je, le, Me, ae = Qe.v,
          Re = ee.node(ae).rank,
          ne = Qe.w,
          Ye = ee.node(ne).rank,
          re = Qe.name,
          oe = ee.edge(Qe),
          Ke = oe.labelRank;
        if (Ye === Re + 1) return;
        for (ee.removeEdge(Qe), Me = 0, ++Re; Re < Ye; ++Me, ++Re) oe.points = [], le = {
          width: 0,
          height: 0,
          edgeLabel: oe,
          edgeObj: Qe,
          rank: Re
        }, je = se(ee, "edge", le, "_d"), Re === Ke && (le.width = oe.width, le.height = oe.height, le.dummy = "edge-label", le.labelpos = oe.labelpos), ee.setEdge(ae, je, {
          weight: oe.weight
        }, re), 0 === Me && ee.graph().dummyChains.push(je), ae = je;
        ee.setEdge(ae, ne, {
          weight: oe.weight
        }, re)
      }(ee, Qe)))
    }

    function fQ(ee) {
      let Qe = {};
      ee.sources().forEach((function je(le) {
        let Me = ee.node(le);
        if (Object.hasOwn(Qe, le)) return Me.rank;
        Qe[le] = !0;
        let ae = ee.outEdges(le),
          Re = ae ? ae.map((Qe => null == Qe ? Number.POSITIVE_INFINITY : je(Qe.w) - ee.edge(Qe).minlen)) : [],
          ne = xe(Math.min, Re);
        return ne === Number.POSITIVE_INFINITY && (ne = 0), Me.rank = ne
      }))
    }

    function NQ(ee, Qe) {
      return ee.node(Qe.w).rank - ee.node(Qe.v).rank - ee.edge(Qe).minlen
    }
    var PQ = function(ee) {
      let Qe = new He({
          directed: !1
        }),
        je = ee.nodes();
      if (0 === je.length) throw new Error("Graph must have at least one node");
      let le, Me, ae = je[0],
        Re = ee.nodeCount();
      for (Qe.setNode(ae, {}); mQ(Qe, ee) < Re && (le = pQ(Qe, ee), le);) Me = Qe.hasNode(le.v) ? NQ(ee, le) : -NQ(ee, le), cQ(Qe, ee, Me);
      return Qe
    };

    function mQ(ee, Qe) {
      return ee.nodes().forEach((function je(le) {
        let Me = Qe.nodeEdges(le);
        Me && Me.forEach((Me => {
          let ae = Me.v,
            Re = le === ae ? Me.w : ae;
          !ee.hasNode(Re) && !NQ(Qe, Me) && (ee.setNode(Re, {}), ee.setEdge(le, Re, {}), je(Re))
        }))
      })), ee.nodeCount()
    }

    function pQ(ee, Qe) {
      return Qe.edges().reduce(((je, le) => {
        let Me = Number.POSITIVE_INFINITY;
        return ee.hasNode(le.v) !== ee.hasNode(le.w) && (Me = NQ(Qe, le)), Me < je[0] ? [Me, le] : je
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function cQ(ee, Qe, je) {
      ee.nodes().forEach((ee => Qe.node(ee).rank += je))
    }
    var {
      preorder: vQ,
      postorder: SQ
    } = Pe, hQ = GQ;

    function GQ(ee) {
      ee = function(ee) {
        let Qe = (new He).setGraph(ee.graph());
        return ee.nodes().forEach((je => Qe.setNode(je, ee.node(je)))), ee.edges().forEach((je => {
          let le = Qe.edge(je.v, je.w) || {
              weight: 0,
              minlen: 1
            },
            Me = ee.edge(je);
          Qe.setEdge(je.v, je.w, {
            weight: le.weight + Me.weight,
            minlen: Math.max(le.minlen, Me.minlen)
          })
        })), Qe
      }(ee), fQ(ee);
      let Qe, je, le = PQ(ee);
      for (tQ(le), FQ(le, ee); Qe = zQ(le);) je = LQ(le, ee, Qe), TQ(le, ee, Qe, je)
    }

    function FQ(ee, Qe) {
      let je = SQ(ee, ee.nodes());
      je = je.slice(0, je.length - 1), je.forEach((je => function(ee, Qe, je) {
        let le = ee.node(je).parent,
          Me = ee.edge(je, le);
        Me.cutvalue = gQ(ee, Qe, je)
      }(ee, Qe, je)))
    }

    function gQ(ee, Qe, je) {
      let le = ee.node(je).parent,
        Me = !0,
        ae = Qe.edge(je, le),
        Re = 0;
      ae || (Me = !1, ae = Qe.edge(le, je)), Re = ae.weight;
      let ne = Qe.nodeEdges(je);
      return ne && ne.forEach((ae => {
        let ne = ae.v === je,
          Ye = ne ? ae.w : ae.v;
        if (Ye !== le) {
          let le = ne === Me,
            re = Qe.edge(ae).weight;
          if (Re += le ? re : -re, function(ee, Qe, je) {
              return ee.hasEdge(Qe, je)
            }(ee, je, Ye)) {
            let Qe = ee.edge(je, Ye).cutvalue;
            Re += le ? -Qe : Qe
          }
        }
      })), Re
    }

    function tQ(ee, Qe) {
      arguments.length < 2 && (Qe = ee.nodes()[0]), BQ(ee, {}, 1, Qe)
    }

    function BQ(ee, Qe, je, le, Me) {
      let ae = je,
        Re = ee.node(le);
      Qe[le] = !0;
      let ne = ee.neighbors(le);
      return ne && ne.forEach((Me => {
        Object.hasOwn(Qe, Me) || (je = BQ(ee, Qe, je, Me, le))
      })), Re.low = ae, Re.lim = je++, Me ? Re.parent = Me : delete Re.parent, je
    }

    function zQ(ee) {
      return ee.edges().find((Qe => ee.edge(Qe).cutvalue < 0))
    }

    function LQ(ee, Qe, je) {
      let le = je.v,
        Me = je.w;
      Qe.hasEdge(le, Me) || (le = je.w, Me = je.v);
      let ae = ee.node(le),
        Re = ee.node(Me),
        ne = ae,
        Ye = !1;
      return ae.lim > Re.lim && (ne = Re, Ye = !0), Qe.edges().filter((Qe => Ye === UQ(ee, ee.node(Qe.v), ne) && Ye !== UQ(ee, ee.node(Qe.w), ne))).reduce(((ee, je) => NQ(Qe, je) < NQ(Qe, ee) ? je : ee))
    }

    function TQ(ee, Qe, je, le) {
      let Me = je.v,
        ae = je.w;
      ee.removeEdge(Me, ae), ee.setEdge(le.v, le.w, {}), tQ(ee), FQ(ee, Qe),
        function(ee, Qe) {
          let je = ee.nodes().find((Qe => !ee.node(Qe).parent));
          if (!je) return;
          let le = vQ(ee, [je]);
          le = le.slice(1), le.forEach((je => {
            let le = ee.node(je).parent,
              Me = Qe.edge(je, le),
              ae = !1;
            Me || (Me = Qe.edge(le, je), ae = !0), Qe.node(je).rank = Qe.node(le).rank + (ae ? Me.minlen : -Me.minlen)
          }))
        }(ee, Qe)
    }

    function UQ(ee, Qe, je) {
      return je.low <= Qe.lim && Qe.lim <= je.lim
    }
    GQ.initLowLimValues = tQ, GQ.initCutValues = FQ, GQ.calcCutValue = gQ, GQ.leaveEdge = zQ, GQ.enterEdge = LQ, GQ.exchangeEdges = TQ;
    var qQ = function(ee) {
      let Qe = ee.graph().ranker;
      if ("function" == typeof Qe) return Qe(ee);
      switch (Qe) {
        case "network-simplex":
        default:
          WQ(ee);
          break;
        case "tight-tree":
          ! function(ee) {
            fQ(ee), PQ(ee)
          }(ee);
          break;
        case "longest-path":
          JQ(ee);
        case "none":
      }
    };
    var JQ = fQ;

    function WQ(ee) {
      hQ(ee)
    }
    var CQ = function(ee) {
      let Qe = function(ee) {
          let Qe = {},
            je = 0;

          function le(Me) {
            let ae = je;
            ee.children(Me).forEach(le), Qe[Me] = {
              low: ae,
              lim: je++
            }
          }
          return ee.children(lQ).forEach(le), Qe
        }(ee),
        je = ee.graph();
      if (!Array.isArray(je.dummyChains)) return;
      je.dummyChains.forEach((je => {
        let le = ee.node(je),
          Me = le.edgeObj,
          ae = function(ee, Qe, je, le) {
            let Me, ae = [],
              Re = [],
              ne = Math.min(Qe[je].low, Qe[le].low),
              Ye = Math.max(Qe[je].lim, Qe[le].lim);
            Me = je;
            do {
              Me = ee.parent(Me), ae.push(Me)
            } while (Me && (Qe[Me].low > ne || Ye > Qe[Me].lim));
            let re = Me,
              oe = le;
            for (;
              (oe = ee.parent(oe)) !== re;) Re.push(oe);
            return {
              path: ae.concat(Re.reverse()),
              lca: re
            }
          }(ee, Qe, Me.v, Me.w),
          Re = ae.path,
          ne = ae.lca,
          Ye = 0,
          re = Re[Ye],
          oe = !0;
        for (; je !== Me.w;) {
          if (le = ee.node(je), oe) {
            for (;
              (re = Re[Ye]) !== ne && ee.node(re).maxRank < le.rank;) Ye++;
            re === ne && (oe = !1)
          }
          if (!oe) {
            for (; Ye < Re.length - 1 && ee.node(Re[Ye + 1]).minRank <= le.rank;) Ye++;
            re = Re[Ye]
          }
          void 0 !== re && ee.setParent(je, re), je = ee.successors(je)[0]
        }
      }))
    };

    function yQ(ee) {
      let Qe = se(ee, "root", {}, "_root"),
        je = function(ee) {
          let Qe = {};

          function je(le, Me) {
            let ae = ee.children(le);
            ae && ae.length && ae.forEach((ee => je(ee, Me + 1))), Qe[le] = Me
          }
          return ee.children(lQ).forEach((ee => je(ee, 1))), Qe
        }(ee),
        le = Object.values(je),
        Me = xe(Math.max, le) - 1,
        ae = 2 * Me + 1;
      ee.graph().nestingRoot = Qe, ee.edges().forEach((Qe => ee.edge(Qe).minlen *= ae));
      let Re = function(ee) {
        return ee.edges().reduce(((Qe, je) => Qe + ee.edge(je).weight), 0)
      }(ee) + 1;
      ee.children(lQ).forEach((le => {
        IQ(ee, Qe, ae, Re, Me, je, le)
      })), ee.graph().nodeRankFactor = ae
    }

    function IQ(ee, Qe, je, le, Me, ae, Re) {
      var ne;
      let Ye = ee.children(Re);
      if (!Ye.length) return void(Re !== Qe && ee.setEdge(Qe, Re, {
        weight: 0,
        minlen: je
      }));
      let re = Oe(ee, "_bt"),
        oe = Oe(ee, "_bb"),
        Ke = ee.node(Re);
      ee.setParent(re, Re), Ke.borderTop = re, ee.setParent(oe, Re), Ke.borderBottom = oe, Ye.forEach((ne => {
        var Ye;
        IQ(ee, Qe, je, le, Me, ae, ne);
        let Ke = ee.node(ne),
          ie = Ke.borderTop ? Ke.borderTop : ne,
          Ae = Ke.borderBottom ? Ke.borderBottom : ne,
          we = Ke.borderTop ? le : 2 * le,
          fe = ie !== Ae ? 1 : Me - (null != (Ye = ae[Re]) ? Ye : 0) + 1;
        ee.setEdge(re, ie, {
          weight: we,
          minlen: fe,
          nestingEdge: !0
        }), ee.setEdge(Ae, oe, {
          weight: we,
          minlen: fe,
          nestingEdge: !0
        })
      })), ee.parent(Re) || ee.setEdge(Qe, re, {
        weight: 0,
        minlen: Me + (null != (ne = ae[Re]) ? ne : 0)
      })
    }
    var HQ = function(ee) {
      ee.children(lQ).forEach((function Qe(je) {
        let le = ee.children(je),
          Me = ee.node(je);
        if (le.length && le.forEach(Qe), Me && Object.hasOwn(Me, "minRank")) {
          Me.borderLeft = [], Me.borderRight = [];
          for (let Qe = Me.minRank, le = Me.maxRank + 1; Qe < le; ++Qe) sQ(ee, "borderLeft", "_bl", je, Me, Qe), sQ(ee, "borderRight", "_br", je, Me, Qe)
        }
      }))
    };

    function sQ(ee, Qe, je, le, Me, ae) {
      let Re = {
          width: 0,
          height: 0,
          rank: ae,
          borderType: Qe
        },
        ne = Me[Qe][ae - 1],
        Ye = se(ee, "border", Re, je);
      Me[Qe][ae] = Ye, ee.setParent(Ye, le), ne && ee.setEdge(ne, Ye, {
        weight: 1
      })
    }

    function bQ(ee) {
      var Qe;
      let je = null == (Qe = ee.graph().rankdir) ? void 0 : Qe.toLowerCase();
      ("bt" === je || "rl" === je) && function(ee) {
        ee.nodes().forEach((Qe => OQ(ee.node(Qe)))), ee.edges().forEach((Qe => {
          var je;
          let le = ee.edge(Qe);
          null == (je = le.points) || je.forEach(OQ), Object.hasOwn(le, "y") && OQ(le)
        }))
      }(ee), ("lr" === je || "rl" === je) && (function(ee) {
        ee.nodes().forEach((Qe => XQ(ee.node(Qe)))), ee.edges().forEach((Qe => {
          var je;
          let le = ee.edge(Qe);
          null == (je = le.points) || je.forEach(XQ), Object.hasOwn(le, "x") && XQ(le)
        }))
      }(ee), dQ(ee))
    }

    function dQ(ee) {
      ee.nodes().forEach((Qe => kQ(ee.node(Qe)))), ee.edges().forEach((Qe => kQ(ee.edge(Qe))))
    }

    function kQ(ee) {
      let Qe = ee.width;
      ee.width = ee.height, ee.height = Qe
    }

    function OQ(ee) {
      ee.y = -ee.y
    }

    function XQ(ee) {
      let Qe = ee.x;
      ee.x = ee.y, ee.y = Qe
    }

    function xQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        je = {},
        le = ee.nodes().filter((Qe => !ee.children(Qe).length)),
        Me = le.map((Qe => ee.node(Qe).rank)),
        ae = eQ(xe(Math.max, Me) + 1).map((() => []));
      return le.sort(((Qe, je) => ee.node(Qe).rank - ee.node(je).rank)).forEach((function le(Me) {
        if (je[Me]) return;
        je[Me] = !0;
        let Re = ee.node(Me);
        ae[Re.rank].push(Me);
        let ne = ee.successors(Me);
        ne && [...ne].sort(((je, le) => function(je, le) {
          let Me = ee.node(je),
            ae = ee.node(le);
          return MQ(Qe, Me, ae)
        }(je, le))).forEach(le)
      })), ae
    }

    function EQ(ee, Qe) {
      let je = 0;
      for (let le = 1; le < Qe.length; ++le) je += VQ(ee, Qe[le - 1], Qe[le]);
      return je
    }

    function VQ(ee, Qe, je) {
      let le = function(ee, Qe) {
          return ee.reduce(((ee, je, le) => (ee[je] = Qe[le], ee)), {})
        }(je, je.map(((ee, Qe) => Qe))),
        Me = Qe.flatMap((Qe => {
          let je = ee.outEdges(Qe);
          return je ? je.map((Qe => ({
            pos: le[Qe.w],
            weight: ee.edge(Qe).weight
          }))).sort(((ee, Qe) => ee.pos - Qe.pos)) : []
        })),
        ae = 1;
      for (; ae < je.length;) ae <<= 1;
      let Re = 2 * ae - 1;
      ae -= 1;
      let ne = new Array(Re).fill(0),
        Ye = 0;
      return Me.forEach((ee => {
        let Qe = ee.pos + ae;
        ne[Qe] += ee.weight;
        let je = 0;
        for (; Qe > 0;) Qe % 2 && (je += ne[Qe + 1]), Qe = Qe - 1 >> 1, ne[Qe] += ee.weight;
        Ye += ee.weight * je
      })), Ye
    }

    function uQ(ee, Qe) {
      let je = {};
      return ee.forEach(((ee, Qe) => {
          let le = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ee.v],
            i: Qe
          };
          void 0 !== ee.barycenter && (le.barycenter = ee.barycenter, le.weight = ee.weight), je[ee.v] = le
        })), Qe.edges().forEach((ee => {
          let Qe = je[ee.v],
            le = je[ee.w];
          void 0 !== Qe && void 0 !== le && (le.indegree++, Qe.out.push(le))
        })),
        function(ee) {
          let Qe = [];

          function je(ee) {
            return Qe => {
              Qe.merged || (void 0 === Qe.barycenter || void 0 === ee.barycenter || Qe.barycenter >= ee.barycenter) && function(ee, Qe) {
                let je = 0,
                  le = 0;
                ee.weight && (je += ee.barycenter * ee.weight, le += ee.weight), Qe.weight && (je += Qe.barycenter * Qe.weight, le += Qe.weight), ee.vs = Qe.vs.concat(ee.vs), ee.barycenter = je / le, ee.weight = le, ee.i = Math.min(Qe.i, ee.i), Qe.merged = !0
              }(ee, Qe)
            }
          }

          function le(Qe) {
            return je => {
              je.in.push(Qe), 0 === --je.indegree && ee.push(je)
            }
          }
          for (; ee.length;) {
            let Me = ee.pop();
            Qe.push(Me), Me.in.reverse().forEach(je(Me)), Me.out.forEach(le(Me))
          }
          return Qe.filter((ee => !ee.merged)).map((ee => QQ(ee, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(je).filter((ee => !ee.indegree)))
    }

    function ZQ(ee, Qe, je, le, Me) {
      let ae = {},
        Re = null,
        ne = null,
        Ye = Me;
      "boolean" == typeof Qe ? (Ye = Qe, ae = {}) : Qe && (ae = Qe, Re = null != je ? je : null, ne = null != le ? le : null);
      let re = function(ee, Qe) {
          let je = {
            lhs: [],
            rhs: []
          };
          return ee.forEach((ee => {
            Qe(ee) ? je.lhs.push(ee) : je.rhs.push(ee)
          })), je
        }(ee, (ee => Object.hasOwn(ee, "barycenter"))),
        oe = re.lhs,
        Ke = re.rhs.sort(((ee, Qe) => Qe.i - ee.i)),
        ie = [],
        Ae = 0,
        we = 0,
        fe = 0;
      oe.sort(function(ee, Qe, je) {
        return (le, Me) => {
          if (le.barycenter < Me.barycenter) return -1;
          if (le.barycenter > Me.barycenter) return 1;
          if (ee && ("string" == typeof le.vs[0] || "string" == typeof Me.vs[0])) {
            let je = ee.node(le.vs[0]),
              ae = ee.node(Me.vs[0]),
              Re = MQ(Qe, je, ae);
            if (0 !== Re) return Re
          }
          return je ? Me.i - le.i : le.i - Me.i
        }
      }(ne, Re, !!Ye));
      for (let [Pe, me] of Object.entries(ae)) {
        let ee = oe.findIndex((ee => ee.vs[0] === Pe));
        oe.splice(ee + 1, 0, me)
      }
      fe = DQ(ie, Ke, fe), oe.forEach((ee => {
        fe += ee.vs.length, ie.push(ee.vs), Ae += ee.barycenter * ee.weight, we += ee.weight, fe = DQ(ie, Ke, fe)
      }));
      let Ne = {
        vs: ie.flat(1)
      };
      return we && (Ne.barycenter = Ae / we, Ne.weight = we), Ne
    }

    function DQ(ee, Qe, je) {
      let le;
      for (; Qe.length && (le = Qe[Qe.length - 1]).i <= je;) Qe.pop(), ee.push(le.vs), je++;
      return je
    }

    function ej(ee, Qe, je, le, Me) {
      var ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe;
      let Ne = null,
        Pe = Me;
      "boolean" == typeof le ? (Pe = le, Ne = null) : void 0 !== le && (Ne = le);
      let me = ee.children(Qe),
        pe = ee.node(Qe),
        ce = pe ? pe.borderLeft : void 0,
        ve = pe ? pe.borderRight : void 0,
        Se = {};
      ce && (me = me.filter((ee => ee !== ce && ee !== ve)));
      let he = function(ee) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Qe => {
          let je = ee.inEdges(Qe);
          if (!je || !je.length) return {
            v: Qe
          };
          {
            let le = je.reduce(((Qe, je) => {
              let le = ee.edge(je),
                Me = ee.node(je.v);
              return {
                sum: Qe.sum + le.weight * Me.order,
                weight: Qe.weight + le.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Qe,
              barycenter: le.sum / le.weight,
              weight: le.weight
            }
          }
        }))
      }(ee, me);
      he.forEach((Qe => {
        if (ee.children(Qe.v).length) {
          let {
            result: le
          } = ej(ee, Qe.v, je, Ne, Pe);
          Se[Qe.v] = le, Object.hasOwn(le, "barycenter") && function(ee, Qe) {
            void 0 !== ee.barycenter ? (ee.barycenter = (ee.barycenter * ee.weight + Qe.barycenter * Qe.weight) / (ee.weight + Qe.weight), ee.weight += Qe.weight) : (ee.barycenter = Qe.barycenter, ee.weight = Qe.weight)
          }(Qe, le)
        }
      }));
      let Ge = uQ(he, je);
      ! function(ee, Qe) {
        ee.forEach((ee => {
          ee.vs = ee.vs.flatMap((ee => Qe[ee] ? Qe[ee].vs : ee))
        }))
      }(Ge, Se);
      let Fe = {},
        ge = !1;
      for (let Be = 0; Be < Ge.length; Be++)
        for (let Qe = Be + 1; Qe < Ge.length; Qe++)
          if (Ge[Be] && Ge[Qe] && null != (ae = Ge[Be]) && ae.barycenter && null != (Re = Ge[Qe]) && Re.barycenter && (null == (ne = Ge[Be]) ? void 0 : ne.barycenter) === Ge[Qe].barycenter) {
            let je = null != (re = null == (Ye = Ge[Be]) ? void 0 : Ye.vs[0]) ? re : "",
              le = null != (Ke = null == (oe = Ge[Qe]) ? void 0 : oe.vs[0]) ? Ke : "",
              Me = ee.node(je),
              ae = ee.node(le);
            if ("edge" === Me.dummy && "edge" === ae.dummy && (null == (ie = Me.edgeObj) ? void 0 : ie.v) === (null == (Ae = ae.edgeObj) ? void 0 : Ae.v) && (null == (we = Me.edgeObj) ? void 0 : we.w) === (null == (fe = ae.edgeObj) ? void 0 : fe.w)) {
              if (Me.edgeLabel.reversed) {
                Fe[le] = Ge[Be], Ge.splice(Be, 1), Be--;
                break
              }
              Fe[je] = Ge[Qe], Ge.splice(Qe, 1), Qe--
            } else ge = !0
          } let te = ZQ(Ge, Fe, Ne, ee, Pe);
      if (ce && ve) {
        te.vs = [ce, te.vs, ve].flat(1);
        let Qe = ee.predecessors(ce);
        if (Qe && Qe.length) {
          let je = ee.node(Qe[0]),
            le = ee.predecessors(ve),
            Me = ee.node(le[0]);
          Object.hasOwn(te, "barycenter") || (te.barycenter = 0, te.weight = 0), te.barycenter = (te.barycenter * te.weight + je.order + Me.order) / (te.weight + 2), te.weight += 2
        }
      }
      return Object.defineProperty(te, "result", {
        value: te,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(te, "usedBias", {
        value: ge,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), te
    }

    function Qj(ee, Qe, je, le) {
      le || (le = ee.nodes());
      let Me = function(ee) {
          let Qe;
          for (; ee.hasNode(Qe = De("_root")););
          return Qe
        }(ee),
        ae = new He({
          compound: !0
        }).setGraph({
          root: Me
        }).setDefaultNodeLabel((Qe => ee.node(Qe)));
      return le.forEach((le => {
        let Re = ee.node(le),
          ne = ee.parent(le);
        if (Re.rank === Qe || Re.minRank <= Qe && Qe <= Re.maxRank) {
          ae.setNode(le), ae.setParent(le, ne || Me);
          let Ye = ee[je](le);
          Ye && Ye.forEach((Qe => {
            let je = Qe.v === le ? Qe.w : Qe.v,
              Me = ae.edge(je, le),
              Re = void 0 !== Me ? Me.weight : 0;
            ae.setEdge(je, le, {
              weight: ee.edge(Qe).weight + Re
            })
          })), Object.hasOwn(Re, "minRank") && ae.setNode(le, {
            borderLeft: Re.borderLeft[Qe],
            borderRight: Re.borderRight[Qe]
          })
        }
      })), ae
    }

    function jj(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Qe.customOrder) return void Qe.customOrder(ee, jj);
      let le = Ee(ee),
        Me = lj(ee, eQ(1, le + 1), "inEdges"),
        ae = lj(ee, eQ(le - 1, -1, -1), "outEdges"),
        Re = xQ(ee, je);
      if (aj(ee, Re), Qe.disableOptimalOrderHeuristic) return;
      let ne, Ye = Number.POSITIVE_INFINITY,
        re = Qe.constraints || [];
      for (let oe = 0, Ke = 0; Ke < 4; ++oe, ++Ke) {
        Mj(oe % 2 ? Me : ae, oe % 4 >= 2, re, je), Re = ke(ee);
        let Qe = EQ(ee, Re);
        Qe < Ye ? (Ke = 0, ne = Object.assign({}, Re), Ye = Qe) : Qe === Ye && (ne = structuredClone(Re))
      }
      aj(ee, ne)
    }

    function lj(ee, Qe, je) {
      let le = new Map,
        Me = (ee, Qe) => {
          le.has(ee) || le.set(ee, []), le.get(ee).push(Qe)
        };
      for (let ae of ee.nodes()) {
        let Qe = ee.node(ae);
        if ("number" == typeof Qe.rank && Me(Qe.rank, ae), "number" == typeof Qe.minRank && "number" == typeof Qe.maxRank)
          for (let ee = Qe.minRank; ee <= Qe.maxRank; ee++) ee !== Qe.rank && Me(ee, ae)
      }
      return Qe.map((function(Qe) {
        return Qj(ee, Qe, je, le.get(Qe) || [])
      }))
    }

    function Mj(ee, Qe, je, le) {
      let Me = !0,
        ae = new He;
      ee.forEach((function(ee) {
        je.forEach((ee => ae.setEdge(ee.left, ee.right)));
        let Re = ee.graph().root,
          {
            result: ne,
            usedBias: Ye
          } = ej(ee, Re, ae, le, Me);
        Qe && Ye && (Me = !Me), ne.vs.forEach(((Qe, je) => ee.node(Qe).order = je)),
          function(ee, Qe, je) {
            let le, Me = {};
            je.forEach((je => {
              let ae, Re, ne = ee.parent(je);
              for (; ne;) {
                if (ae = ee.parent(ne), ae ? (Re = Me[ae], Me[ae] = ne) : (Re = le, le = ne), Re && Re !== ne) return void Qe.setEdge(Re, ne);
                ne = ae
              }
            }))
          }(ee, ae, ne.vs)
      }))
    }

    function aj(ee, Qe) {
      Object.values(Qe).forEach((Qe => Qe.forEach(((Qe, je) => ee.node(Qe).order = je))))
    }

    function Rj(ee, Qe, je) {
      if (Qe > je) {
        let ee = Qe;
        Qe = je, je = ee
      }
      let le = ee[Qe];
      le || (ee[Qe] = le = {}), le[je] = !0
    }

    function nj(ee, Qe, je) {
      if (Qe > je) {
        let ee = Qe;
        Qe = je, je = ee
      }
      let le = ee[Qe];
      return void 0 !== le && Object.hasOwn(le, je)
    }

    function Yj(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ae = {},
        Re = function(ee, Qe, je, le) {
          let Me = new He,
            ae = ee.graph(),
            Re = function(ee, Qe, je) {
              return (le, Me, ae) => {
                let Re, ne = le.node(Me),
                  Ye = le.node(ae),
                  re = 0;
                if (re += ne.width / 2, Object.hasOwn(ne, "labelpos")) switch (ne.labelpos.toLowerCase()) {
                  case "l":
                    Re = -ne.width / 2;
                    break;
                  case "r":
                    Re = ne.width / 2
                }
                if (Re && (re += je ? Re : -Re), Re = void 0, re += (ne.dummy ? Qe : ee) / 2, re += (Ye.dummy ? Qe : ee) / 2, re += Ye.width / 2, Object.hasOwn(Ye, "labelpos")) switch (Ye.labelpos.toLowerCase()) {
                  case "l":
                    Re = Ye.width / 2;
                    break;
                  case "r":
                    Re = -Ye.width / 2
                }
                return Re && (re += je ? Re : -Re), re
              }
            }(ae.nodesep, ae.edgesep, le);
          return Qe.forEach((Qe => {
            let le;
            Qe.forEach((Qe => {
              let ae = je[Qe];
              if (void 0 !== ae) {
                if (Me.setNode(ae), void 0 !== le) {
                  let ne = je[le];
                  if (void 0 !== ne) {
                    let je = Me.edge(ne, ae);
                    Me.setEdge(ne, ae, Math.max(Re(ee, Qe, le), je || 0))
                  }
                }
                le = Qe
              }
            }))
          })), Me
        }(ee, Qe, je, Me),
        ne = Me ? "borderLeft" : "borderRight";

      function Ye(ee, Qe) {
        let je = Re.nodes().slice(),
          le = {},
          Me = je.pop();
        for (; Me;) {
          if (le[Me]) ee(Me);
          else {
            le[Me] = !0, je.push(Me);
            for (let ee of Qe(Me)) je.push(ee)
          }
          Me = je.pop()
        }
      }
      return Ye((function(ee) {
        let Qe = Re.inEdges(ee);
        ae[ee] = Qe ? Qe.reduce(((ee, Qe) => {
          var je;
          let le = null != (je = ae[Qe.v]) ? je : 0,
            Me = Re.edge(Qe);
          return Math.max(ee, le + (void 0 !== Me ? Me : 0))
        }), 0) : 0
      }), (function(ee) {
        return Re.predecessors(ee) || []
      })), Ye((function(Qe) {
        let je = Re.outEdges(Qe),
          le = Number.POSITIVE_INFINITY;
        je && (le = je.reduce(((ee, Qe) => {
          let je = ae[Qe.w],
            le = Re.edge(Qe);
          return Math.min(ee, (void 0 !== je ? je : 0) - (void 0 !== le ? le : 0))
        }), Number.POSITIVE_INFINITY));
        let Me = ee.node(Qe);
        le !== Number.POSITIVE_INFINITY && Me.borderType !== ne && (ae[Qe] = Math.max(void 0 !== ae[Qe] ? ae[Qe] : 0, le))
      }), (function(ee) {
        return Re.successors(ee) || []
      })), Object.keys(le).forEach((ee => {
        var Qe;
        let le = je[ee];
        void 0 !== le && (ae[ee] = null != (Qe = ae[le]) ? Qe : 0)
      })), ae
    }

    function rj(ee, Qe) {
      let je, le = ke(ee),
        Me = Object.assign(function(ee, Qe) {
          let je = {};
          return Qe.length && Qe.reduce((function(Qe, le) {
            let Me = 0,
              ae = 0,
              Re = Qe.length,
              ne = le[le.length - 1];
            return le.forEach(((Qe, Ye) => {
              let re = function(ee, Qe) {
                  if (ee.node(Qe).dummy) {
                    let je = ee.predecessors(Qe);
                    if (je) return je.find((Qe => ee.node(Qe).dummy))
                  }
                }(ee, Qe),
                oe = re ? ee.node(re).order : Re;
              (re || Qe === ne) && (le.slice(ae, Ye + 1).forEach((Qe => {
                let le = ee.predecessors(Qe);
                le && le.forEach((le => {
                  let ae = ee.node(le),
                    Re = ae.order;
                  (Re < Me || oe < Re) && (!ae.dummy || !ee.node(Qe).dummy) && Rj(je, le, Qe)
                }))
              })), ae = Ye + 1, Me = oe)
            })), le
          })), je
        }(ee, le), function(ee, Qe) {
          let je = {};

          function le(Qe, le, Me, ae, Re) {
            eQ(le, Me).forEach((le => {
              let Me = Qe[le];
              if (void 0 !== Me && ee.node(Me).dummy) {
                let Qe = ee.predecessors(Me);
                Qe && Qe.forEach((Qe => {
                  if (void 0 === Qe) return;
                  let le = ee.node(Qe);
                  le.dummy && (le.order < ae || le.order > Re) && Rj(je, Qe, Me)
                }))
              }
            }))
          }
          return Qe.length && Qe.reduce((function(Qe, je) {
            let Me = -1,
              ae = -1,
              Re = 0;
            return je.forEach(((ne, Ye) => {
              if ("border" === ee.node(ne).dummy) {
                let Qe = ee.predecessors(ne);
                if (Qe && Qe.length) {
                  let ne = Qe[0];
                  if (void 0 === ne) return;
                  ae = ee.node(ne).order, le(je, Re, Ye, Me, ae), Re = Ye, Me = ae
                }
              }
              le(je, Re, je.length, ae, Qe.length)
            })), je
          })), je
        }(ee, le)),
        ae = {};
      ["u", "d"].forEach((Re => {
        je = "u" === Re ? le : Object.values(le).reverse(), ["l", "r"].forEach((le => {
          "r" === le && (je = je.map((ee => Object.values(ee).reverse())));
          let ne = function(ee, Qe, je, le, Me) {
              let ae = {},
                Re = {},
                ne = {};
              return Qe.forEach((ee => {
                ee.forEach(((ee, Qe) => {
                  ae[ee] = ee, Re[ee] = ee, ne[ee] = Qe
                }))
              })), Qe.forEach((Qe => {
                let Ye = -1,
                  re = -1,
                  oe = !1,
                  Ke = Qe,
                  ie = Qe.findIndex((Qe => (null == Me ? void 0 : Me.includes(Qe)) || oj(Qe, ee, Me)));
                ie > 0 && (Ke = [Qe[ie], ...Qe.slice(0, ie), ...Qe.slice(ie + 1)], oe = !0), Ke.forEach((Qe => {
                  var Ke;
                  let ie = le(Qe);
                  if (ie && ie.length) {
                    null != Me && Me.includes(Qe) && (ie = ie.filter((Qe => oj(Qe, ee, Me))));
                    let le = ie.sort(((ee, Qe) => {
                        let je = ne[ee],
                          le = ne[Qe];
                        return (void 0 !== je ? je : 0) - (void 0 !== le ? le : 0)
                      })),
                      Ae = (le.length - 1) / 2;
                    for (let ee = Math.floor(Ae), Me = Math.ceil(Ae); ee <= Me; ++ee) {
                      let Me = le[ee];
                      if (void 0 === Me) continue;
                      let ie = ne[Me];
                      if (void 0 !== ie && Re[Qe] === Qe && Ye < ie && ne[Me] !== re && !nj(je, Qe, Me)) {
                        let ee = ae[Me];
                        void 0 !== ee && (Re[Me] = Qe, Re[Qe] = ae[Qe] = ee, Ye = ie, oe && (Ye = -1, re = null != (Ke = ne[Me]) ? Ke : -1, oe = !1))
                      }
                    }
                  }
                }))
              })), {
                root: ae,
                align: Re
              }
            }(ee, je, Me, (Qe => ("u" === Re ? ee.predecessors(Qe) : ee.successors(Qe)) || []), Qe),
            Ye = Yj(ee, je, ne.root, ne.align, "r" === le);
          "r" === le && (Ye = jQ(Ye, (ee => -ee))), ae[Re + le] = Ye
        }))
      }));
      let Re = function(ee, Qe) {
        return Object.values(Qe).reduce(((Qe, je) => {
          let le = Number.NEGATIVE_INFINITY,
            Me = Number.POSITIVE_INFINITY;
          Object.entries(je).forEach((Qe => {
            let [je, ae] = Qe, Re = function(ee, Qe) {
              return ee.node(Qe).width
            }(ee, je) / 2;
            le = Math.max(ae + Re, le), Me = Math.min(ae - Re, Me)
          }));
          let ae = le - Me;
          return ae < Qe[0] && (Qe = [ae, je]), Qe
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ee, ae);
      return function(ee, Qe) {
          let je = Object.values(Qe),
            le = xe(Math.min, je),
            Me = xe(Math.max, je);
          ["u", "d"].forEach((je => {
            ["l", "r"].forEach((ae => {
              let Re = je + ae,
                ne = ee[Re];
              if (!ne || ne === Qe) return;
              let Ye = Object.values(ne),
                re = le - xe(Math.min, Ye);
              "l" !== ae && (re = Me - xe(Math.max, Ye)), re && (ee[Re] = jQ(ne, (ee => ee + re)))
            }))
          }))
        }(ae, Re),
        function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            je = ee.ul;
          return je ? jQ(je, ((je, le) => {
            var Me, ae;
            if (Qe) {
              let je = Qe.toLowerCase(),
                Me = ee[je];
              if (Me && void 0 !== Me[le]) return Me[le]
            }
            let Re = Object.values(ee).map((ee => {
              let Qe = ee[le];
              return void 0 !== Qe ? Qe : 0
            })).sort(((ee, Qe) => ee - Qe));
            return ((null != (Me = Re[1]) ? Me : 0) + (null != (ae = Re[2]) ? ae : 0)) / 2
          })) : {}
        }(ae, ee.graph().align)
    }

    function oj(ee, Qe, je) {
      var le;
      if (!je) return !1;
      let Me = null == (le = Qe.node(ee)) ? void 0 : le.edgeObj;
      if (!Me || Qe.node(ee).edgeLabel.reversed) return !1;
      let ae = je.indexOf(null == Me ? void 0 : Me.v),
        Re = je.indexOf(null == Me ? void 0 : Me.w);
      return -1 !== ae && -1 !== Re && ae === (Re + 1) % je.length || ae === (Re - 1) % je.length
    }

    function Kj(ee, Qe) {
      (function(ee) {
        let Qe = ke(ee),
          je = ee.graph(),
          le = je.ranksep,
          Me = je.rankalign,
          ae = 0;
        Qe.forEach((Qe => {
          let je = Qe.reduce(((Qe, je) => {
            var le;
            let Me = null != (le = ee.node(je).height) ? le : 0;
            return Qe > Me ? Qe : Me
          }), 0);
          Qe.forEach((Qe => {
            let le = ee.node(Qe);
            le.y = "top" === Me ? ae + le.height / 2 : "bottom" === Me ? ae + je - le.height / 2 : ae + je / 2
          })), ae += je + le
        }))
      })(ee = be(ee)), Object.entries(rj(ee, Qe)).forEach((Qe => {
        let [je, le] = Qe;
        return ee.node(je).x = le
      }))
    }
    var ij = new WeakMap;

    function Aj(ee) {
      return fj(ee, ue, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ee
    }

    function wj(ee, Qe, je) {
      let le = Qe;
      for (; void 0 !== le;) {
        let Qe = ee.parent(le);
        if (Qe === je) return le;
        le = Qe
      }
    }

    function fj(ee, Qe, je) {
      var le;
      let Me = ee.nodes().filter((Qe => ee.children(Qe).length)),
        ae = {};
      Me.forEach((le => {
        let Me = ee.node(le);
        if (Me && Me.rankdir) {
          let Re = new He({
            multigraph: !0,
            compound: !0
          });
          Re.setGraph({
            rankdir: Me.rankdir
          });
          let ne = ee.children(le);
          ne.forEach((Qe => {
            let je = {
              ...ee.node(Qe)
            };
            Re.setNode(Qe, je);
            let Me = ee.parent(Qe);
            Me && Me !== le && ne.includes(Me) && Re.setParent(Qe, Me)
          }));
          let Ye = new Set;
          ee.edges().forEach((Qe => {
            let je = wj(ee, Qe.v, le),
              Me = wj(ee, Qe.w, le);
            if (je && Me && je !== Me) {
              let le = `${je}\0${Me}`;
              Ye.has(le) || (Ye.add(le), Re.setEdge(je, Me, {
                ...ee.edge(Qe)
              }))
            }
          })), fj(Re, Qe, je);
          let re = gj(Re);
          Nj(re, Qe, je, null), Pj(Re, re);
          let oe = 1 / 0,
            Ke = 1 / 0,
            ie = -1 / 0,
            Ae = -1 / 0;
          Re.nodes().forEach((ee => {
            if (ee === le) return;
            let Qe = Re.node(ee);
            Qe && "number" == typeof Qe.x && "number" == typeof Qe.y && "number" == typeof Qe.width && "number" == typeof Qe.height && (oe = Math.min(oe, Qe.x - Qe.width / 2), ie = Math.max(ie, Qe.x + Qe.width / 2), Ke = Math.min(Ke, Qe.y - Qe.height / 2), Ae = Math.max(Ae, Qe.y + Qe.height / 2))
          })), (!isFinite(oe) || !isFinite(Ke) || !isFinite(ie) || !isFinite(Ae)) && (oe = Ke = 0, ie = Ae = 0);
          let we = ie - oe,
            fe = Ae - Ke;
          ae[le] = {
            minX: oe,
            bl: Ke,
            maxX: ie,
            dl: Ae,
            width: we,
            height: fe,
            offsetX: oe,
            offsetY: Ke
          }, Me._dagreClusterSubgraph = Re
        }
      }));
      let Re = [],
        ne = new Map;
      Me.forEach((Qe => {
        let je = ee.node(Qe);
        je && je.rankdir && ae[Qe] && ne.set(Qe, (ee.children(Qe) || []).filter((ee => ee !== Qe)))
      }));
      let Ye = new Set([...ne.values()].flat()),
        re = new Map;
      ne.forEach(((Qe, je) => {
        Ye.has(je) || re.set(je, (Qe => {
          let je = [],
            le = (ee.children(Qe) || []).filter((ee => ee !== Qe));
          for (; le.length > 0;) {
            let Qe = le.shift();
            je.push(Qe), (ee.children(Qe) || []).filter((ee => ee !== Qe)).forEach((ee => le.push(ee)))
          }
          return je
        })(je))
      }));
      let oe = new Set([...re.values()].flat()),
        Ke = ee => {
          for (let [Qe, je] of re)
            if (je.includes(ee)) return Qe;
          return ee
        },
        ie = [];
      ee.edges().forEach((Qe => {
        (oe.has(Qe.v) || oe.has(Qe.w)) && ie.push({
          edge: Qe,
          label: ee.edge(Qe)
        })
      }));
      let Ae = new Map;
      oe.forEach((Qe => {
        let je = ee.parent(Qe);
        Ae.set(Qe, "string" == typeof je ? je : void 0)
      })), re.forEach(((Qe, je) => {
        let le = ee.node(je),
          Me = [];
        Qe.forEach((Qe => {
          let je = ee.node(Qe);
          je && (Me.push({
            id: Qe,
            node: je,
            parent: Ae.get(Qe)
          }), ee.removeNode(Qe))
        }));
        let ne = ie.filter((ee => {
            let {
              edge: je
            } = ee;
            return Qe.includes(je.v) || Qe.includes(je.w)
          })),
          Ye = ae[je];
        le && (Re.push({
          clusterId: je,
          subgraph: le._dagreClusterSubgraph,
          bounds: Ye,
          children: Qe,
          removedNodes: Me,
          removedEdges: ne
        }), le.width = Ye.width, le.height = Ye.height)
      }));
      let we = new Set;
      ie.forEach((Qe => {
        let {
          edge: je,
          label: le
        } = Qe, Me = Ke(je.v), ae = Ke(je.w);
        if (Me !== ae && ee.hasNode(Me) && ee.hasNode(ae)) {
          let Qe = `${Me}\0${ae}`;
          we.has(Qe) || (we.add(Qe), ee.setEdge(Me, ae, {
            ...le,
            width: 0,
            height: 0
          }))
        }
      }));
      let fe = gj(ee),
        Ne = Nj(fe, Qe, je, null != (le = ij.get(ee)) ? le : null);
      ij.set(ee, Ne), Pj(ee, fe), we.forEach((Qe => {
        let je = Qe.indexOf("\0"),
          le = Qe.slice(0, je),
          Me = Qe.slice(je + 1);
        ee.hasEdge(le, Me) && ee.removeEdge(le, Me)
      })), Re.forEach((Qe => {
        let {
          clusterId: je,
          subgraph: le,
          bounds: Me,
          removedNodes: ae,
          removedEdges: Re
        } = Qe;
        var ne, Ye;
        let re = ee.node(je),
          oe = null != (ne = null == re ? void 0 : re.x) ? ne : 0,
          Ke = null != (Ye = null == re ? void 0 : re.y) ? Ye : 0,
          ie = (Me.minX + Me.maxX) / 2,
          Ae = (Me.bl + Me.dl) / 2;
        ae.forEach((Qe => {
          let {
            id: je,
            node: le,
            parent: Me
          } = Qe;
          ee.setNode(je, le), void 0 !== Me && ee.setParent(je, Me)
        })), Re.forEach((Qe => {
          let {
            edge: je,
            label: le
          } = Qe;
          ee.setEdge(je, le)
        })), le.nodes().forEach((Qe => {
          if (Qe === je) return;
          let Me = le.node(Qe),
            ae = ee.node(Qe);
          ae && Me && "number" == typeof Me.x && "number" == typeof Me.y && (ae.x = oe + (Me.x - ie), ae.y = Ke + (Me.y - Ae))
        })), delete re._dagreClusterSubgraph
      })), Me.forEach((Qe => {
        var je, le;
        let Me = ee.node(Qe),
          Re = ae[Qe];
        if (Me && Me.rankdir && Me._dagreClusterSubgraph && Re) {
          let ae = Me._dagreClusterSubgraph,
            ne = null != (je = Me.x) ? je : 0,
            Ye = null != (le = Me.y) ? le : 0,
            re = (Re.minX + Re.maxX) / 2,
            oe = (Re.bl + Re.dl) / 2;
          ae.nodes().forEach((je => {
            if (je === Qe) return;
            let le = ae.node(je),
              Me = ee.node(je);
            if (Me && le && "number" == typeof le.x && "number" == typeof le.y) {
              let ee = le.x - re,
                Qe = le.y - oe;
              Me.x = ne + ee, Me.y = Ye + Qe
            }
          })), delete Me._dagreClusterSubgraph
        }
      }))
    }

    function Nj(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Me, ae;
      let Re = !1 !== (null == je ? void 0 : je.useDynamic),
        ne = Re && null != (Me = null == le ? void 0 : le.graph) ? Me : null,
        Ye = Re && null != (ae = null == le ? void 0 : le.rawNodes) ? ae : null;
      Qe("    makeSpaceForEdgeLabels", (() => function(ee) {
        let Qe = ee.graph();
        Qe.ranksep /= 2, ee.edges().forEach((je => {
          var le;
          let Me = ee.edge(je);
          Me.minlen *= 2, "c" !== (null != (le = Me.labelpos) ? le : "r").toLowerCase() && ("TB" === Qe.rankdir || "BT" === Qe.rankdir ? Me.width += Me.labeloffset : Me.height += Me.labeloffset)
        }))
      }(ee))), Qe("    removeSelfEdges", (() => function(ee) {
        ee.edges().forEach((Qe => {
          if (Qe.v === Qe.w) {
            let je = ee.node(Qe.v);
            je.selfEdges || (je.selfEdges = []), je.selfEdges.push({
              e: Qe,
              label: ee.edge(Qe)
            }), ee.removeEdge(Qe)
          }
        }))
      }(ee))), Qe("    acyclic", (() => AQ(ee, ne))), Qe("    nestingGraph.run", (() => yQ(ee))), Qe("    rank", (() => qQ(be(ee)))), Qe("    injectEdgeLabelProxies", (() => function(ee) {
        ee.edges().forEach((Qe => {
          let je = ee.edge(Qe);
          if (je.width && je.height) {
            let je = ee.node(Qe.v),
              le = {
                rank: (ee.node(Qe.w).rank - je.rank) / 2 + je.rank,
                e: Qe
              };
            se(ee, "edge-proxy", le, "_ep")
          }
        }))
      }(ee))), Qe("    removeEmptyRanks", (() => function(ee) {
        let Qe = ee.nodes().map((Qe => ee.node(Qe).rank)).filter((ee => void 0 !== ee)),
          je = xe(Math.min, Qe),
          le = [];
        ee.nodes().forEach((Qe => {
          let Me = ee.node(Qe).rank - je;
          le[Me] || (le[Me] = []), le[Me].push(Qe)
        }));
        let Me = 0,
          ae = ee.graph().nodeRankFactor;
        Array.from(le).forEach(((Qe, je) => {
          void 0 === Qe && je % ae !== 0 ? --Me : void 0 !== Qe && Me && Qe.forEach((Qe => ee.node(Qe).rank += Me))
        }))
      }(ee))), Qe("    nestingGraph.cleanup", (() => function(ee) {
        let Qe = ee.graph();
        ee.removeNode(Qe.nestingRoot), delete Qe.nestingRoot, ee.edges().forEach((Qe => {
          ee.edge(Qe).nestingEdge && ee.removeEdge(Qe)
        }))
      }(ee))), Qe("    normalizeRanks", (() => function(ee) {
        let Qe = ee.nodes().map((Qe => {
            let je = ee.node(Qe).rank;
            return void 0 === je ? Number.MAX_VALUE : je
          })),
          je = xe(Math.min, Qe);
        ee.nodes().forEach((Qe => {
          let le = ee.node(Qe);
          Object.hasOwn(le, "rank") && (le.rank -= je)
        }))
      }(ee))), Qe("    assignRankMinMax", (() => function(ee) {
        let Qe = 0;
        ee.nodes().forEach((je => {
          let le = ee.node(je);
          le.borderTop && (le.minRank = ee.node(le.borderTop).rank, le.maxRank = ee.node(le.borderBottom).rank, Qe = Math.max(Qe, le.maxRank))
        })), ee.graph().maxRank = Qe
      }(ee))), Qe("    removeEdgeLabelProxies", (() => function(ee) {
        ee.nodes().forEach((Qe => {
          let je = ee.node(Qe);
          if ("edge-proxy" === je.dummy) {
            let le = je;
            ee.edge(le.e).labelRank = je.rank, ee.removeNode(Qe)
          }
        }))
      }(ee))), Qe("    normalize.run", (() => wQ(ee))), Qe("    parentDummyChains", (() => CQ(ee))), Qe("    addBorderSegments", (() => HQ(ee))), Qe("    order", (() => jj(ee, je, Ye))), Qe("    insertSelfEdges", (() => function(ee) {
        ke(ee).forEach((Qe => {
          let je = 0;
          Qe.forEach(((Qe, le) => {
            let Me = ee.node(Qe);
            "number" != typeof Me.rank && (Me.rank = 0), Me.order = le + je, (Me.selfEdges || []).forEach((Qe => {
              se(ee, "selfedge", {
                width: Qe.label.width,
                height: Qe.label.height,
                rank: Me.rank,
                order: le + ++je,
                e: Qe.e,
                edgeLabel: Qe.label
              }, "_se"), (!Array.isArray(Qe.label.points) || 7 !== Qe.label.points.length) && (Qe.label.points = [{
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
            })), delete Me.selfEdges
          }))
        }))
      }(ee))), Qe("    adjustCoordinateSystem", (() => function(ee) {
        var Qe;
        let je = null == (Qe = ee.graph().rankdir) ? void 0 : Qe.toLowerCase();
        ("lr" === je || "rl" === je) && dQ(ee)
      }(ee))), Qe("    position", (() => Kj(ee, je.corePath))), Qe("    positionSelfEdges", (() => function(ee) {
        ee.nodes().forEach((Qe => {
          let je = ee.node(Qe),
            le = ee => "number" == typeof ee && isFinite(ee);
          if ("selfedge" === je.dummy) {
            let Me = je,
              ae = ee.node(Me.e.v),
              Re = le(null == ae ? void 0 : ae.x) ? ae.x : 0,
              ne = le(null == ae ? void 0 : ae.y) ? ae.y : 0,
              Ye = le(null == ae ? void 0 : ae.width) ? ae.width : 0,
              re = le(null == ae ? void 0 : ae.height) ? ae.height : 0,
              oe = le(je.x) ? je.x : Re,
              Ke = le(je.y) ? je.y : ne,
              ie = Ye / 2,
              Ae = re / 2;
            Me.edgeLabel.points = [{
              x: oe + ie,
              y: Ke - Ae
            }, {
              x: oe + ie,
              y: Ke - Ae
            }, {
              x: oe,
              y: Ke
            }, {
              x: oe - ie,
              y: Ke + Ae
            }, {
              x: oe - ie,
              y: Ke + Ae
            }, {
              x: oe,
              y: Ke
            }, {
              x: oe,
              y: Ke
            }], Me.edgeLabel.x = oe, Me.edgeLabel.y = Ke, ee.setEdge(Me.e, Me.edgeLabel), ee.removeNode(Qe)
          } else je && Array.isArray(je.selfEdges) && je.selfEdges.forEach((ee => {
            if (!Array.isArray(ee.label.points) || 7 !== ee.label.points.length) {
              let Qe = le(je.x) ? je.x : 0,
                Me = le(je.y) ? je.y : 0,
                ae = (le(je.width) ? je.width : 0) / 2,
                Re = (le(je.height) ? je.height : 0) / 2;
              ee.label.points = [{
                x: Qe + ae,
                y: Me - Re
              }, {
                x: Qe + ae,
                y: Me - Re
              }, {
                x: Qe,
                y: Me
              }, {
                x: Qe - ae,
                y: Me + Re
              }, {
                x: Qe - ae,
                y: Me + Re
              }, {
                x: Qe,
                y: Me
              }, {
                x: Qe,
                y: Me
              }]
            }
          }))
        }))
      }(ee)));
      let re = JSON.parse(JSON.stringify(ee._nodes));
      return Qe("    removeBorderNodes", (() => function(ee) {
        ee.nodes().forEach((Qe => {
          if (ee.children(Qe).length) {
            let je = ee.node(Qe),
              le = ee.node(je.borderTop),
              Me = ee.node(je.borderBottom),
              ae = ee.node(je.borderLeft[je.borderLeft.length - 1]),
              Re = ee.node(je.borderRight[je.borderRight.length - 1]);
            je.width = Math.abs(Re.x - ae.x), je.height = Math.abs(Me.y - le.y), je.x = ae.x + je.width / 2, je.y = le.y + je.height / 2
          }
        })), ee.nodes().forEach((Qe => {
          "border" === ee.node(Qe).dummy && ee.removeNode(Qe)
        }))
      }(ee))), Qe("    normalize.undo", (() => function(ee) {
        ee.graph().dummyChains.forEach((Qe => {
          let je, le = ee.node(Qe),
            Me = le.edgeLabel;
          for (ee.setEdge(le.edgeObj, Me); le.dummy;) je = ee.successors(Qe)[0], ee.removeNode(Qe), Me.points.push({
            x: le.x,
            y: le.y
          }), "edge-label" === le.dummy && (Me.x = le.x, Me.y = le.y, Me.width = le.width, Me.height = le.height), Qe = je, le = ee.node(Qe)
        }))
      }(ee))), Qe("    fixupEdgeLabelCoords", (() => function(ee) {
        ee.edges().forEach((Qe => {
          let je = ee.edge(Qe);
          if (Object.hasOwn(je, "x")) switch (("l" === je.labelpos || "r" === je.labelpos) && (je.width -= je.labeloffset), je.labelpos) {
            case "l":
              je.x -= je.width / 2 + je.labeloffset;
              break;
            case "r":
              je.x += je.width / 2 + je.labeloffset
          }
        }))
      }(ee))), Qe("    undoCoordinateSystem", (() => bQ(ee))), Qe("    translateGraph", (() => function(ee) {
        let Qe = Number.POSITIVE_INFINITY,
          je = 0,
          le = Number.POSITIVE_INFINITY,
          Me = 0,
          ae = ee.graph(),
          Re = ae.marginx || 0,
          ne = ae.marginy || 0;

        function Ye(ee) {
          let ae = ee.x,
            Re = ee.y,
            ne = ee.width,
            Ye = ee.height;
          Qe = Math.min(Qe, ae - ne / 2), je = Math.max(je, ae + ne / 2), le = Math.min(le, Re - Ye / 2), Me = Math.max(Me, Re + Ye / 2)
        }
        ee.nodes().forEach((Qe => Ye(ee.node(Qe)))), ee.edges().forEach((Qe => {
          let je = ee.edge(Qe);
          Object.hasOwn(je, "x") && Ye(je)
        })), Qe -= Re, le -= ne, ee.nodes().forEach((je => {
          let Me = ee.node(je);
          Me.x -= Qe, Me.y -= le
        })), ee.edges().forEach((je => {
          let Me = ee.edge(je);
          Me.points.forEach((ee => {
            ee.x -= Qe, ee.y -= le
          })), Object.hasOwn(Me, "x") && (Me.x -= Qe), Object.hasOwn(Me, "y") && (Me.y -= le)
        })), ae.width = je - Qe + Re, ae.height = Me - le + ne
      }(ee))), Qe("    assignNodeIntersects", (() => function(ee) {
        ee.edges().forEach((Qe => {
          if (Qe.v === Qe.w) return;
          let je, le, Me = ee.edge(Qe),
            ae = ee.node(Qe.v),
            Re = ee.node(Qe.w);
          Me.points ? (je = Me.points[0], le = Me.points[Me.points.length - 1]) : (Me.points = [], je = Re, le = ae), Me.points.unshift(de(ae, je)), Me.points.push(de(Re, le))
        }))
      }(ee))), Qe("    reversePoints", (() => function(ee) {
        ee.edges().forEach((Qe => {
          let je = ee.edge(Qe);
          je.reversed && je.points.reverse()
        }))
      }(ee))), Qe("    acyclic.undo", (() => function(ee) {
        ee.edges().forEach((Qe => {
          let je = ee.edge(Qe);
          if (je.reversed) {
            ee.removeEdge(Qe);
            let le = je.forwardName;
            delete je.reversed, delete je.forwardName, ee.setEdge(Qe.w, Qe.v, je, le)
          }
        }))
      }(ee))), {
        graph: ee,
        rawNodes: re
      }
    }

    function Pj(ee, Qe) {
      ee.nodes().forEach((je => {
        let le = ee.node(je),
          Me = Qe.node(je);
        le && (le.x = Me.x, le.y = Me.y, le.order = Me.order, le.rank = Me.rank, Qe.children(je).length && (le.width = Me.width, le.height = Me.height))
      })), ee.edges().forEach((je => {
        let le = ee.edge(je),
          Me = Qe.edge(je);
        le.points = Me.points, Object.hasOwn(Me, "x") && (le.x = Me.x, le.y = Me.y)
      })), ee.graph().width = Qe.graph().width, ee.graph().height = Qe.graph().height
    }
    var mj = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      pj = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      cj = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      vj = ["width", "height", "rank"],
      Sj = {
        width: 0,
        height: 0
      },
      hj = ["minlen", "weight", "width", "height", "labeloffset"],
      Gj = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Fj = ["labelpos"];

    function gj(ee) {
      let Qe = new He({
          multigraph: !0,
          compound: !0
        }),
        je = Bj(ee.graph());
      return Qe.setGraph(Object.assign({}, pj, tj(je, mj), QQ(je, cj))), ee.nodes().forEach((je => {
        let le = tj(Bj(ee.node(je)), vj);
        Object.keys(Sj).forEach((ee => {
          void 0 === le[ee] && (le[ee] = Sj[ee])
        })), Qe.setNode(je, le);
        let Me = ee.parent(je);
        void 0 !== Me && Qe.setParent(je, Me)
      })), ee.edges().forEach((je => {
        let le = Bj(ee.edge(je));
        Qe.setEdge(je, Object.assign({}, Gj, tj(le, hj), QQ(le, Fj)))
      })), Qe
    }

    function tj(ee, Qe) {
      return jQ(QQ(ee, Qe), Number)
    }

    function Bj(ee) {
      let Qe = {};
      return ee && Object.entries(ee).forEach((ee => {
        let [je, le] = ee;
        "string" == typeof je && (je = je.toLowerCase()), Qe[je] = le
      })), Qe
    }

    function zj(ee) {
      let Qe = ke(ee),
        je = new He({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ee.nodes().forEach((Qe => {
        je.setNode(Qe, {
          label: Qe
        }), je.setParent(Qe, "layer" + ee.node(Qe).rank)
      })), ee.edges().forEach((ee => je.setEdge(ee.v, ee.w, {}, ee.name))), Qe.forEach(((ee, Qe) => {
        let le = "layer" + Qe;
        je.setNode(le, {
          rank: "same"
        }), ee.reduce(((ee, Qe) => (je.setEdge(ee, Qe, {
          style: "invis"
        }), Qe)))
      })), je
    }
    var Lj = {
        time: Ve,
        notime: ue
      },
      Tj = {
        graphlib: ae,
        version: aQ,
        layout: Aj,
        debug: zj,
        util: {
          time: Ve,
          notime: ue
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);