/*! For license information please see 1zrnn8.135.39df43ce.chunk.js.LICENSE.txt */
export const id = 135;
export const ids = [135];
export const modules = {
  7600: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Graph: () => We,
      debug: () => oP,
      default: () => JP,
      graphlib: () => Ee,
      layout: () => iP,
      util: () => wP,
      version: () => EM
    });
    var Be = Object.defineProperty,
      fe = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? Be(ee, Me, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Pe
      }) : ee[Me] = Pe)(ee, "symbol" != typeof Me ? Me + "" : Me, Pe),
      Ee = {};
    ((ee, Me) => {
      for (var Pe in Me) Be(ee, Pe, {
        get: Me[Pe],
        enumerable: !0
      })
    })(Ee, {
      Graph: () => We,
      alg: () => Re
    });
    var Ne = Object.defineProperty,
      Qe = (ee, Me) => {
        for (var Pe in Me) Ne(ee, Pe, {
          get: Me[Pe],
          enumerable: !0
        })
      },
      Fe = class {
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
        setNodes(ee, Me) {
          return ee.forEach((ee => {
            void 0 !== Me ? this.setNode(ee, Me) : this.setNode(ee)
          })), this
        }
        setNode(ee, Me) {
          return ee in this._nodes ? (arguments.length > 1 && (this._nodes[ee] = Me), this) : (this._nodes[ee] = arguments.length > 1 ? Me : this._defaultNodeLabelFn(ee), this._isCompound && (this._parent[ee] = "\0", this._children[ee] = {}, this._children["\0"][ee] = !0), this._in[ee] = {}, this._preds[ee] = {}, this._out[ee] = {}, this._sucs[ee] = {}, ++this._nodeCount, this)
        }
        node(ee) {
          return this._nodes[ee]
        }
        hasNode(ee) {
          return ee in this._nodes
        }
        removeNode(ee) {
          if (ee in this._nodes) {
            let Me = ee => this.removeEdge(this._edgeObjs[ee]);
            delete this._nodes[ee], this._isCompound && (this._removeFromParentsChildList(ee), delete this._parent[ee], this.children(ee).forEach((ee => {
              this.setParent(ee)
            })), delete this._children[ee]), Object.keys(this._in[ee]).forEach(Me), delete this._in[ee], delete this._preds[ee], Object.keys(this._out[ee]).forEach(Me), delete this._out[ee], delete this._sucs[ee], --this._nodeCount
          }
          return this
        }
        setParent(ee, Me) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Me) Me = "\0";
          else {
            for (let Pe = Me += ""; void 0 !== Pe; Pe = this.parent(Pe))
              if (Pe === ee) throw new Error("Setting " + Me + " as parent of " + ee + " would create a cycle");
            this.setNode(Me)
          }
          return this.setNode(ee), this._removeFromParentsChildList(ee), this._parent[ee] = Me, this._children[Me][ee] = !0, this
        }
        parent(ee) {
          if (this._isCompound) {
            let Me = this._parent[ee];
            if ("\0" !== Me) return Me
          }
        }
        children() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Me = this._children[ee];
            if (Me) return Object.keys(Me)
          } else {
            if ("\0" === ee) return this.nodes();
            if (this.hasNode(ee)) return []
          }
          return []
        }
        predecessors(ee) {
          let Me = this._preds[ee];
          if (Me) return Object.keys(Me)
        }
        successors(ee) {
          let Me = this._sucs[ee];
          if (Me) return Object.keys(Me)
        }
        neighbors(ee) {
          let Me = this.predecessors(ee);
          if (Me) {
            let Pe = new Set(Me),
              Be = this.successors(ee);
            if (Be)
              for (let ee of Be) Pe.add(ee);
            return Array.from(Pe.values())
          }
        }
        isLeaf(ee) {
          var Me;
          let Pe;
          return Pe = this.isDirected() ? this.successors(ee) : this.neighbors(ee), 0 === (null != (Me = null == Pe ? void 0 : Pe.length) ? Me : 0)
        }
        filterNodes(ee) {
          let Me = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Me.setGraph(this.graph()), Object.entries(this._nodes).forEach((Pe => {
            let [Be, fe] = Pe;
            ee(Be) && Me.setNode(Be, fe)
          })), Object.values(this._edgeObjs).forEach((ee => {
            Me.hasNode(ee.v) && Me.hasNode(ee.w) && Me.setEdge(ee, this.edge(ee))
          }));
          let Pe = {},
            Be = ee => {
              let fe = this.parent(ee);
              return !fe || Me.hasNode(fe) ? (Pe[ee] = fe, fe) : fe in Pe ? Pe[fe] : Be(fe)
            };
          return this._isCompound && Me.nodes().forEach((ee => Me.setParent(ee, Be(ee)))), Me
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
        setPath(ee, Me) {
          return ee.reduce(((ee, Pe) => (void 0 !== Me ? this.setEdge(ee, Pe, Me) : this.setEdge(ee, Pe), Pe))), this
        }
        setEdge(ee, Me, Pe, Be) {
          let fe, Ee, Ne, Qe, Fe = !1;
          "object" == typeof ee && null !== ee && "v" in ee ? (fe = ee.v, Ee = ee.w, Ne = ee.name, 2 === arguments.length && (Qe = Me, Fe = !0)) : (fe = ee, Ee = Me, Ne = Be, arguments.length > 2 && (Qe = Pe, Fe = !0)), fe = "" + fe, Ee = "" + Ee, void 0 !== Ne && (Ne = "" + Ne);
          let Ue = Ke(this._isDirected, fe, Ee, Ne);
          if (Ue in this._edgeLabels) return Fe && (this._edgeLabels[Ue] = Qe), this;
          if (void 0 !== Ne && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(fe), this.setNode(Ee), this._edgeLabels[Ue] = Fe ? Qe : this._defaultEdgeLabelFn(fe, Ee, Ne);
          let ke = function(ee, Me, Pe, Be) {
            let fe = "" + Me,
              Ee = "" + Pe;
            if (!ee && fe > Ee) {
              let ee = fe;
              fe = Ee, Ee = ee
            }
            let Ne = {
              v: fe,
              w: Ee
            };
            return Be && (Ne.name = Be), Ne
          }(this._isDirected, fe, Ee, Ne);
          return fe = ke.v, Ee = ke.w, Object.freeze(ke), this._edgeObjs[Ue] = ke, ge(this._preds[Ee], fe), ge(this._sucs[fe], Ee), this._in[Ee][Ue] = ke, this._out[fe][Ue] = ke, this._edgeCount++, this
        }
        edge(ee, Me, Pe) {
          let Be = 1 === arguments.length ? ke(this._isDirected, ee) : Ke(this._isDirected, ee, Me, Pe);
          return this._edgeLabels[Be]
        }
        edgeAsObj(ee, Me, Pe) {
          let Be = 1 === arguments.length ? this.edge(ee) : this.edge(ee, Me, Pe);
          return "object" != typeof Be || null === Be ? {
            label: Be
          } : Be
        }
        hasEdge(ee, Me, Pe) {
          return (1 === arguments.length ? ke(this._isDirected, ee) : Ke(this._isDirected, ee, Me, Pe)) in this._edgeLabels
        }
        removeEdge(ee, Me, Pe) {
          let Be = 1 === arguments.length ? ke(this._isDirected, ee) : Ke(this._isDirected, ee, Me, Pe),
            fe = this._edgeObjs[Be];
          if (fe) {
            let ee = fe.v,
              Me = fe.w;
            delete this._edgeLabels[Be], delete this._edgeObjs[Be], Ue(this._preds[Me], ee), Ue(this._sucs[ee], Me), delete this._in[Me][Be], delete this._out[ee][Be], this._edgeCount--
          }
          return this
        }
        inEdges(ee, Me) {
          return this.isDirected() ? this.filterEdges(this._in[ee], ee, Me) : this.nodeEdges(ee, Me)
        }
        outEdges(ee, Me) {
          return this.isDirected() ? this.filterEdges(this._out[ee], ee, Me) : this.nodeEdges(ee, Me)
        }
        nodeEdges(ee, Me) {
          if (ee in this._nodes) return this.filterEdges({
            ...this._in[ee],
            ...this._out[ee]
          }, ee, Me)
        }
        _removeFromParentsChildList(ee) {
          delete this._children[this._parent[ee]][ee]
        }
        filterEdges(ee, Me, Pe) {
          if (!ee) return;
          let Be = Object.values(ee);
          return Pe ? Be.filter((ee => ee.v === Me && ee.w === Pe || ee.v === Pe && ee.w === Me)) : Be
        }
      };

    function ge(ee, Me) {
      ee[Me] ? ee[Me]++ : ee[Me] = 1
    }

    function Ue(ee, Me) {
      void 0 !== ee[Me] && !--ee[Me] && delete ee[Me]
    }

    function Ke(ee, Me, Pe, Be) {
      let fe = "" + Me,
        Ee = "" + Pe;
      if (!ee && fe > Ee) {
        let ee = fe;
        fe = Ee, Ee = ee
      }
      return fe + "\x01" + Ee + "\x01" + (void 0 === Be ? "\0" : Be)
    }

    function ke(ee, Me) {
      return Ke(ee, Me.v, Me.w, Me.name)
    }

    function ie(ee) {
      let Me = {
          options: {
            directed: ee.isDirected(),
            multigraph: ee.isMultigraph(),
            compound: ee.isCompound()
          },
          nodes: de(ee),
          edges: me(ee)
        },
        Pe = ee.graph();
      return void 0 !== Pe && (Me.value = structuredClone(Pe)), Me
    }

    function de(ee) {
      return ee.nodes().map((Me => {
        let Pe = ee.node(Me),
          Be = ee.parent(Me),
          fe = {
            v: Me
          };
        return void 0 !== Pe && (fe.value = Pe), void 0 !== Be && (fe.parent = Be), fe
      }))
    }

    function me(ee) {
      return ee.edges().map((Me => {
        let Pe = ee.edge(Me),
          Be = {
            v: Me.v,
            w: Me.w
          };
        return void 0 !== Me.name && (Be.name = Me.name), void 0 !== Pe && (Be.value = Pe), Be
      }))
    }

    function Oe(ee) {
      let Me = new Fe(ee.options);
      return void 0 !== ee.value && Me.setGraph(ee.value), ee.nodes.forEach((ee => {
        Me.setNode(ee.v, ee.value), ee.parent && Me.setParent(ee.v, ee.parent)
      })), ee.edges.forEach((ee => {
        Me.setEdge({
          v: ee.v,
          w: ee.w,
          name: ee.name
        }, ee.value)
      })), Me
    }
    Qe({}, {
      read: () => Oe,
      write: () => ie
    });
    var Re = {};
    Qe(Re, {
      CycleException: () => oe,
      bellmanFord: () => Ze,
      components: () => Se,
      dijkstra: () => De,
      dijkstraAll: () => be,
      findCycles: () => ne,
      floydWarshall: () => ae,
      isAcyclic: () => Je,
      postorder: () => Ve,
      preorder: () => ye,
      prim: () => Le,
      shortestPaths: () => Ce,
      tarjan: () => ve,
      topsort: () => we
    });
    var ue = () => 1;

    function Ze(ee, Me, Pe, Be) {
      return function(ee, Me, Pe, Be) {
        let fe, Ee = {},
          Ne = 0,
          Qe = ee.nodes(),
          Fe = function(ee) {
            let Me = Ee[ee.v],
              Be = Ee[ee.w];
            if (!Me || !Be) return;
            let Ne = Pe(ee);
            Me.distance + Ne < Be.distance && (Ee[ee.w] = {
              distance: Me.distance + Ne,
              predecessor: ee.v
            }, fe = !0)
          },
          ge = function() {
            Qe.forEach((function(ee) {
              Be(ee).forEach((function(Me) {
                let Pe = Me.v === ee ? Me.v : Me.w,
                  Be = Pe === Me.v ? Me.w : Me.v;
                Fe({
                  v: Pe,
                  w: Be
                })
              }))
            }))
          };
        Qe.forEach((function(ee) {
          let Pe = ee === Me ? 0 : Number.POSITIVE_INFINITY;
          Ee[ee] = {
            distance: Pe,
            predecessor: ""
          }
        }));
        let Ue = Qe.length;
        for (let Ke = 1; Ke < Ue && (fe = !1, Ne++, ge(), fe); Ke++);
        if (Ne === Ue - 1 && (fe = !1, ge(), fe)) throw new Error("The graph contains a negative weight cycle");
        return Ee
      }(ee, String(Me), Pe || ue, Be || function(Me) {
        var Pe;
        return null != (Pe = ee.outEdges(Me)) ? Pe : []
      })
    }

    function Se(ee) {
      let Me, Pe = {},
        Be = [];

      function fe(Be) {
        var Ee, Ne;
        Be in Pe || (Pe[Be] = !0, Me.push(Be), null == (Ee = ee.successors(Be)) || Ee.forEach(fe), null == (Ne = ee.predecessors(Be)) || Ne.forEach(fe))
      }
      return ee.nodes().forEach((function(ee) {
        Me = [], fe(ee), Me.length && Be.push(Me)
      })), Be
    }
    var re = class {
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
          let Me = this._keyIndices[ee];
          if (void 0 !== Me) return this._arr[Me].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ee, Me) {
          let Pe = this._keyIndices,
            Be = String(ee);
          if (!(Be in Pe)) {
            let ee = this._arr,
              fe = ee.length;
            return Pe[Be] = fe, ee.push({
              key: Be,
              priority: Me
            }), this._decrease(fe), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ee = this._arr.pop();
          return delete this._keyIndices[ee.key], this._heapify(0), ee.key
        }
        decrease(ee, Me) {
          let Pe = this._keyIndices[ee];
          if (void 0 === Pe) throw new Error(`Key not found: ${ee}`);
          let Be = this._arr[Pe].priority;
          if (Me > Be) throw new Error(`New priority is greater than current priority. Key: ${ee} Old: ${Be} New: ${Me}`);
          this._arr[Pe].priority = Me, this._decrease(Pe)
        }
        _heapify(ee) {
          let Me = this._arr,
            Pe = 2 * ee,
            Be = Pe + 1,
            fe = ee;
          Pe < Me.length && (fe = Me[Pe].priority < Me[fe].priority ? Pe : fe, Be < Me.length && (fe = Me[Be].priority < Me[fe].priority ? Be : fe), fe !== ee && (this._swap(ee, fe), this._heapify(fe)))
        }
        _decrease(ee) {
          let Me, Pe = this._arr,
            Be = Pe[ee].priority;
          for (; 0 !== ee && (Me = ee >> 1, !(Pe[Me].priority < Be));) this._swap(ee, Me), ee = Me
        }
        _swap(ee, Me) {
          let Pe = this._arr,
            Be = this._keyIndices,
            fe = Pe[ee],
            Ee = Pe[Me];
          Pe[ee] = Ee, Pe[Me] = fe, Be[Ee.key] = ee, Be[fe.key] = Me
        }
      },
      Ie = () => 1;

    function De(ee, Me, Pe, Be) {
      return function(ee, Me, Pe, Be) {
        let fe, Ee, Ne = {},
          Qe = new re,
          Fe = function(ee) {
            let Me = ee.v !== fe ? ee.v : ee.w,
              Be = Ne[Me];
            if (!Be) return;
            let Fe = Pe(ee),
              ge = Ee.distance + Fe;
            if (Fe < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ee + " Weight: " + Fe);
            ge < Be.distance && (Be.distance = ge, Be.predecessor = fe, Qe.decrease(Me, ge))
          };
        for (ee.nodes().forEach((function(ee) {
            let Pe = ee === Me ? 0 : Number.POSITIVE_INFINITY;
            Ne[ee] = {
              distance: Pe,
              predecessor: ""
            }, Qe.add(ee, Pe)
          })); Qe.size() > 0;) {
          fe = Qe.removeMin();
          let ee = Ne[fe];
          if (!ee || ee.distance === Number.POSITIVE_INFINITY) break;
          Ee = ee, Be(fe).forEach(Fe)
        }
        return Ne
      }(ee, String(Me), Pe || Ie, Be || function(Me) {
        var Pe;
        return null != (Pe = ee.outEdges(Me)) ? Pe : []
      })
    }

    function be(ee, Me, Pe) {
      return ee.nodes().reduce((function(Be, fe) {
        return Be[fe] = De(ee, fe, Me, Pe), Be
      }), {})
    }

    function ve(ee) {
      let Me = 0,
        Pe = [],
        Be = {},
        fe = [];

      function Ee(Ne) {
        var Qe;
        let Fe = Be[Ne] = {
          onStack: !0,
          lowlink: Me,
          index: Me++
        };
        if (Pe.push(Ne), null == (Qe = ee.successors(Ne)) || Qe.forEach((function(ee) {
            if (ee in Be) {
              let Me = Be[ee];
              null != Me && Me.onStack && (Fe.lowlink = Math.min(Fe.lowlink, Me.index))
            } else {
              Ee(ee);
              let Me = Be[ee];
              Me && (Fe.lowlink = Math.min(Fe.lowlink, Me.lowlink))
            }
          })), Fe.lowlink === Fe.index) {
          let ee, Me = [];
          do {
            ee = Pe.pop();
            let fe = Be[ee];
            fe && (fe.onStack = !1), Me.push(ee)
          } while (Ne !== ee);
          fe.push(Me)
        }
      }
      return ee.nodes().forEach((function(ee) {
        ee in Be || Ee(ee)
      })), fe
    }

    function ne(ee) {
      return ve(ee).filter((function(Me) {
        var Pe;
        let Be = Me[0];
        return !!Be && (Me.length > 1 || 1 === Me.length && (null != (Pe = ee.outEdges(Be, Be)) ? Pe : []).length > 0)
      }))
    }
    var Ae = () => 1;

    function ae(ee, Me, Pe) {
      return function(ee, Me, Pe) {
        let Be = {},
          fe = ee.nodes();
        return fe.forEach((function(ee) {
          let Ee = {};
          Be[ee] = Ee, Ee[ee] = {
            distance: 0,
            predecessor: ""
          }, fe.forEach((function(Me) {
            ee !== Me && (Ee[Me] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Pe(ee).forEach((function(Pe) {
            let Be = Pe.v === ee ? Pe.w : Pe.v,
              fe = Me(Pe);
            Ee[Be] = {
              distance: fe,
              predecessor: ee
            }
          }))
        })), fe.forEach((function(ee) {
          let Me = Be[ee];
          Me && fe.forEach((function(Pe) {
            let Ee = Be[Pe];
            Ee && fe.forEach((function(Pe) {
              let Be = Ee[ee],
                fe = Me[Pe],
                Ne = Ee[Pe];
              if (Be && fe && Ne) {
                let ee = Be.distance + fe.distance;
                ee < Ne.distance && (Ne.distance = ee, Ne.predecessor = fe.predecessor)
              }
            }))
          }))
        })), Be
      }(ee, Me || Ae, Pe || function(Me) {
        var Pe;
        return null != (Pe = ee.outEdges(Me)) ? Pe : []
      })
    }
    var oe = class extends Error {
      constructor(ee) {
        super(ee), this.name = "CycleException"
      }
    };

    function we(ee) {
      let Me = {},
        Pe = {},
        Be = [];
      if (ee.sinks().forEach((function fe(Ee) {
          var Ne;
          if (Ee in Pe) throw new oe;
          Ee in Me || (Pe[Ee] = !0, Me[Ee] = !0, null == (Ne = ee.predecessors(Ee)) || Ne.forEach(fe), delete Pe[Ee], Be.push(Ee))
        })), Object.keys(Me).length !== ee.nodeCount()) throw new oe;
      return Be
    }

    function Je(ee) {
      try {
        we(ee)
      } catch (Me) {
        if (Me instanceof oe) return !1;
        throw Me
      }
      return !0
    }

    function Xe(ee, Me, Pe, Be, fe) {
      Array.isArray(Me) || (Me = [Me]);
      let Ee = Me => {
          var Pe;
          return null != (Pe = ee.isDirected() ? ee.successors(Me) : ee.neighbors(Me)) ? Pe : []
        },
        Ne = {};
      return Me.forEach((function(Me) {
        if (!ee.hasNode(Me)) throw new Error("Graph does not have node: " + Me);
        fe = le(ee, Me, "post" === Pe, Ne, Ee, Be, fe)
      })), fe
    }

    function le(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Me in Be || (Be[Me] = !0, Pe || (Ne = Ee(Ne, Me)), fe(Me).forEach((function(Me) {
        Ne = le(ee, Me, Pe, Be, fe, Ee, Ne)
      })), Pe && (Ne = Ee(Ne, Me))), Ne
    }

    function Ge(ee, Me, Pe) {
      return Xe(ee, Me, Pe, (function(ee, Me) {
        return ee.push(Me), ee
      }), [])
    }

    function Ve(ee, Me) {
      return Ge(ee, Me, "post")
    }

    function ye(ee, Me) {
      return Ge(ee, Me, "pre")
    }

    function Le(ee, Me) {
      var Pe;
      let Be, fe = new Fe,
        Ee = {},
        Ne = new re;

      function Qe(ee) {
        let Pe = ee.v === Be ? ee.w : ee.v,
          fe = Ne.priority(Pe);
        if (void 0 !== fe) {
          let Qe = Me(ee);
          Qe < fe && (Ee[Pe] = Be, Ne.decrease(Pe, Qe))
        }
      }
      if (0 === ee.nodeCount()) return fe;
      ee.nodes().forEach((function(ee) {
        Ne.add(ee, Number.POSITIVE_INFINITY), fe.setNode(ee)
      }));
      let ge = ee.nodes()[0];
      void 0 !== ge && Ne.decrease(ge, 0);
      let Ue = !1;
      for (; Ne.size() > 0;) {
        if (Be = Ne.removeMin(), Be in Ee) fe.setEdge(Be, Ee[Be]);
        else {
          if (Ue) throw new Error("Input graph is not connected: " + ee);
          Ue = !0
        }
        null == (Pe = ee.nodeEdges(Be)) || Pe.forEach(Qe)
      }
      return fe
    }

    function Ce(ee, Me, Pe, Be) {
      return function(ee, Me, Pe, Be) {
        if (void 0 === Pe) return De(ee, Me, Pe, Be);
        let fe = !1,
          Ee = ee.nodes();
        for (let Ne = 0; Ne < Ee.length; Ne++) {
          let Qe = Ee[Ne];
          if (void 0 === Qe) continue;
          let Fe = Be(Qe);
          for (let ee = 0; ee < Fe.length; ee++) {
            let Me = Fe[ee];
            if (!Me) continue;
            let Be = Me.v === Qe ? Me.v : Me.w;
            Pe({
              v: Be,
              w: Be === Me.v ? Me.w : Me.v
            }) < 0 && (fe = !0)
          }
          if (fe) return Ze(ee, Me, Pe, Be)
        }
        return De(ee, Me, Pe, Be)
      }(ee, Me, Pe, null != Be ? Be : Me => {
        var Pe;
        return null != (Pe = ee.outEdges(Me)) ? Pe : []
      })
    }
    var We = Fe;

    function Ye(ee, Me, Pe, Be) {
      let fe = Be;
      for (; ee.hasNode(fe);) fe = te(Be);
      return Pe.dummy = Me, ee.setNode(fe, Pe), fe
    }

    function Te(ee) {
      let Me = new We({
        multigraph: ee.isMultigraph()
      }).setGraph(ee.graph());
      return ee.nodes().forEach((Pe => {
        ee.children(Pe).length || Me.setNode(Pe, ee.node(Pe))
      })), ee.edges().forEach((Pe => {
        Me.setEdge(Pe, ee.edge(Pe))
      })), Me
    }

    function xe(ee, Me) {
      let Pe, Be, fe = ee.x,
        Ee = ee.y,
        Ne = Me.x - fe,
        Qe = Me.y - Ee,
        Fe = ee.width / 2,
        ge = ee.height / 2;
      if (!Ne && !Qe) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Qe) * Fe > Math.abs(Ne) * ge ? (Qe < 0 && (ge = -ge), Pe = ge * Ne / Qe, Be = ge) : (Ne < 0 && (Fe = -Fe), Pe = Fe, Be = Fe * Qe / Ne), {
        x: fe + Pe,
        y: Ee + Be
      }
    }

    function He(ee) {
      let Me = eM(ce(ee) + 1).map((() => []));
      return ee.nodes().forEach((Pe => {
        let Be = ee.node(Pe),
          fe = Be.rank;
        void 0 !== fe && (Me[fe] || (Me[fe] = []), Me[fe][Be.order] = Pe)
      })), Me
    }

    function qe(ee, Me, Pe, Be) {
      let fe = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (fe.rank = Pe, fe.order = Be), Ye(ee, "border", fe, Me)
    }
    var ze = 65535;

    function pe(ee, Me) {
      if (Me.length > ze) {
        let Pe = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ze,
            Pe = [];
          for (let Be = 0; Be < ee.length; Be += Me) {
            let fe = ee.slice(Be, Be + Me);
            Pe.push(fe)
          }
          return Pe
        }(Me);
        return ee(...Pe.map((Me => ee(...Me))))
      }
      return ee(...Me)
    }

    function ce(ee) {
      let Me = ee.nodes().map((Me => {
        let Pe = ee.node(Me).rank;
        return void 0 === Pe ? Number.MIN_VALUE : Pe
      }));
      return pe(Math.max, Me)
    }

    function je(ee, Me) {
      let Pe = Date.now();
      try {
        return Me()
      } finally {
        console.log(ee + " time: " + (Date.now() - Pe) + "ms")
      }
    }

    function se(ee, Me) {
      return Me()
    }
    var he = 0;

    function te(ee) {
      return ee + "" + ++he
    }

    function eM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Me && (Me = ee, ee = 0);
      let Be = ee => ee < Me;
      Pe < 0 && (Be = ee => Me < ee);
      let fe = [];
      for (let Ee = ee; Be(Ee); Ee += Pe) fe.push(Ee);
      return fe
    }

    function MM(ee, Me) {
      let Pe = {};
      for (let Be of Me) void 0 !== ee[Be] && (Pe[Be] = ee[Be]);
      return Pe
    }

    function PM(ee, Me) {
      let Pe;
      return Pe = "string" == typeof Me ? ee => ee[Me] : Me, Object.entries(ee).reduce(((ee, Me) => {
        let [Be, fe] = Me;
        return ee[Be] = Pe(fe, Be), ee
      }), {})
    }
    var BM = "\0";

    function fM(ee, Me, Pe) {
      var Be, fe, Ee, Ne, Qe, Fe;
      if (!(ee && Me && Pe && "edge" === Me.dummy && "edge" === Pe.dummy && Me.edgeObj && Pe.edgeObj && ee[Me.edgeObj.v] && ee[Pe.edgeObj.v] && ee[Me.edgeObj.w] && ee[Pe.edgeObj.w])) return 0;
      let ge = !0;
      Me.edgeObj.w === Pe.edgeObj.w && (ge = !1);
      let Ue = ge ? null != (fe = null == (Be = ee[Me.edgeObj.v]) ? void 0 : Be.rank) ? fe : NaN : null != (Ne = null == (Ee = ee[Me.edgeObj.w]) ? void 0 : Ee.rank) ? Ne : NaN,
        Ke = Object.entries(ee).find((ee => {
          var Pe, Be;
          return (null == (Pe = ee[1].edgeObj) ? void 0 : Pe.v) === Me.edgeObj.v && (null == (Be = ee[1].edgeObj) ? void 0 : Be.w) === Me.edgeObj.w && ee[1].rank === Ue
        })),
        ke = Object.entries(ee).find((ee => {
          var Me, Be;
          return (null == (Me = ee[1].edgeObj) ? void 0 : Me.v) === Pe.edgeObj.v && (null == (Be = ee[1].edgeObj) ? void 0 : Be.w) === Pe.edgeObj.w && ee[1].rank === Ue
        }));
      if (!Ke || !ke) return 0;
      let ie = null != (Qe = Ke[1].order) ? Qe : NaN,
        de = null != (Fe = ke[1].order) ? Fe : NaN;
      return isNaN(ie - de) ? 0 : ie - de
    }
    var EM = "3.1.1";

    function NM(ee) {
      ee._prev._next = ee._next, ee._next._prev = ee._prev, delete ee._next, delete ee._prev
    }

    function QM(ee, Me) {
      if ("_next" !== ee && "_prev" !== ee) return Me
    }
    var FM = class {
        constructor() {
          fe(this, "_sentinel");
          let ee = {};
          ee._next = ee._prev = ee, this._sentinel = ee
        }
        dequeue() {
          let ee = this._sentinel,
            Me = ee._prev;
          if (Me !== ee) return NM(Me), Me
        }
        enqueue(ee) {
          let Me = this._sentinel;
          ee._prev && ee._next && NM(ee), ee._next = Me._next, Me._next._prev = ee, Me._next = ee, ee._prev = Me
        }
        toString() {
          let ee = [],
            Me = this._sentinel,
            Pe = Me._prev;
          for (; Pe !== Me;) ee.push(JSON.stringify(Pe, QM)), Pe = Pe._prev;
          return "[" + ee.join(", ") + "]"
        }
      },
      gM = () => 1;

    function UM(ee, Me) {
      if (ee.nodeCount() <= 1) return [];
      let Pe = function(ee, Me) {
        let Pe = new We,
          Be = 0,
          fe = 0;
        ee.nodes().forEach((ee => {
          Pe.setNode(ee, {
            v: ee,
            in: 0,
            out: 0
          })
        })), ee.edges().forEach((ee => {
          let Ee = Pe.edge(ee.v, ee.w) || 0,
            Ne = Me(ee),
            Qe = Ee + Ne;
          Pe.setEdge(ee.v, ee.w, Qe);
          let Fe = Pe.node(ee.v),
            ge = Pe.node(ee.w);
          fe = Math.max(fe, Fe.out += Ne), Be = Math.max(Be, ge.in += Ne)
        }));
        let Ee = function(ee) {
            let Me = [];
            for (let Pe = 0; Pe < ee; Pe++) Me.push(Pe);
            return Me
          }(fe + Be + 3).map((() => new FM)),
          Ne = Be + 1;
        return Pe.nodes().forEach((ee => {
          kM(Ee, Ne, Pe.node(ee))
        })), {
          graph: Pe,
          buckets: Ee,
          zeroIdx: Ne
        }
      }(ee, Me || gM);
      return function(ee, Me, Pe) {
        var Be;
        let fe, Ee = [],
          Ne = Me[Me.length - 1],
          Qe = Me[0];
        for (; ee.nodeCount();) {
          for (; fe = Qe.dequeue();) KM(ee, Me, Pe, fe);
          for (; fe = Ne.dequeue();) KM(ee, Me, Pe, fe);
          if (ee.nodeCount())
            for (let Ne = Me.length - 2; Ne > 0; --Ne)
              if (fe = null == (Be = Me[Ne]) ? void 0 : Be.dequeue(), fe) {
                Ee = Ee.concat(KM(ee, Me, Pe, fe, !0) || []);
                break
              }
        }
        return Ee
      }(Pe.graph, Pe.buckets, Pe.zeroIdx).flatMap((Me => ee.outEdges(Me.v, Me.w) || []))
    }

    function KM(ee, Me, Pe, Be, fe) {
      let Ee = [],
        Ne = fe ? Ee : void 0;
      return (ee.inEdges(Be.v) || []).forEach((Be => {
        let Ne = ee.edge(Be),
          Qe = ee.node(Be.v);
        fe && Ee.push({
          v: Be.v,
          w: Be.w
        }), Qe.out -= Ne, kM(Me, Pe, Qe)
      })), (ee.outEdges(Be.v) || []).forEach((Be => {
        let fe = ee.edge(Be),
          Ee = Be.w,
          Ne = ee.node(Ee);
        Ne.in -= fe, kM(Me, Pe, Ne)
      })), ee.removeNode(Be.v), Ne
    }

    function kM(ee, Me, Pe) {
      var Be, fe, Ee;
      Pe.out ? Pe.in ? null == (Ee = ee[Pe.out - Pe.in + Me]) || Ee.enqueue(Pe) : null == (fe = ee[ee.length - 1]) || fe.enqueue(Pe) : null == (Be = ee[0]) || Be.enqueue(Pe)
    }

    function iM(ee, Me) {
      var Pe;
      ("greedy" === ee.graph().acyclicer ? UM(ee, (Pe = ee, ee => Pe.edge(ee).weight)) : function(ee, Me) {
        let Pe = [],
          Be = {},
          fe = {};

        function Ee(Me) {
          Object.hasOwn(fe, Me) || (fe[Me] = !0, Be[Me] = !0, ee.outEdges(Me).forEach((ee => {
            Object.hasOwn(Be, ee.w) ? Pe.push(ee) : Ee(ee.w)
          })), delete Be[Me])
        }

        function Ne(Ee) {
          var Qe;
          Object.hasOwn(fe, Ee) || (fe[Ee] = !0, Be[Ee] = !0, null == (Qe = ee.outEdges(Ee)) || Qe.forEach((fe => {
            var Qe, Fe;
            Object.hasOwn(Be, fe.w) || (null == (Qe = Me.node(Ee)) ? void 0 : Qe.rank) > (null == (Fe = Me.node(fe.w)) ? void 0 : Fe.rank) && function(ee, Me, Pe) {
              let Be = new Set;

              function fe(Me) {
                var Ee;
                if (ee.sources().includes(Me)) return !0;
                Be.add(Me);
                for (let Ne of null != (Ee = ee.inEdges(Me)) ? Ee : [])
                  if ((Ne.v !== Pe.v || Ne.w !== Pe.w) && !Be.has(Ne.v) && fe(Ne.v)) return !0;
                return !1
              }
              return fe(Me)
            }(ee, fe.w, fe) ? Pe.push(fe) : Ne(fe.w)
          })), delete Be[Ee])
        }
        let Qe = Ee;
        return Me && "function" == typeof Me.node && (Qe = Ne), ee.sources().forEach(Qe), ee.nodes().forEach(Qe), Pe
      }(ee, null != Me ? Me : null)).forEach((Me => {
        let Pe = ee.edge(Me);
        ee.removeEdge(Me), Pe.forwardName = Me.name, Pe.reversed = !0, ee.setEdge(Me.w, Me.v, Pe, te("rev"))
      }))
    }

    function dM(ee) {
      ee.graph().dummyChains = [], ee.edges().forEach((Me => function(ee, Me) {
        let Pe, Be, fe, Ee = Me.v,
          Ne = ee.node(Ee).rank,
          Qe = Me.w,
          Fe = ee.node(Qe).rank,
          ge = Me.name,
          Ue = ee.edge(Me),
          Ke = Ue.labelRank;
        if (Fe === Ne + 1) return;
        for (ee.removeEdge(Me), fe = 0, ++Ne; Ne < Fe; ++fe, ++Ne) Ue.points = [], Be = {
          width: 0,
          height: 0,
          edgeLabel: Ue,
          edgeObj: Me,
          rank: Ne
        }, Pe = Ye(ee, "edge", Be, "_d"), Ne === Ke && (Be.width = Ue.width, Be.height = Ue.height, Be.dummy = "edge-label", Be.labelpos = Ue.labelpos), ee.setEdge(Ee, Pe, {
          weight: Ue.weight
        }, ge), 0 === fe && ee.graph().dummyChains.push(Pe), Ee = Pe;
        ee.setEdge(Ee, Qe, {
          weight: Ue.weight
        }, ge)
      }(ee, Me)))
    }

    function mM(ee) {
      let Me = {};
      ee.sources().forEach((function Pe(Be) {
        let fe = ee.node(Be);
        if (Object.hasOwn(Me, Be)) return fe.rank;
        Me[Be] = !0;
        let Ee = ee.outEdges(Be),
          Ne = Ee ? Ee.map((Me => null == Me ? Number.POSITIVE_INFINITY : Pe(Me.w) - ee.edge(Me).minlen)) : [],
          Qe = pe(Math.min, Ne);
        return Qe === Number.POSITIVE_INFINITY && (Qe = 0), fe.rank = Qe
      }))
    }

    function OM(ee, Me) {
      return ee.node(Me.w).rank - ee.node(Me.v).rank - ee.edge(Me).minlen
    }
    var RM = function(ee) {
      let Me = new We({
          directed: !1
        }),
        Pe = ee.nodes();
      if (0 === Pe.length) throw new Error("Graph must have at least one node");
      let Be, fe, Ee = Pe[0],
        Ne = ee.nodeCount();
      for (Me.setNode(Ee, {}); uM(Me, ee) < Ne && (Be = ZM(Me, ee), Be);) fe = Me.hasNode(Be.v) ? OM(ee, Be) : -OM(ee, Be), SM(Me, ee, fe);
      return Me
    };

    function uM(ee, Me) {
      return ee.nodes().forEach((function Pe(Be) {
        let fe = Me.nodeEdges(Be);
        fe && fe.forEach((fe => {
          let Ee = fe.v,
            Ne = Be === Ee ? fe.w : Ee;
          !ee.hasNode(Ne) && !OM(Me, fe) && (ee.setNode(Ne, {}), ee.setEdge(Be, Ne, {}), Pe(Ne))
        }))
      })), ee.nodeCount()
    }

    function ZM(ee, Me) {
      return Me.edges().reduce(((Pe, Be) => {
        let fe = Number.POSITIVE_INFINITY;
        return ee.hasNode(Be.v) !== ee.hasNode(Be.w) && (fe = OM(Me, Be)), fe < Pe[0] ? [fe, Be] : Pe
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function SM(ee, Me, Pe) {
      ee.nodes().forEach((ee => Me.node(ee).rank += Pe))
    }
    var {
      preorder: rM,
      postorder: IM
    } = Re, DM = bM;

    function bM(ee) {
      ee = function(ee) {
        let Me = (new We).setGraph(ee.graph());
        return ee.nodes().forEach((Pe => Me.setNode(Pe, ee.node(Pe)))), ee.edges().forEach((Pe => {
          let Be = Me.edge(Pe.v, Pe.w) || {
              weight: 0,
              minlen: 1
            },
            fe = ee.edge(Pe);
          Me.setEdge(Pe.v, Pe.w, {
            weight: Be.weight + fe.weight,
            minlen: Math.max(Be.minlen, fe.minlen)
          })
        })), Me
      }(ee), mM(ee);
      let Me, Pe, Be = RM(ee);
      for (AM(Be), vM(Be, ee); Me = oM(Be);) Pe = wM(Be, ee, Me), JM(Be, ee, Me, Pe)
    }

    function vM(ee, Me) {
      let Pe = IM(ee, ee.nodes());
      Pe = Pe.slice(0, Pe.length - 1), Pe.forEach((Pe => function(ee, Me, Pe) {
        let Be = ee.node(Pe).parent,
          fe = ee.edge(Pe, Be);
        fe.cutvalue = nM(ee, Me, Pe)
      }(ee, Me, Pe)))
    }

    function nM(ee, Me, Pe) {
      let Be = ee.node(Pe).parent,
        fe = !0,
        Ee = Me.edge(Pe, Be),
        Ne = 0;
      Ee || (fe = !1, Ee = Me.edge(Be, Pe)), Ne = Ee.weight;
      let Qe = Me.nodeEdges(Pe);
      return Qe && Qe.forEach((Ee => {
        let Qe = Ee.v === Pe,
          Fe = Qe ? Ee.w : Ee.v;
        if (Fe !== Be) {
          let Be = Qe === fe,
            ge = Me.edge(Ee).weight;
          if (Ne += Be ? ge : -ge, function(ee, Me, Pe) {
              return ee.hasEdge(Me, Pe)
            }(ee, Pe, Fe)) {
            let Me = ee.edge(Pe, Fe).cutvalue;
            Ne += Be ? -Me : Me
          }
        }
      })), Ne
    }

    function AM(ee, Me) {
      arguments.length < 2 && (Me = ee.nodes()[0]), aM(ee, {}, 1, Me)
    }

    function aM(ee, Me, Pe, Be, fe) {
      let Ee = Pe,
        Ne = ee.node(Be);
      Me[Be] = !0;
      let Qe = ee.neighbors(Be);
      return Qe && Qe.forEach((fe => {
        Object.hasOwn(Me, fe) || (Pe = aM(ee, Me, Pe, fe, Be))
      })), Ne.low = Ee, Ne.lim = Pe++, fe ? Ne.parent = fe : delete Ne.parent, Pe
    }

    function oM(ee) {
      return ee.edges().find((Me => ee.edge(Me).cutvalue < 0))
    }

    function wM(ee, Me, Pe) {
      let Be = Pe.v,
        fe = Pe.w;
      Me.hasEdge(Be, fe) || (Be = Pe.w, fe = Pe.v);
      let Ee = ee.node(Be),
        Ne = ee.node(fe),
        Qe = Ee,
        Fe = !1;
      return Ee.lim > Ne.lim && (Qe = Ne, Fe = !0), Me.edges().filter((Me => Fe === XM(ee, ee.node(Me.v), Qe) && Fe !== XM(ee, ee.node(Me.w), Qe))).reduce(((ee, Pe) => OM(Me, Pe) < OM(Me, ee) ? Pe : ee))
    }

    function JM(ee, Me, Pe, Be) {
      let fe = Pe.v,
        Ee = Pe.w;
      ee.removeEdge(fe, Ee), ee.setEdge(Be.v, Be.w, {}), AM(ee), vM(ee, Me),
        function(ee, Me) {
          let Pe = ee.nodes().find((Me => !ee.node(Me).parent));
          if (!Pe) return;
          let Be = rM(ee, [Pe]);
          Be = Be.slice(1), Be.forEach((Pe => {
            let Be = ee.node(Pe).parent,
              fe = Me.edge(Pe, Be),
              Ee = !1;
            fe || (fe = Me.edge(Be, Pe), Ee = !0), Me.node(Pe).rank = Me.node(Be).rank + (Ee ? fe.minlen : -fe.minlen)
          }))
        }(ee, Me)
    }

    function XM(ee, Me, Pe) {
      return Pe.low <= Me.lim && Me.lim <= Pe.lim
    }
    bM.initLowLimValues = AM, bM.initCutValues = vM, bM.calcCutValue = nM, bM.leaveEdge = oM, bM.enterEdge = wM, bM.exchangeEdges = JM;
    var lM = function(ee) {
      let Me = ee.graph().ranker;
      if ("function" == typeof Me) return Me(ee);
      switch (Me) {
        case "network-simplex":
        default:
          VM(ee);
          break;
        case "tight-tree":
          ! function(ee) {
            mM(ee), RM(ee)
          }(ee);
          break;
        case "longest-path":
          GM(ee);
        case "none":
      }
    };
    var GM = mM;

    function VM(ee) {
      DM(ee)
    }
    var yM = function(ee) {
      let Me = function(ee) {
          let Me = {},
            Pe = 0;

          function Be(fe) {
            let Ee = Pe;
            ee.children(fe).forEach(Be), Me[fe] = {
              low: Ee,
              lim: Pe++
            }
          }
          return ee.children(BM).forEach(Be), Me
        }(ee),
        Pe = ee.graph();
      if (!Array.isArray(Pe.dummyChains)) return;
      Pe.dummyChains.forEach((Pe => {
        let Be = ee.node(Pe),
          fe = Be.edgeObj,
          Ee = function(ee, Me, Pe, Be) {
            let fe, Ee = [],
              Ne = [],
              Qe = Math.min(Me[Pe].low, Me[Be].low),
              Fe = Math.max(Me[Pe].lim, Me[Be].lim);
            fe = Pe;
            do {
              fe = ee.parent(fe), Ee.push(fe)
            } while (fe && (Me[fe].low > Qe || Fe > Me[fe].lim));
            let ge = fe,
              Ue = Be;
            for (;
              (Ue = ee.parent(Ue)) !== ge;) Ne.push(Ue);
            return {
              path: Ee.concat(Ne.reverse()),
              lca: ge
            }
          }(ee, Me, fe.v, fe.w),
          Ne = Ee.path,
          Qe = Ee.lca,
          Fe = 0,
          ge = Ne[Fe],
          Ue = !0;
        for (; Pe !== fe.w;) {
          if (Be = ee.node(Pe), Ue) {
            for (;
              (ge = Ne[Fe]) !== Qe && ee.node(ge).maxRank < Be.rank;) Fe++;
            ge === Qe && (Ue = !1)
          }
          if (!Ue) {
            for (; Fe < Ne.length - 1 && ee.node(Ne[Fe + 1]).minRank <= Be.rank;) Fe++;
            ge = Ne[Fe]
          }
          void 0 !== ge && ee.setParent(Pe, ge), Pe = ee.successors(Pe)[0]
        }
      }))
    };

    function LM(ee) {
      let Me = Ye(ee, "root", {}, "_root"),
        Pe = function(ee) {
          let Me = {};

          function Pe(Be, fe) {
            let Ee = ee.children(Be);
            Ee && Ee.length && Ee.forEach((ee => Pe(ee, fe + 1))), Me[Be] = fe
          }
          return ee.children(BM).forEach((ee => Pe(ee, 1))), Me
        }(ee),
        Be = Object.values(Pe),
        fe = pe(Math.max, Be) - 1,
        Ee = 2 * fe + 1;
      ee.graph().nestingRoot = Me, ee.edges().forEach((Me => ee.edge(Me).minlen *= Ee));
      let Ne = function(ee) {
        return ee.edges().reduce(((Me, Pe) => Me + ee.edge(Pe).weight), 0)
      }(ee) + 1;
      ee.children(BM).forEach((Be => {
        CM(ee, Me, Ee, Ne, fe, Pe, Be)
      })), ee.graph().nodeRankFactor = Ee
    }

    function CM(ee, Me, Pe, Be, fe, Ee, Ne) {
      var Qe;
      let Fe = ee.children(Ne);
      if (!Fe.length) return void(Ne !== Me && ee.setEdge(Me, Ne, {
        weight: 0,
        minlen: Pe
      }));
      let ge = qe(ee, "_bt"),
        Ue = qe(ee, "_bb"),
        Ke = ee.node(Ne);
      ee.setParent(ge, Ne), Ke.borderTop = ge, ee.setParent(Ue, Ne), Ke.borderBottom = Ue, Fe.forEach((Qe => {
        var Fe;
        CM(ee, Me, Pe, Be, fe, Ee, Qe);
        let Ke = ee.node(Qe),
          ke = Ke.borderTop ? Ke.borderTop : Qe,
          ie = Ke.borderBottom ? Ke.borderBottom : Qe,
          de = Ke.borderTop ? Be : 2 * Be,
          me = ke !== ie ? 1 : fe - (null != (Fe = Ee[Ne]) ? Fe : 0) + 1;
        ee.setEdge(ge, ke, {
          weight: de,
          minlen: me,
          nestingEdge: !0
        }), ee.setEdge(ie, Ue, {
          weight: de,
          minlen: me,
          nestingEdge: !0
        })
      })), ee.parent(Ne) || ee.setEdge(Me, ge, {
        weight: 0,
        minlen: fe + (null != (Qe = Ee[Ne]) ? Qe : 0)
      })
    }
    var WM = function(ee) {
      ee.children(BM).forEach((function Me(Pe) {
        let Be = ee.children(Pe),
          fe = ee.node(Pe);
        if (Be.length && Be.forEach(Me), fe && Object.hasOwn(fe, "minRank")) {
          fe.borderLeft = [], fe.borderRight = [];
          for (let Me = fe.minRank, Be = fe.maxRank + 1; Me < Be; ++Me) YM(ee, "borderLeft", "_bl", Pe, fe, Me), YM(ee, "borderRight", "_br", Pe, fe, Me)
        }
      }))
    };

    function YM(ee, Me, Pe, Be, fe, Ee) {
      let Ne = {
          width: 0,
          height: 0,
          rank: Ee,
          borderType: Me
        },
        Qe = fe[Me][Ee - 1],
        Fe = Ye(ee, "border", Ne, Pe);
      fe[Me][Ee] = Fe, ee.setParent(Fe, Be), Qe && ee.setEdge(Qe, Fe, {
        weight: 1
      })
    }

    function TM(ee) {
      var Me;
      let Pe = null == (Me = ee.graph().rankdir) ? void 0 : Me.toLowerCase();
      ("bt" === Pe || "rl" === Pe) && function(ee) {
        ee.nodes().forEach((Me => qM(ee.node(Me)))), ee.edges().forEach((Me => {
          var Pe;
          let Be = ee.edge(Me);
          null == (Pe = Be.points) || Pe.forEach(qM), Object.hasOwn(Be, "y") && qM(Be)
        }))
      }(ee), ("lr" === Pe || "rl" === Pe) && (function(ee) {
        ee.nodes().forEach((Me => zM(ee.node(Me)))), ee.edges().forEach((Me => {
          var Pe;
          let Be = ee.edge(Me);
          null == (Pe = Be.points) || Pe.forEach(zM), Object.hasOwn(Be, "x") && zM(Be)
        }))
      }(ee), xM(ee))
    }

    function xM(ee) {
      ee.nodes().forEach((Me => HM(ee.node(Me)))), ee.edges().forEach((Me => HM(ee.edge(Me))))
    }

    function HM(ee) {
      let Me = ee.width;
      ee.width = ee.height, ee.height = Me
    }

    function qM(ee) {
      ee.y = -ee.y
    }

    function zM(ee) {
      let Me = ee.x;
      ee.x = ee.y, ee.y = Me
    }

    function pM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Pe = {},
        Be = ee.nodes().filter((Me => !ee.children(Me).length)),
        fe = Be.map((Me => ee.node(Me).rank)),
        Ee = eM(pe(Math.max, fe) + 1).map((() => []));
      return Be.sort(((Me, Pe) => ee.node(Me).rank - ee.node(Pe).rank)).forEach((function Be(fe) {
        if (Pe[fe]) return;
        Pe[fe] = !0;
        let Ne = ee.node(fe);
        Ee[Ne.rank].push(fe);
        let Qe = ee.successors(fe);
        Qe && [...Qe].sort(((Pe, Be) => function(Pe, Be) {
          let fe = ee.node(Pe),
            Ee = ee.node(Be);
          return fM(Me, fe, Ee)
        }(Pe, Be))).forEach(Be)
      })), Ee
    }

    function cM(ee, Me) {
      let Pe = 0;
      for (let Be = 1; Be < Me.length; ++Be) Pe += jM(ee, Me[Be - 1], Me[Be]);
      return Pe
    }

    function jM(ee, Me, Pe) {
      let Be = function(ee, Me) {
          return ee.reduce(((ee, Pe, Be) => (ee[Pe] = Me[Be], ee)), {})
        }(Pe, Pe.map(((ee, Me) => Me))),
        fe = Me.flatMap((Me => {
          let Pe = ee.outEdges(Me);
          return Pe ? Pe.map((Me => ({
            pos: Be[Me.w],
            weight: ee.edge(Me).weight
          }))).sort(((ee, Me) => ee.pos - Me.pos)) : []
        })),
        Ee = 1;
      for (; Ee < Pe.length;) Ee <<= 1;
      let Ne = 2 * Ee - 1;
      Ee -= 1;
      let Qe = new Array(Ne).fill(0),
        Fe = 0;
      return fe.forEach((ee => {
        let Me = ee.pos + Ee;
        Qe[Me] += ee.weight;
        let Pe = 0;
        for (; Me > 0;) Me % 2 && (Pe += Qe[Me + 1]), Me = Me - 1 >> 1, Qe[Me] += ee.weight;
        Fe += ee.weight * Pe
      })), Fe
    }

    function sM(ee, Me) {
      let Pe = {};
      return ee.forEach(((ee, Me) => {
          let Be = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ee.v],
            i: Me
          };
          void 0 !== ee.barycenter && (Be.barycenter = ee.barycenter, Be.weight = ee.weight), Pe[ee.v] = Be
        })), Me.edges().forEach((ee => {
          let Me = Pe[ee.v],
            Be = Pe[ee.w];
          void 0 !== Me && void 0 !== Be && (Be.indegree++, Me.out.push(Be))
        })),
        function(ee) {
          let Me = [];

          function Pe(ee) {
            return Me => {
              Me.merged || (void 0 === Me.barycenter || void 0 === ee.barycenter || Me.barycenter >= ee.barycenter) && function(ee, Me) {
                let Pe = 0,
                  Be = 0;
                ee.weight && (Pe += ee.barycenter * ee.weight, Be += ee.weight), Me.weight && (Pe += Me.barycenter * Me.weight, Be += Me.weight), ee.vs = Me.vs.concat(ee.vs), ee.barycenter = Pe / Be, ee.weight = Be, ee.i = Math.min(Me.i, ee.i), Me.merged = !0
              }(ee, Me)
            }
          }

          function Be(Me) {
            return Pe => {
              Pe.in.push(Me), 0 === --Pe.indegree && ee.push(Pe)
            }
          }
          for (; ee.length;) {
            let fe = ee.pop();
            Me.push(fe), fe.in.reverse().forEach(Pe(fe)), fe.out.forEach(Be(fe))
          }
          return Me.filter((ee => !ee.merged)).map((ee => MM(ee, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Pe).filter((ee => !ee.indegree)))
    }

    function hM(ee, Me, Pe, Be, fe) {
      let Ee = {},
        Ne = null,
        Qe = null,
        Fe = fe;
      "boolean" == typeof Me ? (Fe = Me, Ee = {}) : Me && (Ee = Me, Ne = null != Pe ? Pe : null, Qe = null != Be ? Be : null);
      let ge = function(ee, Me) {
          let Pe = {
            lhs: [],
            rhs: []
          };
          return ee.forEach((ee => {
            Me(ee) ? Pe.lhs.push(ee) : Pe.rhs.push(ee)
          })), Pe
        }(ee, (ee => Object.hasOwn(ee, "barycenter"))),
        Ue = ge.lhs,
        Ke = ge.rhs.sort(((ee, Me) => Me.i - ee.i)),
        ke = [],
        ie = 0,
        de = 0,
        me = 0;
      Ue.sort(function(ee, Me, Pe) {
        return (Be, fe) => {
          if (Be.barycenter < fe.barycenter) return -1;
          if (Be.barycenter > fe.barycenter) return 1;
          if (ee && ("string" == typeof Be.vs[0] || "string" == typeof fe.vs[0])) {
            let Pe = ee.node(Be.vs[0]),
              Ee = ee.node(fe.vs[0]),
              Ne = fM(Me, Pe, Ee);
            if (0 !== Ne) return Ne
          }
          return Pe ? fe.i - Be.i : Be.i - fe.i
        }
      }(Qe, Ne, !!Fe));
      for (let [Re, ue] of Object.entries(Ee)) {
        let ee = Ue.findIndex((ee => ee.vs[0] === Re));
        Ue.splice(ee + 1, 0, ue)
      }
      me = tM(ke, Ke, me), Ue.forEach((ee => {
        me += ee.vs.length, ke.push(ee.vs), ie += ee.barycenter * ee.weight, de += ee.weight, me = tM(ke, Ke, me)
      }));
      let Oe = {
        vs: ke.flat(1)
      };
      return de && (Oe.barycenter = ie / de, Oe.weight = de), Oe
    }

    function tM(ee, Me, Pe) {
      let Be;
      for (; Me.length && (Be = Me[Me.length - 1]).i <= Pe;) Me.pop(), ee.push(Be.vs), Pe++;
      return Pe
    }

    function eP(ee, Me, Pe, Be, fe) {
      var Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me;
      let Oe = null,
        Re = fe;
      "boolean" == typeof Be ? (Re = Be, Oe = null) : void 0 !== Be && (Oe = Be);
      let ue = ee.children(Me),
        Ze = ee.node(Me),
        Se = Ze ? Ze.borderLeft : void 0,
        re = Ze ? Ze.borderRight : void 0,
        Ie = {};
      Se && (ue = ue.filter((ee => ee !== Se && ee !== re)));
      let De = function(ee) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Me => {
          let Pe = ee.inEdges(Me);
          if (!Pe || !Pe.length) return {
            v: Me
          };
          {
            let Be = Pe.reduce(((Me, Pe) => {
              let Be = ee.edge(Pe),
                fe = ee.node(Pe.v);
              return {
                sum: Me.sum + Be.weight * fe.order,
                weight: Me.weight + Be.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Me,
              barycenter: Be.sum / Be.weight,
              weight: Be.weight
            }
          }
        }))
      }(ee, ue);
      De.forEach((Me => {
        if (ee.children(Me.v).length) {
          let {
            result: Be
          } = eP(ee, Me.v, Pe, Oe, Re);
          Ie[Me.v] = Be, Object.hasOwn(Be, "barycenter") && function(ee, Me) {
            void 0 !== ee.barycenter ? (ee.barycenter = (ee.barycenter * ee.weight + Me.barycenter * Me.weight) / (ee.weight + Me.weight), ee.weight += Me.weight) : (ee.barycenter = Me.barycenter, ee.weight = Me.weight)
          }(Me, Be)
        }
      }));
      let be = sM(De, Pe);
      ! function(ee, Me) {
        ee.forEach((ee => {
          ee.vs = ee.vs.flatMap((ee => Me[ee] ? Me[ee].vs : ee))
        }))
      }(be, Ie);
      let ve = {},
        ne = !1;
      for (let ae = 0; ae < be.length; ae++)
        for (let Me = ae + 1; Me < be.length; Me++)
          if (be[ae] && be[Me] && null != (Ee = be[ae]) && Ee.barycenter && null != (Ne = be[Me]) && Ne.barycenter && (null == (Qe = be[ae]) ? void 0 : Qe.barycenter) === be[Me].barycenter) {
            let Pe = null != (ge = null == (Fe = be[ae]) ? void 0 : Fe.vs[0]) ? ge : "",
              Be = null != (Ke = null == (Ue = be[Me]) ? void 0 : Ue.vs[0]) ? Ke : "",
              fe = ee.node(Pe),
              Ee = ee.node(Be);
            if ("edge" === fe.dummy && "edge" === Ee.dummy && (null == (ke = fe.edgeObj) ? void 0 : ke.v) === (null == (ie = Ee.edgeObj) ? void 0 : ie.v) && (null == (de = fe.edgeObj) ? void 0 : de.w) === (null == (me = Ee.edgeObj) ? void 0 : me.w)) {
              if (fe.edgeLabel.reversed) {
                ve[Be] = be[ae], be.splice(ae, 1), ae--;
                break
              }
              ve[Pe] = be[Me], be.splice(Me, 1), Me--
            } else ne = !0
          } let Ae = hM(be, ve, Oe, ee, Re);
      if (Se && re) {
        Ae.vs = [Se, Ae.vs, re].flat(1);
        let Me = ee.predecessors(Se);
        if (Me && Me.length) {
          let Pe = ee.node(Me[0]),
            Be = ee.predecessors(re),
            fe = ee.node(Be[0]);
          Object.hasOwn(Ae, "barycenter") || (Ae.barycenter = 0, Ae.weight = 0), Ae.barycenter = (Ae.barycenter * Ae.weight + Pe.order + fe.order) / (Ae.weight + 2), Ae.weight += 2
        }
      }
      return Object.defineProperty(Ae, "result", {
        value: Ae,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Ae, "usedBias", {
        value: ne,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Ae
    }

    function MP(ee, Me, Pe, Be) {
      Be || (Be = ee.nodes());
      let fe = function(ee) {
          let Me;
          for (; ee.hasNode(Me = te("_root")););
          return Me
        }(ee),
        Ee = new We({
          compound: !0
        }).setGraph({
          root: fe
        }).setDefaultNodeLabel((Me => ee.node(Me)));
      return Be.forEach((Be => {
        let Ne = ee.node(Be),
          Qe = ee.parent(Be);
        if (Ne.rank === Me || Ne.minRank <= Me && Me <= Ne.maxRank) {
          Ee.setNode(Be), Ee.setParent(Be, Qe || fe);
          let Fe = ee[Pe](Be);
          Fe && Fe.forEach((Me => {
            let Pe = Me.v === Be ? Me.w : Me.v,
              fe = Ee.edge(Pe, Be),
              Ne = void 0 !== fe ? fe.weight : 0;
            Ee.setEdge(Pe, Be, {
              weight: ee.edge(Me).weight + Ne
            })
          })), Object.hasOwn(Ne, "minRank") && Ee.setNode(Be, {
            borderLeft: Ne.borderLeft[Me],
            borderRight: Ne.borderRight[Me]
          })
        }
      })), Ee
    }

    function PP(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Me.customOrder) return void Me.customOrder(ee, PP);
      let Be = ce(ee),
        fe = BP(ee, eM(1, Be + 1), "inEdges"),
        Ee = BP(ee, eM(Be - 1, -1, -1), "outEdges"),
        Ne = pM(ee, Pe);
      if (EP(ee, Ne), Me.disableOptimalOrderHeuristic) return;
      let Qe, Fe = Number.POSITIVE_INFINITY,
        ge = Me.constraints || [];
      for (let Ue = 0, Ke = 0; Ke < 4; ++Ue, ++Ke) {
        fP(Ue % 2 ? fe : Ee, Ue % 4 >= 2, ge, Pe), Ne = He(ee);
        let Me = cM(ee, Ne);
        Me < Fe ? (Ke = 0, Qe = Object.assign({}, Ne), Fe = Me) : Me === Fe && (Qe = structuredClone(Ne))
      }
      EP(ee, Qe)
    }

    function BP(ee, Me, Pe) {
      let Be = new Map,
        fe = (ee, Me) => {
          Be.has(ee) || Be.set(ee, []), Be.get(ee).push(Me)
        };
      for (let Ee of ee.nodes()) {
        let Me = ee.node(Ee);
        if ("number" == typeof Me.rank && fe(Me.rank, Ee), "number" == typeof Me.minRank && "number" == typeof Me.maxRank)
          for (let ee = Me.minRank; ee <= Me.maxRank; ee++) ee !== Me.rank && fe(ee, Ee)
      }
      return Me.map((function(Me) {
        return MP(ee, Me, Pe, Be.get(Me) || [])
      }))
    }

    function fP(ee, Me, Pe, Be) {
      let fe = !0,
        Ee = new We;
      ee.forEach((function(ee) {
        Pe.forEach((ee => Ee.setEdge(ee.left, ee.right)));
        let Ne = ee.graph().root,
          {
            result: Qe,
            usedBias: Fe
          } = eP(ee, Ne, Ee, Be, fe);
        Me && Fe && (fe = !fe), Qe.vs.forEach(((Me, Pe) => ee.node(Me).order = Pe)),
          function(ee, Me, Pe) {
            let Be, fe = {};
            Pe.forEach((Pe => {
              let Ee, Ne, Qe = ee.parent(Pe);
              for (; Qe;) {
                if (Ee = ee.parent(Qe), Ee ? (Ne = fe[Ee], fe[Ee] = Qe) : (Ne = Be, Be = Qe), Ne && Ne !== Qe) return void Me.setEdge(Ne, Qe);
                Qe = Ee
              }
            }))
          }(ee, Ee, Qe.vs)
      }))
    }

    function EP(ee, Me) {
      Object.values(Me).forEach((Me => Me.forEach(((Me, Pe) => ee.node(Me).order = Pe))))
    }

    function NP(ee, Me, Pe) {
      if (Me > Pe) {
        let ee = Me;
        Me = Pe, Pe = ee
      }
      let Be = ee[Me];
      Be || (ee[Me] = Be = {}), Be[Pe] = !0
    }

    function QP(ee, Me, Pe) {
      if (Me > Pe) {
        let ee = Me;
        Me = Pe, Pe = ee
      }
      let Be = ee[Me];
      return void 0 !== Be && Object.hasOwn(Be, Pe)
    }

    function FP(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ee = {},
        Ne = function(ee, Me, Pe, Be) {
          let fe = new We,
            Ee = ee.graph(),
            Ne = function(ee, Me, Pe) {
              return (Be, fe, Ee) => {
                let Ne, Qe = Be.node(fe),
                  Fe = Be.node(Ee),
                  ge = 0;
                if (ge += Qe.width / 2, Object.hasOwn(Qe, "labelpos")) switch (Qe.labelpos.toLowerCase()) {
                  case "l":
                    Ne = -Qe.width / 2;
                    break;
                  case "r":
                    Ne = Qe.width / 2
                }
                if (Ne && (ge += Pe ? Ne : -Ne), Ne = void 0, ge += (Qe.dummy ? Me : ee) / 2, ge += (Fe.dummy ? Me : ee) / 2, ge += Fe.width / 2, Object.hasOwn(Fe, "labelpos")) switch (Fe.labelpos.toLowerCase()) {
                  case "l":
                    Ne = Fe.width / 2;
                    break;
                  case "r":
                    Ne = -Fe.width / 2
                }
                return Ne && (ge += Pe ? Ne : -Ne), ge
              }
            }(Ee.nodesep, Ee.edgesep, Be);
          return Me.forEach((Me => {
            let Be;
            Me.forEach((Me => {
              let Ee = Pe[Me];
              if (void 0 !== Ee) {
                if (fe.setNode(Ee), void 0 !== Be) {
                  let Qe = Pe[Be];
                  if (void 0 !== Qe) {
                    let Pe = fe.edge(Qe, Ee);
                    fe.setEdge(Qe, Ee, Math.max(Ne(ee, Me, Be), Pe || 0))
                  }
                }
                Be = Me
              }
            }))
          })), fe
        }(ee, Me, Pe, fe),
        Qe = fe ? "borderLeft" : "borderRight";

      function Fe(ee, Me) {
        let Pe = Ne.nodes().slice(),
          Be = {},
          fe = Pe.pop();
        for (; fe;) {
          if (Be[fe]) ee(fe);
          else {
            Be[fe] = !0, Pe.push(fe);
            for (let ee of Me(fe)) Pe.push(ee)
          }
          fe = Pe.pop()
        }
      }
      return Fe((function(ee) {
        let Me = Ne.inEdges(ee);
        Ee[ee] = Me ? Me.reduce(((ee, Me) => {
          var Pe;
          let Be = null != (Pe = Ee[Me.v]) ? Pe : 0,
            fe = Ne.edge(Me);
          return Math.max(ee, Be + (void 0 !== fe ? fe : 0))
        }), 0) : 0
      }), (function(ee) {
        return Ne.predecessors(ee) || []
      })), Fe((function(Me) {
        let Pe = Ne.outEdges(Me),
          Be = Number.POSITIVE_INFINITY;
        Pe && (Be = Pe.reduce(((ee, Me) => {
          let Pe = Ee[Me.w],
            Be = Ne.edge(Me);
          return Math.min(ee, (void 0 !== Pe ? Pe : 0) - (void 0 !== Be ? Be : 0))
        }), Number.POSITIVE_INFINITY));
        let fe = ee.node(Me);
        Be !== Number.POSITIVE_INFINITY && fe.borderType !== Qe && (Ee[Me] = Math.max(void 0 !== Ee[Me] ? Ee[Me] : 0, Be))
      }), (function(ee) {
        return Ne.successors(ee) || []
      })), Object.keys(Be).forEach((ee => {
        var Me;
        let Be = Pe[ee];
        void 0 !== Be && (Ee[ee] = null != (Me = Ee[Be]) ? Me : 0)
      })), Ee
    }

    function gP(ee, Me) {
      let Pe, Be = He(ee),
        fe = Object.assign(function(ee, Me) {
          let Pe = {};
          return Me.length && Me.reduce((function(Me, Be) {
            let fe = 0,
              Ee = 0,
              Ne = Me.length,
              Qe = Be[Be.length - 1];
            return Be.forEach(((Me, Fe) => {
              let ge = function(ee, Me) {
                  if (ee.node(Me).dummy) {
                    let Pe = ee.predecessors(Me);
                    if (Pe) return Pe.find((Me => ee.node(Me).dummy))
                  }
                }(ee, Me),
                Ue = ge ? ee.node(ge).order : Ne;
              (ge || Me === Qe) && (Be.slice(Ee, Fe + 1).forEach((Me => {
                let Be = ee.predecessors(Me);
                Be && Be.forEach((Be => {
                  let Ee = ee.node(Be),
                    Ne = Ee.order;
                  (Ne < fe || Ue < Ne) && (!Ee.dummy || !ee.node(Me).dummy) && NP(Pe, Be, Me)
                }))
              })), Ee = Fe + 1, fe = Ue)
            })), Be
          })), Pe
        }(ee, Be), function(ee, Me) {
          let Pe = {};

          function Be(Me, Be, fe, Ee, Ne) {
            eM(Be, fe).forEach((Be => {
              let fe = Me[Be];
              if (void 0 !== fe && ee.node(fe).dummy) {
                let Me = ee.predecessors(fe);
                Me && Me.forEach((Me => {
                  if (void 0 === Me) return;
                  let Be = ee.node(Me);
                  Be.dummy && (Be.order < Ee || Be.order > Ne) && NP(Pe, Me, fe)
                }))
              }
            }))
          }
          return Me.length && Me.reduce((function(Me, Pe) {
            let fe = -1,
              Ee = -1,
              Ne = 0;
            return Pe.forEach(((Qe, Fe) => {
              if ("border" === ee.node(Qe).dummy) {
                let Me = ee.predecessors(Qe);
                if (Me && Me.length) {
                  let Qe = Me[0];
                  if (void 0 === Qe) return;
                  Ee = ee.node(Qe).order, Be(Pe, Ne, Fe, fe, Ee), Ne = Fe, fe = Ee
                }
              }
              Be(Pe, Ne, Pe.length, Ee, Me.length)
            })), Pe
          })), Pe
        }(ee, Be)),
        Ee = {};
      ["u", "d"].forEach((Ne => {
        Pe = "u" === Ne ? Be : Object.values(Be).reverse(), ["l", "r"].forEach((Be => {
          "r" === Be && (Pe = Pe.map((ee => Object.values(ee).reverse())));
          let Qe = function(ee, Me, Pe, Be, fe) {
              let Ee = {},
                Ne = {},
                Qe = {};
              return Me.forEach((ee => {
                ee.forEach(((ee, Me) => {
                  Ee[ee] = ee, Ne[ee] = ee, Qe[ee] = Me
                }))
              })), Me.forEach((Me => {
                let Fe = -1,
                  ge = -1,
                  Ue = !1,
                  Ke = Me,
                  ke = Me.findIndex((Me => (null == fe ? void 0 : fe.includes(Me)) || UP(Me, ee, fe)));
                ke > 0 && (Ke = [Me[ke], ...Me.slice(0, ke), ...Me.slice(ke + 1)], Ue = !0), Ke.forEach((Me => {
                  var Ke;
                  let ke = Be(Me);
                  if (ke && ke.length) {
                    null != fe && fe.includes(Me) && (ke = ke.filter((Me => UP(Me, ee, fe))));
                    let Be = ke.sort(((ee, Me) => {
                        let Pe = Qe[ee],
                          Be = Qe[Me];
                        return (void 0 !== Pe ? Pe : 0) - (void 0 !== Be ? Be : 0)
                      })),
                      ie = (Be.length - 1) / 2;
                    for (let ee = Math.floor(ie), fe = Math.ceil(ie); ee <= fe; ++ee) {
                      let fe = Be[ee];
                      if (void 0 === fe) continue;
                      let ke = Qe[fe];
                      if (void 0 !== ke && Ne[Me] === Me && Fe < ke && Qe[fe] !== ge && !QP(Pe, Me, fe)) {
                        let ee = Ee[fe];
                        void 0 !== ee && (Ne[fe] = Me, Ne[Me] = Ee[Me] = ee, Fe = ke, Ue && (Fe = -1, ge = null != (Ke = Qe[fe]) ? Ke : -1, Ue = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Ee,
                align: Ne
              }
            }(ee, Pe, fe, (Me => ("u" === Ne ? ee.predecessors(Me) : ee.successors(Me)) || []), Me),
            Fe = FP(ee, Pe, Qe.root, Qe.align, "r" === Be);
          "r" === Be && (Fe = PM(Fe, (ee => -ee))), Ee[Ne + Be] = Fe
        }))
      }));
      let Ne = function(ee, Me) {
        return Object.values(Me).reduce(((Me, Pe) => {
          let Be = Number.NEGATIVE_INFINITY,
            fe = Number.POSITIVE_INFINITY;
          Object.entries(Pe).forEach((Me => {
            let [Pe, Ee] = Me, Ne = function(ee, Me) {
              return ee.node(Me).width
            }(ee, Pe) / 2;
            Be = Math.max(Ee + Ne, Be), fe = Math.min(Ee - Ne, fe)
          }));
          let Ee = Be - fe;
          return Ee < Me[0] && (Me = [Ee, Pe]), Me
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ee, Ee);
      return function(ee, Me) {
          let Pe = Object.values(Me),
            Be = pe(Math.min, Pe),
            fe = pe(Math.max, Pe);
          ["u", "d"].forEach((Pe => {
            ["l", "r"].forEach((Ee => {
              let Ne = Pe + Ee,
                Qe = ee[Ne];
              if (!Qe || Qe === Me) return;
              let Fe = Object.values(Qe),
                ge = Be - pe(Math.min, Fe);
              "l" !== Ee && (ge = fe - pe(Math.max, Fe)), ge && (ee[Ne] = PM(Qe, (ee => ee + ge)))
            }))
          }))
        }(Ee, Ne),
        function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Pe = ee.ul;
          return Pe ? PM(Pe, ((Pe, Be) => {
            var fe, Ee;
            if (Me) {
              let Pe = Me.toLowerCase(),
                fe = ee[Pe];
              if (fe && void 0 !== fe[Be]) return fe[Be]
            }
            let Ne = Object.values(ee).map((ee => {
              let Me = ee[Be];
              return void 0 !== Me ? Me : 0
            })).sort(((ee, Me) => ee - Me));
            return ((null != (fe = Ne[1]) ? fe : 0) + (null != (Ee = Ne[2]) ? Ee : 0)) / 2
          })) : {}
        }(Ee, ee.graph().align)
    }

    function UP(ee, Me, Pe) {
      var Be;
      if (!Pe) return !1;
      let fe = null == (Be = Me.node(ee)) ? void 0 : Be.edgeObj;
      if (!fe || Me.node(ee).edgeLabel.reversed) return !1;
      let Ee = Pe.indexOf(null == fe ? void 0 : fe.v),
        Ne = Pe.indexOf(null == fe ? void 0 : fe.w);
      return -1 !== Ee && -1 !== Ne && Ee === (Ne + 1) % Pe.length || Ee === (Ne - 1) % Pe.length
    }

    function KP(ee, Me) {
      (function(ee) {
        let Me = He(ee),
          Pe = ee.graph(),
          Be = Pe.ranksep,
          fe = Pe.rankalign,
          Ee = 0;
        Me.forEach((Me => {
          let Pe = Me.reduce(((Me, Pe) => {
            var Be;
            let fe = null != (Be = ee.node(Pe).height) ? Be : 0;
            return Me > fe ? Me : fe
          }), 0);
          Me.forEach((Me => {
            let Be = ee.node(Me);
            Be.y = "top" === fe ? Ee + Be.height / 2 : "bottom" === fe ? Ee + Pe - Be.height / 2 : Ee + Pe / 2
          })), Ee += Pe + Be
        }))
      })(ee = Te(ee)), Object.entries(gP(ee, Me)).forEach((Me => {
        let [Pe, Be] = Me;
        return ee.node(Pe).x = Be
      }))
    }
    var kP = new WeakMap;

    function iP(ee) {
      return mP(ee, se, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ee
    }

    function dP(ee, Me, Pe) {
      let Be = Me;
      for (; void 0 !== Be;) {
        let Me = ee.parent(Be);
        if (Me === Pe) return Be;
        Be = Me
      }
    }

    function mP(ee, Me, Pe) {
      var Be;
      let fe = ee.nodes().filter((Me => ee.children(Me).length)),
        Ee = {};
      fe.forEach((Be => {
        let fe = ee.node(Be);
        if (fe && fe.rankdir) {
          let Ne = new We({
            multigraph: !0,
            compound: !0
          });
          Ne.setGraph({
            rankdir: fe.rankdir
          });
          let Qe = ee.children(Be);
          Qe.forEach((Me => {
            let Pe = {
              ...ee.node(Me)
            };
            Ne.setNode(Me, Pe);
            let fe = ee.parent(Me);
            fe && fe !== Be && Qe.includes(fe) && Ne.setParent(Me, fe)
          }));
          let Fe = new Set;
          ee.edges().forEach((Me => {
            let Pe = dP(ee, Me.v, Be),
              fe = dP(ee, Me.w, Be);
            if (Pe && fe && Pe !== fe) {
              let Be = `${Pe}\0${fe}`;
              Fe.has(Be) || (Fe.add(Be), Ne.setEdge(Pe, fe, {
                ...ee.edge(Me)
              }))
            }
          })), mP(Ne, Me, Pe);
          let ge = nP(Ne);
          OP(ge, Me, Pe, null), RP(Ne, ge);
          let Ue = 1 / 0,
            Ke = 1 / 0,
            ke = -1 / 0,
            ie = -1 / 0;
          Ne.nodes().forEach((ee => {
            if (ee === Be) return;
            let Me = Ne.node(ee);
            Me && "number" == typeof Me.x && "number" == typeof Me.y && "number" == typeof Me.width && "number" == typeof Me.height && (Ue = Math.min(Ue, Me.x - Me.width / 2), ke = Math.max(ke, Me.x + Me.width / 2), Ke = Math.min(Ke, Me.y - Me.height / 2), ie = Math.max(ie, Me.y + Me.height / 2))
          })), (!isFinite(Ue) || !isFinite(Ke) || !isFinite(ke) || !isFinite(ie)) && (Ue = Ke = 0, ke = ie = 0);
          let de = ke - Ue,
            me = ie - Ke;
          Ee[Be] = {
            minX: Ue,
            SM: Ke,
            maxX: ke,
            rM: ie,
            width: de,
            height: me,
            offsetX: Ue,
            offsetY: Ke
          }, fe._dagreClusterSubgraph = Ne
        }
      }));
      let Ne = [],
        Qe = new Map;
      fe.forEach((Me => {
        let Pe = ee.node(Me);
        Pe && Pe.rankdir && Ee[Me] && Qe.set(Me, (ee.children(Me) || []).filter((ee => ee !== Me)))
      }));
      let Fe = new Set([...Qe.values()].flat()),
        ge = new Map;
      Qe.forEach(((Me, Pe) => {
        Fe.has(Pe) || ge.set(Pe, (Me => {
          let Pe = [],
            Be = (ee.children(Me) || []).filter((ee => ee !== Me));
          for (; Be.length > 0;) {
            let Me = Be.shift();
            Pe.push(Me), (ee.children(Me) || []).filter((ee => ee !== Me)).forEach((ee => Be.push(ee)))
          }
          return Pe
        })(Pe))
      }));
      let Ue = new Set([...ge.values()].flat()),
        Ke = ee => {
          for (let [Me, Pe] of ge)
            if (Pe.includes(ee)) return Me;
          return ee
        },
        ke = [];
      ee.edges().forEach((Me => {
        (Ue.has(Me.v) || Ue.has(Me.w)) && ke.push({
          edge: Me,
          label: ee.edge(Me)
        })
      }));
      let ie = new Map;
      Ue.forEach((Me => {
        let Pe = ee.parent(Me);
        ie.set(Me, "string" == typeof Pe ? Pe : void 0)
      })), ge.forEach(((Me, Pe) => {
        let Be = ee.node(Pe),
          fe = [];
        Me.forEach((Me => {
          let Pe = ee.node(Me);
          Pe && (fe.push({
            id: Me,
            node: Pe,
            parent: ie.get(Me)
          }), ee.removeNode(Me))
        }));
        let Qe = ke.filter((ee => {
            let {
              edge: Pe
            } = ee;
            return Me.includes(Pe.v) || Me.includes(Pe.w)
          })),
          Fe = Ee[Pe];
        Be && (Ne.push({
          clusterId: Pe,
          subgraph: Be._dagreClusterSubgraph,
          bounds: Fe,
          children: Me,
          removedNodes: fe,
          removedEdges: Qe
        }), Be.width = Fe.width, Be.height = Fe.height)
      }));
      let de = new Set;
      ke.forEach((Me => {
        let {
          edge: Pe,
          label: Be
        } = Me, fe = Ke(Pe.v), Ee = Ke(Pe.w);
        if (fe !== Ee && ee.hasNode(fe) && ee.hasNode(Ee)) {
          let Me = `${fe}\0${Ee}`;
          de.has(Me) || (de.add(Me), ee.setEdge(fe, Ee, {
            ...Be,
            width: 0,
            height: 0
          }))
        }
      }));
      let me = nP(ee),
        Oe = OP(me, Me, Pe, null != (Be = kP.get(ee)) ? Be : null);
      kP.set(ee, Oe), RP(ee, me), de.forEach((Me => {
        let Pe = Me.indexOf("\0"),
          Be = Me.slice(0, Pe),
          fe = Me.slice(Pe + 1);
        ee.hasEdge(Be, fe) && ee.removeEdge(Be, fe)
      })), Ne.forEach((Me => {
        let {
          clusterId: Pe,
          subgraph: Be,
          bounds: fe,
          removedNodes: Ee,
          removedEdges: Ne
        } = Me;
        var Qe, Fe;
        let ge = ee.node(Pe),
          Ue = null != (Qe = null == ge ? void 0 : ge.x) ? Qe : 0,
          Ke = null != (Fe = null == ge ? void 0 : ge.y) ? Fe : 0,
          ke = (fe.minX + fe.maxX) / 2,
          ie = (fe.SM + fe.rM) / 2;
        Ee.forEach((Me => {
          let {
            id: Pe,
            node: Be,
            parent: fe
          } = Me;
          ee.setNode(Pe, Be), void 0 !== fe && ee.setParent(Pe, fe)
        })), Ne.forEach((Me => {
          let {
            edge: Pe,
            label: Be
          } = Me;
          ee.setEdge(Pe, Be)
        })), Be.nodes().forEach((Me => {
          if (Me === Pe) return;
          let fe = Be.node(Me),
            Ee = ee.node(Me);
          Ee && fe && "number" == typeof fe.x && "number" == typeof fe.y && (Ee.x = Ue + (fe.x - ke), Ee.y = Ke + (fe.y - ie))
        })), delete ge._dagreClusterSubgraph
      })), fe.forEach((Me => {
        var Pe, Be;
        let fe = ee.node(Me),
          Ne = Ee[Me];
        if (fe && fe.rankdir && fe._dagreClusterSubgraph && Ne) {
          let Ee = fe._dagreClusterSubgraph,
            Qe = null != (Pe = fe.x) ? Pe : 0,
            Fe = null != (Be = fe.y) ? Be : 0,
            ge = (Ne.minX + Ne.maxX) / 2,
            Ue = (Ne.SM + Ne.rM) / 2;
          Ee.nodes().forEach((Pe => {
            if (Pe === Me) return;
            let Be = Ee.node(Pe),
              fe = ee.node(Pe);
            if (fe && Be && "number" == typeof Be.x && "number" == typeof Be.y) {
              let ee = Be.x - ge,
                Me = Be.y - Ue;
              fe.x = Qe + ee, fe.y = Fe + Me
            }
          })), delete fe._dagreClusterSubgraph
        }
      }))
    }

    function OP(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var fe, Ee;
      let Ne = !1 !== (null == Pe ? void 0 : Pe.useDynamic),
        Qe = Ne && null != (fe = null == Be ? void 0 : Be.graph) ? fe : null,
        Fe = Ne && null != (Ee = null == Be ? void 0 : Be.rawNodes) ? Ee : null;
      Me("    makeSpaceForEdgeLabels", (() => function(ee) {
        let Me = ee.graph();
        Me.ranksep /= 2, ee.edges().forEach((Pe => {
          var Be;
          let fe = ee.edge(Pe);
          fe.minlen *= 2, "c" !== (null != (Be = fe.labelpos) ? Be : "r").toLowerCase() && ("TB" === Me.rankdir || "BT" === Me.rankdir ? fe.width += fe.labeloffset : fe.height += fe.labeloffset)
        }))
      }(ee))), Me("    removeSelfEdges", (() => function(ee) {
        ee.edges().forEach((Me => {
          if (Me.v === Me.w) {
            let Pe = ee.node(Me.v);
            Pe.selfEdges || (Pe.selfEdges = []), Pe.selfEdges.push({
              e: Me,
              label: ee.edge(Me)
            }), ee.removeEdge(Me)
          }
        }))
      }(ee))), Me("    acyclic", (() => iM(ee, Qe))), Me("    nestingGraph.run", (() => LM(ee))), Me("    rank", (() => lM(Te(ee)))), Me("    injectEdgeLabelProxies", (() => function(ee) {
        ee.edges().forEach((Me => {
          let Pe = ee.edge(Me);
          if (Pe.width && Pe.height) {
            let Pe = ee.node(Me.v),
              Be = {
                rank: (ee.node(Me.w).rank - Pe.rank) / 2 + Pe.rank,
                e: Me
              };
            Ye(ee, "edge-proxy", Be, "_ep")
          }
        }))
      }(ee))), Me("    removeEmptyRanks", (() => function(ee) {
        let Me = ee.nodes().map((Me => ee.node(Me).rank)).filter((ee => void 0 !== ee)),
          Pe = pe(Math.min, Me),
          Be = [];
        ee.nodes().forEach((Me => {
          let fe = ee.node(Me).rank - Pe;
          Be[fe] || (Be[fe] = []), Be[fe].push(Me)
        }));
        let fe = 0,
          Ee = ee.graph().nodeRankFactor;
        Array.from(Be).forEach(((Me, Pe) => {
          void 0 === Me && Pe % Ee !== 0 ? --fe : void 0 !== Me && fe && Me.forEach((Me => ee.node(Me).rank += fe))
        }))
      }(ee))), Me("    nestingGraph.cleanup", (() => function(ee) {
        let Me = ee.graph();
        ee.removeNode(Me.nestingRoot), delete Me.nestingRoot, ee.edges().forEach((Me => {
          ee.edge(Me).nestingEdge && ee.removeEdge(Me)
        }))
      }(ee))), Me("    normalizeRanks", (() => function(ee) {
        let Me = ee.nodes().map((Me => {
            let Pe = ee.node(Me).rank;
            return void 0 === Pe ? Number.MAX_VALUE : Pe
          })),
          Pe = pe(Math.min, Me);
        ee.nodes().forEach((Me => {
          let Be = ee.node(Me);
          Object.hasOwn(Be, "rank") && (Be.rank -= Pe)
        }))
      }(ee))), Me("    assignRankMinMax", (() => function(ee) {
        let Me = 0;
        ee.nodes().forEach((Pe => {
          let Be = ee.node(Pe);
          Be.borderTop && (Be.minRank = ee.node(Be.borderTop).rank, Be.maxRank = ee.node(Be.borderBottom).rank, Me = Math.max(Me, Be.maxRank))
        })), ee.graph().maxRank = Me
      }(ee))), Me("    removeEdgeLabelProxies", (() => function(ee) {
        ee.nodes().forEach((Me => {
          let Pe = ee.node(Me);
          if ("edge-proxy" === Pe.dummy) {
            let Be = Pe;
            ee.edge(Be.e).labelRank = Pe.rank, ee.removeNode(Me)
          }
        }))
      }(ee))), Me("    normalize.run", (() => dM(ee))), Me("    parentDummyChains", (() => yM(ee))), Me("    addBorderSegments", (() => WM(ee))), Me("    order", (() => PP(ee, Pe, Fe))), Me("    insertSelfEdges", (() => function(ee) {
        He(ee).forEach((Me => {
          let Pe = 0;
          Me.forEach(((Me, Be) => {
            let fe = ee.node(Me);
            "number" != typeof fe.rank && (fe.rank = 0), fe.order = Be + Pe, (fe.selfEdges || []).forEach((Me => {
              Ye(ee, "selfedge", {
                width: Me.label.width,
                height: Me.label.height,
                rank: fe.rank,
                order: Be + ++Pe,
                e: Me.e,
                edgeLabel: Me.label
              }, "_se"), (!Array.isArray(Me.label.points) || 7 !== Me.label.points.length) && (Me.label.points = [{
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
            })), delete fe.selfEdges
          }))
        }))
      }(ee))), Me("    adjustCoordinateSystem", (() => function(ee) {
        var Me;
        let Pe = null == (Me = ee.graph().rankdir) ? void 0 : Me.toLowerCase();
        ("lr" === Pe || "rl" === Pe) && xM(ee)
      }(ee))), Me("    position", (() => KP(ee, Pe.corePath))), Me("    positionSelfEdges", (() => function(ee) {
        ee.nodes().forEach((Me => {
          let Pe = ee.node(Me),
            Be = ee => "number" == typeof ee && isFinite(ee);
          if ("selfedge" === Pe.dummy) {
            let fe = Pe,
              Ee = ee.node(fe.e.v),
              Ne = Be(null == Ee ? void 0 : Ee.x) ? Ee.x : 0,
              Qe = Be(null == Ee ? void 0 : Ee.y) ? Ee.y : 0,
              Fe = Be(null == Ee ? void 0 : Ee.width) ? Ee.width : 0,
              ge = Be(null == Ee ? void 0 : Ee.height) ? Ee.height : 0,
              Ue = Be(Pe.x) ? Pe.x : Ne,
              Ke = Be(Pe.y) ? Pe.y : Qe,
              ke = Fe / 2,
              ie = ge / 2;
            fe.edgeLabel.points = [{
              x: Ue + ke,
              y: Ke - ie
            }, {
              x: Ue + ke,
              y: Ke - ie
            }, {
              x: Ue,
              y: Ke
            }, {
              x: Ue - ke,
              y: Ke + ie
            }, {
              x: Ue - ke,
              y: Ke + ie
            }, {
              x: Ue,
              y: Ke
            }, {
              x: Ue,
              y: Ke
            }], fe.edgeLabel.x = Ue, fe.edgeLabel.y = Ke, ee.setEdge(fe.e, fe.edgeLabel), ee.removeNode(Me)
          } else Pe && Array.isArray(Pe.selfEdges) && Pe.selfEdges.forEach((ee => {
            if (!Array.isArray(ee.label.points) || 7 !== ee.label.points.length) {
              let Me = Be(Pe.x) ? Pe.x : 0,
                fe = Be(Pe.y) ? Pe.y : 0,
                Ee = (Be(Pe.width) ? Pe.width : 0) / 2,
                Ne = (Be(Pe.height) ? Pe.height : 0) / 2;
              ee.label.points = [{
                x: Me + Ee,
                y: fe - Ne
              }, {
                x: Me + Ee,
                y: fe - Ne
              }, {
                x: Me,
                y: fe
              }, {
                x: Me - Ee,
                y: fe + Ne
              }, {
                x: Me - Ee,
                y: fe + Ne
              }, {
                x: Me,
                y: fe
              }, {
                x: Me,
                y: fe
              }]
            }
          }))
        }))
      }(ee)));
      let ge = JSON.parse(JSON.stringify(ee._nodes));
      return Me("    removeBorderNodes", (() => function(ee) {
        ee.nodes().forEach((Me => {
          if (ee.children(Me).length) {
            let Pe = ee.node(Me),
              Be = ee.node(Pe.borderTop),
              fe = ee.node(Pe.borderBottom),
              Ee = ee.node(Pe.borderLeft[Pe.borderLeft.length - 1]),
              Ne = ee.node(Pe.borderRight[Pe.borderRight.length - 1]);
            Pe.width = Math.abs(Ne.x - Ee.x), Pe.height = Math.abs(fe.y - Be.y), Pe.x = Ee.x + Pe.width / 2, Pe.y = Be.y + Pe.height / 2
          }
        })), ee.nodes().forEach((Me => {
          "border" === ee.node(Me).dummy && ee.removeNode(Me)
        }))
      }(ee))), Me("    normalize.undo", (() => function(ee) {
        ee.graph().dummyChains.forEach((Me => {
          let Pe, Be = ee.node(Me),
            fe = Be.edgeLabel;
          for (ee.setEdge(Be.edgeObj, fe); Be.dummy;) Pe = ee.successors(Me)[0], ee.removeNode(Me), fe.points.push({
            x: Be.x,
            y: Be.y
          }), "edge-label" === Be.dummy && (fe.x = Be.x, fe.y = Be.y, fe.width = Be.width, fe.height = Be.height), Me = Pe, Be = ee.node(Me)
        }))
      }(ee))), Me("    fixupEdgeLabelCoords", (() => function(ee) {
        ee.edges().forEach((Me => {
          let Pe = ee.edge(Me);
          if (Object.hasOwn(Pe, "x")) switch (("l" === Pe.labelpos || "r" === Pe.labelpos) && (Pe.width -= Pe.labeloffset), Pe.labelpos) {
            case "l":
              Pe.x -= Pe.width / 2 + Pe.labeloffset;
              break;
            case "r":
              Pe.x += Pe.width / 2 + Pe.labeloffset
          }
        }))
      }(ee))), Me("    undoCoordinateSystem", (() => TM(ee))), Me("    translateGraph", (() => function(ee) {
        let Me = Number.POSITIVE_INFINITY,
          Pe = 0,
          Be = Number.POSITIVE_INFINITY,
          fe = 0,
          Ee = ee.graph(),
          Ne = Ee.marginx || 0,
          Qe = Ee.marginy || 0;

        function Fe(ee) {
          let Ee = ee.x,
            Ne = ee.y,
            Qe = ee.width,
            Fe = ee.height;
          Me = Math.min(Me, Ee - Qe / 2), Pe = Math.max(Pe, Ee + Qe / 2), Be = Math.min(Be, Ne - Fe / 2), fe = Math.max(fe, Ne + Fe / 2)
        }
        ee.nodes().forEach((Me => Fe(ee.node(Me)))), ee.edges().forEach((Me => {
          let Pe = ee.edge(Me);
          Object.hasOwn(Pe, "x") && Fe(Pe)
        })), Me -= Ne, Be -= Qe, ee.nodes().forEach((Pe => {
          let fe = ee.node(Pe);
          fe.x -= Me, fe.y -= Be
        })), ee.edges().forEach((Pe => {
          let fe = ee.edge(Pe);
          fe.points.forEach((ee => {
            ee.x -= Me, ee.y -= Be
          })), Object.hasOwn(fe, "x") && (fe.x -= Me), Object.hasOwn(fe, "y") && (fe.y -= Be)
        })), Ee.width = Pe - Me + Ne, Ee.height = fe - Be + Qe
      }(ee))), Me("    assignNodeIntersects", (() => function(ee) {
        ee.edges().forEach((Me => {
          if (Me.v === Me.w) return;
          let Pe, Be, fe = ee.edge(Me),
            Ee = ee.node(Me.v),
            Ne = ee.node(Me.w);
          fe.points ? (Pe = fe.points[0], Be = fe.points[fe.points.length - 1]) : (fe.points = [], Pe = Ne, Be = Ee), fe.points.unshift(xe(Ee, Pe)), fe.points.push(xe(Ne, Be))
        }))
      }(ee))), Me("    reversePoints", (() => function(ee) {
        ee.edges().forEach((Me => {
          let Pe = ee.edge(Me);
          Pe.reversed && Pe.points.reverse()
        }))
      }(ee))), Me("    acyclic.undo", (() => function(ee) {
        ee.edges().forEach((Me => {
          let Pe = ee.edge(Me);
          if (Pe.reversed) {
            ee.removeEdge(Me);
            let Be = Pe.forwardName;
            delete Pe.reversed, delete Pe.forwardName, ee.setEdge(Me.w, Me.v, Pe, Be)
          }
        }))
      }(ee))), {
        graph: ee,
        rawNodes: ge
      }
    }

    function RP(ee, Me) {
      ee.nodes().forEach((Pe => {
        let Be = ee.node(Pe),
          fe = Me.node(Pe);
        Be && (Be.x = fe.x, Be.y = fe.y, Be.order = fe.order, Be.rank = fe.rank, Me.children(Pe).length && (Be.width = fe.width, Be.height = fe.height))
      })), ee.edges().forEach((Pe => {
        let Be = ee.edge(Pe),
          fe = Me.edge(Pe);
        Be.points = fe.points, Object.hasOwn(fe, "x") && (Be.x = fe.x, Be.y = fe.y)
      })), ee.graph().width = Me.graph().width, ee.graph().height = Me.graph().height
    }
    var uP = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      ZP = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      SP = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      rP = ["width", "height", "rank"],
      IP = {
        width: 0,
        height: 0
      },
      DP = ["minlen", "weight", "width", "height", "labeloffset"],
      bP = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      vP = ["labelpos"];

    function nP(ee) {
      let Me = new We({
          multigraph: !0,
          compound: !0
        }),
        Pe = aP(ee.graph());
      return Me.setGraph(Object.assign({}, ZP, AP(Pe, uP), MM(Pe, SP))), ee.nodes().forEach((Pe => {
        let Be = AP(aP(ee.node(Pe)), rP);
        Object.keys(IP).forEach((ee => {
          void 0 === Be[ee] && (Be[ee] = IP[ee])
        })), Me.setNode(Pe, Be);
        let fe = ee.parent(Pe);
        void 0 !== fe && Me.setParent(Pe, fe)
      })), ee.edges().forEach((Pe => {
        let Be = aP(ee.edge(Pe));
        Me.setEdge(Pe, Object.assign({}, bP, AP(Be, DP), MM(Be, vP)))
      })), Me
    }

    function AP(ee, Me) {
      return PM(MM(ee, Me), Number)
    }

    function aP(ee) {
      let Me = {};
      return ee && Object.entries(ee).forEach((ee => {
        let [Pe, Be] = ee;
        "string" == typeof Pe && (Pe = Pe.toLowerCase()), Me[Pe] = Be
      })), Me
    }

    function oP(ee) {
      let Me = He(ee),
        Pe = new We({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ee.nodes().forEach((Me => {
        Pe.setNode(Me, {
          label: Me
        }), Pe.setParent(Me, "layer" + ee.node(Me).rank)
      })), ee.edges().forEach((ee => Pe.setEdge(ee.v, ee.w, {}, ee.name))), Me.forEach(((ee, Me) => {
        let Be = "layer" + Me;
        Pe.setNode(Be, {
          rank: "same"
        }), ee.reduce(((ee, Me) => (Pe.setEdge(ee, Me, {
          style: "invis"
        }), Me)))
      })), Pe
    }
    var wP = {
        time: je,
        notime: se
      },
      JP = {
        graphlib: Ee,
        version: EM,
        layout: iP,
        debug: oP,
        util: {
          time: je,
          notime: se
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);