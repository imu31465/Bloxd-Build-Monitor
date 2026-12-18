/*! For license information please see wnn0nb.166.700f190f.chunk.js.LICENSE.txt */
export const id = 166;
export const ids = [166];
export const modules = {
  9528: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Graph: () => oe,
      debug: () => DN,
      default: () => vN,
      graphlib: () => ye,
      layout: () => LN,
      util: () => JN,
      version: () => yP
    });
    var Me = Object.defineProperty,
      qe = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? Me(ee, Pe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ne
      }) : ee[Pe] = Ne)(ee, "symbol" != typeof Pe ? Pe + "" : Pe, Ne),
      ye = {};
    ((ee, Pe) => {
      for (var Ne in Pe) Me(ee, Ne, {
        get: Pe[Ne],
        enumerable: !0
      })
    })(ye, {
      Graph: () => oe,
      alg: () => He
    });
    var Ye = Object.defineProperty,
      te = (ee, Pe) => {
        for (var Ne in Pe) Ye(ee, Ne, {
          get: Pe[Ne],
          enumerable: !0
        })
      },
      le = class {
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
        setNodes(ee, Pe) {
          return ee.forEach((ee => {
            void 0 !== Pe ? this.setNode(ee, Pe) : this.setNode(ee)
          })), this
        }
        setNode(ee, Pe) {
          return ee in this._nodes ? (arguments.length > 1 && (this._nodes[ee] = Pe), this) : (this._nodes[ee] = arguments.length > 1 ? Pe : this._defaultNodeLabelFn(ee), this._isCompound && (this._parent[ee] = "\0", this._children[ee] = {}, this._children["\0"][ee] = !0), this._in[ee] = {}, this._preds[ee] = {}, this._out[ee] = {}, this._sucs[ee] = {}, ++this._nodeCount, this)
        }
        node(ee) {
          return this._nodes[ee]
        }
        hasNode(ee) {
          return ee in this._nodes
        }
        removeNode(ee) {
          if (ee in this._nodes) {
            let Pe = ee => this.removeEdge(this._edgeObjs[ee]);
            delete this._nodes[ee], this._isCompound && (this._removeFromParentsChildList(ee), delete this._parent[ee], this.children(ee).forEach((ee => {
              this.setParent(ee)
            })), delete this._children[ee]), Object.keys(this._in[ee]).forEach(Pe), delete this._in[ee], delete this._preds[ee], Object.keys(this._out[ee]).forEach(Pe), delete this._out[ee], delete this._sucs[ee], --this._nodeCount
          }
          return this
        }
        setParent(ee, Pe) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Pe) Pe = "\0";
          else {
            for (let Ne = Pe += ""; void 0 !== Ne; Ne = this.parent(Ne))
              if (Ne === ee) throw new Error("Setting " + Pe + " as parent of " + ee + " would create a cycle");
            this.setNode(Pe)
          }
          return this.setNode(ee), this._removeFromParentsChildList(ee), this._parent[ee] = Pe, this._children[Pe][ee] = !0, this
        }
        parent(ee) {
          if (this._isCompound) {
            let Pe = this._parent[ee];
            if ("\0" !== Pe) return Pe
          }
        }
        children() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Pe = this._children[ee];
            if (Pe) return Object.keys(Pe)
          } else {
            if ("\0" === ee) return this.nodes();
            if (this.hasNode(ee)) return []
          }
          return []
        }
        predecessors(ee) {
          let Pe = this._preds[ee];
          if (Pe) return Object.keys(Pe)
        }
        successors(ee) {
          let Pe = this._sucs[ee];
          if (Pe) return Object.keys(Pe)
        }
        neighbors(ee) {
          let Pe = this.predecessors(ee);
          if (Pe) {
            let Ne = new Set(Pe),
              Me = this.successors(ee);
            if (Me)
              for (let ee of Me) Ne.add(ee);
            return Array.from(Ne.values())
          }
        }
        isLeaf(ee) {
          var Pe;
          let Ne;
          return Ne = this.isDirected() ? this.successors(ee) : this.neighbors(ee), 0 === (null != (Pe = null == Ne ? void 0 : Ne.length) ? Pe : 0)
        }
        filterNodes(ee) {
          let Pe = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Pe.setGraph(this.graph()), Object.entries(this._nodes).forEach((Ne => {
            let [Me, qe] = Ne;
            ee(Me) && Pe.setNode(Me, qe)
          })), Object.values(this._edgeObjs).forEach((ee => {
            Pe.hasNode(ee.v) && Pe.hasNode(ee.w) && Pe.setEdge(ee, this.edge(ee))
          }));
          let Ne = {},
            Me = ee => {
              let qe = this.parent(ee);
              return !qe || Pe.hasNode(qe) ? (Ne[ee] = qe, qe) : qe in Ne ? Ne[qe] : Me(qe)
            };
          return this._isCompound && Pe.nodes().forEach((ee => Pe.setParent(ee, Me(ee)))), Pe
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
        setPath(ee, Pe) {
          return ee.reduce(((ee, Ne) => (void 0 !== Pe ? this.setEdge(ee, Ne, Pe) : this.setEdge(ee, Ne), Ne))), this
        }
        setEdge(ee, Pe, Ne, Me) {
          let qe, ye, Ye, te, le = !1;
          "object" == typeof ee && null !== ee && "v" in ee ? (qe = ee.v, ye = ee.w, Ye = ee.name, 2 === arguments.length && (te = Pe, le = !0)) : (qe = ee, ye = Pe, Ye = Me, arguments.length > 2 && (te = Ne, le = !0)), qe = "" + qe, ye = "" + ye, void 0 !== Ye && (Ye = "" + Ye);
          let Qe = xe(this._isDirected, qe, ye, Ye);
          if (Qe in this._edgeLabels) return le && (this._edgeLabels[Qe] = te), this;
          if (void 0 !== Ye && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(qe), this.setNode(ye), this._edgeLabels[Qe] = le ? te : this._defaultEdgeLabelFn(qe, ye, Ye);
          let Re = function(ee, Pe, Ne, Me) {
            let qe = "" + Pe,
              ye = "" + Ne;
            if (!ee && qe > ye) {
              let ee = qe;
              qe = ye, ye = ee
            }
            let Ye = {
              v: qe,
              w: ye
            };
            return Me && (Ye.name = Me), Ye
          }(this._isDirected, qe, ye, Ye);
          return qe = Re.v, ye = Re.w, Object.freeze(Re), this._edgeObjs[Qe] = Re, se(this._preds[ye], qe), se(this._sucs[qe], ye), this._in[ye][Qe] = Re, this._out[qe][Qe] = Re, this._edgeCount++, this
        }
        edge(ee, Pe, Ne) {
          let Me = 1 === arguments.length ? Re(this._isDirected, ee) : xe(this._isDirected, ee, Pe, Ne);
          return this._edgeLabels[Me]
        }
        edgeAsObj(ee, Pe, Ne) {
          let Me = 1 === arguments.length ? this.edge(ee) : this.edge(ee, Pe, Ne);
          return "object" != typeof Me || null === Me ? {
            label: Me
          } : Me
        }
        hasEdge(ee, Pe, Ne) {
          return (1 === arguments.length ? Re(this._isDirected, ee) : xe(this._isDirected, ee, Pe, Ne)) in this._edgeLabels
        }
        removeEdge(ee, Pe, Ne) {
          let Me = 1 === arguments.length ? Re(this._isDirected, ee) : xe(this._isDirected, ee, Pe, Ne),
            qe = this._edgeObjs[Me];
          if (qe) {
            let ee = qe.v,
              Pe = qe.w;
            delete this._edgeLabels[Me], delete this._edgeObjs[Me], Qe(this._preds[Pe], ee), Qe(this._sucs[ee], Pe), delete this._in[Pe][Me], delete this._out[ee][Me], this._edgeCount--
          }
          return this
        }
        inEdges(ee, Pe) {
          return this.isDirected() ? this.filterEdges(this._in[ee], ee, Pe) : this.nodeEdges(ee, Pe)
        }
        outEdges(ee, Pe) {
          return this.isDirected() ? this.filterEdges(this._out[ee], ee, Pe) : this.nodeEdges(ee, Pe)
        }
        nodeEdges(ee, Pe) {
          if (ee in this._nodes) return this.filterEdges({
            ...this._in[ee],
            ...this._out[ee]
          }, ee, Pe)
        }
        _removeFromParentsChildList(ee) {
          delete this._children[this._parent[ee]][ee]
        }
        filterEdges(ee, Pe, Ne) {
          if (!ee) return;
          let Me = Object.values(ee);
          return Ne ? Me.filter((ee => ee.v === Pe && ee.w === Ne || ee.v === Ne && ee.w === Pe)) : Me
        }
      };

    function se(ee, Pe) {
      ee[Pe] ? ee[Pe]++ : ee[Pe] = 1
    }

    function Qe(ee, Pe) {
      void 0 !== ee[Pe] && !--ee[Pe] && delete ee[Pe]
    }

    function xe(ee, Pe, Ne, Me) {
      let qe = "" + Pe,
        ye = "" + Ne;
      if (!ee && qe > ye) {
        let ee = qe;
        qe = ye, ye = ee
      }
      return qe + "\x01" + ye + "\x01" + (void 0 === Me ? "\0" : Me)
    }

    function Re(ee, Pe) {
      return xe(ee, Pe.v, Pe.w, Pe.name)
    }

    function Le(ee) {
      let Pe = {
          options: {
            directed: ee.isDirected(),
            multigraph: ee.isMultigraph(),
            compound: ee.isCompound()
          },
          nodes: me(ee),
          edges: he(ee)
        },
        Ne = ee.graph();
      return void 0 !== Ne && (Pe.value = structuredClone(Ne)), Pe
    }

    function me(ee) {
      return ee.nodes().map((Pe => {
        let Ne = ee.node(Pe),
          Me = ee.parent(Pe),
          qe = {
            v: Pe
          };
        return void 0 !== Ne && (qe.value = Ne), void 0 !== Me && (qe.parent = Me), qe
      }))
    }

    function he(ee) {
      return ee.edges().map((Pe => {
        let Ne = ee.edge(Pe),
          Me = {
            v: Pe.v,
            w: Pe.w
          };
        return void 0 !== Pe.name && (Me.name = Pe.name), void 0 !== Ne && (Me.value = Ne), Me
      }))
    }

    function ue(ee) {
      let Pe = new le(ee.options);
      return void 0 !== ee.value && Pe.setGraph(ee.value), ee.nodes.forEach((ee => {
        Pe.setNode(ee.v, ee.value), ee.parent && Pe.setParent(ee.v, ee.parent)
      })), ee.edges.forEach((ee => {
        Pe.setEdge({
          v: ee.v,
          w: ee.w,
          name: ee.name
        }, ee.value)
      })), Pe
    }
    te({}, {
      read: () => ue,
      write: () => Le
    });
    var He = {};
    te(He, {
      CycleException: () => De,
      bellmanFord: () => de,
      components: () => Ve,
      dijkstra: () => Ze,
      dijkstraAll: () => je,
      findCycles: () => ze,
      floydWarshall: () => ke,
      isAcyclic: () => ve,
      postorder: () => Ue,
      preorder: () => we,
      prim: () => Ee,
      shortestPaths: () => Te,
      tarjan: () => Ke,
      topsort: () => Je
    });
    var Xe = () => 1;

    function de(ee, Pe, Ne, Me) {
      return function(ee, Pe, Ne, Me) {
        let qe, ye = {},
          Ye = 0,
          te = ee.nodes(),
          le = function(ee) {
            let Pe = ye[ee.v],
              Me = ye[ee.w];
            if (!Pe || !Me) return;
            let Ye = Ne(ee);
            Pe.distance + Ye < Me.distance && (ye[ee.w] = {
              distance: Pe.distance + Ye,
              predecessor: ee.v
            }, qe = !0)
          },
          se = function() {
            te.forEach((function(ee) {
              Me(ee).forEach((function(Pe) {
                let Ne = Pe.v === ee ? Pe.v : Pe.w,
                  Me = Ne === Pe.v ? Pe.w : Pe.v;
                le({
                  v: Ne,
                  w: Me
                })
              }))
            }))
          };
        te.forEach((function(ee) {
          let Ne = ee === Pe ? 0 : Number.POSITIVE_INFINITY;
          ye[ee] = {
            distance: Ne,
            predecessor: ""
          }
        }));
        let Qe = te.length;
        for (let xe = 1; xe < Qe && (qe = !1, Ye++, se(), qe); xe++);
        if (Ye === Qe - 1 && (qe = !1, se(), qe)) throw new Error("The graph contains a negative weight cycle");
        return ye
      }(ee, String(Pe), Ne || Xe, Me || function(Pe) {
        var Ne;
        return null != (Ne = ee.outEdges(Pe)) ? Ne : []
      })
    }

    function Ve(ee) {
      let Pe, Ne = {},
        Me = [];

      function qe(Me) {
        var ye, Ye;
        Me in Ne || (Ne[Me] = !0, Pe.push(Me), null == (ye = ee.successors(Me)) || ye.forEach(qe), null == (Ye = ee.predecessors(Me)) || Ye.forEach(qe))
      }
      return ee.nodes().forEach((function(ee) {
        Pe = [], qe(ee), Pe.length && Me.push(Pe)
      })), Me
    }
    var Fe = class {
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
          let Pe = this._keyIndices[ee];
          if (void 0 !== Pe) return this._arr[Pe].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ee, Pe) {
          let Ne = this._keyIndices,
            Me = String(ee);
          if (!(Me in Ne)) {
            let ee = this._arr,
              qe = ee.length;
            return Ne[Me] = qe, ee.push({
              key: Me,
              priority: Pe
            }), this._decrease(qe), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ee = this._arr.pop();
          return delete this._keyIndices[ee.key], this._heapify(0), ee.key
        }
        decrease(ee, Pe) {
          let Ne = this._keyIndices[ee];
          if (void 0 === Ne) throw new Error(`Key not found: ${ee}`);
          let Me = this._arr[Ne].priority;
          if (Pe > Me) throw new Error(`New priority is greater than current priority. Key: ${ee} Old: ${Me} New: ${Pe}`);
          this._arr[Ne].priority = Pe, this._decrease(Ne)
        }
        _heapify(ee) {
          let Pe = this._arr,
            Ne = 2 * ee,
            Me = Ne + 1,
            qe = ee;
          Ne < Pe.length && (qe = Pe[Ne].priority < Pe[qe].priority ? Ne : qe, Me < Pe.length && (qe = Pe[Me].priority < Pe[qe].priority ? Me : qe), qe !== ee && (this._swap(ee, qe), this._heapify(qe)))
        }
        _decrease(ee) {
          let Pe, Ne = this._arr,
            Me = Ne[ee].priority;
          for (; 0 !== ee && (Pe = ee >> 1, !(Ne[Pe].priority < Me));) this._swap(ee, Pe), ee = Pe
        }
        _swap(ee, Pe) {
          let Ne = this._arr,
            Me = this._keyIndices,
            qe = Ne[ee],
            ye = Ne[Pe];
          Ne[ee] = ye, Ne[Pe] = qe, Me[ye.key] = ee, Me[qe.key] = Pe
        }
      },
      Se = () => 1;

    function Ze(ee, Pe, Ne, Me) {
      return function(ee, Pe, Ne, Me) {
        let qe, ye, Ye = {},
          te = new Fe,
          le = function(ee) {
            let Pe = ee.v !== qe ? ee.v : ee.w,
              Me = Ye[Pe];
            if (!Me) return;
            let le = Ne(ee),
              se = ye.distance + le;
            if (le < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ee + " Weight: " + le);
            se < Me.distance && (Me.distance = se, Me.predecessor = qe, te.decrease(Pe, se))
          };
        for (ee.nodes().forEach((function(ee) {
            let Ne = ee === Pe ? 0 : Number.POSITIVE_INFINITY;
            Ye[ee] = {
              distance: Ne,
              predecessor: ""
            }, te.add(ee, Ne)
          })); te.size() > 0;) {
          qe = te.removeMin();
          let ee = Ye[qe];
          if (!ee || ee.distance === Number.POSITIVE_INFINITY) break;
          ye = ee, Me(qe).forEach(le)
        }
        return Ye
      }(ee, String(Pe), Ne || Se, Me || function(Pe) {
        var Ne;
        return null != (Ne = ee.outEdges(Pe)) ? Ne : []
      })
    }

    function je(ee, Pe, Ne) {
      return ee.nodes().reduce((function(Me, qe) {
        return Me[qe] = Ze(ee, qe, Pe, Ne), Me
      }), {})
    }

    function Ke(ee) {
      let Pe = 0,
        Ne = [],
        Me = {},
        qe = [];

      function ye(Ye) {
        var te;
        let le = Me[Ye] = {
          onStack: !0,
          lowlink: Pe,
          index: Pe++
        };
        if (Ne.push(Ye), null == (te = ee.successors(Ye)) || te.forEach((function(ee) {
            if (ee in Me) {
              let Pe = Me[ee];
              null != Pe && Pe.onStack && (le.lowlink = Math.min(le.lowlink, Pe.index))
            } else {
              ye(ee);
              let Pe = Me[ee];
              Pe && (le.lowlink = Math.min(le.lowlink, Pe.lowlink))
            }
          })), le.lowlink === le.index) {
          let ee, Pe = [];
          do {
            ee = Ne.pop();
            let qe = Me[ee];
            qe && (qe.onStack = !1), Pe.push(ee)
          } while (Ye !== ee);
          qe.push(Pe)
        }
      }
      return ee.nodes().forEach((function(ee) {
        ee in Me || ye(ee)
      })), qe
    }

    function ze(ee) {
      return Ke(ee).filter((function(Pe) {
        var Ne;
        let Me = Pe[0];
        return !!Me && (Pe.length > 1 || 1 === Pe.length && (null != (Ne = ee.outEdges(Me, Me)) ? Ne : []).length > 0)
      }))
    }
    var We = () => 1;

    function ke(ee, Pe, Ne) {
      return function(ee, Pe, Ne) {
        let Me = {},
          qe = ee.nodes();
        return qe.forEach((function(ee) {
          let ye = {};
          Me[ee] = ye, ye[ee] = {
            distance: 0,
            predecessor: ""
          }, qe.forEach((function(Pe) {
            ee !== Pe && (ye[Pe] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Ne(ee).forEach((function(Ne) {
            let Me = Ne.v === ee ? Ne.w : Ne.v,
              qe = Pe(Ne);
            ye[Me] = {
              distance: qe,
              predecessor: ee
            }
          }))
        })), qe.forEach((function(ee) {
          let Pe = Me[ee];
          Pe && qe.forEach((function(Ne) {
            let ye = Me[Ne];
            ye && qe.forEach((function(Ne) {
              let Me = ye[ee],
                qe = Pe[Ne],
                Ye = ye[Ne];
              if (Me && qe && Ye) {
                let ee = Me.distance + qe.distance;
                ee < Ye.distance && (Ye.distance = ee, Ye.predecessor = qe.predecessor)
              }
            }))
          }))
        })), Me
      }(ee, Pe || We, Ne || function(Pe) {
        var Ne;
        return null != (Ne = ee.outEdges(Pe)) ? Ne : []
      })
    }
    var De = class extends Error {
      constructor(ee) {
        super(ee), this.name = "CycleException"
      }
    };

    function Je(ee) {
      let Pe = {},
        Ne = {},
        Me = [];
      if (ee.sinks().forEach((function qe(ye) {
          var Ye;
          if (ye in Ne) throw new De;
          ye in Pe || (Ne[ye] = !0, Pe[ye] = !0, null == (Ye = ee.predecessors(ye)) || Ye.forEach(qe), delete Ne[ye], Me.push(ye))
        })), Object.keys(Pe).length !== ee.nodeCount()) throw new De;
      return Me
    }

    function ve(ee) {
      try {
        Je(ee)
      } catch (Pe) {
        if (Pe instanceof De) return !1;
        throw Pe
      }
      return !0
    }

    function pe(ee, Pe, Ne, Me, qe) {
      Array.isArray(Pe) || (Pe = [Pe]);
      let ye = Pe => {
          var Ne;
          return null != (Ne = ee.isDirected() ? ee.successors(Pe) : ee.neighbors(Pe)) ? Ne : []
        },
        Ye = {};
      return Pe.forEach((function(Pe) {
        if (!ee.hasNode(Pe)) throw new Error("Graph does not have node: " + Pe);
        qe = Ae(ee, Pe, "post" === Ne, Ye, ye, Me, qe)
      })), qe
    }

    function Ae(ee, Pe, Ne, Me, qe, ye, Ye) {
      return Pe in Me || (Me[Pe] = !0, Ne || (Ye = ye(Ye, Pe)), qe(Pe).forEach((function(Pe) {
        Ye = Ae(ee, Pe, Ne, Me, qe, ye, Ye)
      })), Ne && (Ye = ye(Ye, Pe))), Ye
    }

    function ne(ee, Pe, Ne) {
      return pe(ee, Pe, Ne, (function(ee, Pe) {
        return ee.push(Pe), ee
      }), [])
    }

    function Ue(ee, Pe) {
      return ne(ee, Pe, "post")
    }

    function we(ee, Pe) {
      return ne(ee, Pe, "pre")
    }

    function Ee(ee, Pe) {
      var Ne;
      let Me, qe = new le,
        ye = {},
        Ye = new Fe;

      function te(ee) {
        let Ne = ee.v === Me ? ee.w : ee.v,
          qe = Ye.priority(Ne);
        if (void 0 !== qe) {
          let te = Pe(ee);
          te < qe && (ye[Ne] = Me, Ye.decrease(Ne, te))
        }
      }
      if (0 === ee.nodeCount()) return qe;
      ee.nodes().forEach((function(ee) {
        Ye.add(ee, Number.POSITIVE_INFINITY), qe.setNode(ee)
      }));
      let se = ee.nodes()[0];
      void 0 !== se && Ye.decrease(se, 0);
      let Qe = !1;
      for (; Ye.size() > 0;) {
        if (Me = Ye.removeMin(), Me in ye) qe.setEdge(Me, ye[Me]);
        else {
          if (Qe) throw new Error("Input graph is not connected: " + ee);
          Qe = !0
        }
        null == (Ne = ee.nodeEdges(Me)) || Ne.forEach(te)
      }
      return qe
    }

    function Te(ee, Pe, Ne, Me) {
      return function(ee, Pe, Ne, Me) {
        if (void 0 === Ne) return Ze(ee, Pe, Ne, Me);
        let qe = !1,
          ye = ee.nodes();
        for (let Ye = 0; Ye < ye.length; Ye++) {
          let te = ye[Ye];
          if (void 0 === te) continue;
          let le = Me(te);
          for (let ee = 0; ee < le.length; ee++) {
            let Pe = le[ee];
            if (!Pe) continue;
            let Me = Pe.v === te ? Pe.v : Pe.w;
            Ne({
              v: Me,
              w: Me === Pe.v ? Pe.w : Pe.v
            }) < 0 && (qe = !0)
          }
          if (qe) return de(ee, Pe, Ne, Me)
        }
        return Ze(ee, Pe, Ne, Me)
      }(ee, Pe, Ne, null != Me ? Me : Pe => {
        var Ne;
        return null != (Ne = ee.outEdges(Pe)) ? Ne : []
      })
    }
    var oe = le;

    function ge(ee, Pe, Ne, Me) {
      let qe = Me;
      for (; ee.hasNode(qe);) qe = be(Me);
      return Ne.dummy = Pe, ee.setNode(qe, Ne), qe
    }

    function Ge(ee) {
      let Pe = new oe({
        multigraph: ee.isMultigraph()
      }).setGraph(ee.graph());
      return ee.nodes().forEach((Ne => {
        ee.children(Ne).length || Pe.setNode(Ne, ee.node(Ne))
      })), ee.edges().forEach((Ne => {
        Pe.setEdge(Ne, ee.edge(Ne))
      })), Pe
    }

    function re(ee, Pe) {
      let Ne, Me, qe = ee.x,
        ye = ee.y,
        Ye = Pe.x - qe,
        te = Pe.y - ye,
        le = ee.width / 2,
        se = ee.height / 2;
      if (!Ye && !te) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(te) * le > Math.abs(Ye) * se ? (te < 0 && (se = -se), Ne = se * Ye / te, Me = se) : (Ye < 0 && (le = -le), Ne = le, Me = le * te / Ye), {
        x: qe + Ne,
        y: ye + Me
      }
    }

    function Be(ee) {
      let Pe = eP(ie(ee) + 1).map((() => []));
      return ee.nodes().forEach((Ne => {
        let Me = ee.node(Ne),
          qe = Me.rank;
        void 0 !== qe && (Pe[qe] || (Pe[qe] = []), Pe[qe][Me.order] = Ne)
      })), Pe
    }

    function Ce(ee, Pe, Ne, Me) {
      let qe = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (qe.rank = Ne, qe.order = Me), ge(ee, "border", qe, Pe)
    }
    var fe = 65535;

    function Ie(ee, Pe) {
      if (Pe.length > fe) {
        let Ne = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe,
            Ne = [];
          for (let Me = 0; Me < ee.length; Me += Pe) {
            let qe = ee.slice(Me, Me + Pe);
            Ne.push(qe)
          }
          return Ne
        }(Pe);
        return ee(...Ne.map((Pe => ee(...Pe))))
      }
      return ee(...Pe)
    }

    function ie(ee) {
      let Pe = ee.nodes().map((Pe => {
        let Ne = ee.node(Pe).rank;
        return void 0 === Ne ? Number.MIN_VALUE : Ne
      }));
      return Ie(Math.max, Pe)
    }

    function Oe(ee, Pe) {
      let Ne = Date.now();
      try {
        return Pe()
      } finally {
        console.log(ee + " time: " + (Date.now() - Ne) + "ms")
      }
    }

    function ce(ee, Pe) {
      return Pe()
    }
    var ae = 0;

    function be(ee) {
      return ee + "" + ++ae
    }

    function eP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Pe && (Pe = ee, ee = 0);
      let Me = ee => ee < Pe;
      Ne < 0 && (Me = ee => Pe < ee);
      let qe = [];
      for (let ye = ee; Me(ye); ye += Ne) qe.push(ye);
      return qe
    }

    function PP(ee, Pe) {
      let Ne = {};
      for (let Me of Pe) void 0 !== ee[Me] && (Ne[Me] = ee[Me]);
      return Ne
    }

    function NP(ee, Pe) {
      let Ne;
      return Ne = "string" == typeof Pe ? ee => ee[Pe] : Pe, Object.entries(ee).reduce(((ee, Pe) => {
        let [Me, qe] = Pe;
        return ee[Me] = Ne(qe, Me), ee
      }), {})
    }
    var MP = "\0";

    function qP(ee, Pe, Ne) {
      var Me, qe, ye, Ye, te, le;
      if (!(ee && Pe && Ne && "edge" === Pe.dummy && "edge" === Ne.dummy && Pe.edgeObj && Ne.edgeObj && ee[Pe.edgeObj.v] && ee[Ne.edgeObj.v] && ee[Pe.edgeObj.w] && ee[Ne.edgeObj.w])) return 0;
      let se = !0;
      Pe.edgeObj.w === Ne.edgeObj.w && (se = !1);
      let Qe = se ? null != (qe = null == (Me = ee[Pe.edgeObj.v]) ? void 0 : Me.rank) ? qe : NaN : null != (Ye = null == (ye = ee[Pe.edgeObj.w]) ? void 0 : ye.rank) ? Ye : NaN,
        xe = Object.entries(ee).find((ee => {
          var Ne, Me;
          return (null == (Ne = ee[1].edgeObj) ? void 0 : Ne.v) === Pe.edgeObj.v && (null == (Me = ee[1].edgeObj) ? void 0 : Me.w) === Pe.edgeObj.w && ee[1].rank === Qe
        })),
        Re = Object.entries(ee).find((ee => {
          var Pe, Me;
          return (null == (Pe = ee[1].edgeObj) ? void 0 : Pe.v) === Ne.edgeObj.v && (null == (Me = ee[1].edgeObj) ? void 0 : Me.w) === Ne.edgeObj.w && ee[1].rank === Qe
        }));
      if (!xe || !Re) return 0;
      let Le = null != (te = xe[1].order) ? te : NaN,
        me = null != (le = Re[1].order) ? le : NaN;
      return isNaN(Le - me) ? 0 : Le - me
    }
    var yP = "3.1.1";

    function YP(ee) {
      ee._prev._next = ee._next, ee._next._prev = ee._prev, delete ee._next, delete ee._prev
    }

    function tP(ee, Pe) {
      if ("_next" !== ee && "_prev" !== ee) return Pe
    }
    var lP = class {
        constructor() {
          qe(this, "_sentinel");
          let ee = {};
          ee._next = ee._prev = ee, this._sentinel = ee
        }
        dequeue() {
          let ee = this._sentinel,
            Pe = ee._prev;
          if (Pe !== ee) return YP(Pe), Pe
        }
        enqueue(ee) {
          let Pe = this._sentinel;
          ee._prev && ee._next && YP(ee), ee._next = Pe._next, Pe._next._prev = ee, Pe._next = ee, ee._prev = Pe
        }
        toString() {
          let ee = [],
            Pe = this._sentinel,
            Ne = Pe._prev;
          for (; Ne !== Pe;) ee.push(JSON.stringify(Ne, tP)), Ne = Ne._prev;
          return "[" + ee.join(", ") + "]"
        }
      },
      sP = () => 1;

    function QP(ee, Pe) {
      if (ee.nodeCount() <= 1) return [];
      let Ne = function(ee, Pe) {
        let Ne = new oe,
          Me = 0,
          qe = 0;
        ee.nodes().forEach((ee => {
          Ne.setNode(ee, {
            v: ee,
            in: 0,
            out: 0
          })
        })), ee.edges().forEach((ee => {
          let ye = Ne.edge(ee.v, ee.w) || 0,
            Ye = Pe(ee),
            te = ye + Ye;
          Ne.setEdge(ee.v, ee.w, te);
          let le = Ne.node(ee.v),
            se = Ne.node(ee.w);
          qe = Math.max(qe, le.out += Ye), Me = Math.max(Me, se.in += Ye)
        }));
        let ye = function(ee) {
            let Pe = [];
            for (let Ne = 0; Ne < ee; Ne++) Pe.push(Ne);
            return Pe
          }(qe + Me + 3).map((() => new lP)),
          Ye = Me + 1;
        return Ne.nodes().forEach((ee => {
          RP(ye, Ye, Ne.node(ee))
        })), {
          graph: Ne,
          buckets: ye,
          zeroIdx: Ye
        }
      }(ee, Pe || sP);
      return function(ee, Pe, Ne) {
        var Me;
        let qe, ye = [],
          Ye = Pe[Pe.length - 1],
          te = Pe[0];
        for (; ee.nodeCount();) {
          for (; qe = te.dequeue();) xP(ee, Pe, Ne, qe);
          for (; qe = Ye.dequeue();) xP(ee, Pe, Ne, qe);
          if (ee.nodeCount())
            for (let Ye = Pe.length - 2; Ye > 0; --Ye)
              if (qe = null == (Me = Pe[Ye]) ? void 0 : Me.dequeue(), qe) {
                ye = ye.concat(xP(ee, Pe, Ne, qe, !0) || []);
                break
              }
        }
        return ye
      }(Ne.graph, Ne.buckets, Ne.zeroIdx).flatMap((Pe => ee.outEdges(Pe.v, Pe.w) || []))
    }

    function xP(ee, Pe, Ne, Me, qe) {
      let ye = [],
        Ye = qe ? ye : void 0;
      return (ee.inEdges(Me.v) || []).forEach((Me => {
        let Ye = ee.edge(Me),
          te = ee.node(Me.v);
        qe && ye.push({
          v: Me.v,
          w: Me.w
        }), te.out -= Ye, RP(Pe, Ne, te)
      })), (ee.outEdges(Me.v) || []).forEach((Me => {
        let qe = ee.edge(Me),
          ye = Me.w,
          Ye = ee.node(ye);
        Ye.in -= qe, RP(Pe, Ne, Ye)
      })), ee.removeNode(Me.v), Ye
    }

    function RP(ee, Pe, Ne) {
      var Me, qe, ye;
      Ne.out ? Ne.in ? null == (ye = ee[Ne.out - Ne.in + Pe]) || ye.enqueue(Ne) : null == (qe = ee[ee.length - 1]) || qe.enqueue(Ne) : null == (Me = ee[0]) || Me.enqueue(Ne)
    }

    function LP(ee, Pe) {
      var Ne;
      ("greedy" === ee.graph().acyclicer ? QP(ee, (Ne = ee, ee => Ne.edge(ee).weight)) : function(ee, Pe) {
        let Ne = [],
          Me = {},
          qe = {};

        function ye(Pe) {
          Object.hasOwn(qe, Pe) || (qe[Pe] = !0, Me[Pe] = !0, ee.outEdges(Pe).forEach((ee => {
            Object.hasOwn(Me, ee.w) ? Ne.push(ee) : ye(ee.w)
          })), delete Me[Pe])
        }

        function Ye(ye) {
          var te;
          Object.hasOwn(qe, ye) || (qe[ye] = !0, Me[ye] = !0, null == (te = ee.outEdges(ye)) || te.forEach((qe => {
            var te, le;
            Object.hasOwn(Me, qe.w) || (null == (te = Pe.node(ye)) ? void 0 : te.rank) > (null == (le = Pe.node(qe.w)) ? void 0 : le.rank) && function(ee, Pe, Ne) {
              let Me = new Set;

              function qe(Pe) {
                var ye;
                if (ee.sources().includes(Pe)) return !0;
                Me.add(Pe);
                for (let Ye of null != (ye = ee.inEdges(Pe)) ? ye : [])
                  if ((Ye.v !== Ne.v || Ye.w !== Ne.w) && !Me.has(Ye.v) && qe(Ye.v)) return !0;
                return !1
              }
              return qe(Pe)
            }(ee, qe.w, qe) ? Ne.push(qe) : Ye(qe.w)
          })), delete Me[ye])
        }
        let te = ye;
        return Pe && "function" == typeof Pe.node && (te = Ye), ee.sources().forEach(te), ee.nodes().forEach(te), Ne
      }(ee, null != Pe ? Pe : null)).forEach((Pe => {
        let Ne = ee.edge(Pe);
        ee.removeEdge(Pe), Ne.forwardName = Pe.name, Ne.reversed = !0, ee.setEdge(Pe.w, Pe.v, Ne, be("rev"))
      }))
    }

    function mP(ee) {
      ee.graph().dummyChains = [], ee.edges().forEach((Pe => function(ee, Pe) {
        let Ne, Me, qe, ye = Pe.v,
          Ye = ee.node(ye).rank,
          te = Pe.w,
          le = ee.node(te).rank,
          se = Pe.name,
          Qe = ee.edge(Pe),
          xe = Qe.labelRank;
        if (le === Ye + 1) return;
        for (ee.removeEdge(Pe), qe = 0, ++Ye; Ye < le; ++qe, ++Ye) Qe.points = [], Me = {
          width: 0,
          height: 0,
          edgeLabel: Qe,
          edgeObj: Pe,
          rank: Ye
        }, Ne = ge(ee, "edge", Me, "_d"), Ye === xe && (Me.width = Qe.width, Me.height = Qe.height, Me.dummy = "edge-label", Me.labelpos = Qe.labelpos), ee.setEdge(ye, Ne, {
          weight: Qe.weight
        }, se), 0 === qe && ee.graph().dummyChains.push(Ne), ye = Ne;
        ee.setEdge(ye, te, {
          weight: Qe.weight
        }, se)
      }(ee, Pe)))
    }

    function hP(ee) {
      let Pe = {};
      ee.sources().forEach((function Ne(Me) {
        let qe = ee.node(Me);
        if (Object.hasOwn(Pe, Me)) return qe.rank;
        Pe[Me] = !0;
        let ye = ee.outEdges(Me),
          Ye = ye ? ye.map((Pe => null == Pe ? Number.POSITIVE_INFINITY : Ne(Pe.w) - ee.edge(Pe).minlen)) : [],
          te = Ie(Math.min, Ye);
        return te === Number.POSITIVE_INFINITY && (te = 0), qe.rank = te
      }))
    }

    function uP(ee, Pe) {
      return ee.node(Pe.w).rank - ee.node(Pe.v).rank - ee.edge(Pe).minlen
    }
    var HP = function(ee) {
      let Pe = new oe({
          directed: !1
        }),
        Ne = ee.nodes();
      if (0 === Ne.length) throw new Error("Graph must have at least one node");
      let Me, qe, ye = Ne[0],
        Ye = ee.nodeCount();
      for (Pe.setNode(ye, {}); XP(Pe, ee) < Ye && (Me = dP(Pe, ee), Me);) qe = Pe.hasNode(Me.v) ? uP(ee, Me) : -uP(ee, Me), VP(Pe, ee, qe);
      return Pe
    };

    function XP(ee, Pe) {
      return ee.nodes().forEach((function Ne(Me) {
        let qe = Pe.nodeEdges(Me);
        qe && qe.forEach((qe => {
          let ye = qe.v,
            Ye = Me === ye ? qe.w : ye;
          !ee.hasNode(Ye) && !uP(Pe, qe) && (ee.setNode(Ye, {}), ee.setEdge(Me, Ye, {}), Ne(Ye))
        }))
      })), ee.nodeCount()
    }

    function dP(ee, Pe) {
      return Pe.edges().reduce(((Ne, Me) => {
        let qe = Number.POSITIVE_INFINITY;
        return ee.hasNode(Me.v) !== ee.hasNode(Me.w) && (qe = uP(Pe, Me)), qe < Ne[0] ? [qe, Me] : Ne
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function VP(ee, Pe, Ne) {
      ee.nodes().forEach((ee => Pe.node(ee).rank += Ne))
    }
    var {
      preorder: FP,
      postorder: SP
    } = He, ZP = jP;

    function jP(ee) {
      ee = function(ee) {
        let Pe = (new oe).setGraph(ee.graph());
        return ee.nodes().forEach((Ne => Pe.setNode(Ne, ee.node(Ne)))), ee.edges().forEach((Ne => {
          let Me = Pe.edge(Ne.v, Ne.w) || {
              weight: 0,
              minlen: 1
            },
            qe = ee.edge(Ne);
          Pe.setEdge(Ne.v, Ne.w, {
            weight: Me.weight + qe.weight,
            minlen: Math.max(Me.minlen, qe.minlen)
          })
        })), Pe
      }(ee), hP(ee);
      let Pe, Ne, Me = HP(ee);
      for (WP(Me), KP(Me, ee); Pe = DP(Me);) Ne = JP(Me, ee, Pe), vP(Me, ee, Pe, Ne)
    }

    function KP(ee, Pe) {
      let Ne = SP(ee, ee.nodes());
      Ne = Ne.slice(0, Ne.length - 1), Ne.forEach((Ne => function(ee, Pe, Ne) {
        let Me = ee.node(Ne).parent,
          qe = ee.edge(Ne, Me);
        qe.cutvalue = zP(ee, Pe, Ne)
      }(ee, Pe, Ne)))
    }

    function zP(ee, Pe, Ne) {
      let Me = ee.node(Ne).parent,
        qe = !0,
        ye = Pe.edge(Ne, Me),
        Ye = 0;
      ye || (qe = !1, ye = Pe.edge(Me, Ne)), Ye = ye.weight;
      let te = Pe.nodeEdges(Ne);
      return te && te.forEach((ye => {
        let te = ye.v === Ne,
          le = te ? ye.w : ye.v;
        if (le !== Me) {
          let Me = te === qe,
            se = Pe.edge(ye).weight;
          if (Ye += Me ? se : -se, function(ee, Pe, Ne) {
              return ee.hasEdge(Pe, Ne)
            }(ee, Ne, le)) {
            let Pe = ee.edge(Ne, le).cutvalue;
            Ye += Me ? -Pe : Pe
          }
        }
      })), Ye
    }

    function WP(ee, Pe) {
      arguments.length < 2 && (Pe = ee.nodes()[0]), kP(ee, {}, 1, Pe)
    }

    function kP(ee, Pe, Ne, Me, qe) {
      let ye = Ne,
        Ye = ee.node(Me);
      Pe[Me] = !0;
      let te = ee.neighbors(Me);
      return te && te.forEach((qe => {
        Object.hasOwn(Pe, qe) || (Ne = kP(ee, Pe, Ne, qe, Me))
      })), Ye.low = ye, Ye.lim = Ne++, qe ? Ye.parent = qe : delete Ye.parent, Ne
    }

    function DP(ee) {
      return ee.edges().find((Pe => ee.edge(Pe).cutvalue < 0))
    }

    function JP(ee, Pe, Ne) {
      let Me = Ne.v,
        qe = Ne.w;
      Pe.hasEdge(Me, qe) || (Me = Ne.w, qe = Ne.v);
      let ye = ee.node(Me),
        Ye = ee.node(qe),
        te = ye,
        le = !1;
      return ye.lim > Ye.lim && (te = Ye, le = !0), Pe.edges().filter((Pe => le === pP(ee, ee.node(Pe.v), te) && le !== pP(ee, ee.node(Pe.w), te))).reduce(((ee, Ne) => uP(Pe, Ne) < uP(Pe, ee) ? Ne : ee))
    }

    function vP(ee, Pe, Ne, Me) {
      let qe = Ne.v,
        ye = Ne.w;
      ee.removeEdge(qe, ye), ee.setEdge(Me.v, Me.w, {}), WP(ee), KP(ee, Pe),
        function(ee, Pe) {
          let Ne = ee.nodes().find((Pe => !ee.node(Pe).parent));
          if (!Ne) return;
          let Me = FP(ee, [Ne]);
          Me = Me.slice(1), Me.forEach((Ne => {
            let Me = ee.node(Ne).parent,
              qe = Pe.edge(Ne, Me),
              ye = !1;
            qe || (qe = Pe.edge(Me, Ne), ye = !0), Pe.node(Ne).rank = Pe.node(Me).rank + (ye ? qe.minlen : -qe.minlen)
          }))
        }(ee, Pe)
    }

    function pP(ee, Pe, Ne) {
      return Ne.low <= Pe.lim && Pe.lim <= Ne.lim
    }
    jP.initLowLimValues = WP, jP.initCutValues = KP, jP.calcCutValue = zP, jP.leaveEdge = DP, jP.enterEdge = JP, jP.exchangeEdges = vP;
    var AP = function(ee) {
      let Pe = ee.graph().ranker;
      if ("function" == typeof Pe) return Pe(ee);
      switch (Pe) {
        case "network-simplex":
        default:
          UP(ee);
          break;
        case "tight-tree":
          ! function(ee) {
            hP(ee), HP(ee)
          }(ee);
          break;
        case "longest-path":
          nP(ee);
        case "none":
      }
    };
    var nP = hP;

    function UP(ee) {
      ZP(ee)
    }
    var wP = function(ee) {
      let Pe = function(ee) {
          let Pe = {},
            Ne = 0;

          function Me(qe) {
            let ye = Ne;
            ee.children(qe).forEach(Me), Pe[qe] = {
              low: ye,
              lim: Ne++
            }
          }
          return ee.children(MP).forEach(Me), Pe
        }(ee),
        Ne = ee.graph();
      if (!Array.isArray(Ne.dummyChains)) return;
      Ne.dummyChains.forEach((Ne => {
        let Me = ee.node(Ne),
          qe = Me.edgeObj,
          ye = function(ee, Pe, Ne, Me) {
            let qe, ye = [],
              Ye = [],
              te = Math.min(Pe[Ne].low, Pe[Me].low),
              le = Math.max(Pe[Ne].lim, Pe[Me].lim);
            qe = Ne;
            do {
              qe = ee.parent(qe), ye.push(qe)
            } while (qe && (Pe[qe].low > te || le > Pe[qe].lim));
            let se = qe,
              Qe = Me;
            for (;
              (Qe = ee.parent(Qe)) !== se;) Ye.push(Qe);
            return {
              path: ye.concat(Ye.reverse()),
              lca: se
            }
          }(ee, Pe, qe.v, qe.w),
          Ye = ye.path,
          te = ye.lca,
          le = 0,
          se = Ye[le],
          Qe = !0;
        for (; Ne !== qe.w;) {
          if (Me = ee.node(Ne), Qe) {
            for (;
              (se = Ye[le]) !== te && ee.node(se).maxRank < Me.rank;) le++;
            se === te && (Qe = !1)
          }
          if (!Qe) {
            for (; le < Ye.length - 1 && ee.node(Ye[le + 1]).minRank <= Me.rank;) le++;
            se = Ye[le]
          }
          void 0 !== se && ee.setParent(Ne, se), Ne = ee.successors(Ne)[0]
        }
      }))
    };

    function EP(ee) {
      let Pe = ge(ee, "root", {}, "_root"),
        Ne = function(ee) {
          let Pe = {};

          function Ne(Me, qe) {
            let ye = ee.children(Me);
            ye && ye.length && ye.forEach((ee => Ne(ee, qe + 1))), Pe[Me] = qe
          }
          return ee.children(MP).forEach((ee => Ne(ee, 1))), Pe
        }(ee),
        Me = Object.values(Ne),
        qe = Ie(Math.max, Me) - 1,
        ye = 2 * qe + 1;
      ee.graph().nestingRoot = Pe, ee.edges().forEach((Pe => ee.edge(Pe).minlen *= ye));
      let Ye = function(ee) {
        return ee.edges().reduce(((Pe, Ne) => Pe + ee.edge(Ne).weight), 0)
      }(ee) + 1;
      ee.children(MP).forEach((Me => {
        TP(ee, Pe, ye, Ye, qe, Ne, Me)
      })), ee.graph().nodeRankFactor = ye
    }

    function TP(ee, Pe, Ne, Me, qe, ye, Ye) {
      var te;
      let le = ee.children(Ye);
      if (!le.length) return void(Ye !== Pe && ee.setEdge(Pe, Ye, {
        weight: 0,
        minlen: Ne
      }));
      let se = Ce(ee, "_bt"),
        Qe = Ce(ee, "_bb"),
        xe = ee.node(Ye);
      ee.setParent(se, Ye), xe.borderTop = se, ee.setParent(Qe, Ye), xe.borderBottom = Qe, le.forEach((te => {
        var le;
        TP(ee, Pe, Ne, Me, qe, ye, te);
        let xe = ee.node(te),
          Re = xe.borderTop ? xe.borderTop : te,
          Le = xe.borderBottom ? xe.borderBottom : te,
          me = xe.borderTop ? Me : 2 * Me,
          he = Re !== Le ? 1 : qe - (null != (le = ye[Ye]) ? le : 0) + 1;
        ee.setEdge(se, Re, {
          weight: me,
          minlen: he,
          nestingEdge: !0
        }), ee.setEdge(Le, Qe, {
          weight: me,
          minlen: he,
          nestingEdge: !0
        })
      })), ee.parent(Ye) || ee.setEdge(Pe, se, {
        weight: 0,
        minlen: qe + (null != (te = ye[Ye]) ? te : 0)
      })
    }
    var oP = function(ee) {
      ee.children(MP).forEach((function Pe(Ne) {
        let Me = ee.children(Ne),
          qe = ee.node(Ne);
        if (Me.length && Me.forEach(Pe), qe && Object.hasOwn(qe, "minRank")) {
          qe.borderLeft = [], qe.borderRight = [];
          for (let Pe = qe.minRank, Me = qe.maxRank + 1; Pe < Me; ++Pe) gP(ee, "borderLeft", "_bl", Ne, qe, Pe), gP(ee, "borderRight", "_br", Ne, qe, Pe)
        }
      }))
    };

    function gP(ee, Pe, Ne, Me, qe, ye) {
      let Ye = {
          width: 0,
          height: 0,
          rank: ye,
          borderType: Pe
        },
        te = qe[Pe][ye - 1],
        le = ge(ee, "border", Ye, Ne);
      qe[Pe][ye] = le, ee.setParent(le, Me), te && ee.setEdge(te, le, {
        weight: 1
      })
    }

    function GP(ee) {
      var Pe;
      let Ne = null == (Pe = ee.graph().rankdir) ? void 0 : Pe.toLowerCase();
      ("bt" === Ne || "rl" === Ne) && function(ee) {
        ee.nodes().forEach((Pe => CP(ee.node(Pe)))), ee.edges().forEach((Pe => {
          var Ne;
          let Me = ee.edge(Pe);
          null == (Ne = Me.points) || Ne.forEach(CP), Object.hasOwn(Me, "y") && CP(Me)
        }))
      }(ee), ("lr" === Ne || "rl" === Ne) && (function(ee) {
        ee.nodes().forEach((Pe => fP(ee.node(Pe)))), ee.edges().forEach((Pe => {
          var Ne;
          let Me = ee.edge(Pe);
          null == (Ne = Me.points) || Ne.forEach(fP), Object.hasOwn(Me, "x") && fP(Me)
        }))
      }(ee), rP(ee))
    }

    function rP(ee) {
      ee.nodes().forEach((Pe => BP(ee.node(Pe)))), ee.edges().forEach((Pe => BP(ee.edge(Pe))))
    }

    function BP(ee) {
      let Pe = ee.width;
      ee.width = ee.height, ee.height = Pe
    }

    function CP(ee) {
      ee.y = -ee.y
    }

    function fP(ee) {
      let Pe = ee.x;
      ee.x = ee.y, ee.y = Pe
    }

    function IP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ne = {},
        Me = ee.nodes().filter((Pe => !ee.children(Pe).length)),
        qe = Me.map((Pe => ee.node(Pe).rank)),
        ye = eP(Ie(Math.max, qe) + 1).map((() => []));
      return Me.sort(((Pe, Ne) => ee.node(Pe).rank - ee.node(Ne).rank)).forEach((function Me(qe) {
        if (Ne[qe]) return;
        Ne[qe] = !0;
        let Ye = ee.node(qe);
        ye[Ye.rank].push(qe);
        let te = ee.successors(qe);
        te && [...te].sort(((Ne, Me) => function(Ne, Me) {
          let qe = ee.node(Ne),
            ye = ee.node(Me);
          return qP(Pe, qe, ye)
        }(Ne, Me))).forEach(Me)
      })), ye
    }

    function iP(ee, Pe) {
      let Ne = 0;
      for (let Me = 1; Me < Pe.length; ++Me) Ne += OP(ee, Pe[Me - 1], Pe[Me]);
      return Ne
    }

    function OP(ee, Pe, Ne) {
      let Me = function(ee, Pe) {
          return ee.reduce(((ee, Ne, Me) => (ee[Ne] = Pe[Me], ee)), {})
        }(Ne, Ne.map(((ee, Pe) => Pe))),
        qe = Pe.flatMap((Pe => {
          let Ne = ee.outEdges(Pe);
          return Ne ? Ne.map((Pe => ({
            pos: Me[Pe.w],
            weight: ee.edge(Pe).weight
          }))).sort(((ee, Pe) => ee.pos - Pe.pos)) : []
        })),
        ye = 1;
      for (; ye < Ne.length;) ye <<= 1;
      let Ye = 2 * ye - 1;
      ye -= 1;
      let te = new Array(Ye).fill(0),
        le = 0;
      return qe.forEach((ee => {
        let Pe = ee.pos + ye;
        te[Pe] += ee.weight;
        let Ne = 0;
        for (; Pe > 0;) Pe % 2 && (Ne += te[Pe + 1]), Pe = Pe - 1 >> 1, te[Pe] += ee.weight;
        le += ee.weight * Ne
      })), le
    }

    function cP(ee, Pe) {
      let Ne = {};
      return ee.forEach(((ee, Pe) => {
          let Me = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ee.v],
            i: Pe
          };
          void 0 !== ee.barycenter && (Me.barycenter = ee.barycenter, Me.weight = ee.weight), Ne[ee.v] = Me
        })), Pe.edges().forEach((ee => {
          let Pe = Ne[ee.v],
            Me = Ne[ee.w];
          void 0 !== Pe && void 0 !== Me && (Me.indegree++, Pe.out.push(Me))
        })),
        function(ee) {
          let Pe = [];

          function Ne(ee) {
            return Pe => {
              Pe.merged || (void 0 === Pe.barycenter || void 0 === ee.barycenter || Pe.barycenter >= ee.barycenter) && function(ee, Pe) {
                let Ne = 0,
                  Me = 0;
                ee.weight && (Ne += ee.barycenter * ee.weight, Me += ee.weight), Pe.weight && (Ne += Pe.barycenter * Pe.weight, Me += Pe.weight), ee.vs = Pe.vs.concat(ee.vs), ee.barycenter = Ne / Me, ee.weight = Me, ee.i = Math.min(Pe.i, ee.i), Pe.merged = !0
              }(ee, Pe)
            }
          }

          function Me(Pe) {
            return Ne => {
              Ne.in.push(Pe), 0 === --Ne.indegree && ee.push(Ne)
            }
          }
          for (; ee.length;) {
            let qe = ee.pop();
            Pe.push(qe), qe.in.reverse().forEach(Ne(qe)), qe.out.forEach(Me(qe))
          }
          return Pe.filter((ee => !ee.merged)).map((ee => PP(ee, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Ne).filter((ee => !ee.indegree)))
    }

    function aP(ee, Pe, Ne, Me, qe) {
      let ye = {},
        Ye = null,
        te = null,
        le = qe;
      "boolean" == typeof Pe ? (le = Pe, ye = {}) : Pe && (ye = Pe, Ye = null != Ne ? Ne : null, te = null != Me ? Me : null);
      let se = function(ee, Pe) {
          let Ne = {
            lhs: [],
            rhs: []
          };
          return ee.forEach((ee => {
            Pe(ee) ? Ne.lhs.push(ee) : Ne.rhs.push(ee)
          })), Ne
        }(ee, (ee => Object.hasOwn(ee, "barycenter"))),
        Qe = se.lhs,
        xe = se.rhs.sort(((ee, Pe) => Pe.i - ee.i)),
        Re = [],
        Le = 0,
        me = 0,
        he = 0;
      Qe.sort(function(ee, Pe, Ne) {
        return (Me, qe) => {
          if (Me.barycenter < qe.barycenter) return -1;
          if (Me.barycenter > qe.barycenter) return 1;
          if (ee && ("string" == typeof Me.vs[0] || "string" == typeof qe.vs[0])) {
            let Ne = ee.node(Me.vs[0]),
              ye = ee.node(qe.vs[0]),
              Ye = qP(Pe, Ne, ye);
            if (0 !== Ye) return Ye
          }
          return Ne ? qe.i - Me.i : Me.i - qe.i
        }
      }(te, Ye, !!le));
      for (let [He, Xe] of Object.entries(ye)) {
        let ee = Qe.findIndex((ee => ee.vs[0] === He));
        Qe.splice(ee + 1, 0, Xe)
      }
      he = bP(Re, xe, he), Qe.forEach((ee => {
        he += ee.vs.length, Re.push(ee.vs), Le += ee.barycenter * ee.weight, me += ee.weight, he = bP(Re, xe, he)
      }));
      let ue = {
        vs: Re.flat(1)
      };
      return me && (ue.barycenter = Le / me, ue.weight = me), ue
    }

    function bP(ee, Pe, Ne) {
      let Me;
      for (; Pe.length && (Me = Pe[Pe.length - 1]).i <= Ne;) Pe.pop(), ee.push(Me.vs), Ne++;
      return Ne
    }

    function eN(ee, Pe, Ne, Me, qe) {
      var ye, Ye, te, le, se, Qe, xe, Re, Le, me, he;
      let ue = null,
        He = qe;
      "boolean" == typeof Me ? (He = Me, ue = null) : void 0 !== Me && (ue = Me);
      let Xe = ee.children(Pe),
        de = ee.node(Pe),
        Ve = de ? de.borderLeft : void 0,
        Fe = de ? de.borderRight : void 0,
        Se = {};
      Ve && (Xe = Xe.filter((ee => ee !== Ve && ee !== Fe)));
      let Ze = function(ee) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Pe => {
          let Ne = ee.inEdges(Pe);
          if (!Ne || !Ne.length) return {
            v: Pe
          };
          {
            let Me = Ne.reduce(((Pe, Ne) => {
              let Me = ee.edge(Ne),
                qe = ee.node(Ne.v);
              return {
                sum: Pe.sum + Me.weight * qe.order,
                weight: Pe.weight + Me.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Pe,
              barycenter: Me.sum / Me.weight,
              weight: Me.weight
            }
          }
        }))
      }(ee, Xe);
      Ze.forEach((Pe => {
        if (ee.children(Pe.v).length) {
          let {
            result: Me
          } = eN(ee, Pe.v, Ne, ue, He);
          Se[Pe.v] = Me, Object.hasOwn(Me, "barycenter") && function(ee, Pe) {
            void 0 !== ee.barycenter ? (ee.barycenter = (ee.barycenter * ee.weight + Pe.barycenter * Pe.weight) / (ee.weight + Pe.weight), ee.weight += Pe.weight) : (ee.barycenter = Pe.barycenter, ee.weight = Pe.weight)
          }(Pe, Me)
        }
      }));
      let je = cP(Ze, Ne);
      ! function(ee, Pe) {
        ee.forEach((ee => {
          ee.vs = ee.vs.flatMap((ee => Pe[ee] ? Pe[ee].vs : ee))
        }))
      }(je, Se);
      let Ke = {},
        ze = !1;
      for (let ke = 0; ke < je.length; ke++)
        for (let Pe = ke + 1; Pe < je.length; Pe++)
          if (je[ke] && je[Pe] && null != (ye = je[ke]) && ye.barycenter && null != (Ye = je[Pe]) && Ye.barycenter && (null == (te = je[ke]) ? void 0 : te.barycenter) === je[Pe].barycenter) {
            let Ne = null != (se = null == (le = je[ke]) ? void 0 : le.vs[0]) ? se : "",
              Me = null != (xe = null == (Qe = je[Pe]) ? void 0 : Qe.vs[0]) ? xe : "",
              qe = ee.node(Ne),
              ye = ee.node(Me);
            if ("edge" === qe.dummy && "edge" === ye.dummy && (null == (Re = qe.edgeObj) ? void 0 : Re.v) === (null == (Le = ye.edgeObj) ? void 0 : Le.v) && (null == (me = qe.edgeObj) ? void 0 : me.w) === (null == (he = ye.edgeObj) ? void 0 : he.w)) {
              if (qe.edgeLabel.reversed) {
                Ke[Me] = je[ke], je.splice(ke, 1), ke--;
                break
              }
              Ke[Ne] = je[Pe], je.splice(Pe, 1), Pe--
            } else ze = !0
          } let We = aP(je, Ke, ue, ee, He);
      if (Ve && Fe) {
        We.vs = [Ve, We.vs, Fe].flat(1);
        let Pe = ee.predecessors(Ve);
        if (Pe && Pe.length) {
          let Ne = ee.node(Pe[0]),
            Me = ee.predecessors(Fe),
            qe = ee.node(Me[0]);
          Object.hasOwn(We, "barycenter") || (We.barycenter = 0, We.weight = 0), We.barycenter = (We.barycenter * We.weight + Ne.order + qe.order) / (We.weight + 2), We.weight += 2
        }
      }
      return Object.defineProperty(We, "result", {
        value: We,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(We, "usedBias", {
        value: ze,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), We
    }

    function PN(ee, Pe, Ne, Me) {
      Me || (Me = ee.nodes());
      let qe = function(ee) {
          let Pe;
          for (; ee.hasNode(Pe = be("_root")););
          return Pe
        }(ee),
        ye = new oe({
          compound: !0
        }).setGraph({
          root: qe
        }).setDefaultNodeLabel((Pe => ee.node(Pe)));
      return Me.forEach((Me => {
        let Ye = ee.node(Me),
          te = ee.parent(Me);
        if (Ye.rank === Pe || Ye.minRank <= Pe && Pe <= Ye.maxRank) {
          ye.setNode(Me), ye.setParent(Me, te || qe);
          let le = ee[Ne](Me);
          le && le.forEach((Pe => {
            let Ne = Pe.v === Me ? Pe.w : Pe.v,
              qe = ye.edge(Ne, Me),
              Ye = void 0 !== qe ? qe.weight : 0;
            ye.setEdge(Ne, Me, {
              weight: ee.edge(Pe).weight + Ye
            })
          })), Object.hasOwn(Ye, "minRank") && ye.setNode(Me, {
            borderLeft: Ye.borderLeft[Pe],
            borderRight: Ye.borderRight[Pe]
          })
        }
      })), ye
    }

    function NN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Pe.customOrder) return void Pe.customOrder(ee, NN);
      let Me = ie(ee),
        qe = MN(ee, eP(1, Me + 1), "inEdges"),
        ye = MN(ee, eP(Me - 1, -1, -1), "outEdges"),
        Ye = IP(ee, Ne);
      if (yN(ee, Ye), Pe.disableOptimalOrderHeuristic) return;
      let te, le = Number.POSITIVE_INFINITY,
        se = Pe.constraints || [];
      for (let Qe = 0, xe = 0; xe < 4; ++Qe, ++xe) {
        qN(Qe % 2 ? qe : ye, Qe % 4 >= 2, se, Ne), Ye = Be(ee);
        let Pe = iP(ee, Ye);
        Pe < le ? (xe = 0, te = Object.assign({}, Ye), le = Pe) : Pe === le && (te = structuredClone(Ye))
      }
      yN(ee, te)
    }

    function MN(ee, Pe, Ne) {
      let Me = new Map,
        qe = (ee, Pe) => {
          Me.has(ee) || Me.set(ee, []), Me.get(ee).push(Pe)
        };
      for (let ye of ee.nodes()) {
        let Pe = ee.node(ye);
        if ("number" == typeof Pe.rank && qe(Pe.rank, ye), "number" == typeof Pe.minRank && "number" == typeof Pe.maxRank)
          for (let ee = Pe.minRank; ee <= Pe.maxRank; ee++) ee !== Pe.rank && qe(ee, ye)
      }
      return Pe.map((function(Pe) {
        return PN(ee, Pe, Ne, Me.get(Pe) || [])
      }))
    }

    function qN(ee, Pe, Ne, Me) {
      let qe = !0,
        ye = new oe;
      ee.forEach((function(ee) {
        Ne.forEach((ee => ye.setEdge(ee.left, ee.right)));
        let Ye = ee.graph().root,
          {
            result: te,
            usedBias: le
          } = eN(ee, Ye, ye, Me, qe);
        Pe && le && (qe = !qe), te.vs.forEach(((Pe, Ne) => ee.node(Pe).order = Ne)),
          function(ee, Pe, Ne) {
            let Me, qe = {};
            Ne.forEach((Ne => {
              let ye, Ye, te = ee.parent(Ne);
              for (; te;) {
                if (ye = ee.parent(te), ye ? (Ye = qe[ye], qe[ye] = te) : (Ye = Me, Me = te), Ye && Ye !== te) return void Pe.setEdge(Ye, te);
                te = ye
              }
            }))
          }(ee, ye, te.vs)
      }))
    }

    function yN(ee, Pe) {
      Object.values(Pe).forEach((Pe => Pe.forEach(((Pe, Ne) => ee.node(Pe).order = Ne))))
    }

    function YN(ee, Pe, Ne) {
      if (Pe > Ne) {
        let ee = Pe;
        Pe = Ne, Ne = ee
      }
      let Me = ee[Pe];
      Me || (ee[Pe] = Me = {}), Me[Ne] = !0
    }

    function tN(ee, Pe, Ne) {
      if (Pe > Ne) {
        let ee = Pe;
        Pe = Ne, Ne = ee
      }
      let Me = ee[Pe];
      return void 0 !== Me && Object.hasOwn(Me, Ne)
    }

    function lN(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ye = {},
        Ye = function(ee, Pe, Ne, Me) {
          let qe = new oe,
            ye = ee.graph(),
            Ye = function(ee, Pe, Ne) {
              return (Me, qe, ye) => {
                let Ye, te = Me.node(qe),
                  le = Me.node(ye),
                  se = 0;
                if (se += te.width / 2, Object.hasOwn(te, "labelpos")) switch (te.labelpos.toLowerCase()) {
                  case "l":
                    Ye = -te.width / 2;
                    break;
                  case "r":
                    Ye = te.width / 2
                }
                if (Ye && (se += Ne ? Ye : -Ye), Ye = void 0, se += (te.dummy ? Pe : ee) / 2, se += (le.dummy ? Pe : ee) / 2, se += le.width / 2, Object.hasOwn(le, "labelpos")) switch (le.labelpos.toLowerCase()) {
                  case "l":
                    Ye = le.width / 2;
                    break;
                  case "r":
                    Ye = -le.width / 2
                }
                return Ye && (se += Ne ? Ye : -Ye), se
              }
            }(ye.nodesep, ye.edgesep, Me);
          return Pe.forEach((Pe => {
            let Me;
            Pe.forEach((Pe => {
              let ye = Ne[Pe];
              if (void 0 !== ye) {
                if (qe.setNode(ye), void 0 !== Me) {
                  let te = Ne[Me];
                  if (void 0 !== te) {
                    let Ne = qe.edge(te, ye);
                    qe.setEdge(te, ye, Math.max(Ye(ee, Pe, Me), Ne || 0))
                  }
                }
                Me = Pe
              }
            }))
          })), qe
        }(ee, Pe, Ne, qe),
        te = qe ? "borderLeft" : "borderRight";

      function le(ee, Pe) {
        let Ne = Ye.nodes().slice(),
          Me = {},
          qe = Ne.pop();
        for (; qe;) {
          if (Me[qe]) ee(qe);
          else {
            Me[qe] = !0, Ne.push(qe);
            for (let ee of Pe(qe)) Ne.push(ee)
          }
          qe = Ne.pop()
        }
      }
      return le((function(ee) {
        let Pe = Ye.inEdges(ee);
        ye[ee] = Pe ? Pe.reduce(((ee, Pe) => {
          var Ne;
          let Me = null != (Ne = ye[Pe.v]) ? Ne : 0,
            qe = Ye.edge(Pe);
          return Math.max(ee, Me + (void 0 !== qe ? qe : 0))
        }), 0) : 0
      }), (function(ee) {
        return Ye.predecessors(ee) || []
      })), le((function(Pe) {
        let Ne = Ye.outEdges(Pe),
          Me = Number.POSITIVE_INFINITY;
        Ne && (Me = Ne.reduce(((ee, Pe) => {
          let Ne = ye[Pe.w],
            Me = Ye.edge(Pe);
          return Math.min(ee, (void 0 !== Ne ? Ne : 0) - (void 0 !== Me ? Me : 0))
        }), Number.POSITIVE_INFINITY));
        let qe = ee.node(Pe);
        Me !== Number.POSITIVE_INFINITY && qe.borderType !== te && (ye[Pe] = Math.max(void 0 !== ye[Pe] ? ye[Pe] : 0, Me))
      }), (function(ee) {
        return Ye.successors(ee) || []
      })), Object.keys(Me).forEach((ee => {
        var Pe;
        let Me = Ne[ee];
        void 0 !== Me && (ye[ee] = null != (Pe = ye[Me]) ? Pe : 0)
      })), ye
    }

    function sN(ee, Pe) {
      let Ne, Me = Be(ee),
        qe = Object.assign(function(ee, Pe) {
          let Ne = {};
          return Pe.length && Pe.reduce((function(Pe, Me) {
            let qe = 0,
              ye = 0,
              Ye = Pe.length,
              te = Me[Me.length - 1];
            return Me.forEach(((Pe, le) => {
              let se = function(ee, Pe) {
                  if (ee.node(Pe).dummy) {
                    let Ne = ee.predecessors(Pe);
                    if (Ne) return Ne.find((Pe => ee.node(Pe).dummy))
                  }
                }(ee, Pe),
                Qe = se ? ee.node(se).order : Ye;
              (se || Pe === te) && (Me.slice(ye, le + 1).forEach((Pe => {
                let Me = ee.predecessors(Pe);
                Me && Me.forEach((Me => {
                  let ye = ee.node(Me),
                    Ye = ye.order;
                  (Ye < qe || Qe < Ye) && (!ye.dummy || !ee.node(Pe).dummy) && YN(Ne, Me, Pe)
                }))
              })), ye = le + 1, qe = Qe)
            })), Me
          })), Ne
        }(ee, Me), function(ee, Pe) {
          let Ne = {};

          function Me(Pe, Me, qe, ye, Ye) {
            eP(Me, qe).forEach((Me => {
              let qe = Pe[Me];
              if (void 0 !== qe && ee.node(qe).dummy) {
                let Pe = ee.predecessors(qe);
                Pe && Pe.forEach((Pe => {
                  if (void 0 === Pe) return;
                  let Me = ee.node(Pe);
                  Me.dummy && (Me.order < ye || Me.order > Ye) && YN(Ne, Pe, qe)
                }))
              }
            }))
          }
          return Pe.length && Pe.reduce((function(Pe, Ne) {
            let qe = -1,
              ye = -1,
              Ye = 0;
            return Ne.forEach(((te, le) => {
              if ("border" === ee.node(te).dummy) {
                let Pe = ee.predecessors(te);
                if (Pe && Pe.length) {
                  let te = Pe[0];
                  if (void 0 === te) return;
                  ye = ee.node(te).order, Me(Ne, Ye, le, qe, ye), Ye = le, qe = ye
                }
              }
              Me(Ne, Ye, Ne.length, ye, Pe.length)
            })), Ne
          })), Ne
        }(ee, Me)),
        ye = {};
      ["u", "d"].forEach((Ye => {
        Ne = "u" === Ye ? Me : Object.values(Me).reverse(), ["l", "r"].forEach((Me => {
          "r" === Me && (Ne = Ne.map((ee => Object.values(ee).reverse())));
          let te = function(ee, Pe, Ne, Me, qe) {
              let ye = {},
                Ye = {},
                te = {};
              return Pe.forEach((ee => {
                ee.forEach(((ee, Pe) => {
                  ye[ee] = ee, Ye[ee] = ee, te[ee] = Pe
                }))
              })), Pe.forEach((Pe => {
                let le = -1,
                  se = -1,
                  Qe = !1,
                  xe = Pe,
                  Re = Pe.findIndex((Pe => (null == qe ? void 0 : qe.includes(Pe)) || QN(Pe, ee, qe)));
                Re > 0 && (xe = [Pe[Re], ...Pe.slice(0, Re), ...Pe.slice(Re + 1)], Qe = !0), xe.forEach((Pe => {
                  var xe;
                  let Re = Me(Pe);
                  if (Re && Re.length) {
                    null != qe && qe.includes(Pe) && (Re = Re.filter((Pe => QN(Pe, ee, qe))));
                    let Me = Re.sort(((ee, Pe) => {
                        let Ne = te[ee],
                          Me = te[Pe];
                        return (void 0 !== Ne ? Ne : 0) - (void 0 !== Me ? Me : 0)
                      })),
                      Le = (Me.length - 1) / 2;
                    for (let ee = Math.floor(Le), qe = Math.ceil(Le); ee <= qe; ++ee) {
                      let qe = Me[ee];
                      if (void 0 === qe) continue;
                      let Re = te[qe];
                      if (void 0 !== Re && Ye[Pe] === Pe && le < Re && te[qe] !== se && !tN(Ne, Pe, qe)) {
                        let ee = ye[qe];
                        void 0 !== ee && (Ye[qe] = Pe, Ye[Pe] = ye[Pe] = ee, le = Re, Qe && (le = -1, se = null != (xe = te[qe]) ? xe : -1, Qe = !1))
                      }
                    }
                  }
                }))
              })), {
                root: ye,
                align: Ye
              }
            }(ee, Ne, qe, (Pe => ("u" === Ye ? ee.predecessors(Pe) : ee.successors(Pe)) || []), Pe),
            le = lN(ee, Ne, te.root, te.align, "r" === Me);
          "r" === Me && (le = NP(le, (ee => -ee))), ye[Ye + Me] = le
        }))
      }));
      let Ye = function(ee, Pe) {
        return Object.values(Pe).reduce(((Pe, Ne) => {
          let Me = Number.NEGATIVE_INFINITY,
            qe = Number.POSITIVE_INFINITY;
          Object.entries(Ne).forEach((Pe => {
            let [Ne, ye] = Pe, Ye = function(ee, Pe) {
              return ee.node(Pe).width
            }(ee, Ne) / 2;
            Me = Math.max(ye + Ye, Me), qe = Math.min(ye - Ye, qe)
          }));
          let ye = Me - qe;
          return ye < Pe[0] && (Pe = [ye, Ne]), Pe
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ee, ye);
      return function(ee, Pe) {
          let Ne = Object.values(Pe),
            Me = Ie(Math.min, Ne),
            qe = Ie(Math.max, Ne);
          ["u", "d"].forEach((Ne => {
            ["l", "r"].forEach((ye => {
              let Ye = Ne + ye,
                te = ee[Ye];
              if (!te || te === Pe) return;
              let le = Object.values(te),
                se = Me - Ie(Math.min, le);
              "l" !== ye && (se = qe - Ie(Math.max, le)), se && (ee[Ye] = NP(te, (ee => ee + se)))
            }))
          }))
        }(ye, Ye),
        function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Ne = ee.ul;
          return Ne ? NP(Ne, ((Ne, Me) => {
            var qe, ye;
            if (Pe) {
              let Ne = Pe.toLowerCase(),
                qe = ee[Ne];
              if (qe && void 0 !== qe[Me]) return qe[Me]
            }
            let Ye = Object.values(ee).map((ee => {
              let Pe = ee[Me];
              return void 0 !== Pe ? Pe : 0
            })).sort(((ee, Pe) => ee - Pe));
            return ((null != (qe = Ye[1]) ? qe : 0) + (null != (ye = Ye[2]) ? ye : 0)) / 2
          })) : {}
        }(ye, ee.graph().align)
    }

    function QN(ee, Pe, Ne) {
      var Me;
      if (!Ne) return !1;
      let qe = null == (Me = Pe.node(ee)) ? void 0 : Me.edgeObj;
      if (!qe || Pe.node(ee).edgeLabel.reversed) return !1;
      let ye = Ne.indexOf(null == qe ? void 0 : qe.v),
        Ye = Ne.indexOf(null == qe ? void 0 : qe.w);
      return -1 !== ye && -1 !== Ye && ye === (Ye + 1) % Ne.length || ye === (Ye - 1) % Ne.length
    }

    function xN(ee, Pe) {
      (function(ee) {
        let Pe = Be(ee),
          Ne = ee.graph(),
          Me = Ne.ranksep,
          qe = Ne.rankalign,
          ye = 0;
        Pe.forEach((Pe => {
          let Ne = Pe.reduce(((Pe, Ne) => {
            var Me;
            let qe = null != (Me = ee.node(Ne).height) ? Me : 0;
            return Pe > qe ? Pe : qe
          }), 0);
          Pe.forEach((Pe => {
            let Me = ee.node(Pe);
            Me.y = "top" === qe ? ye + Me.height / 2 : "bottom" === qe ? ye + Ne - Me.height / 2 : ye + Ne / 2
          })), ye += Ne + Me
        }))
      })(ee = Ge(ee)), Object.entries(sN(ee, Pe)).forEach((Pe => {
        let [Ne, Me] = Pe;
        return ee.node(Ne).x = Me
      }))
    }
    var RN = new WeakMap;

    function LN(ee) {
      return hN(ee, ce, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ee
    }

    function mN(ee, Pe, Ne) {
      let Me = Pe;
      for (; void 0 !== Me;) {
        let Pe = ee.parent(Me);
        if (Pe === Ne) return Me;
        Me = Pe
      }
    }

    function hN(ee, Pe, Ne) {
      var Me;
      let qe = ee.nodes().filter((Pe => ee.children(Pe).length)),
        ye = {};
      qe.forEach((Me => {
        let qe = ee.node(Me);
        if (qe && qe.rankdir) {
          let Ye = new oe({
            multigraph: !0,
            compound: !0
          });
          Ye.setGraph({
            rankdir: qe.rankdir
          });
          let te = ee.children(Me);
          te.forEach((Pe => {
            let Ne = {
              ...ee.node(Pe)
            };
            Ye.setNode(Pe, Ne);
            let qe = ee.parent(Pe);
            qe && qe !== Me && te.includes(qe) && Ye.setParent(Pe, qe)
          }));
          let le = new Set;
          ee.edges().forEach((Pe => {
            let Ne = mN(ee, Pe.v, Me),
              qe = mN(ee, Pe.w, Me);
            if (Ne && qe && Ne !== qe) {
              let Me = `${Ne}\0${qe}`;
              le.has(Me) || (le.add(Me), Ye.setEdge(Ne, qe, {
                ...ee.edge(Pe)
              }))
            }
          })), hN(Ye, Pe, Ne);
          let se = zN(Ye);
          uN(se, Pe, Ne, null), HN(Ye, se);
          let Qe = 1 / 0,
            xe = 1 / 0,
            Re = -1 / 0,
            Le = -1 / 0;
          Ye.nodes().forEach((ee => {
            if (ee === Me) return;
            let Pe = Ye.node(ee);
            Pe && "number" == typeof Pe.x && "number" == typeof Pe.y && "number" == typeof Pe.width && "number" == typeof Pe.height && (Qe = Math.min(Qe, Pe.x - Pe.width / 2), Re = Math.max(Re, Pe.x + Pe.width / 2), xe = Math.min(xe, Pe.y - Pe.height / 2), Le = Math.max(Le, Pe.y + Pe.height / 2))
          })), (!isFinite(Qe) || !isFinite(xe) || !isFinite(Re) || !isFinite(Le)) && (Qe = xe = 0, Re = Le = 0);
          let me = Re - Qe,
            he = Le - xe;
          ye[Me] = {
            minX: Qe,
            oP: xe,
            maxX: Re,
            gP: Le,
            width: me,
            height: he,
            offsetX: Qe,
            offsetY: xe
          }, qe._dagreClusterSubgraph = Ye
        }
      }));
      let Ye = [],
        te = new Map;
      qe.forEach((Pe => {
        let Ne = ee.node(Pe);
        Ne && Ne.rankdir && ye[Pe] && te.set(Pe, (ee.children(Pe) || []).filter((ee => ee !== Pe)))
      }));
      let le = new Set([...te.values()].flat()),
        se = new Map;
      te.forEach(((Pe, Ne) => {
        le.has(Ne) || se.set(Ne, (Pe => {
          let Ne = [],
            Me = (ee.children(Pe) || []).filter((ee => ee !== Pe));
          for (; Me.length > 0;) {
            let Pe = Me.shift();
            Ne.push(Pe), (ee.children(Pe) || []).filter((ee => ee !== Pe)).forEach((ee => Me.push(ee)))
          }
          return Ne
        })(Ne))
      }));
      let Qe = new Set([...se.values()].flat()),
        xe = ee => {
          for (let [Pe, Ne] of se)
            if (Ne.includes(ee)) return Pe;
          return ee
        },
        Re = [];
      ee.edges().forEach((Pe => {
        (Qe.has(Pe.v) || Qe.has(Pe.w)) && Re.push({
          edge: Pe,
          label: ee.edge(Pe)
        })
      }));
      let Le = new Map;
      Qe.forEach((Pe => {
        let Ne = ee.parent(Pe);
        Le.set(Pe, "string" == typeof Ne ? Ne : void 0)
      })), se.forEach(((Pe, Ne) => {
        let Me = ee.node(Ne),
          qe = [];
        Pe.forEach((Pe => {
          let Ne = ee.node(Pe);
          Ne && (qe.push({
            id: Pe,
            node: Ne,
            parent: Le.get(Pe)
          }), ee.removeNode(Pe))
        }));
        let te = Re.filter((ee => {
            let {
              edge: Ne
            } = ee;
            return Pe.includes(Ne.v) || Pe.includes(Ne.w)
          })),
          le = ye[Ne];
        Me && (Ye.push({
          clusterId: Ne,
          subgraph: Me._dagreClusterSubgraph,
          bounds: le,
          children: Pe,
          removedNodes: qe,
          removedEdges: te
        }), Me.width = le.width, Me.height = le.height)
      }));
      let me = new Set;
      Re.forEach((Pe => {
        let {
          edge: Ne,
          label: Me
        } = Pe, qe = xe(Ne.v), ye = xe(Ne.w);
        if (qe !== ye && ee.hasNode(qe) && ee.hasNode(ye)) {
          let Pe = `${qe}\0${ye}`;
          me.has(Pe) || (me.add(Pe), ee.setEdge(qe, ye, {
            ...Me,
            width: 0,
            height: 0
          }))
        }
      }));
      let he = zN(ee),
        ue = uN(he, Pe, Ne, null != (Me = RN.get(ee)) ? Me : null);
      RN.set(ee, ue), HN(ee, he), me.forEach((Pe => {
        let Ne = Pe.indexOf("\0"),
          Me = Pe.slice(0, Ne),
          qe = Pe.slice(Ne + 1);
        ee.hasEdge(Me, qe) && ee.removeEdge(Me, qe)
      })), Ye.forEach((Pe => {
        let {
          clusterId: Ne,
          subgraph: Me,
          bounds: qe,
          removedNodes: ye,
          removedEdges: Ye
        } = Pe;
        var te, le;
        let se = ee.node(Ne),
          Qe = null != (te = null == se ? void 0 : se.x) ? te : 0,
          xe = null != (le = null == se ? void 0 : se.y) ? le : 0,
          Re = (qe.minX + qe.maxX) / 2,
          Le = (qe.oP + qe.gP) / 2;
        ye.forEach((Pe => {
          let {
            id: Ne,
            node: Me,
            parent: qe
          } = Pe;
          ee.setNode(Ne, Me), void 0 !== qe && ee.setParent(Ne, qe)
        })), Ye.forEach((Pe => {
          let {
            edge: Ne,
            label: Me
          } = Pe;
          ee.setEdge(Ne, Me)
        })), Me.nodes().forEach((Pe => {
          if (Pe === Ne) return;
          let qe = Me.node(Pe),
            ye = ee.node(Pe);
          ye && qe && "number" == typeof qe.x && "number" == typeof qe.y && (ye.x = Qe + (qe.x - Re), ye.y = xe + (qe.y - Le))
        })), delete se._dagreClusterSubgraph
      })), qe.forEach((Pe => {
        var Ne, Me;
        let qe = ee.node(Pe),
          Ye = ye[Pe];
        if (qe && qe.rankdir && qe._dagreClusterSubgraph && Ye) {
          let ye = qe._dagreClusterSubgraph,
            te = null != (Ne = qe.x) ? Ne : 0,
            le = null != (Me = qe.y) ? Me : 0,
            se = (Ye.minX + Ye.maxX) / 2,
            Qe = (Ye.oP + Ye.gP) / 2;
          ye.nodes().forEach((Ne => {
            if (Ne === Pe) return;
            let Me = ye.node(Ne),
              qe = ee.node(Ne);
            if (qe && Me && "number" == typeof Me.x && "number" == typeof Me.y) {
              let ee = Me.x - se,
                Pe = Me.y - Qe;
              qe.x = te + ee, qe.y = le + Pe
            }
          })), delete qe._dagreClusterSubgraph
        }
      }))
    }

    function uN(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var qe, ye;
      let Ye = !1 !== (null == Ne ? void 0 : Ne.useDynamic),
        te = Ye && null != (qe = null == Me ? void 0 : Me.graph) ? qe : null,
        le = Ye && null != (ye = null == Me ? void 0 : Me.rawNodes) ? ye : null;
      Pe("    makeSpaceForEdgeLabels", (() => function(ee) {
        let Pe = ee.graph();
        Pe.ranksep /= 2, ee.edges().forEach((Ne => {
          var Me;
          let qe = ee.edge(Ne);
          qe.minlen *= 2, "c" !== (null != (Me = qe.labelpos) ? Me : "r").toLowerCase() && ("TB" === Pe.rankdir || "BT" === Pe.rankdir ? qe.width += qe.labeloffset : qe.height += qe.labeloffset)
        }))
      }(ee))), Pe("    removeSelfEdges", (() => function(ee) {
        ee.edges().forEach((Pe => {
          if (Pe.v === Pe.w) {
            let Ne = ee.node(Pe.v);
            Ne.selfEdges || (Ne.selfEdges = []), Ne.selfEdges.push({
              e: Pe,
              label: ee.edge(Pe)
            }), ee.removeEdge(Pe)
          }
        }))
      }(ee))), Pe("    acyclic", (() => LP(ee, te))), Pe("    nestingGraph.run", (() => EP(ee))), Pe("    rank", (() => AP(Ge(ee)))), Pe("    injectEdgeLabelProxies", (() => function(ee) {
        ee.edges().forEach((Pe => {
          let Ne = ee.edge(Pe);
          if (Ne.width && Ne.height) {
            let Ne = ee.node(Pe.v),
              Me = {
                rank: (ee.node(Pe.w).rank - Ne.rank) / 2 + Ne.rank,
                e: Pe
              };
            ge(ee, "edge-proxy", Me, "_ep")
          }
        }))
      }(ee))), Pe("    removeEmptyRanks", (() => function(ee) {
        let Pe = ee.nodes().map((Pe => ee.node(Pe).rank)).filter((ee => void 0 !== ee)),
          Ne = Ie(Math.min, Pe),
          Me = [];
        ee.nodes().forEach((Pe => {
          let qe = ee.node(Pe).rank - Ne;
          Me[qe] || (Me[qe] = []), Me[qe].push(Pe)
        }));
        let qe = 0,
          ye = ee.graph().nodeRankFactor;
        Array.from(Me).forEach(((Pe, Ne) => {
          void 0 === Pe && Ne % ye !== 0 ? --qe : void 0 !== Pe && qe && Pe.forEach((Pe => ee.node(Pe).rank += qe))
        }))
      }(ee))), Pe("    nestingGraph.cleanup", (() => function(ee) {
        let Pe = ee.graph();
        ee.removeNode(Pe.nestingRoot), delete Pe.nestingRoot, ee.edges().forEach((Pe => {
          ee.edge(Pe).nestingEdge && ee.removeEdge(Pe)
        }))
      }(ee))), Pe("    normalizeRanks", (() => function(ee) {
        let Pe = ee.nodes().map((Pe => {
            let Ne = ee.node(Pe).rank;
            return void 0 === Ne ? Number.MAX_VALUE : Ne
          })),
          Ne = Ie(Math.min, Pe);
        ee.nodes().forEach((Pe => {
          let Me = ee.node(Pe);
          Object.hasOwn(Me, "rank") && (Me.rank -= Ne)
        }))
      }(ee))), Pe("    assignRankMinMax", (() => function(ee) {
        let Pe = 0;
        ee.nodes().forEach((Ne => {
          let Me = ee.node(Ne);
          Me.borderTop && (Me.minRank = ee.node(Me.borderTop).rank, Me.maxRank = ee.node(Me.borderBottom).rank, Pe = Math.max(Pe, Me.maxRank))
        })), ee.graph().maxRank = Pe
      }(ee))), Pe("    removeEdgeLabelProxies", (() => function(ee) {
        ee.nodes().forEach((Pe => {
          let Ne = ee.node(Pe);
          if ("edge-proxy" === Ne.dummy) {
            let Me = Ne;
            ee.edge(Me.e).labelRank = Ne.rank, ee.removeNode(Pe)
          }
        }))
      }(ee))), Pe("    normalize.run", (() => mP(ee))), Pe("    parentDummyChains", (() => wP(ee))), Pe("    addBorderSegments", (() => oP(ee))), Pe("    order", (() => NN(ee, Ne, le))), Pe("    insertSelfEdges", (() => function(ee) {
        Be(ee).forEach((Pe => {
          let Ne = 0;
          Pe.forEach(((Pe, Me) => {
            let qe = ee.node(Pe);
            "number" != typeof qe.rank && (qe.rank = 0), qe.order = Me + Ne, (qe.selfEdges || []).forEach((Pe => {
              ge(ee, "selfedge", {
                width: Pe.label.width,
                height: Pe.label.height,
                rank: qe.rank,
                order: Me + ++Ne,
                e: Pe.e,
                edgeLabel: Pe.label
              }, "_se"), (!Array.isArray(Pe.label.points) || 7 !== Pe.label.points.length) && (Pe.label.points = [{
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
            })), delete qe.selfEdges
          }))
        }))
      }(ee))), Pe("    adjustCoordinateSystem", (() => function(ee) {
        var Pe;
        let Ne = null == (Pe = ee.graph().rankdir) ? void 0 : Pe.toLowerCase();
        ("lr" === Ne || "rl" === Ne) && rP(ee)
      }(ee))), Pe("    position", (() => xN(ee, Ne.corePath))), Pe("    positionSelfEdges", (() => function(ee) {
        ee.nodes().forEach((Pe => {
          let Ne = ee.node(Pe),
            Me = ee => "number" == typeof ee && isFinite(ee);
          if ("selfedge" === Ne.dummy) {
            let qe = Ne,
              ye = ee.node(qe.e.v),
              Ye = Me(null == ye ? void 0 : ye.x) ? ye.x : 0,
              te = Me(null == ye ? void 0 : ye.y) ? ye.y : 0,
              le = Me(null == ye ? void 0 : ye.width) ? ye.width : 0,
              se = Me(null == ye ? void 0 : ye.height) ? ye.height : 0,
              Qe = Me(Ne.x) ? Ne.x : Ye,
              xe = Me(Ne.y) ? Ne.y : te,
              Re = le / 2,
              Le = se / 2;
            qe.edgeLabel.points = [{
              x: Qe + Re,
              y: xe - Le
            }, {
              x: Qe + Re,
              y: xe - Le
            }, {
              x: Qe,
              y: xe
            }, {
              x: Qe - Re,
              y: xe + Le
            }, {
              x: Qe - Re,
              y: xe + Le
            }, {
              x: Qe,
              y: xe
            }, {
              x: Qe,
              y: xe
            }], qe.edgeLabel.x = Qe, qe.edgeLabel.y = xe, ee.setEdge(qe.e, qe.edgeLabel), ee.removeNode(Pe)
          } else Ne && Array.isArray(Ne.selfEdges) && Ne.selfEdges.forEach((ee => {
            if (!Array.isArray(ee.label.points) || 7 !== ee.label.points.length) {
              let Pe = Me(Ne.x) ? Ne.x : 0,
                qe = Me(Ne.y) ? Ne.y : 0,
                ye = (Me(Ne.width) ? Ne.width : 0) / 2,
                Ye = (Me(Ne.height) ? Ne.height : 0) / 2;
              ee.label.points = [{
                x: Pe + ye,
                y: qe - Ye
              }, {
                x: Pe + ye,
                y: qe - Ye
              }, {
                x: Pe,
                y: qe
              }, {
                x: Pe - ye,
                y: qe + Ye
              }, {
                x: Pe - ye,
                y: qe + Ye
              }, {
                x: Pe,
                y: qe
              }, {
                x: Pe,
                y: qe
              }]
            }
          }))
        }))
      }(ee)));
      let se = JSON.parse(JSON.stringify(ee._nodes));
      return Pe("    removeBorderNodes", (() => function(ee) {
        ee.nodes().forEach((Pe => {
          if (ee.children(Pe).length) {
            let Ne = ee.node(Pe),
              Me = ee.node(Ne.borderTop),
              qe = ee.node(Ne.borderBottom),
              ye = ee.node(Ne.borderLeft[Ne.borderLeft.length - 1]),
              Ye = ee.node(Ne.borderRight[Ne.borderRight.length - 1]);
            Ne.width = Math.abs(Ye.x - ye.x), Ne.height = Math.abs(qe.y - Me.y), Ne.x = ye.x + Ne.width / 2, Ne.y = Me.y + Ne.height / 2
          }
        })), ee.nodes().forEach((Pe => {
          "border" === ee.node(Pe).dummy && ee.removeNode(Pe)
        }))
      }(ee))), Pe("    normalize.undo", (() => function(ee) {
        ee.graph().dummyChains.forEach((Pe => {
          let Ne, Me = ee.node(Pe),
            qe = Me.edgeLabel;
          for (ee.setEdge(Me.edgeObj, qe); Me.dummy;) Ne = ee.successors(Pe)[0], ee.removeNode(Pe), qe.points.push({
            x: Me.x,
            y: Me.y
          }), "edge-label" === Me.dummy && (qe.x = Me.x, qe.y = Me.y, qe.width = Me.width, qe.height = Me.height), Pe = Ne, Me = ee.node(Pe)
        }))
      }(ee))), Pe("    fixupEdgeLabelCoords", (() => function(ee) {
        ee.edges().forEach((Pe => {
          let Ne = ee.edge(Pe);
          if (Object.hasOwn(Ne, "x")) switch (("l" === Ne.labelpos || "r" === Ne.labelpos) && (Ne.width -= Ne.labeloffset), Ne.labelpos) {
            case "l":
              Ne.x -= Ne.width / 2 + Ne.labeloffset;
              break;
            case "r":
              Ne.x += Ne.width / 2 + Ne.labeloffset
          }
        }))
      }(ee))), Pe("    undoCoordinateSystem", (() => GP(ee))), Pe("    translateGraph", (() => function(ee) {
        let Pe = Number.POSITIVE_INFINITY,
          Ne = 0,
          Me = Number.POSITIVE_INFINITY,
          qe = 0,
          ye = ee.graph(),
          Ye = ye.marginx || 0,
          te = ye.marginy || 0;

        function le(ee) {
          let ye = ee.x,
            Ye = ee.y,
            te = ee.width,
            le = ee.height;
          Pe = Math.min(Pe, ye - te / 2), Ne = Math.max(Ne, ye + te / 2), Me = Math.min(Me, Ye - le / 2), qe = Math.max(qe, Ye + le / 2)
        }
        ee.nodes().forEach((Pe => le(ee.node(Pe)))), ee.edges().forEach((Pe => {
          let Ne = ee.edge(Pe);
          Object.hasOwn(Ne, "x") && le(Ne)
        })), Pe -= Ye, Me -= te, ee.nodes().forEach((Ne => {
          let qe = ee.node(Ne);
          qe.x -= Pe, qe.y -= Me
        })), ee.edges().forEach((Ne => {
          let qe = ee.edge(Ne);
          qe.points.forEach((ee => {
            ee.x -= Pe, ee.y -= Me
          })), Object.hasOwn(qe, "x") && (qe.x -= Pe), Object.hasOwn(qe, "y") && (qe.y -= Me)
        })), ye.width = Ne - Pe + Ye, ye.height = qe - Me + te
      }(ee))), Pe("    assignNodeIntersects", (() => function(ee) {
        ee.edges().forEach((Pe => {
          if (Pe.v === Pe.w) return;
          let Ne, Me, qe = ee.edge(Pe),
            ye = ee.node(Pe.v),
            Ye = ee.node(Pe.w);
          qe.points ? (Ne = qe.points[0], Me = qe.points[qe.points.length - 1]) : (qe.points = [], Ne = Ye, Me = ye), qe.points.unshift(re(ye, Ne)), qe.points.push(re(Ye, Me))
        }))
      }(ee))), Pe("    reversePoints", (() => function(ee) {
        ee.edges().forEach((Pe => {
          let Ne = ee.edge(Pe);
          Ne.reversed && Ne.points.reverse()
        }))
      }(ee))), Pe("    acyclic.undo", (() => function(ee) {
        ee.edges().forEach((Pe => {
          let Ne = ee.edge(Pe);
          if (Ne.reversed) {
            ee.removeEdge(Pe);
            let Me = Ne.forwardName;
            delete Ne.reversed, delete Ne.forwardName, ee.setEdge(Pe.w, Pe.v, Ne, Me)
          }
        }))
      }(ee))), {
        graph: ee,
        rawNodes: se
      }
    }

    function HN(ee, Pe) {
      ee.nodes().forEach((Ne => {
        let Me = ee.node(Ne),
          qe = Pe.node(Ne);
        Me && (Me.x = qe.x, Me.y = qe.y, Me.order = qe.order, Me.rank = qe.rank, Pe.children(Ne).length && (Me.width = qe.width, Me.height = qe.height))
      })), ee.edges().forEach((Ne => {
        let Me = ee.edge(Ne),
          qe = Pe.edge(Ne);
        Me.points = qe.points, Object.hasOwn(qe, "x") && (Me.x = qe.x, Me.y = qe.y)
      })), ee.graph().width = Pe.graph().width, ee.graph().height = Pe.graph().height
    }
    var XN = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      dN = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      VN = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      FN = ["width", "height", "rank"],
      SN = {
        width: 0,
        height: 0
      },
      ZN = ["minlen", "weight", "width", "height", "labeloffset"],
      jN = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      KN = ["labelpos"];

    function zN(ee) {
      let Pe = new oe({
          multigraph: !0,
          compound: !0
        }),
        Ne = kN(ee.graph());
      return Pe.setGraph(Object.assign({}, dN, WN(Ne, XN), PP(Ne, VN))), ee.nodes().forEach((Ne => {
        let Me = WN(kN(ee.node(Ne)), FN);
        Object.keys(SN).forEach((ee => {
          void 0 === Me[ee] && (Me[ee] = SN[ee])
        })), Pe.setNode(Ne, Me);
        let qe = ee.parent(Ne);
        void 0 !== qe && Pe.setParent(Ne, qe)
      })), ee.edges().forEach((Ne => {
        let Me = kN(ee.edge(Ne));
        Pe.setEdge(Ne, Object.assign({}, jN, WN(Me, ZN), PP(Me, KN)))
      })), Pe
    }

    function WN(ee, Pe) {
      return NP(PP(ee, Pe), Number)
    }

    function kN(ee) {
      let Pe = {};
      return ee && Object.entries(ee).forEach((ee => {
        let [Ne, Me] = ee;
        "string" == typeof Ne && (Ne = Ne.toLowerCase()), Pe[Ne] = Me
      })), Pe
    }

    function DN(ee) {
      let Pe = Be(ee),
        Ne = new oe({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ee.nodes().forEach((Pe => {
        Ne.setNode(Pe, {
          label: Pe
        }), Ne.setParent(Pe, "layer" + ee.node(Pe).rank)
      })), ee.edges().forEach((ee => Ne.setEdge(ee.v, ee.w, {}, ee.name))), Pe.forEach(((ee, Pe) => {
        let Me = "layer" + Pe;
        Ne.setNode(Me, {
          rank: "same"
        }), ee.reduce(((ee, Pe) => (Ne.setEdge(ee, Pe, {
          style: "invis"
        }), Pe)))
      })), Ne
    }
    var JN = {
        time: Oe,
        notime: ce
      },
      vN = {
        graphlib: ye,
        version: yP,
        layout: LN,
        debug: DN,
        util: {
          time: Oe,
          notime: ce
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);