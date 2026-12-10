/*! For license information please see u5xdw.151.b16602af.chunk.js.LICENSE.txt */
export const id = 151;
export const ids = [151];
export const modules = {
  8640: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Graph: () => vr,
      debug: () => ko,
      default: () => co,
      graphlib: () => Vr,
      layout: () => Bo,
      util: () => ho,
      version: () => VW
    });
    var mr = Object.defineProperty,
      xr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? mr(rr, Wr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: or
      }) : rr[Wr] = or)(rr, "symbol" != typeof Wr ? Wr + "" : Wr, or),
      Vr = {};
    ((rr, Wr) => {
      for (var or in Wr) mr(rr, or, {
        get: Wr[or],
        enumerable: !0
      })
    })(Vr, {
      Graph: () => vr,
      alg: () => zr
    });
    var Zr = Object.defineProperty,
      dr = (rr, Wr) => {
        for (var or in Wr) Zr(rr, or, {
          get: Wr[or],
          enumerable: !0
        })
      },
      Rr = class {
        constructor(rr) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, rr && (this._isDirected = !("directed" in rr) || rr.directed, this._isMultigraph = "multigraph" in rr && rr.multigraph, this._isCompound = "compound" in rr && rr.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(rr) {
          return this._label = rr, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(rr) {
          return this._defaultNodeLabelFn = "function" != typeof rr ? () => rr : rr, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((rr => 0 === Object.keys(this._in[rr]).length))
        }
        sinks() {
          return this.nodes().filter((rr => 0 === Object.keys(this._out[rr]).length))
        }
        setNodes(rr, Wr) {
          return rr.forEach((rr => {
            void 0 !== Wr ? this.setNode(rr, Wr) : this.setNode(rr)
          })), this
        }
        setNode(rr, Wr) {
          return rr in this._nodes ? (arguments.length > 1 && (this._nodes[rr] = Wr), this) : (this._nodes[rr] = arguments.length > 1 ? Wr : this._defaultNodeLabelFn(rr), this._isCompound && (this._parent[rr] = "\0", this._children[rr] = {}, this._children["\0"][rr] = !0), this._in[rr] = {}, this._preds[rr] = {}, this._out[rr] = {}, this._sucs[rr] = {}, ++this._nodeCount, this)
        }
        node(rr) {
          return this._nodes[rr]
        }
        hasNode(rr) {
          return rr in this._nodes
        }
        removeNode(rr) {
          if (rr in this._nodes) {
            let Wr = rr => this.removeEdge(this._edgeObjs[rr]);
            delete this._nodes[rr], this._isCompound && (this._removeFromParentsChildList(rr), delete this._parent[rr], this.children(rr).forEach((rr => {
              this.setParent(rr)
            })), delete this._children[rr]), Object.keys(this._in[rr]).forEach(Wr), delete this._in[rr], delete this._preds[rr], Object.keys(this._out[rr]).forEach(Wr), delete this._out[rr], delete this._sucs[rr], --this._nodeCount
          }
          return this
        }
        setParent(rr, Wr) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Wr) Wr = "\0";
          else {
            for (let or = Wr += ""; void 0 !== or; or = this.parent(or))
              if (or === rr) throw new Error("Setting " + Wr + " as parent of " + rr + " would create a cycle");
            this.setNode(Wr)
          }
          return this.setNode(rr), this._removeFromParentsChildList(rr), this._parent[rr] = Wr, this._children[Wr][rr] = !0, this
        }
        parent(rr) {
          if (this._isCompound) {
            let Wr = this._parent[rr];
            if ("\0" !== Wr) return Wr
          }
        }
        children() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Wr = this._children[rr];
            if (Wr) return Object.keys(Wr)
          } else {
            if ("\0" === rr) return this.nodes();
            if (this.hasNode(rr)) return []
          }
          return []
        }
        predecessors(rr) {
          let Wr = this._preds[rr];
          if (Wr) return Object.keys(Wr)
        }
        successors(rr) {
          let Wr = this._sucs[rr];
          if (Wr) return Object.keys(Wr)
        }
        neighbors(rr) {
          let Wr = this.predecessors(rr);
          if (Wr) {
            let or = new Set(Wr),
              mr = this.successors(rr);
            if (mr)
              for (let rr of mr) or.add(rr);
            return Array.from(or.values())
          }
        }
        isLeaf(rr) {
          var Wr;
          let or;
          return or = this.isDirected() ? this.successors(rr) : this.neighbors(rr), 0 === (null != (Wr = null == or ? void 0 : or.length) ? Wr : 0)
        }
        filterNodes(rr) {
          let Wr = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Wr.setGraph(this.graph()), Object.entries(this._nodes).forEach((or => {
            let [mr, xr] = or;
            rr(mr) && Wr.setNode(mr, xr)
          })), Object.values(this._edgeObjs).forEach((rr => {
            Wr.hasNode(rr.v) && Wr.hasNode(rr.w) && Wr.setEdge(rr, this.edge(rr))
          }));
          let or = {},
            mr = rr => {
              let xr = this.parent(rr);
              return !xr || Wr.hasNode(xr) ? (or[rr] = xr, xr) : xr in or ? or[xr] : mr(xr)
            };
          return this._isCompound && Wr.nodes().forEach((rr => Wr.setParent(rr, mr(rr)))), Wr
        }
        setDefaultEdgeLabel(rr) {
          return this._defaultEdgeLabelFn = "function" != typeof rr ? () => rr : rr, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(rr, Wr) {
          return rr.reduce(((rr, or) => (void 0 !== Wr ? this.setEdge(rr, or, Wr) : this.setEdge(rr, or), or))), this
        }
        setEdge(rr, Wr, or, mr) {
          let xr, Vr, Zr, dr, Rr = !1;
          "object" == typeof rr && null !== rr && "v" in rr ? (xr = rr.v, Vr = rr.w, Zr = rr.name, 2 === arguments.length && (dr = Wr, Rr = !0)) : (xr = rr, Vr = Wr, Zr = mr, arguments.length > 2 && (dr = or, Rr = !0)), xr = "" + xr, Vr = "" + Vr, void 0 !== Zr && (Zr = "" + Zr);
          let Xr = nr(this._isDirected, xr, Vr, Zr);
          if (Xr in this._edgeLabels) return Rr && (this._edgeLabels[Xr] = dr), this;
          if (void 0 !== Zr && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(xr), this.setNode(Vr), this._edgeLabels[Xr] = Rr ? dr : this._defaultEdgeLabelFn(xr, Vr, Zr);
          let Sr = function(rr, Wr, or, mr) {
            let xr = "" + Wr,
              Vr = "" + or;
            if (!rr && xr > Vr) {
              let rr = xr;
              xr = Vr, Vr = rr
            }
            let Zr = {
              v: xr,
              w: Vr
            };
            return mr && (Zr.name = mr), Zr
          }(this._isDirected, xr, Vr, Zr);
          return xr = Sr.v, Vr = Sr.w, Object.freeze(Sr), this._edgeObjs[Xr] = Sr, gr(this._preds[Vr], xr), gr(this._sucs[xr], Vr), this._in[Vr][Xr] = Sr, this._out[xr][Xr] = Sr, this._edgeCount++, this
        }
        edge(rr, Wr, or) {
          let mr = 1 === arguments.length ? Sr(this._isDirected, rr) : nr(this._isDirected, rr, Wr, or);
          return this._edgeLabels[mr]
        }
        edgeAsObj(rr, Wr, or) {
          let mr = 1 === arguments.length ? this.edge(rr) : this.edge(rr, Wr, or);
          return "object" != typeof mr || null === mr ? {
            label: mr
          } : mr
        }
        hasEdge(rr, Wr, or) {
          return (1 === arguments.length ? Sr(this._isDirected, rr) : nr(this._isDirected, rr, Wr, or)) in this._edgeLabels
        }
        removeEdge(rr, Wr, or) {
          let mr = 1 === arguments.length ? Sr(this._isDirected, rr) : nr(this._isDirected, rr, Wr, or),
            xr = this._edgeObjs[mr];
          if (xr) {
            let rr = xr.v,
              Wr = xr.w;
            delete this._edgeLabels[mr], delete this._edgeObjs[mr], Xr(this._preds[Wr], rr), Xr(this._sucs[rr], Wr), delete this._in[Wr][mr], delete this._out[rr][mr], this._edgeCount--
          }
          return this
        }
        inEdges(rr, Wr) {
          return this.isDirected() ? this.filterEdges(this._in[rr], rr, Wr) : this.nodeEdges(rr, Wr)
        }
        outEdges(rr, Wr) {
          return this.isDirected() ? this.filterEdges(this._out[rr], rr, Wr) : this.nodeEdges(rr, Wr)
        }
        nodeEdges(rr, Wr) {
          if (rr in this._nodes) return this.filterEdges({
            ...this._in[rr],
            ...this._out[rr]
          }, rr, Wr)
        }
        _removeFromParentsChildList(rr) {
          delete this._children[this._parent[rr]][rr]
        }
        filterEdges(rr, Wr, or) {
          if (!rr) return;
          let mr = Object.values(rr);
          return or ? mr.filter((rr => rr.v === Wr && rr.w === or || rr.v === or && rr.w === Wr)) : mr
        }
      };

    function gr(rr, Wr) {
      rr[Wr] ? rr[Wr]++ : rr[Wr] = 1
    }

    function Xr(rr, Wr) {
      void 0 !== rr[Wr] && !--rr[Wr] && delete rr[Wr]
    }

    function nr(rr, Wr, or, mr) {
      let xr = "" + Wr,
        Vr = "" + or;
      if (!rr && xr > Vr) {
        let rr = xr;
        xr = Vr, Vr = rr
      }
      return xr + "\x01" + Vr + "\x01" + (void 0 === mr ? "\0" : mr)
    }

    function Sr(rr, Wr) {
      return nr(rr, Wr.v, Wr.w, Wr.name)
    }

    function Er(rr) {
      let Wr = {
          options: {
            directed: rr.isDirected(),
            multigraph: rr.isMultigraph(),
            compound: rr.isCompound()
          },
          nodes: Br(rr),
          edges: Nr(rr)
        },
        or = rr.graph();
      return void 0 !== or && (Wr.value = structuredClone(or)), Wr
    }

    function Br(rr) {
      return rr.nodes().map((Wr => {
        let or = rr.node(Wr),
          mr = rr.parent(Wr),
          xr = {
            v: Wr
          };
        return void 0 !== or && (xr.value = or), void 0 !== mr && (xr.parent = mr), xr
      }))
    }

    function Nr(rr) {
      return rr.edges().map((Wr => {
        let or = rr.edge(Wr),
          mr = {
            v: Wr.v,
            w: Wr.w
          };
        return void 0 !== Wr.name && (mr.name = Wr.name), void 0 !== or && (mr.value = or), mr
      }))
    }

    function Ur(rr) {
      let Wr = new Rr(rr.options);
      return void 0 !== rr.value && Wr.setGraph(rr.value), rr.nodes.forEach((rr => {
        Wr.setNode(rr.v, rr.value), rr.parent && Wr.setParent(rr.v, rr.parent)
      })), rr.edges.forEach((rr => {
        Wr.setEdge({
          v: rr.v,
          w: rr.w,
          name: rr.name
        }, rr.value)
      })), Wr
    }
    dr({}, {
      read: () => Ur,
      write: () => Er
    });
    var zr = {};
    dr(zr, {
      CycleException: () => wr,
      bellmanFord: () => pr,
      components: () => Kr,
      dijkstra: () => Qr,
      dijkstraAll: () => Fr,
      findCycles: () => Cr,
      floydWarshall: () => fr,
      isAcyclic: () => kr,
      postorder: () => Gr,
      preorder: () => tr,
      prim: () => er,
      shortestPaths: () => Ir,
      tarjan: () => ar,
      topsort: () => Or
    });
    var Dr = () => 1;

    function pr(rr, Wr, or, mr) {
      return function(rr, Wr, or, mr) {
        let xr, Vr = {},
          Zr = 0,
          dr = rr.nodes(),
          Rr = function(rr) {
            let Wr = Vr[rr.v],
              mr = Vr[rr.w];
            if (!Wr || !mr) return;
            let Zr = or(rr);
            Wr.QS + Zr < mr.QS && (Vr[rr.w] = {
              QS: Wr.QS + Zr,
              predecessor: rr.v
            }, xr = !0)
          },
          gr = function() {
            dr.forEach((function(rr) {
              mr(rr).forEach((function(Wr) {
                let or = Wr.v === rr ? Wr.v : Wr.w,
                  mr = or === Wr.v ? Wr.w : Wr.v;
                Rr({
                  v: or,
                  w: mr
                })
              }))
            }))
          };
        dr.forEach((function(rr) {
          let or = rr === Wr ? 0 : Number.POSITIVE_INFINITY;
          Vr[rr] = {
            QS: or,
            predecessor: ""
          }
        }));
        let Xr = dr.length;
        for (let nr = 1; nr < Xr && (xr = !1, Zr++, gr(), xr); nr++);
        if (Zr === Xr - 1 && (xr = !1, gr(), xr)) throw new Error("The graph contains a negative weight cycle");
        return Vr
      }(rr, String(Wr), or || Dr, mr || function(Wr) {
        var or;
        return null != (or = rr.outEdges(Wr)) ? or : []
      })
    }

    function Kr(rr) {
      let Wr, or = {},
        mr = [];

      function xr(mr) {
        var Vr, Zr;
        mr in or || (or[mr] = !0, Wr.push(mr), null == (Vr = rr.successors(mr)) || Vr.forEach(xr), null == (Zr = rr.predecessors(mr)) || Zr.forEach(xr))
      }
      return rr.nodes().forEach((function(rr) {
        Wr = [], xr(rr), Wr.length && mr.push(Wr)
      })), mr
    }
    var Lr = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((rr => rr.key))
        }
        has(rr) {
          return rr in this._keyIndices
        }
        priority(rr) {
          let Wr = this._keyIndices[rr];
          if (void 0 !== Wr) return this._arr[Wr].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(rr, Wr) {
          let or = this._keyIndices,
            mr = String(rr);
          if (!(mr in or)) {
            let rr = this._arr,
              xr = rr.length;
            return or[mr] = xr, rr.push({
              key: mr,
              priority: Wr
            }), this._decrease(xr), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let rr = this._arr.pop();
          return delete this._keyIndices[rr.key], this._heapify(0), rr.key
        }
        decrease(rr, Wr) {
          let or = this._keyIndices[rr];
          if (void 0 === or) throw new Error(`Key not found: ${rr}`);
          let mr = this._arr[or].priority;
          if (Wr > mr) throw new Error(`New priority is greater than current priority. Key: ${rr} Old: ${mr} New: ${Wr}`);
          this._arr[or].priority = Wr, this._decrease(or)
        }
        _heapify(rr) {
          let Wr = this._arr,
            or = 2 * rr,
            mr = or + 1,
            xr = rr;
          or < Wr.length && (xr = Wr[or].priority < Wr[xr].priority ? or : xr, mr < Wr.length && (xr = Wr[mr].priority < Wr[xr].priority ? mr : xr), xr !== rr && (this._swap(rr, xr), this._heapify(xr)))
        }
        _decrease(rr) {
          let Wr, or = this._arr,
            mr = or[rr].priority;
          for (; 0 !== rr && (Wr = rr >> 1, !(or[Wr].priority < mr));) this._swap(rr, Wr), rr = Wr
        }
        _swap(rr, Wr) {
          let or = this._arr,
            mr = this._keyIndices,
            xr = or[rr],
            Vr = or[Wr];
          or[rr] = Vr, or[Wr] = xr, mr[Vr.key] = rr, mr[xr.key] = Wr
        }
      },
      lr = () => 1;

    function Qr(rr, Wr, or, mr) {
      return function(rr, Wr, or, mr) {
        let xr, Vr, Zr = {},
          dr = new Lr,
          Rr = function(rr) {
            let Wr = rr.v !== xr ? rr.v : rr.w,
              mr = Zr[Wr];
            if (!mr) return;
            let Rr = or(rr),
              gr = Vr.QS + Rr;
            if (Rr < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + rr + " Weight: " + Rr);
            gr < mr.QS && (mr.QS = gr, mr.predecessor = xr, dr.decrease(Wr, gr))
          };
        for (rr.nodes().forEach((function(rr) {
            let or = rr === Wr ? 0 : Number.POSITIVE_INFINITY;
            Zr[rr] = {
              QS: or,
              predecessor: ""
            }, dr.add(rr, or)
          })); dr.size() > 0;) {
          xr = dr.removeMin();
          let rr = Zr[xr];
          if (!rr || rr.QS === Number.POSITIVE_INFINITY) break;
          Vr = rr, mr(xr).forEach(Rr)
        }
        return Zr
      }(rr, String(Wr), or || lr, mr || function(Wr) {
        var or;
        return null != (or = rr.outEdges(Wr)) ? or : []
      })
    }

    function Fr(rr, Wr, or) {
      return rr.nodes().reduce((function(mr, xr) {
        return mr[xr] = Qr(rr, xr, Wr, or), mr
      }), {})
    }

    function ar(rr) {
      let Wr = 0,
        or = [],
        mr = {},
        xr = [];

      function Vr(Zr) {
        var dr;
        let Rr = mr[Zr] = {
          onStack: !0,
          lowlink: Wr,
          index: Wr++
        };
        if (or.push(Zr), null == (dr = rr.successors(Zr)) || dr.forEach((function(rr) {
            if (rr in mr) {
              let Wr = mr[rr];
              null != Wr && Wr.onStack && (Rr.lowlink = Math.min(Rr.lowlink, Wr.index))
            } else {
              Vr(rr);
              let Wr = mr[rr];
              Wr && (Rr.lowlink = Math.min(Rr.lowlink, Wr.lowlink))
            }
          })), Rr.lowlink === Rr.index) {
          let rr, Wr = [];
          do {
            rr = or.pop();
            let xr = mr[rr];
            xr && (xr.onStack = !1), Wr.push(rr)
          } while (Zr !== rr);
          xr.push(Wr)
        }
      }
      return rr.nodes().forEach((function(rr) {
        rr in mr || Vr(rr)
      })), xr
    }

    function Cr(rr) {
      return ar(rr).filter((function(Wr) {
        var or;
        let mr = Wr[0];
        return !!mr && (Wr.length > 1 || 1 === Wr.length && (null != (or = rr.outEdges(mr, mr)) ? or : []).length > 0)
      }))
    }
    var Ar = () => 1;

    function fr(rr, Wr, or) {
      return function(rr, Wr, or) {
        let mr = {},
          xr = rr.nodes();
        return xr.forEach((function(rr) {
          let Vr = {};
          mr[rr] = Vr, Vr[rr] = {
            QS: 0,
            predecessor: ""
          }, xr.forEach((function(Wr) {
            rr !== Wr && (Vr[Wr] = {
              QS: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), or(rr).forEach((function(or) {
            let mr = or.v === rr ? or.w : or.v,
              xr = Wr(or);
            Vr[mr] = {
              QS: xr,
              predecessor: rr
            }
          }))
        })), xr.forEach((function(rr) {
          let Wr = mr[rr];
          Wr && xr.forEach((function(or) {
            let Vr = mr[or];
            Vr && xr.forEach((function(or) {
              let mr = Vr[rr],
                xr = Wr[or],
                Zr = Vr[or];
              if (mr && xr && Zr) {
                let rr = mr.QS + xr.QS;
                rr < Zr.QS && (Zr.QS = rr, Zr.predecessor = xr.predecessor)
              }
            }))
          }))
        })), mr
      }(rr, Wr || Ar, or || function(Wr) {
        var or;
        return null != (or = rr.outEdges(Wr)) ? or : []
      })
    }
    var wr = class extends Error {
      constructor(rr) {
        super(rr), this.name = "CycleException"
      }
    };

    function Or(rr) {
      let Wr = {},
        or = {},
        mr = [];
      if (rr.sinks().forEach((function xr(Vr) {
          var Zr;
          if (Vr in or) throw new wr;
          Vr in Wr || (or[Vr] = !0, Wr[Vr] = !0, null == (Zr = rr.predecessors(Vr)) || Zr.forEach(xr), delete or[Vr], mr.push(Vr))
        })), Object.keys(Wr).length !== rr.nodeCount()) throw new wr;
      return mr
    }

    function kr(rr) {
      try {
        Or(rr)
      } catch (Wr) {
        if (Wr instanceof wr) return !1;
        throw Wr
      }
      return !0
    }

    function hr(rr, Wr, or, mr, xr) {
      Array.isArray(Wr) || (Wr = [Wr]);
      let Vr = Wr => {
          var or;
          return null != (or = rr.isDirected() ? rr.successors(Wr) : rr.neighbors(Wr)) ? or : []
        },
        Zr = {};
      return Wr.forEach((function(Wr) {
        if (!rr.hasNode(Wr)) throw new Error("Graph does not have node: " + Wr);
        xr = cr(rr, Wr, "post" === or, Zr, Vr, mr, xr)
      })), xr
    }

    function cr(rr, Wr, or, mr, xr, Vr, Zr) {
      return Wr in mr || (mr[Wr] = !0, or || (Zr = Vr(Zr, Wr)), xr(Wr).forEach((function(Wr) {
        Zr = cr(rr, Wr, or, mr, xr, Vr, Zr)
      })), or && (Zr = Vr(Zr, Wr))), Zr
    }

    function br(rr, Wr, or) {
      return hr(rr, Wr, or, (function(rr, Wr) {
        return rr.push(Wr), rr
      }), [])
    }

    function Gr(rr, Wr) {
      return br(rr, Wr, "post")
    }

    function tr(rr, Wr) {
      return br(rr, Wr, "pre")
    }

    function er(rr, Wr) {
      var or;
      let mr, xr = new Rr,
        Vr = {},
        Zr = new Lr;

      function dr(rr) {
        let or = rr.v === mr ? rr.w : rr.v,
          xr = Zr.priority(or);
        if (void 0 !== xr) {
          let dr = Wr(rr);
          dr < xr && (Vr[or] = mr, Zr.decrease(or, dr))
        }
      }
      if (0 === rr.nodeCount()) return xr;
      rr.nodes().forEach((function(rr) {
        Zr.add(rr, Number.POSITIVE_INFINITY), xr.setNode(rr)
      }));
      let gr = rr.nodes()[0];
      void 0 !== gr && Zr.decrease(gr, 0);
      let Xr = !1;
      for (; Zr.size() > 0;) {
        if (mr = Zr.removeMin(), mr in Vr) xr.setEdge(mr, Vr[mr]);
        else {
          if (Xr) throw new Error("Input graph is not connected: " + rr);
          Xr = !0
        }
        null == (or = rr.nodeEdges(mr)) || or.forEach(dr)
      }
      return xr
    }

    function Ir(rr, Wr, or, mr) {
      return function(rr, Wr, or, mr) {
        if (void 0 === or) return Qr(rr, Wr, or, mr);
        let xr = !1,
          Vr = rr.nodes();
        for (let Zr = 0; Zr < Vr.length; Zr++) {
          let dr = Vr[Zr];
          if (void 0 === dr) continue;
          let Rr = mr(dr);
          for (let rr = 0; rr < Rr.length; rr++) {
            let Wr = Rr[rr];
            if (!Wr) continue;
            let mr = Wr.v === dr ? Wr.v : Wr.w;
            or({
              v: mr,
              w: mr === Wr.v ? Wr.w : Wr.v
            }) < 0 && (xr = !0)
          }
          if (xr) return pr(rr, Wr, or, mr)
        }
        return Qr(rr, Wr, or, mr)
      }(rr, Wr, or, null != mr ? mr : Wr => {
        var or;
        return null != (or = rr.outEdges(Wr)) ? or : []
      })
    }
    var vr = Rr;

    function Mr(rr, Wr, or, mr) {
      let xr = mr;
      for (; rr.hasNode(xr);) xr = jr(mr);
      return or.dummy = Wr, rr.setNode(xr, or), xr
    }

    function Jr(rr) {
      let Wr = new vr({
        multigraph: rr.isMultigraph()
      }).setGraph(rr.graph());
      return rr.nodes().forEach((or => {
        rr.children(or).length || Wr.setNode(or, rr.node(or))
      })), rr.edges().forEach((or => {
        Wr.setEdge(or, rr.edge(or))
      })), Wr
    }

    function qr(rr, Wr) {
      let or, mr, xr = rr.x,
        Vr = rr.y,
        Zr = Wr.x - xr,
        dr = Wr.y - Vr,
        Rr = rr.width / 2,
        gr = rr.height / 2;
      if (!Zr && !dr) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(dr) * Rr > Math.abs(Zr) * gr ? (dr < 0 && (gr = -gr), or = gr * Zr / dr, mr = gr) : (Zr < 0 && (Rr = -Rr), or = Rr, mr = Rr * dr / Zr), {
        x: xr + or,
        y: Vr + mr
      }
    }

    function Hr(rr) {
      let Wr = rW(sr(rr) + 1).map((() => []));
      return rr.nodes().forEach((or => {
        let mr = rr.node(or),
          xr = mr.rank;
        void 0 !== xr && (Wr[xr] || (Wr[xr] = []), Wr[xr][mr.order] = or)
      })), Wr
    }

    function ur(rr, Wr, or, mr) {
      let xr = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (xr.rank = or, xr.order = mr), Mr(rr, "border", xr, Wr)
    }
    var Tr = 65535;

    function Yr(rr, Wr) {
      if (Wr.length > Tr) {
        let or = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tr,
            or = [];
          for (let mr = 0; mr < rr.length; mr += Wr) {
            let xr = rr.slice(mr, mr + Wr);
            or.push(xr)
          }
          return or
        }(Wr);
        return rr(...or.map((Wr => rr(...Wr))))
      }
      return rr(...Wr)
    }

    function sr(rr) {
      let Wr = rr.nodes().map((Wr => {
        let or = rr.node(Wr).rank;
        return void 0 === or ? Number.MIN_VALUE : or
      }));
      return Yr(Math.max, Wr)
    }

    function yr(rr, Wr) {
      let or = Date.now();
      try {
        return Wr()
      } finally {
        console.log(rr + " time: " + (Date.now() - or) + "ms")
      }
    }

    function ir(rr, Wr) {
      return Wr()
    }
    var Pr = 0;

    function jr(rr) {
      return rr + "" + ++Pr
    }

    function rW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Wr && (Wr = rr, rr = 0);
      let mr = rr => rr < Wr;
      or < 0 && (mr = rr => Wr < rr);
      let xr = [];
      for (let Vr = rr; mr(Vr); Vr += or) xr.push(Vr);
      return xr
    }

    function WW(rr, Wr) {
      let or = {};
      for (let mr of Wr) void 0 !== rr[mr] && (or[mr] = rr[mr]);
      return or
    }

    function oW(rr, Wr) {
      let or;
      return or = "string" == typeof Wr ? rr => rr[Wr] : Wr, Object.entries(rr).reduce(((rr, Wr) => {
        let [mr, xr] = Wr;
        return rr[mr] = or(xr, mr), rr
      }), {})
    }
    var mW = "\0";

    function xW(rr, Wr, or) {
      var mr, xr, Vr, Zr, dr, Rr;
      if (!(rr && Wr && or && "edge" === Wr.dummy && "edge" === or.dummy && Wr.edgeObj && or.edgeObj && rr[Wr.edgeObj.v] && rr[or.edgeObj.v] && rr[Wr.edgeObj.w] && rr[or.edgeObj.w])) return 0;
      let gr = !0;
      Wr.edgeObj.w === or.edgeObj.w && (gr = !1);
      let Xr = gr ? null != (xr = null == (mr = rr[Wr.edgeObj.v]) ? void 0 : mr.rank) ? xr : NaN : null != (Zr = null == (Vr = rr[Wr.edgeObj.w]) ? void 0 : Vr.rank) ? Zr : NaN,
        nr = Object.entries(rr).find((rr => {
          var or, mr;
          return (null == (or = rr[1].edgeObj) ? void 0 : or.v) === Wr.edgeObj.v && (null == (mr = rr[1].edgeObj) ? void 0 : mr.w) === Wr.edgeObj.w && rr[1].rank === Xr
        })),
        Sr = Object.entries(rr).find((rr => {
          var Wr, mr;
          return (null == (Wr = rr[1].edgeObj) ? void 0 : Wr.v) === or.edgeObj.v && (null == (mr = rr[1].edgeObj) ? void 0 : mr.w) === or.edgeObj.w && rr[1].rank === Xr
        }));
      if (!nr || !Sr) return 0;
      let Er = null != (dr = nr[1].order) ? dr : NaN,
        Br = null != (Rr = Sr[1].order) ? Rr : NaN;
      return isNaN(Er - Br) ? 0 : Er - Br
    }
    var VW = "3.1.1";

    function ZW(rr) {
      rr._prev._next = rr._next, rr._next._prev = rr._prev, delete rr._next, delete rr._prev
    }

    function dW(rr, Wr) {
      if ("_next" !== rr && "_prev" !== rr) return Wr
    }
    var RW = class {
        constructor() {
          xr(this, "_sentinel");
          let rr = {};
          rr._next = rr._prev = rr, this._sentinel = rr
        }
        dequeue() {
          let rr = this._sentinel,
            Wr = rr._prev;
          if (Wr !== rr) return ZW(Wr), Wr
        }
        enqueue(rr) {
          let Wr = this._sentinel;
          rr._prev && rr._next && ZW(rr), rr._next = Wr._next, Wr._next._prev = rr, Wr._next = rr, rr._prev = Wr
        }
        toString() {
          let rr = [],
            Wr = this._sentinel,
            or = Wr._prev;
          for (; or !== Wr;) rr.push(JSON.stringify(or, dW)), or = or._prev;
          return "[" + rr.join(", ") + "]"
        }
      },
      gW = () => 1;

    function XW(rr, Wr) {
      if (rr.nodeCount() <= 1) return [];
      let or = function(rr, Wr) {
        let or = new vr,
          mr = 0,
          xr = 0;
        rr.nodes().forEach((rr => {
          or.setNode(rr, {
            v: rr,
            in: 0,
            out: 0
          })
        })), rr.edges().forEach((rr => {
          let Vr = or.edge(rr.v, rr.w) || 0,
            Zr = Wr(rr),
            dr = Vr + Zr;
          or.setEdge(rr.v, rr.w, dr);
          let Rr = or.node(rr.v),
            gr = or.node(rr.w);
          xr = Math.max(xr, Rr.out += Zr), mr = Math.max(mr, gr.in += Zr)
        }));
        let Vr = function(rr) {
            let Wr = [];
            for (let or = 0; or < rr; or++) Wr.push(or);
            return Wr
          }(xr + mr + 3).map((() => new RW)),
          Zr = mr + 1;
        return or.nodes().forEach((rr => {
          SW(Vr, Zr, or.node(rr))
        })), {
          graph: or,
          buckets: Vr,
          zeroIdx: Zr
        }
      }(rr, Wr || gW);
      return function(rr, Wr, or) {
        var mr;
        let xr, Vr = [],
          Zr = Wr[Wr.length - 1],
          dr = Wr[0];
        for (; rr.nodeCount();) {
          for (; xr = dr.dequeue();) nW(rr, Wr, or, xr);
          for (; xr = Zr.dequeue();) nW(rr, Wr, or, xr);
          if (rr.nodeCount())
            for (let Zr = Wr.length - 2; Zr > 0; --Zr)
              if (xr = null == (mr = Wr[Zr]) ? void 0 : mr.dequeue(), xr) {
                Vr = Vr.concat(nW(rr, Wr, or, xr, !0) || []);
                break
              }
        }
        return Vr
      }(or.graph, or.buckets, or.zeroIdx).flatMap((Wr => rr.outEdges(Wr.v, Wr.w) || []))
    }

    function nW(rr, Wr, or, mr, xr) {
      let Vr = [],
        Zr = xr ? Vr : void 0;
      return (rr.inEdges(mr.v) || []).forEach((mr => {
        let Zr = rr.edge(mr),
          dr = rr.node(mr.v);
        xr && Vr.push({
          v: mr.v,
          w: mr.w
        }), dr.out -= Zr, SW(Wr, or, dr)
      })), (rr.outEdges(mr.v) || []).forEach((mr => {
        let xr = rr.edge(mr),
          Vr = mr.w,
          Zr = rr.node(Vr);
        Zr.in -= xr, SW(Wr, or, Zr)
      })), rr.removeNode(mr.v), Zr
    }

    function SW(rr, Wr, or) {
      var mr, xr, Vr;
      or.out ? or.in ? null == (Vr = rr[or.out - or.in + Wr]) || Vr.enqueue(or) : null == (xr = rr[rr.length - 1]) || xr.enqueue(or) : null == (mr = rr[0]) || mr.enqueue(or)
    }

    function EW(rr, Wr) {
      var or;
      ("greedy" === rr.graph().acyclicer ? XW(rr, (or = rr, rr => or.edge(rr).weight)) : function(rr, Wr) {
        let or = [],
          mr = {},
          xr = {};

        function Vr(Wr) {
          Object.hasOwn(xr, Wr) || (xr[Wr] = !0, mr[Wr] = !0, rr.outEdges(Wr).forEach((rr => {
            Object.hasOwn(mr, rr.w) ? or.push(rr) : Vr(rr.w)
          })), delete mr[Wr])
        }

        function Zr(Vr) {
          var dr;
          Object.hasOwn(xr, Vr) || (xr[Vr] = !0, mr[Vr] = !0, null == (dr = rr.outEdges(Vr)) || dr.forEach((xr => {
            var dr, Rr;
            Object.hasOwn(mr, xr.w) || (null == (dr = Wr.node(Vr)) ? void 0 : dr.rank) > (null == (Rr = Wr.node(xr.w)) ? void 0 : Rr.rank) && function(rr, Wr, or) {
              let mr = new Set;

              function xr(Wr) {
                var Vr;
                if (rr.sources().includes(Wr)) return !0;
                mr.add(Wr);
                for (let Zr of null != (Vr = rr.inEdges(Wr)) ? Vr : [])
                  if ((Zr.v !== or.v || Zr.w !== or.w) && !mr.has(Zr.v) && xr(Zr.v)) return !0;
                return !1
              }
              return xr(Wr)
            }(rr, xr.w, xr) ? or.push(xr) : Zr(xr.w)
          })), delete mr[Vr])
        }
        let dr = Vr;
        return Wr && "function" == typeof Wr.node && (dr = Zr), rr.sources().forEach(dr), rr.nodes().forEach(dr), or
      }(rr, null != Wr ? Wr : null)).forEach((Wr => {
        let or = rr.edge(Wr);
        rr.removeEdge(Wr), or.forwardName = Wr.name, or.reversed = !0, rr.setEdge(Wr.w, Wr.v, or, jr("rev"))
      }))
    }

    function BW(rr) {
      rr.graph().dummyChains = [], rr.edges().forEach((Wr => function(rr, Wr) {
        let or, mr, xr, Vr = Wr.v,
          Zr = rr.node(Vr).rank,
          dr = Wr.w,
          Rr = rr.node(dr).rank,
          gr = Wr.name,
          Xr = rr.edge(Wr),
          nr = Xr.labelRank;
        if (Rr === Zr + 1) return;
        for (rr.removeEdge(Wr), xr = 0, ++Zr; Zr < Rr; ++xr, ++Zr) Xr.points = [], mr = {
          width: 0,
          height: 0,
          edgeLabel: Xr,
          edgeObj: Wr,
          rank: Zr
        }, or = Mr(rr, "edge", mr, "_d"), Zr === nr && (mr.width = Xr.width, mr.height = Xr.height, mr.dummy = "edge-label", mr.labelpos = Xr.labelpos), rr.setEdge(Vr, or, {
          weight: Xr.weight
        }, gr), 0 === xr && rr.graph().dummyChains.push(or), Vr = or;
        rr.setEdge(Vr, dr, {
          weight: Xr.weight
        }, gr)
      }(rr, Wr)))
    }

    function NW(rr) {
      let Wr = {};
      rr.sources().forEach((function or(mr) {
        let xr = rr.node(mr);
        if (Object.hasOwn(Wr, mr)) return xr.rank;
        Wr[mr] = !0;
        let Vr = rr.outEdges(mr),
          Zr = Vr ? Vr.map((Wr => null == Wr ? Number.POSITIVE_INFINITY : or(Wr.w) - rr.edge(Wr).minlen)) : [],
          dr = Yr(Math.min, Zr);
        return dr === Number.POSITIVE_INFINITY && (dr = 0), xr.rank = dr
      }))
    }

    function UW(rr, Wr) {
      return rr.node(Wr.w).rank - rr.node(Wr.v).rank - rr.edge(Wr).minlen
    }
    var zW = function(rr) {
      let Wr = new vr({
          directed: !1
        }),
        or = rr.nodes();
      if (0 === or.length) throw new Error("Graph must have at least one node");
      let mr, xr, Vr = or[0],
        Zr = rr.nodeCount();
      for (Wr.setNode(Vr, {}); DW(Wr, rr) < Zr && (mr = pW(Wr, rr), mr);) xr = Wr.hasNode(mr.v) ? UW(rr, mr) : -UW(rr, mr), KW(Wr, rr, xr);
      return Wr
    };

    function DW(rr, Wr) {
      return rr.nodes().forEach((function or(mr) {
        let xr = Wr.nodeEdges(mr);
        xr && xr.forEach((xr => {
          let Vr = xr.v,
            Zr = mr === Vr ? xr.w : Vr;
          !rr.hasNode(Zr) && !UW(Wr, xr) && (rr.setNode(Zr, {}), rr.setEdge(mr, Zr, {}), or(Zr))
        }))
      })), rr.nodeCount()
    }

    function pW(rr, Wr) {
      return Wr.edges().reduce(((or, mr) => {
        let xr = Number.POSITIVE_INFINITY;
        return rr.hasNode(mr.v) !== rr.hasNode(mr.w) && (xr = UW(Wr, mr)), xr < or[0] ? [xr, mr] : or
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function KW(rr, Wr, or) {
      rr.nodes().forEach((rr => Wr.node(rr).rank += or))
    }
    var {
      preorder: LW,
      postorder: lW
    } = zr, QW = FW;

    function FW(rr) {
      rr = function(rr) {
        let Wr = (new vr).setGraph(rr.graph());
        return rr.nodes().forEach((or => Wr.setNode(or, rr.node(or)))), rr.edges().forEach((or => {
          let mr = Wr.edge(or.v, or.w) || {
              weight: 0,
              minlen: 1
            },
            xr = rr.edge(or);
          Wr.setEdge(or.v, or.w, {
            weight: mr.weight + xr.weight,
            minlen: Math.max(mr.minlen, xr.minlen)
          })
        })), Wr
      }(rr), NW(rr);
      let Wr, or, mr = zW(rr);
      for (AW(mr), aW(mr, rr); Wr = wW(mr);) or = OW(mr, rr, Wr), kW(mr, rr, Wr, or)
    }

    function aW(rr, Wr) {
      let or = lW(rr, rr.nodes());
      or = or.slice(0, or.length - 1), or.forEach((or => function(rr, Wr, or) {
        let mr = rr.node(or).parent,
          xr = rr.edge(or, mr);
        xr.cutvalue = CW(rr, Wr, or)
      }(rr, Wr, or)))
    }

    function CW(rr, Wr, or) {
      let mr = rr.node(or).parent,
        xr = !0,
        Vr = Wr.edge(or, mr),
        Zr = 0;
      Vr || (xr = !1, Vr = Wr.edge(mr, or)), Zr = Vr.weight;
      let dr = Wr.nodeEdges(or);
      return dr && dr.forEach((Vr => {
        let dr = Vr.v === or,
          Rr = dr ? Vr.w : Vr.v;
        if (Rr !== mr) {
          let mr = dr === xr,
            gr = Wr.edge(Vr).weight;
          if (Zr += mr ? gr : -gr, function(rr, Wr, or) {
              return rr.hasEdge(Wr, or)
            }(rr, or, Rr)) {
            let Wr = rr.edge(or, Rr).cutvalue;
            Zr += mr ? -Wr : Wr
          }
        }
      })), Zr
    }

    function AW(rr, Wr) {
      arguments.length < 2 && (Wr = rr.nodes()[0]), fW(rr, {}, 1, Wr)
    }

    function fW(rr, Wr, or, mr, xr) {
      let Vr = or,
        Zr = rr.node(mr);
      Wr[mr] = !0;
      let dr = rr.neighbors(mr);
      return dr && dr.forEach((xr => {
        Object.hasOwn(Wr, xr) || (or = fW(rr, Wr, or, xr, mr))
      })), Zr.low = Vr, Zr.lim = or++, xr ? Zr.parent = xr : delete Zr.parent, or
    }

    function wW(rr) {
      return rr.edges().find((Wr => rr.edge(Wr).cutvalue < 0))
    }

    function OW(rr, Wr, or) {
      let mr = or.v,
        xr = or.w;
      Wr.hasEdge(mr, xr) || (mr = or.w, xr = or.v);
      let Vr = rr.node(mr),
        Zr = rr.node(xr),
        dr = Vr,
        Rr = !1;
      return Vr.lim > Zr.lim && (dr = Zr, Rr = !0), Wr.edges().filter((Wr => Rr === hW(rr, rr.node(Wr.v), dr) && Rr !== hW(rr, rr.node(Wr.w), dr))).reduce(((rr, or) => UW(Wr, or) < UW(Wr, rr) ? or : rr))
    }

    function kW(rr, Wr, or, mr) {
      let xr = or.v,
        Vr = or.w;
      rr.removeEdge(xr, Vr), rr.setEdge(mr.v, mr.w, {}), AW(rr), aW(rr, Wr),
        function(rr, Wr) {
          let or = rr.nodes().find((Wr => !rr.node(Wr).parent));
          if (!or) return;
          let mr = LW(rr, [or]);
          mr = mr.slice(1), mr.forEach((or => {
            let mr = rr.node(or).parent,
              xr = Wr.edge(or, mr),
              Vr = !1;
            xr || (xr = Wr.edge(mr, or), Vr = !0), Wr.node(or).rank = Wr.node(mr).rank + (Vr ? xr.minlen : -xr.minlen)
          }))
        }(rr, Wr)
    }

    function hW(rr, Wr, or) {
      return or.low <= Wr.lim && Wr.lim <= or.lim
    }
    FW.initLowLimValues = AW, FW.initCutValues = aW, FW.calcCutValue = CW, FW.leaveEdge = wW, FW.enterEdge = OW, FW.exchangeEdges = kW;
    var cW = function(rr) {
      let Wr = rr.graph().ranker;
      if ("function" == typeof Wr) return Wr(rr);
      switch (Wr) {
        case "network-simplex":
        default:
          GW(rr);
          break;
        case "tight-tree":
          ! function(rr) {
            NW(rr), zW(rr)
          }(rr);
          break;
        case "longest-path":
          bW(rr);
        case "none":
      }
    };
    var bW = NW;

    function GW(rr) {
      QW(rr)
    }
    var tW = function(rr) {
      let Wr = function(rr) {
          let Wr = {},
            or = 0;

          function mr(xr) {
            let Vr = or;
            rr.children(xr).forEach(mr), Wr[xr] = {
              low: Vr,
              lim: or++
            }
          }
          return rr.children(mW).forEach(mr), Wr
        }(rr),
        or = rr.graph();
      if (!Array.isArray(or.dummyChains)) return;
      or.dummyChains.forEach((or => {
        let mr = rr.node(or),
          xr = mr.edgeObj,
          Vr = function(rr, Wr, or, mr) {
            let xr, Vr = [],
              Zr = [],
              dr = Math.min(Wr[or].low, Wr[mr].low),
              Rr = Math.max(Wr[or].lim, Wr[mr].lim);
            xr = or;
            do {
              xr = rr.parent(xr), Vr.push(xr)
            } while (xr && (Wr[xr].low > dr || Rr > Wr[xr].lim));
            let gr = xr,
              Xr = mr;
            for (;
              (Xr = rr.parent(Xr)) !== gr;) Zr.push(Xr);
            return {
              path: Vr.concat(Zr.reverse()),
              lca: gr
            }
          }(rr, Wr, xr.v, xr.w),
          Zr = Vr.path,
          dr = Vr.lca,
          Rr = 0,
          gr = Zr[Rr],
          Xr = !0;
        for (; or !== xr.w;) {
          if (mr = rr.node(or), Xr) {
            for (;
              (gr = Zr[Rr]) !== dr && rr.node(gr).maxRank < mr.rank;) Rr++;
            gr === dr && (Xr = !1)
          }
          if (!Xr) {
            for (; Rr < Zr.length - 1 && rr.node(Zr[Rr + 1]).minRank <= mr.rank;) Rr++;
            gr = Zr[Rr]
          }
          void 0 !== gr && rr.setParent(or, gr), or = rr.successors(or)[0]
        }
      }))
    };

    function eW(rr) {
      let Wr = Mr(rr, "root", {}, "_root"),
        or = function(rr) {
          let Wr = {};

          function or(mr, xr) {
            let Vr = rr.children(mr);
            Vr && Vr.length && Vr.forEach((rr => or(rr, xr + 1))), Wr[mr] = xr
          }
          return rr.children(mW).forEach((rr => or(rr, 1))), Wr
        }(rr),
        mr = Object.values(or),
        xr = Yr(Math.max, mr) - 1,
        Vr = 2 * xr + 1;
      rr.graph().nestingRoot = Wr, rr.edges().forEach((Wr => rr.edge(Wr).minlen *= Vr));
      let Zr = function(rr) {
        return rr.edges().reduce(((Wr, or) => Wr + rr.edge(or).weight), 0)
      }(rr) + 1;
      rr.children(mW).forEach((mr => {
        IW(rr, Wr, Vr, Zr, xr, or, mr)
      })), rr.graph().nodeRankFactor = Vr
    }

    function IW(rr, Wr, or, mr, xr, Vr, Zr) {
      var dr;
      let Rr = rr.children(Zr);
      if (!Rr.length) return void(Zr !== Wr && rr.setEdge(Wr, Zr, {
        weight: 0,
        minlen: or
      }));
      let gr = ur(rr, "_bt"),
        Xr = ur(rr, "_bb"),
        nr = rr.node(Zr);
      rr.setParent(gr, Zr), nr.borderTop = gr, rr.setParent(Xr, Zr), nr.borderBottom = Xr, Rr.forEach((dr => {
        var Rr;
        IW(rr, Wr, or, mr, xr, Vr, dr);
        let nr = rr.node(dr),
          Sr = nr.borderTop ? nr.borderTop : dr,
          Er = nr.borderBottom ? nr.borderBottom : dr,
          Br = nr.borderTop ? mr : 2 * mr,
          Nr = Sr !== Er ? 1 : xr - (null != (Rr = Vr[Zr]) ? Rr : 0) + 1;
        rr.setEdge(gr, Sr, {
          weight: Br,
          minlen: Nr,
          nestingEdge: !0
        }), rr.setEdge(Er, Xr, {
          weight: Br,
          minlen: Nr,
          nestingEdge: !0
        })
      })), rr.parent(Zr) || rr.setEdge(Wr, gr, {
        weight: 0,
        minlen: xr + (null != (dr = Vr[Zr]) ? dr : 0)
      })
    }
    var vW = function(rr) {
      rr.children(mW).forEach((function Wr(or) {
        let mr = rr.children(or),
          xr = rr.node(or);
        if (mr.length && mr.forEach(Wr), xr && Object.hasOwn(xr, "minRank")) {
          xr.borderLeft = [], xr.borderRight = [];
          for (let Wr = xr.minRank, mr = xr.maxRank + 1; Wr < mr; ++Wr) MW(rr, "borderLeft", "_bl", or, xr, Wr), MW(rr, "borderRight", "_br", or, xr, Wr)
        }
      }))
    };

    function MW(rr, Wr, or, mr, xr, Vr) {
      let Zr = {
          width: 0,
          height: 0,
          rank: Vr,
          borderType: Wr
        },
        dr = xr[Wr][Vr - 1],
        Rr = Mr(rr, "border", Zr, or);
      xr[Wr][Vr] = Rr, rr.setParent(Rr, mr), dr && rr.setEdge(dr, Rr, {
        weight: 1
      })
    }

    function JW(rr) {
      var Wr;
      let or = null == (Wr = rr.graph().rankdir) ? void 0 : Wr.toLowerCase();
      ("bt" === or || "rl" === or) && function(rr) {
        rr.nodes().forEach((Wr => uW(rr.node(Wr)))), rr.edges().forEach((Wr => {
          var or;
          let mr = rr.edge(Wr);
          null == (or = mr.points) || or.forEach(uW), Object.hasOwn(mr, "y") && uW(mr)
        }))
      }(rr), ("lr" === or || "rl" === or) && (function(rr) {
        rr.nodes().forEach((Wr => TW(rr.node(Wr)))), rr.edges().forEach((Wr => {
          var or;
          let mr = rr.edge(Wr);
          null == (or = mr.points) || or.forEach(TW), Object.hasOwn(mr, "x") && TW(mr)
        }))
      }(rr), qW(rr))
    }

    function qW(rr) {
      rr.nodes().forEach((Wr => HW(rr.node(Wr)))), rr.edges().forEach((Wr => HW(rr.edge(Wr))))
    }

    function HW(rr) {
      let Wr = rr.width;
      rr.width = rr.height, rr.height = Wr
    }

    function uW(rr) {
      rr.y = -rr.y
    }

    function TW(rr) {
      let Wr = rr.x;
      rr.x = rr.y, rr.y = Wr
    }

    function YW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        or = {},
        mr = rr.nodes().filter((Wr => !rr.children(Wr).length)),
        xr = mr.map((Wr => rr.node(Wr).rank)),
        Vr = rW(Yr(Math.max, xr) + 1).map((() => []));
      return mr.sort(((Wr, or) => rr.node(Wr).rank - rr.node(or).rank)).forEach((function mr(xr) {
        if (or[xr]) return;
        or[xr] = !0;
        let Zr = rr.node(xr);
        Vr[Zr.rank].push(xr);
        let dr = rr.successors(xr);
        dr && [...dr].sort(((or, mr) => function(or, mr) {
          let xr = rr.node(or),
            Vr = rr.node(mr);
          return xW(Wr, xr, Vr)
        }(or, mr))).forEach(mr)
      })), Vr
    }

    function sW(rr, Wr) {
      let or = 0;
      for (let mr = 1; mr < Wr.length; ++mr) or += yW(rr, Wr[mr - 1], Wr[mr]);
      return or
    }

    function yW(rr, Wr, or) {
      let mr = function(rr, Wr) {
          return rr.reduce(((rr, or, mr) => (rr[or] = Wr[mr], rr)), {})
        }(or, or.map(((rr, Wr) => Wr))),
        xr = Wr.flatMap((Wr => {
          let or = rr.outEdges(Wr);
          return or ? or.map((Wr => ({
            pos: mr[Wr.w],
            weight: rr.edge(Wr).weight
          }))).sort(((rr, Wr) => rr.pos - Wr.pos)) : []
        })),
        Vr = 1;
      for (; Vr < or.length;) Vr <<= 1;
      let Zr = 2 * Vr - 1;
      Vr -= 1;
      let dr = new Array(Zr).fill(0),
        Rr = 0;
      return xr.forEach((rr => {
        let Wr = rr.pos + Vr;
        dr[Wr] += rr.weight;
        let or = 0;
        for (; Wr > 0;) Wr % 2 && (or += dr[Wr + 1]), Wr = Wr - 1 >> 1, dr[Wr] += rr.weight;
        Rr += rr.weight * or
      })), Rr
    }

    function iW(rr, Wr) {
      let or = {};
      return rr.forEach(((rr, Wr) => {
          let mr = {
            indegree: 0,
            in: [],
            out: [],
            vs: [rr.v],
            i: Wr
          };
          void 0 !== rr.barycenter && (mr.barycenter = rr.barycenter, mr.weight = rr.weight), or[rr.v] = mr
        })), Wr.edges().forEach((rr => {
          let Wr = or[rr.v],
            mr = or[rr.w];
          void 0 !== Wr && void 0 !== mr && (mr.indegree++, Wr.out.push(mr))
        })),
        function(rr) {
          let Wr = [];

          function or(rr) {
            return Wr => {
              Wr.merged || (void 0 === Wr.barycenter || void 0 === rr.barycenter || Wr.barycenter >= rr.barycenter) && function(rr, Wr) {
                let or = 0,
                  mr = 0;
                rr.weight && (or += rr.barycenter * rr.weight, mr += rr.weight), Wr.weight && (or += Wr.barycenter * Wr.weight, mr += Wr.weight), rr.vs = Wr.vs.concat(rr.vs), rr.barycenter = or / mr, rr.weight = mr, rr.i = Math.min(Wr.i, rr.i), Wr.merged = !0
              }(rr, Wr)
            }
          }

          function mr(Wr) {
            return or => {
              or.in.push(Wr), 0 === --or.indegree && rr.push(or)
            }
          }
          for (; rr.length;) {
            let xr = rr.pop();
            Wr.push(xr), xr.in.reverse().forEach(or(xr)), xr.out.forEach(mr(xr))
          }
          return Wr.filter((rr => !rr.merged)).map((rr => WW(rr, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(or).filter((rr => !rr.indegree)))
    }

    function PW(rr, Wr, or, mr, xr) {
      let Vr = {},
        Zr = null,
        dr = null,
        Rr = xr;
      "boolean" == typeof Wr ? (Rr = Wr, Vr = {}) : Wr && (Vr = Wr, Zr = null != or ? or : null, dr = null != mr ? mr : null);
      let gr = function(rr, Wr) {
          let or = {
            lhs: [],
            rhs: []
          };
          return rr.forEach((rr => {
            Wr(rr) ? or.lhs.push(rr) : or.rhs.push(rr)
          })), or
        }(rr, (rr => Object.hasOwn(rr, "barycenter"))),
        Xr = gr.lhs,
        nr = gr.rhs.sort(((rr, Wr) => Wr.i - rr.i)),
        Sr = [],
        Er = 0,
        Br = 0,
        Nr = 0;
      Xr.sort(function(rr, Wr, or) {
        return (mr, xr) => {
          if (mr.barycenter < xr.barycenter) return -1;
          if (mr.barycenter > xr.barycenter) return 1;
          if (rr && ("string" == typeof mr.vs[0] || "string" == typeof xr.vs[0])) {
            let or = rr.node(mr.vs[0]),
              Vr = rr.node(xr.vs[0]),
              Zr = xW(Wr, or, Vr);
            if (0 !== Zr) return Zr
          }
          return or ? xr.i - mr.i : mr.i - xr.i
        }
      }(dr, Zr, !!Rr));
      for (let [zr, Dr] of Object.entries(Vr)) {
        let rr = Xr.findIndex((rr => rr.vs[0] === zr));
        Xr.splice(rr + 1, 0, Dr)
      }
      Nr = jW(Sr, nr, Nr), Xr.forEach((rr => {
        Nr += rr.vs.length, Sr.push(rr.vs), Er += rr.barycenter * rr.weight, Br += rr.weight, Nr = jW(Sr, nr, Nr)
      }));
      let Ur = {
        vs: Sr.flat(1)
      };
      return Br && (Ur.barycenter = Er / Br, Ur.weight = Br), Ur
    }

    function jW(rr, Wr, or) {
      let mr;
      for (; Wr.length && (mr = Wr[Wr.length - 1]).i <= or;) Wr.pop(), rr.push(mr.vs), or++;
      return or
    }

    function ro(rr, Wr, or, mr, xr) {
      var Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr;
      let Ur = null,
        zr = xr;
      "boolean" == typeof mr ? (zr = mr, Ur = null) : void 0 !== mr && (Ur = mr);
      let Dr = rr.children(Wr),
        pr = rr.node(Wr),
        Kr = pr ? pr.borderLeft : void 0,
        Lr = pr ? pr.borderRight : void 0,
        lr = {};
      Kr && (Dr = Dr.filter((rr => rr !== Kr && rr !== Lr)));
      let Qr = function(rr) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Wr => {
          let or = rr.inEdges(Wr);
          if (!or || !or.length) return {
            v: Wr
          };
          {
            let mr = or.reduce(((Wr, or) => {
              let mr = rr.edge(or),
                xr = rr.node(or.v);
              return {
                sum: Wr.sum + mr.weight * xr.order,
                weight: Wr.weight + mr.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Wr,
              barycenter: mr.sum / mr.weight,
              weight: mr.weight
            }
          }
        }))
      }(rr, Dr);
      Qr.forEach((Wr => {
        if (rr.children(Wr.v).length) {
          let {
            result: mr
          } = ro(rr, Wr.v, or, Ur, zr);
          lr[Wr.v] = mr, Object.hasOwn(mr, "barycenter") && function(rr, Wr) {
            void 0 !== rr.barycenter ? (rr.barycenter = (rr.barycenter * rr.weight + Wr.barycenter * Wr.weight) / (rr.weight + Wr.weight), rr.weight += Wr.weight) : (rr.barycenter = Wr.barycenter, rr.weight = Wr.weight)
          }(Wr, mr)
        }
      }));
      let Fr = iW(Qr, or);
      ! function(rr, Wr) {
        rr.forEach((rr => {
          rr.vs = rr.vs.flatMap((rr => Wr[rr] ? Wr[rr].vs : rr))
        }))
      }(Fr, lr);
      let ar = {},
        Cr = !1;
      for (let fr = 0; fr < Fr.length; fr++)
        for (let Wr = fr + 1; Wr < Fr.length; Wr++)
          if (Fr[fr] && Fr[Wr] && null != (Vr = Fr[fr]) && Vr.barycenter && null != (Zr = Fr[Wr]) && Zr.barycenter && (null == (dr = Fr[fr]) ? void 0 : dr.barycenter) === Fr[Wr].barycenter) {
            let or = null != (gr = null == (Rr = Fr[fr]) ? void 0 : Rr.vs[0]) ? gr : "",
              mr = null != (nr = null == (Xr = Fr[Wr]) ? void 0 : Xr.vs[0]) ? nr : "",
              xr = rr.node(or),
              Vr = rr.node(mr);
            if ("edge" === xr.dummy && "edge" === Vr.dummy && (null == (Sr = xr.edgeObj) ? void 0 : Sr.v) === (null == (Er = Vr.edgeObj) ? void 0 : Er.v) && (null == (Br = xr.edgeObj) ? void 0 : Br.w) === (null == (Nr = Vr.edgeObj) ? void 0 : Nr.w)) {
              if (xr.edgeLabel.reversed) {
                ar[mr] = Fr[fr], Fr.splice(fr, 1), fr--;
                break
              }
              ar[or] = Fr[Wr], Fr.splice(Wr, 1), Wr--
            } else Cr = !0
          } let Ar = PW(Fr, ar, Ur, rr, zr);
      if (Kr && Lr) {
        Ar.vs = [Kr, Ar.vs, Lr].flat(1);
        let Wr = rr.predecessors(Kr);
        if (Wr && Wr.length) {
          let or = rr.node(Wr[0]),
            mr = rr.predecessors(Lr),
            xr = rr.node(mr[0]);
          Object.hasOwn(Ar, "barycenter") || (Ar.barycenter = 0, Ar.weight = 0), Ar.barycenter = (Ar.barycenter * Ar.weight + or.order + xr.order) / (Ar.weight + 2), Ar.weight += 2
        }
      }
      return Object.defineProperty(Ar, "result", {
        value: Ar,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Ar, "usedBias", {
        value: Cr,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Ar
    }

    function Wo(rr, Wr, or, mr) {
      mr || (mr = rr.nodes());
      let xr = function(rr) {
          let Wr;
          for (; rr.hasNode(Wr = jr("_root")););
          return Wr
        }(rr),
        Vr = new vr({
          compound: !0
        }).setGraph({
          root: xr
        }).setDefaultNodeLabel((Wr => rr.node(Wr)));
      return mr.forEach((mr => {
        let Zr = rr.node(mr),
          dr = rr.parent(mr);
        if (Zr.rank === Wr || Zr.minRank <= Wr && Wr <= Zr.maxRank) {
          Vr.setNode(mr), Vr.setParent(mr, dr || xr);
          let Rr = rr[or](mr);
          Rr && Rr.forEach((Wr => {
            let or = Wr.v === mr ? Wr.w : Wr.v,
              xr = Vr.edge(or, mr),
              Zr = void 0 !== xr ? xr.weight : 0;
            Vr.setEdge(or, mr, {
              weight: rr.edge(Wr).weight + Zr
            })
          })), Object.hasOwn(Zr, "minRank") && Vr.setNode(mr, {
            borderLeft: Zr.borderLeft[Wr],
            borderRight: Zr.borderRight[Wr]
          })
        }
      })), Vr
    }

    function oo(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Wr.customOrder) return void Wr.customOrder(rr, oo);
      let mr = sr(rr),
        xr = mo(rr, rW(1, mr + 1), "inEdges"),
        Vr = mo(rr, rW(mr - 1, -1, -1), "outEdges"),
        Zr = YW(rr, or);
      if (Vo(rr, Zr), Wr.disableOptimalOrderHeuristic) return;
      let dr, Rr = Number.POSITIVE_INFINITY,
        gr = Wr.constraints || [];
      for (let Xr = 0, nr = 0; nr < 4; ++Xr, ++nr) {
        xo(Xr % 2 ? xr : Vr, Xr % 4 >= 2, gr, or), Zr = Hr(rr);
        let Wr = sW(rr, Zr);
        Wr < Rr ? (nr = 0, dr = Object.assign({}, Zr), Rr = Wr) : Wr === Rr && (dr = structuredClone(Zr))
      }
      Vo(rr, dr)
    }

    function mo(rr, Wr, or) {
      let mr = new Map,
        xr = (rr, Wr) => {
          mr.has(rr) || mr.set(rr, []), mr.get(rr).push(Wr)
        };
      for (let Vr of rr.nodes()) {
        let Wr = rr.node(Vr);
        if ("number" == typeof Wr.rank && xr(Wr.rank, Vr), "number" == typeof Wr.minRank && "number" == typeof Wr.maxRank)
          for (let rr = Wr.minRank; rr <= Wr.maxRank; rr++) rr !== Wr.rank && xr(rr, Vr)
      }
      return Wr.map((function(Wr) {
        return Wo(rr, Wr, or, mr.get(Wr) || [])
      }))
    }

    function xo(rr, Wr, or, mr) {
      let xr = !0,
        Vr = new vr;
      rr.forEach((function(rr) {
        or.forEach((rr => Vr.setEdge(rr.left, rr.right)));
        let Zr = rr.graph().root,
          {
            result: dr,
            usedBias: Rr
          } = ro(rr, Zr, Vr, mr, xr);
        Wr && Rr && (xr = !xr), dr.vs.forEach(((Wr, or) => rr.node(Wr).order = or)),
          function(rr, Wr, or) {
            let mr, xr = {};
            or.forEach((or => {
              let Vr, Zr, dr = rr.parent(or);
              for (; dr;) {
                if (Vr = rr.parent(dr), Vr ? (Zr = xr[Vr], xr[Vr] = dr) : (Zr = mr, mr = dr), Zr && Zr !== dr) return void Wr.setEdge(Zr, dr);
                dr = Vr
              }
            }))
          }(rr, Vr, dr.vs)
      }))
    }

    function Vo(rr, Wr) {
      Object.values(Wr).forEach((Wr => Wr.forEach(((Wr, or) => rr.node(Wr).order = or))))
    }

    function Zo(rr, Wr, or) {
      if (Wr > or) {
        let rr = Wr;
        Wr = or, or = rr
      }
      let mr = rr[Wr];
      mr || (rr[Wr] = mr = {}), mr[or] = !0
    }

    function Ro(rr, Wr, or) {
      if (Wr > or) {
        let rr = Wr;
        Wr = or, or = rr
      }
      let mr = rr[Wr];
      return void 0 !== mr && Object.hasOwn(mr, or)
    }

    function go(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Vr = {},
        Zr = function(rr, Wr, or, mr) {
          let xr = new vr,
            Vr = rr.graph(),
            Zr = function(rr, Wr, or) {
              return (mr, xr, Vr) => {
                let Zr, dr = mr.node(xr),
                  Rr = mr.node(Vr),
                  gr = 0;
                if (gr += dr.width / 2, Object.hasOwn(dr, "labelpos")) switch (dr.labelpos.toLowerCase()) {
                  case "l":
                    Zr = -dr.width / 2;
                    break;
                  case "r":
                    Zr = dr.width / 2
                }
                if (Zr && (gr += or ? Zr : -Zr), Zr = void 0, gr += (dr.dummy ? Wr : rr) / 2, gr += (Rr.dummy ? Wr : rr) / 2, gr += Rr.width / 2, Object.hasOwn(Rr, "labelpos")) switch (Rr.labelpos.toLowerCase()) {
                  case "l":
                    Zr = Rr.width / 2;
                    break;
                  case "r":
                    Zr = -Rr.width / 2
                }
                return Zr && (gr += or ? Zr : -Zr), gr
              }
            }(Vr.nodesep, Vr.edgesep, mr);
          return Wr.forEach((Wr => {
            let mr;
            Wr.forEach((Wr => {
              let Vr = or[Wr];
              if (void 0 !== Vr) {
                if (xr.setNode(Vr), void 0 !== mr) {
                  let dr = or[mr];
                  if (void 0 !== dr) {
                    let or = xr.edge(dr, Vr);
                    xr.setEdge(dr, Vr, Math.max(Zr(rr, Wr, mr), or || 0))
                  }
                }
                mr = Wr
              }
            }))
          })), xr
        }(rr, Wr, or, xr),
        dr = xr ? "borderLeft" : "borderRight";

      function Rr(rr, Wr) {
        let or = Zr.nodes().slice(),
          mr = {},
          xr = or.pop();
        for (; xr;) {
          if (mr[xr]) rr(xr);
          else {
            mr[xr] = !0, or.push(xr);
            for (let rr of Wr(xr)) or.push(rr)
          }
          xr = or.pop()
        }
      }
      return Rr((function(rr) {
        let Wr = Zr.inEdges(rr);
        Vr[rr] = Wr ? Wr.reduce(((rr, Wr) => {
          var or;
          let mr = null != (or = Vr[Wr.v]) ? or : 0,
            xr = Zr.edge(Wr);
          return Math.max(rr, mr + (void 0 !== xr ? xr : 0))
        }), 0) : 0
      }), (function(rr) {
        return Zr.predecessors(rr) || []
      })), Rr((function(Wr) {
        let or = Zr.outEdges(Wr),
          mr = Number.POSITIVE_INFINITY;
        or && (mr = or.reduce(((rr, Wr) => {
          let or = Vr[Wr.w],
            mr = Zr.edge(Wr);
          return Math.min(rr, (void 0 !== or ? or : 0) - (void 0 !== mr ? mr : 0))
        }), Number.POSITIVE_INFINITY));
        let xr = rr.node(Wr);
        mr !== Number.POSITIVE_INFINITY && xr.borderType !== dr && (Vr[Wr] = Math.max(void 0 !== Vr[Wr] ? Vr[Wr] : 0, mr))
      }), (function(rr) {
        return Zr.successors(rr) || []
      })), Object.keys(mr).forEach((rr => {
        var Wr;
        let mr = or[rr];
        void 0 !== mr && (Vr[rr] = null != (Wr = Vr[mr]) ? Wr : 0)
      })), Vr
    }

    function Xo(rr, Wr) {
      let or, mr = Hr(rr),
        xr = Object.assign(function(rr, Wr) {
          let or = {};
          return Wr.length && Wr.reduce((function(Wr, mr) {
            let xr = 0,
              Vr = 0,
              Zr = Wr.length,
              dr = mr[mr.length - 1];
            return mr.forEach(((Wr, Rr) => {
              let gr = function(rr, Wr) {
                  if (rr.node(Wr).dummy) {
                    let or = rr.predecessors(Wr);
                    if (or) return or.find((Wr => rr.node(Wr).dummy))
                  }
                }(rr, Wr),
                Xr = gr ? rr.node(gr).order : Zr;
              (gr || Wr === dr) && (mr.slice(Vr, Rr + 1).forEach((Wr => {
                let mr = rr.predecessors(Wr);
                mr && mr.forEach((mr => {
                  let Vr = rr.node(mr),
                    Zr = Vr.order;
                  (Zr < xr || Xr < Zr) && (!Vr.dummy || !rr.node(Wr).dummy) && Zo(or, mr, Wr)
                }))
              })), Vr = Rr + 1, xr = Xr)
            })), mr
          })), or
        }(rr, mr), function(rr, Wr) {
          let or = {};

          function mr(Wr, mr, xr, Vr, Zr) {
            rW(mr, xr).forEach((mr => {
              let xr = Wr[mr];
              if (void 0 !== xr && rr.node(xr).dummy) {
                let Wr = rr.predecessors(xr);
                Wr && Wr.forEach((Wr => {
                  if (void 0 === Wr) return;
                  let mr = rr.node(Wr);
                  mr.dummy && (mr.order < Vr || mr.order > Zr) && Zo(or, Wr, xr)
                }))
              }
            }))
          }
          return Wr.length && Wr.reduce((function(Wr, or) {
            let xr = -1,
              Vr = -1,
              Zr = 0;
            return or.forEach(((dr, Rr) => {
              if ("border" === rr.node(dr).dummy) {
                let Wr = rr.predecessors(dr);
                if (Wr && Wr.length) {
                  let dr = Wr[0];
                  if (void 0 === dr) return;
                  Vr = rr.node(dr).order, mr(or, Zr, Rr, xr, Vr), Zr = Rr, xr = Vr
                }
              }
              mr(or, Zr, or.length, Vr, Wr.length)
            })), or
          })), or
        }(rr, mr)),
        Vr = {};
      ["u", "d"].forEach((Zr => {
        or = "u" === Zr ? mr : Object.values(mr).reverse(), ["l", "r"].forEach((mr => {
          "r" === mr && (or = or.map((rr => Object.values(rr).reverse())));
          let dr = function(rr, Wr, or, mr, xr) {
              let Vr = {},
                Zr = {},
                dr = {};
              return Wr.forEach((rr => {
                rr.forEach(((rr, Wr) => {
                  Vr[rr] = rr, Zr[rr] = rr, dr[rr] = Wr
                }))
              })), Wr.forEach((Wr => {
                let Rr = -1,
                  gr = -1,
                  Xr = !1,
                  nr = Wr,
                  Sr = Wr.findIndex((Wr => (null == xr ? void 0 : xr.includes(Wr)) || no(Wr, rr, xr)));
                Sr > 0 && (nr = [Wr[Sr], ...Wr.slice(0, Sr), ...Wr.slice(Sr + 1)], Xr = !0), nr.forEach((Wr => {
                  var nr;
                  let Sr = mr(Wr);
                  if (Sr && Sr.length) {
                    null != xr && xr.includes(Wr) && (Sr = Sr.filter((Wr => no(Wr, rr, xr))));
                    let mr = Sr.sort(((rr, Wr) => {
                        let or = dr[rr],
                          mr = dr[Wr];
                        return (void 0 !== or ? or : 0) - (void 0 !== mr ? mr : 0)
                      })),
                      Er = (mr.length - 1) / 2;
                    for (let rr = Math.floor(Er), xr = Math.ceil(Er); rr <= xr; ++rr) {
                      let xr = mr[rr];
                      if (void 0 === xr) continue;
                      let Sr = dr[xr];
                      if (void 0 !== Sr && Zr[Wr] === Wr && Rr < Sr && dr[xr] !== gr && !Ro(or, Wr, xr)) {
                        let rr = Vr[xr];
                        void 0 !== rr && (Zr[xr] = Wr, Zr[Wr] = Vr[Wr] = rr, Rr = Sr, Xr && (Rr = -1, gr = null != (nr = dr[xr]) ? nr : -1, Xr = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Vr,
                align: Zr
              }
            }(rr, or, xr, (Wr => ("u" === Zr ? rr.predecessors(Wr) : rr.successors(Wr)) || []), Wr),
            Rr = go(rr, or, dr.root, dr.align, "r" === mr);
          "r" === mr && (Rr = oW(Rr, (rr => -rr))), Vr[Zr + mr] = Rr
        }))
      }));
      let Zr = function(rr, Wr) {
        return Object.values(Wr).reduce(((Wr, or) => {
          let mr = Number.NEGATIVE_INFINITY,
            xr = Number.POSITIVE_INFINITY;
          Object.entries(or).forEach((Wr => {
            let [or, Vr] = Wr, Zr = function(rr, Wr) {
              return rr.node(Wr).width
            }(rr, or) / 2;
            mr = Math.max(Vr + Zr, mr), xr = Math.min(Vr - Zr, xr)
          }));
          let Vr = mr - xr;
          return Vr < Wr[0] && (Wr = [Vr, or]), Wr
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(rr, Vr);
      return function(rr, Wr) {
          let or = Object.values(Wr),
            mr = Yr(Math.min, or),
            xr = Yr(Math.max, or);
          ["u", "d"].forEach((or => {
            ["l", "r"].forEach((Vr => {
              let Zr = or + Vr,
                dr = rr[Zr];
              if (!dr || dr === Wr) return;
              let Rr = Object.values(dr),
                gr = mr - Yr(Math.min, Rr);
              "l" !== Vr && (gr = xr - Yr(Math.max, Rr)), gr && (rr[Zr] = oW(dr, (rr => rr + gr)))
            }))
          }))
        }(Vr, Zr),
        function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            or = rr.ul;
          return or ? oW(or, ((or, mr) => {
            var xr, Vr;
            if (Wr) {
              let or = Wr.toLowerCase(),
                xr = rr[or];
              if (xr && void 0 !== xr[mr]) return xr[mr]
            }
            let Zr = Object.values(rr).map((rr => {
              let Wr = rr[mr];
              return void 0 !== Wr ? Wr : 0
            })).sort(((rr, Wr) => rr - Wr));
            return ((null != (xr = Zr[1]) ? xr : 0) + (null != (Vr = Zr[2]) ? Vr : 0)) / 2
          })) : {}
        }(Vr, rr.graph().align)
    }

    function no(rr, Wr, or) {
      var mr;
      if (!or) return !1;
      let xr = null == (mr = Wr.node(rr)) ? void 0 : mr.edgeObj;
      if (!xr || Wr.node(rr).edgeLabel.reversed) return !1;
      let Vr = or.indexOf(null == xr ? void 0 : xr.v),
        Zr = or.indexOf(null == xr ? void 0 : xr.w);
      return -1 !== Vr && -1 !== Zr && Vr === (Zr + 1) % or.length || Vr === (Zr - 1) % or.length
    }

    function So(rr, Wr) {
      (function(rr) {
        let Wr = Hr(rr),
          or = rr.graph(),
          mr = or.ranksep,
          xr = or.rankalign,
          Vr = 0;
        Wr.forEach((Wr => {
          let or = Wr.reduce(((Wr, or) => {
            var mr;
            let xr = null != (mr = rr.node(or).height) ? mr : 0;
            return Wr > xr ? Wr : xr
          }), 0);
          Wr.forEach((Wr => {
            let mr = rr.node(Wr);
            mr.y = "top" === xr ? Vr + mr.height / 2 : "bottom" === xr ? Vr + or - mr.height / 2 : Vr + or / 2
          })), Vr += or + mr
        }))
      })(rr = Jr(rr)), Object.entries(Xo(rr, Wr)).forEach((Wr => {
        let [or, mr] = Wr;
        return rr.node(or).x = mr
      }))
    }
    var Eo = new WeakMap;

    function Bo(rr) {
      return Uo(rr, ir, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), rr
    }

    function No(rr, Wr, or) {
      let mr = Wr;
      for (; void 0 !== mr;) {
        let Wr = rr.parent(mr);
        if (Wr === or) return mr;
        mr = Wr
      }
    }

    function Uo(rr, Wr, or) {
      var mr;
      let xr = rr.nodes().filter((Wr => rr.children(Wr).length)),
        Vr = {};
      xr.forEach((mr => {
        let xr = rr.node(mr);
        if (xr && xr.rankdir) {
          let Zr = new vr({
            multigraph: !0,
            compound: !0
          });
          Zr.setGraph({
            rankdir: xr.rankdir
          });
          let dr = rr.children(mr);
          dr.forEach((Wr => {
            let or = {
              ...rr.node(Wr)
            };
            Zr.setNode(Wr, or);
            let xr = rr.parent(Wr);
            xr && xr !== mr && dr.includes(xr) && Zr.setParent(Wr, xr)
          }));
          let Rr = new Set;
          rr.edges().forEach((Wr => {
            let or = No(rr, Wr.v, mr),
              xr = No(rr, Wr.w, mr);
            if (or && xr && or !== xr) {
              let mr = `${or}\0${xr}`;
              Rr.has(mr) || (Rr.add(mr), Zr.setEdge(or, xr, {
                ...rr.edge(Wr)
              }))
            }
          })), Uo(Zr, Wr, or);
          let gr = fo(Zr);
          zo(gr, Wr, or, null), Do(Zr, gr);
          let Xr = 1 / 0,
            nr = 1 / 0,
            Sr = -1 / 0,
            Er = -1 / 0;
          Zr.nodes().forEach((rr => {
            if (rr === mr) return;
            let Wr = Zr.node(rr);
            Wr && "number" == typeof Wr.x && "number" == typeof Wr.y && "number" == typeof Wr.width && "number" == typeof Wr.height && (Xr = Math.min(Xr, Wr.x - Wr.width / 2), Sr = Math.max(Sr, Wr.x + Wr.width / 2), nr = Math.min(nr, Wr.y - Wr.height / 2), Er = Math.max(Er, Wr.y + Wr.height / 2))
          })), (!isFinite(Xr) || !isFinite(nr) || !isFinite(Sr) || !isFinite(Er)) && (Xr = nr = 0, Sr = Er = 0);
          let Br = Sr - Xr,
            Nr = Er - nr;
          Vr[mr] = {
            minX: Xr,
            xm: nr,
            maxX: Sr,
            Vm: Er,
            width: Br,
            height: Nr,
            offsetX: Xr,
            offsetY: nr
          }, xr._dagreClusterSubgraph = Zr
        }
      }));
      let Zr = [],
        dr = new Map;
      xr.forEach((Wr => {
        let or = rr.node(Wr);
        or && or.rankdir && Vr[Wr] && dr.set(Wr, (rr.children(Wr) || []).filter((rr => rr !== Wr)))
      }));
      let Rr = new Set([...dr.values()].flat()),
        gr = new Map;
      dr.forEach(((Wr, or) => {
        Rr.has(or) || gr.set(or, (Wr => {
          let or = [],
            mr = (rr.children(Wr) || []).filter((rr => rr !== Wr));
          for (; mr.length > 0;) {
            let Wr = mr.shift();
            or.push(Wr), (rr.children(Wr) || []).filter((rr => rr !== Wr)).forEach((rr => mr.push(rr)))
          }
          return or
        })(or))
      }));
      let Xr = new Set([...gr.values()].flat()),
        nr = rr => {
          for (let [Wr, or] of gr)
            if (or.includes(rr)) return Wr;
          return rr
        },
        Sr = [];
      rr.edges().forEach((Wr => {
        (Xr.has(Wr.v) || Xr.has(Wr.w)) && Sr.push({
          edge: Wr,
          label: rr.edge(Wr)
        })
      }));
      let Er = new Map;
      Xr.forEach((Wr => {
        let or = rr.parent(Wr);
        Er.set(Wr, "string" == typeof or ? or : void 0)
      })), gr.forEach(((Wr, or) => {
        let mr = rr.node(or),
          xr = [];
        Wr.forEach((Wr => {
          let or = rr.node(Wr);
          or && (xr.push({
            id: Wr,
            node: or,
            parent: Er.get(Wr)
          }), rr.removeNode(Wr))
        }));
        let dr = Sr.filter((rr => {
            let {
              edge: or
            } = rr;
            return Wr.includes(or.v) || Wr.includes(or.w)
          })),
          Rr = Vr[or];
        mr && (Zr.push({
          clusterId: or,
          subgraph: mr._dagreClusterSubgraph,
          bounds: Rr,
          children: Wr,
          removedNodes: xr,
          removedEdges: dr
        }), mr.width = Rr.width, mr.height = Rr.height)
      }));
      let Br = new Set;
      Sr.forEach((Wr => {
        let {
          edge: or,
          label: mr
        } = Wr, xr = nr(or.v), Vr = nr(or.w);
        if (xr !== Vr && rr.hasNode(xr) && rr.hasNode(Vr)) {
          let Wr = `${xr}\0${Vr}`;
          Br.has(Wr) || (Br.add(Wr), rr.setEdge(xr, Vr, {
            ...mr,
            width: 0,
            height: 0
          }))
        }
      }));
      let Nr = fo(rr),
        Ur = zo(Nr, Wr, or, null != (mr = Eo.get(rr)) ? mr : null);
      Eo.set(rr, Ur), Do(rr, Nr), Br.forEach((Wr => {
        let or = Wr.indexOf("\0"),
          mr = Wr.slice(0, or),
          xr = Wr.slice(or + 1);
        rr.hasEdge(mr, xr) && rr.removeEdge(mr, xr)
      })), Zr.forEach((Wr => {
        let {
          clusterId: or,
          subgraph: mr,
          bounds: xr,
          removedNodes: Vr,
          removedEdges: Zr
        } = Wr;
        var dr, Rr;
        let gr = rr.node(or),
          Xr = null != (dr = null == gr ? void 0 : gr.x) ? dr : 0,
          nr = null != (Rr = null == gr ? void 0 : gr.y) ? Rr : 0,
          Sr = (xr.minX + xr.maxX) / 2,
          Er = (xr.xm + xr.Vm) / 2;
        Vr.forEach((Wr => {
          let {
            id: or,
            node: mr,
            parent: xr
          } = Wr;
          rr.setNode(or, mr), void 0 !== xr && rr.setParent(or, xr)
        })), Zr.forEach((Wr => {
          let {
            edge: or,
            label: mr
          } = Wr;
          rr.setEdge(or, mr)
        })), mr.nodes().forEach((Wr => {
          if (Wr === or) return;
          let xr = mr.node(Wr),
            Vr = rr.node(Wr);
          Vr && xr && "number" == typeof xr.x && "number" == typeof xr.y && (Vr.x = Xr + (xr.x - Sr), Vr.y = nr + (xr.y - Er))
        })), delete gr._dagreClusterSubgraph
      })), xr.forEach((Wr => {
        var or, mr;
        let xr = rr.node(Wr),
          Zr = Vr[Wr];
        if (xr && xr.rankdir && xr._dagreClusterSubgraph && Zr) {
          let Vr = xr._dagreClusterSubgraph,
            dr = null != (or = xr.x) ? or : 0,
            Rr = null != (mr = xr.y) ? mr : 0,
            gr = (Zr.minX + Zr.maxX) / 2,
            Xr = (Zr.xm + Zr.Vm) / 2;
          Vr.nodes().forEach((or => {
            if (or === Wr) return;
            let mr = Vr.node(or),
              xr = rr.node(or);
            if (xr && mr && "number" == typeof mr.x && "number" == typeof mr.y) {
              let rr = mr.x - gr,
                Wr = mr.y - Xr;
              xr.x = dr + rr, xr.y = Rr + Wr
            }
          })), delete xr._dagreClusterSubgraph
        }
      }))
    }

    function zo(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var xr, Vr;
      let Zr = !1 !== (null == or ? void 0 : or.useDynamic),
        dr = Zr && null != (xr = null == mr ? void 0 : mr.graph) ? xr : null,
        Rr = Zr && null != (Vr = null == mr ? void 0 : mr.rawNodes) ? Vr : null;
      Wr("    makeSpaceForEdgeLabels", (() => function(rr) {
        let Wr = rr.graph();
        Wr.ranksep /= 2, rr.edges().forEach((or => {
          var mr;
          let xr = rr.edge(or);
          xr.minlen *= 2, "c" !== (null != (mr = xr.labelpos) ? mr : "r").toLowerCase() && ("TB" === Wr.rankdir || "BT" === Wr.rankdir ? xr.width += xr.labeloffset : xr.height += xr.labeloffset)
        }))
      }(rr))), Wr("    removeSelfEdges", (() => function(rr) {
        rr.edges().forEach((Wr => {
          if (Wr.v === Wr.w) {
            let or = rr.node(Wr.v);
            or.selfEdges || (or.selfEdges = []), or.selfEdges.push({
              e: Wr,
              label: rr.edge(Wr)
            }), rr.removeEdge(Wr)
          }
        }))
      }(rr))), Wr("    acyclic", (() => EW(rr, dr))), Wr("    nestingGraph.run", (() => eW(rr))), Wr("    rank", (() => cW(Jr(rr)))), Wr("    injectEdgeLabelProxies", (() => function(rr) {
        rr.edges().forEach((Wr => {
          let or = rr.edge(Wr);
          if (or.width && or.height) {
            let or = rr.node(Wr.v),
              mr = {
                rank: (rr.node(Wr.w).rank - or.rank) / 2 + or.rank,
                e: Wr
              };
            Mr(rr, "edge-proxy", mr, "_ep")
          }
        }))
      }(rr))), Wr("    removeEmptyRanks", (() => function(rr) {
        let Wr = rr.nodes().map((Wr => rr.node(Wr).rank)).filter((rr => void 0 !== rr)),
          or = Yr(Math.min, Wr),
          mr = [];
        rr.nodes().forEach((Wr => {
          let xr = rr.node(Wr).rank - or;
          mr[xr] || (mr[xr] = []), mr[xr].push(Wr)
        }));
        let xr = 0,
          Vr = rr.graph().nodeRankFactor;
        Array.from(mr).forEach(((Wr, or) => {
          void 0 === Wr && or % Vr !== 0 ? --xr : void 0 !== Wr && xr && Wr.forEach((Wr => rr.node(Wr).rank += xr))
        }))
      }(rr))), Wr("    nestingGraph.cleanup", (() => function(rr) {
        let Wr = rr.graph();
        rr.removeNode(Wr.nestingRoot), delete Wr.nestingRoot, rr.edges().forEach((Wr => {
          rr.edge(Wr).nestingEdge && rr.removeEdge(Wr)
        }))
      }(rr))), Wr("    normalizeRanks", (() => function(rr) {
        let Wr = rr.nodes().map((Wr => {
            let or = rr.node(Wr).rank;
            return void 0 === or ? Number.MAX_VALUE : or
          })),
          or = Yr(Math.min, Wr);
        rr.nodes().forEach((Wr => {
          let mr = rr.node(Wr);
          Object.hasOwn(mr, "rank") && (mr.rank -= or)
        }))
      }(rr))), Wr("    assignRankMinMax", (() => function(rr) {
        let Wr = 0;
        rr.nodes().forEach((or => {
          let mr = rr.node(or);
          mr.borderTop && (mr.minRank = rr.node(mr.borderTop).rank, mr.maxRank = rr.node(mr.borderBottom).rank, Wr = Math.max(Wr, mr.maxRank))
        })), rr.graph().maxRank = Wr
      }(rr))), Wr("    removeEdgeLabelProxies", (() => function(rr) {
        rr.nodes().forEach((Wr => {
          let or = rr.node(Wr);
          if ("edge-proxy" === or.dummy) {
            let mr = or;
            rr.edge(mr.e).labelRank = or.rank, rr.removeNode(Wr)
          }
        }))
      }(rr))), Wr("    normalize.run", (() => BW(rr))), Wr("    parentDummyChains", (() => tW(rr))), Wr("    addBorderSegments", (() => vW(rr))), Wr("    order", (() => oo(rr, or, Rr))), Wr("    insertSelfEdges", (() => function(rr) {
        Hr(rr).forEach((Wr => {
          let or = 0;
          Wr.forEach(((Wr, mr) => {
            let xr = rr.node(Wr);
            "number" != typeof xr.rank && (xr.rank = 0), xr.order = mr + or, (xr.selfEdges || []).forEach((Wr => {
              Mr(rr, "selfedge", {
                width: Wr.label.width,
                height: Wr.label.height,
                rank: xr.rank,
                order: mr + ++or,
                e: Wr.e,
                edgeLabel: Wr.label
              }, "_se"), (!Array.isArray(Wr.label.points) || 7 !== Wr.label.points.length) && (Wr.label.points = [{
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
            })), delete xr.selfEdges
          }))
        }))
      }(rr))), Wr("    adjustCoordinateSystem", (() => function(rr) {
        var Wr;
        let or = null == (Wr = rr.graph().rankdir) ? void 0 : Wr.toLowerCase();
        ("lr" === or || "rl" === or) && qW(rr)
      }(rr))), Wr("    position", (() => So(rr, or.corePath))), Wr("    positionSelfEdges", (() => function(rr) {
        rr.nodes().forEach((Wr => {
          let or = rr.node(Wr),
            mr = rr => "number" == typeof rr && isFinite(rr);
          if ("selfedge" === or.dummy) {
            let xr = or,
              Vr = rr.node(xr.e.v),
              Zr = mr(null == Vr ? void 0 : Vr.x) ? Vr.x : 0,
              dr = mr(null == Vr ? void 0 : Vr.y) ? Vr.y : 0,
              Rr = mr(null == Vr ? void 0 : Vr.width) ? Vr.width : 0,
              gr = mr(null == Vr ? void 0 : Vr.height) ? Vr.height : 0,
              Xr = mr(or.x) ? or.x : Zr,
              nr = mr(or.y) ? or.y : dr,
              Sr = Rr / 2,
              Er = gr / 2;
            xr.edgeLabel.points = [{
              x: Xr + Sr,
              y: nr - Er
            }, {
              x: Xr + Sr,
              y: nr - Er
            }, {
              x: Xr,
              y: nr
            }, {
              x: Xr - Sr,
              y: nr + Er
            }, {
              x: Xr - Sr,
              y: nr + Er
            }, {
              x: Xr,
              y: nr
            }, {
              x: Xr,
              y: nr
            }], xr.edgeLabel.x = Xr, xr.edgeLabel.y = nr, rr.setEdge(xr.e, xr.edgeLabel), rr.removeNode(Wr)
          } else or && Array.isArray(or.selfEdges) && or.selfEdges.forEach((rr => {
            if (!Array.isArray(rr.label.points) || 7 !== rr.label.points.length) {
              let Wr = mr(or.x) ? or.x : 0,
                xr = mr(or.y) ? or.y : 0,
                Vr = (mr(or.width) ? or.width : 0) / 2,
                Zr = (mr(or.height) ? or.height : 0) / 2;
              rr.label.points = [{
                x: Wr + Vr,
                y: xr - Zr
              }, {
                x: Wr + Vr,
                y: xr - Zr
              }, {
                x: Wr,
                y: xr
              }, {
                x: Wr - Vr,
                y: xr + Zr
              }, {
                x: Wr - Vr,
                y: xr + Zr
              }, {
                x: Wr,
                y: xr
              }, {
                x: Wr,
                y: xr
              }]
            }
          }))
        }))
      }(rr)));
      let gr = JSON.parse(JSON.stringify(rr._nodes));
      return Wr("    removeBorderNodes", (() => function(rr) {
        rr.nodes().forEach((Wr => {
          if (rr.children(Wr).length) {
            let or = rr.node(Wr),
              mr = rr.node(or.borderTop),
              xr = rr.node(or.borderBottom),
              Vr = rr.node(or.borderLeft[or.borderLeft.length - 1]),
              Zr = rr.node(or.borderRight[or.borderRight.length - 1]);
            or.width = Math.abs(Zr.x - Vr.x), or.height = Math.abs(xr.y - mr.y), or.x = Vr.x + or.width / 2, or.y = mr.y + or.height / 2
          }
        })), rr.nodes().forEach((Wr => {
          "border" === rr.node(Wr).dummy && rr.removeNode(Wr)
        }))
      }(rr))), Wr("    normalize.undo", (() => function(rr) {
        rr.graph().dummyChains.forEach((Wr => {
          let or, mr = rr.node(Wr),
            xr = mr.edgeLabel;
          for (rr.setEdge(mr.edgeObj, xr); mr.dummy;) or = rr.successors(Wr)[0], rr.removeNode(Wr), xr.points.push({
            x: mr.x,
            y: mr.y
          }), "edge-label" === mr.dummy && (xr.x = mr.x, xr.y = mr.y, xr.width = mr.width, xr.height = mr.height), Wr = or, mr = rr.node(Wr)
        }))
      }(rr))), Wr("    fixupEdgeLabelCoords", (() => function(rr) {
        rr.edges().forEach((Wr => {
          let or = rr.edge(Wr);
          if (Object.hasOwn(or, "x")) switch (("l" === or.labelpos || "r" === or.labelpos) && (or.width -= or.labeloffset), or.labelpos) {
            case "l":
              or.x -= or.width / 2 + or.labeloffset;
              break;
            case "r":
              or.x += or.width / 2 + or.labeloffset
          }
        }))
      }(rr))), Wr("    undoCoordinateSystem", (() => JW(rr))), Wr("    translateGraph", (() => function(rr) {
        let Wr = Number.POSITIVE_INFINITY,
          or = 0,
          mr = Number.POSITIVE_INFINITY,
          xr = 0,
          Vr = rr.graph(),
          Zr = Vr.marginx || 0,
          dr = Vr.marginy || 0;

        function Rr(rr) {
          let Vr = rr.x,
            Zr = rr.y,
            dr = rr.width,
            Rr = rr.height;
          Wr = Math.min(Wr, Vr - dr / 2), or = Math.max(or, Vr + dr / 2), mr = Math.min(mr, Zr - Rr / 2), xr = Math.max(xr, Zr + Rr / 2)
        }
        rr.nodes().forEach((Wr => Rr(rr.node(Wr)))), rr.edges().forEach((Wr => {
          let or = rr.edge(Wr);
          Object.hasOwn(or, "x") && Rr(or)
        })), Wr -= Zr, mr -= dr, rr.nodes().forEach((or => {
          let xr = rr.node(or);
          xr.x -= Wr, xr.y -= mr
        })), rr.edges().forEach((or => {
          let xr = rr.edge(or);
          xr.points.forEach((rr => {
            rr.x -= Wr, rr.y -= mr
          })), Object.hasOwn(xr, "x") && (xr.x -= Wr), Object.hasOwn(xr, "y") && (xr.y -= mr)
        })), Vr.width = or - Wr + Zr, Vr.height = xr - mr + dr
      }(rr))), Wr("    assignNodeIntersects", (() => function(rr) {
        rr.edges().forEach((Wr => {
          if (Wr.v === Wr.w) return;
          let or, mr, xr = rr.edge(Wr),
            Vr = rr.node(Wr.v),
            Zr = rr.node(Wr.w);
          xr.points ? (or = xr.points[0], mr = xr.points[xr.points.length - 1]) : (xr.points = [], or = Zr, mr = Vr), xr.points.unshift(qr(Vr, or)), xr.points.push(qr(Zr, mr))
        }))
      }(rr))), Wr("    reversePoints", (() => function(rr) {
        rr.edges().forEach((Wr => {
          let or = rr.edge(Wr);
          or.reversed && or.points.reverse()
        }))
      }(rr))), Wr("    acyclic.undo", (() => function(rr) {
        rr.edges().forEach((Wr => {
          let or = rr.edge(Wr);
          if (or.reversed) {
            rr.removeEdge(Wr);
            let mr = or.forwardName;
            delete or.reversed, delete or.forwardName, rr.setEdge(Wr.w, Wr.v, or, mr)
          }
        }))
      }(rr))), {
        graph: rr,
        rawNodes: gr
      }
    }

    function Do(rr, Wr) {
      rr.nodes().forEach((or => {
        let mr = rr.node(or),
          xr = Wr.node(or);
        mr && (mr.x = xr.x, mr.y = xr.y, mr.order = xr.order, mr.rank = xr.rank, Wr.children(or).length && (mr.width = xr.width, mr.height = xr.height))
      })), rr.edges().forEach((or => {
        let mr = rr.edge(or),
          xr = Wr.edge(or);
        mr.points = xr.points, Object.hasOwn(xr, "x") && (mr.x = xr.x, mr.y = xr.y)
      })), rr.graph().width = Wr.graph().width, rr.graph().height = Wr.graph().height
    }
    var po = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Ko = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Lo = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Qo = ["width", "height", "rank"],
      Fo = {
        width: 0,
        height: 0
      },
      ao = ["minlen", "weight", "width", "height", "labeloffset"],
      Co = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Ao = ["labelpos"];

    function fo(rr) {
      let Wr = new vr({
          multigraph: !0,
          compound: !0
        }),
        or = Oo(rr.graph());
      return Wr.setGraph(Object.assign({}, Ko, wo(or, po), WW(or, Lo))), rr.nodes().forEach((or => {
        let mr = wo(Oo(rr.node(or)), Qo);
        Object.keys(Fo).forEach((rr => {
          void 0 === mr[rr] && (mr[rr] = Fo[rr])
        })), Wr.setNode(or, mr);
        let xr = rr.parent(or);
        void 0 !== xr && Wr.setParent(or, xr)
      })), rr.edges().forEach((or => {
        let mr = Oo(rr.edge(or));
        Wr.setEdge(or, Object.assign({}, Co, wo(mr, ao), WW(mr, Ao)))
      })), Wr
    }

    function wo(rr, Wr) {
      return oW(WW(rr, Wr), Number)
    }

    function Oo(rr) {
      let Wr = {};
      return rr && Object.entries(rr).forEach((rr => {
        let [or, mr] = rr;
        "string" == typeof or && (or = or.toLowerCase()), Wr[or] = mr
      })), Wr
    }

    function ko(rr) {
      let Wr = Hr(rr),
        or = new vr({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return rr.nodes().forEach((Wr => {
        or.setNode(Wr, {
          label: Wr
        }), or.setParent(Wr, "layer" + rr.node(Wr).rank)
      })), rr.edges().forEach((rr => or.setEdge(rr.v, rr.w, {}, rr.name))), Wr.forEach(((rr, Wr) => {
        let mr = "layer" + Wr;
        or.setNode(mr, {
          rank: "same"
        }), rr.reduce(((rr, Wr) => (or.setEdge(rr, Wr, {
          style: "invis"
        }), Wr)))
      })), or
    }
    var ho = {
        time: yr,
        notime: ir
      },
      co = {
        graphlib: Vr,
        version: VW,
        layout: Bo,
        debug: ko,
        util: {
          time: yr,
          notime: ir
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);