/*! For license information please see bvbs3a.152.71f88958.chunk.js.LICENSE.txt */
export const id = 152;
export const ids = [152];
export const modules = {
  8803: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      Graph: () => kx,
      debug: () => DH,
      default: () => XH,
      graphlib: () => vx,
      layout: () => PH,
      util: () => FH,
      version: () => vE
    });
    var Kx = Object.defineProperty,
      rx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Kx(xx, Ex, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Hx
      }) : xx[Ex] = Hx)(xx, "symbol" != typeof Ex ? Ex + "" : Ex, Hx),
      vx = {};
    ((xx, Ex) => {
      for (var Hx in Ex) Kx(xx, Hx, {
        get: Ex[Hx],
        enumerable: !0
      })
    })(vx, {
      Graph: () => kx,
      alg: () => Sx
    });
    var Bx = Object.defineProperty,
      ox = (xx, Ex) => {
        for (var Hx in Ex) Bx(xx, Hx, {
          get: Ex[Hx],
          enumerable: !0
        })
      },
      fx = class {
        constructor(xx) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, xx && (this._isDirected = !("directed" in xx) || xx.directed, this._isMultigraph = "multigraph" in xx && xx.multigraph, this._isCompound = "compound" in xx && xx.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(xx) {
          return this._label = xx, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(xx) {
          return this._defaultNodeLabelFn = "function" != typeof xx ? () => xx : xx, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((xx => 0 === Object.keys(this._in[xx]).length))
        }
        sinks() {
          return this.nodes().filter((xx => 0 === Object.keys(this._out[xx]).length))
        }
        setNodes(xx, Ex) {
          return xx.forEach((xx => {
            void 0 !== Ex ? this.setNode(xx, Ex) : this.setNode(xx)
          })), this
        }
        setNode(xx, Ex) {
          return xx in this._nodes ? (arguments.length > 1 && (this._nodes[xx] = Ex), this) : (this._nodes[xx] = arguments.length > 1 ? Ex : this._defaultNodeLabelFn(xx), this._isCompound && (this._parent[xx] = "\0", this._children[xx] = {}, this._children["\0"][xx] = !0), this._in[xx] = {}, this._preds[xx] = {}, this._out[xx] = {}, this._sucs[xx] = {}, ++this._nodeCount, this)
        }
        node(xx) {
          return this._nodes[xx]
        }
        hasNode(xx) {
          return xx in this._nodes
        }
        removeNode(xx) {
          if (xx in this._nodes) {
            let Ex = xx => this.removeEdge(this._edgeObjs[xx]);
            delete this._nodes[xx], this._isCompound && (this._removeFromParentsChildList(xx), delete this._parent[xx], this.children(xx).forEach((xx => {
              this.setParent(xx)
            })), delete this._children[xx]), Object.keys(this._in[xx]).forEach(Ex), delete this._in[xx], delete this._preds[xx], Object.keys(this._out[xx]).forEach(Ex), delete this._out[xx], delete this._sucs[xx], --this._nodeCount
          }
          return this
        }
        setParent(xx, Ex) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Ex) Ex = "\0";
          else {
            for (let Hx = Ex += ""; void 0 !== Hx; Hx = this.parent(Hx))
              if (Hx === xx) throw new Error("Setting " + Ex + " as parent of " + xx + " would create a cycle");
            this.setNode(Ex)
          }
          return this.setNode(xx), this._removeFromParentsChildList(xx), this._parent[xx] = Ex, this._children[Ex][xx] = !0, this
        }
        parent(xx) {
          if (this._isCompound) {
            let Ex = this._parent[xx];
            if ("\0" !== Ex) return Ex
          }
        }
        children() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Ex = this._children[xx];
            if (Ex) return Object.keys(Ex)
          } else {
            if ("\0" === xx) return this.nodes();
            if (this.hasNode(xx)) return []
          }
          return []
        }
        predecessors(xx) {
          let Ex = this._preds[xx];
          if (Ex) return Object.keys(Ex)
        }
        successors(xx) {
          let Ex = this._sucs[xx];
          if (Ex) return Object.keys(Ex)
        }
        neighbors(xx) {
          let Ex = this.predecessors(xx);
          if (Ex) {
            let Hx = new Set(Ex),
              Kx = this.successors(xx);
            if (Kx)
              for (let xx of Kx) Hx.add(xx);
            return Array.from(Hx.values())
          }
        }
        isLeaf(xx) {
          var Ex;
          let Hx;
          return Hx = this.isDirected() ? this.successors(xx) : this.neighbors(xx), 0 === (null != (Ex = null == Hx ? void 0 : Hx.length) ? Ex : 0)
        }
        filterNodes(xx) {
          let Ex = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Ex.setGraph(this.graph()), Object.entries(this._nodes).forEach((Hx => {
            let [Kx, rx] = Hx;
            xx(Kx) && Ex.setNode(Kx, rx)
          })), Object.values(this._edgeObjs).forEach((xx => {
            Ex.hasNode(xx.v) && Ex.hasNode(xx.w) && Ex.setEdge(xx, this.edge(xx))
          }));
          let Hx = {},
            Kx = xx => {
              let rx = this.parent(xx);
              return !rx || Ex.hasNode(rx) ? (Hx[xx] = rx, rx) : rx in Hx ? Hx[rx] : Kx(rx)
            };
          return this._isCompound && Ex.nodes().forEach((xx => Ex.setParent(xx, Kx(xx)))), Ex
        }
        setDefaultEdgeLabel(xx) {
          return this._defaultEdgeLabelFn = "function" != typeof xx ? () => xx : xx, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(xx, Ex) {
          return xx.reduce(((xx, Hx) => (void 0 !== Ex ? this.setEdge(xx, Hx, Ex) : this.setEdge(xx, Hx), Hx))), this
        }
        setEdge(xx, Ex, Hx, Kx) {
          let rx, vx, Bx, ox, fx = !1;
          "object" == typeof xx && null !== xx && "v" in xx ? (rx = xx.v, vx = xx.w, Bx = xx.name, 2 === arguments.length && (ox = Ex, fx = !0)) : (rx = xx, vx = Ex, Bx = Kx, arguments.length > 2 && (ox = Hx, fx = !0)), rx = "" + rx, vx = "" + vx, void 0 !== Bx && (Bx = "" + Bx);
          let Tx = px(this._isDirected, rx, vx, Bx);
          if (Tx in this._edgeLabels) return fx && (this._edgeLabels[Tx] = ox), this;
          if (void 0 !== Bx && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(rx), this.setNode(vx), this._edgeLabels[Tx] = fx ? ox : this._defaultEdgeLabelFn(rx, vx, Bx);
          let hx = function(xx, Ex, Hx, Kx) {
            let rx = "" + Ex,
              vx = "" + Hx;
            if (!xx && rx > vx) {
              let xx = rx;
              rx = vx, vx = xx
            }
            let Bx = {
              v: rx,
              w: vx
            };
            return Kx && (Bx.name = Kx), Bx
          }(this._isDirected, rx, vx, Bx);
          return rx = hx.v, vx = hx.w, Object.freeze(hx), this._edgeObjs[Tx] = hx, cx(this._preds[vx], rx), cx(this._sucs[rx], vx), this._in[vx][Tx] = hx, this._out[rx][Tx] = hx, this._edgeCount++, this
        }
        edge(xx, Ex, Hx) {
          let Kx = 1 === arguments.length ? hx(this._isDirected, xx) : px(this._isDirected, xx, Ex, Hx);
          return this._edgeLabels[Kx]
        }
        edgeAsObj(xx, Ex, Hx) {
          let Kx = 1 === arguments.length ? this.edge(xx) : this.edge(xx, Ex, Hx);
          return "object" != typeof Kx || null === Kx ? {
            label: Kx
          } : Kx
        }
        hasEdge(xx, Ex, Hx) {
          return (1 === arguments.length ? hx(this._isDirected, xx) : px(this._isDirected, xx, Ex, Hx)) in this._edgeLabels
        }
        removeEdge(xx, Ex, Hx) {
          let Kx = 1 === arguments.length ? hx(this._isDirected, xx) : px(this._isDirected, xx, Ex, Hx),
            rx = this._edgeObjs[Kx];
          if (rx) {
            let xx = rx.v,
              Ex = rx.w;
            delete this._edgeLabels[Kx], delete this._edgeObjs[Kx], Tx(this._preds[Ex], xx), Tx(this._sucs[xx], Ex), delete this._in[Ex][Kx], delete this._out[xx][Kx], this._edgeCount--
          }
          return this
        }
        inEdges(xx, Ex) {
          return this.isDirected() ? this.filterEdges(this._in[xx], xx, Ex) : this.nodeEdges(xx, Ex)
        }
        outEdges(xx, Ex) {
          return this.isDirected() ? this.filterEdges(this._out[xx], xx, Ex) : this.nodeEdges(xx, Ex)
        }
        nodeEdges(xx, Ex) {
          if (xx in this._nodes) return this.filterEdges({
            ...this._in[xx],
            ...this._out[xx]
          }, xx, Ex)
        }
        _removeFromParentsChildList(xx) {
          delete this._children[this._parent[xx]][xx]
        }
        filterEdges(xx, Ex, Hx) {
          if (!xx) return;
          let Kx = Object.values(xx);
          return Hx ? Kx.filter((xx => xx.v === Ex && xx.w === Hx || xx.v === Hx && xx.w === Ex)) : Kx
        }
      };

    function cx(xx, Ex) {
      xx[Ex] ? xx[Ex]++ : xx[Ex] = 1
    }

    function Tx(xx, Ex) {
      void 0 !== xx[Ex] && !--xx[Ex] && delete xx[Ex]
    }

    function px(xx, Ex, Hx, Kx) {
      let rx = "" + Ex,
        vx = "" + Hx;
      if (!xx && rx > vx) {
        let xx = rx;
        rx = vx, vx = xx
      }
      return rx + "\x01" + vx + "\x01" + (void 0 === Kx ? "\0" : Kx)
    }

    function hx(xx, Ex) {
      return px(xx, Ex.v, Ex.w, Ex.name)
    }

    function Px(xx) {
      let Ex = {
          options: {
            directed: xx.isDirected(),
            multigraph: xx.isMultigraph(),
            compound: xx.isCompound()
          },
          nodes: Zx(xx),
          edges: jx(xx)
        },
        Hx = xx.graph();
      return void 0 !== Hx && (Ex.value = structuredClone(Hx)), Ex
    }

    function Zx(xx) {
      return xx.nodes().map((Ex => {
        let Hx = xx.node(Ex),
          Kx = xx.parent(Ex),
          rx = {
            v: Ex
          };
        return void 0 !== Hx && (rx.value = Hx), void 0 !== Kx && (rx.parent = Kx), rx
      }))
    }

    function jx(xx) {
      return xx.edges().map((Ex => {
        let Hx = xx.edge(Ex),
          Kx = {
            v: Ex.v,
            w: Ex.w
          };
        return void 0 !== Ex.name && (Kx.name = Ex.name), void 0 !== Hx && (Kx.value = Hx), Kx
      }))
    }

    function Yx(xx) {
      let Ex = new fx(xx.options);
      return void 0 !== xx.value && Ex.setGraph(xx.value), xx.nodes.forEach((xx => {
        Ex.setNode(xx.v, xx.value), xx.parent && Ex.setParent(xx.v, xx.parent)
      })), xx.edges.forEach((xx => {
        Ex.setEdge({
          v: xx.v,
          w: xx.w,
          name: xx.name
        }, xx.value)
      })), Ex
    }
    ox({}, {
      read: () => Yx,
      write: () => Px
    });
    var Sx = {};
    ox(Sx, {
      CycleException: () => Dx,
      bellmanFord: () => Gx,
      components: () => ux,
      dijkstra: () => tx,
      dijkstraAll: () => Ax,
      findCycles: () => Qx,
      floydWarshall: () => wx,
      isAcyclic: () => Xx,
      postorder: () => Ix,
      preorder: () => lx,
      prim: () => yx,
      shortestPaths: () => Ux,
      tarjan: () => bx,
      topsort: () => Fx
    });
    var dx = () => 1;

    function Gx(xx, Ex, Hx, Kx) {
      return function(xx, Ex, Hx, Kx) {
        let rx, vx = {},
          Bx = 0,
          ox = xx.nodes(),
          fx = function(xx) {
            let Ex = vx[xx.v],
              Kx = vx[xx.w];
            if (!Ex || !Kx) return;
            let Bx = Hx(xx);
            Ex.distance + Bx < Kx.distance && (vx[xx.w] = {
              distance: Ex.distance + Bx,
              predecessor: xx.v
            }, rx = !0)
          },
          cx = function() {
            ox.forEach((function(xx) {
              Kx(xx).forEach((function(Ex) {
                let Hx = Ex.v === xx ? Ex.v : Ex.w,
                  Kx = Hx === Ex.v ? Ex.w : Ex.v;
                fx({
                  v: Hx,
                  w: Kx
                })
              }))
            }))
          };
        ox.forEach((function(xx) {
          let Hx = xx === Ex ? 0 : Number.POSITIVE_INFINITY;
          vx[xx] = {
            distance: Hx,
            predecessor: ""
          }
        }));
        let Tx = ox.length;
        for (let px = 1; px < Tx && (rx = !1, Bx++, cx(), rx); px++);
        if (Bx === Tx - 1 && (rx = !1, cx(), rx)) throw new Error("The graph contains a negative weight cycle");
        return vx
      }(xx, String(Ex), Hx || dx, Kx || function(Ex) {
        var Hx;
        return null != (Hx = xx.outEdges(Ex)) ? Hx : []
      })
    }

    function ux(xx) {
      let Ex, Hx = {},
        Kx = [];

      function rx(Kx) {
        var vx, Bx;
        Kx in Hx || (Hx[Kx] = !0, Ex.push(Kx), null == (vx = xx.successors(Kx)) || vx.forEach(rx), null == (Bx = xx.predecessors(Kx)) || Bx.forEach(rx))
      }
      return xx.nodes().forEach((function(xx) {
        Ex = [], rx(xx), Ex.length && Kx.push(Ex)
      })), Kx
    }
    var ax = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((xx => xx.key))
        }
        has(xx) {
          return xx in this._keyIndices
        }
        priority(xx) {
          let Ex = this._keyIndices[xx];
          if (void 0 !== Ex) return this._arr[Ex].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(xx, Ex) {
          let Hx = this._keyIndices,
            Kx = String(xx);
          if (!(Kx in Hx)) {
            let xx = this._arr,
              rx = xx.length;
            return Hx[Kx] = rx, xx.push({
              key: Kx,
              priority: Ex
            }), this._decrease(rx), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let xx = this._arr.pop();
          return delete this._keyIndices[xx.key], this._heapify(0), xx.key
        }
        decrease(xx, Ex) {
          let Hx = this._keyIndices[xx];
          if (void 0 === Hx) throw new Error(`Key not found: ${xx}`);
          let Kx = this._arr[Hx].priority;
          if (Ex > Kx) throw new Error(`New priority is greater than current priority. Key: ${xx} Old: ${Kx} New: ${Ex}`);
          this._arr[Hx].priority = Ex, this._decrease(Hx)
        }
        _heapify(xx) {
          let Ex = this._arr,
            Hx = 2 * xx,
            Kx = Hx + 1,
            rx = xx;
          Hx < Ex.length && (rx = Ex[Hx].priority < Ex[rx].priority ? Hx : rx, Kx < Ex.length && (rx = Ex[Kx].priority < Ex[rx].priority ? Kx : rx), rx !== xx && (this._swap(xx, rx), this._heapify(rx)))
        }
        _decrease(xx) {
          let Ex, Hx = this._arr,
            Kx = Hx[xx].priority;
          for (; 0 !== xx && (Ex = xx >> 1, !(Hx[Ex].priority < Kx));) this._swap(xx, Ex), xx = Ex
        }
        _swap(xx, Ex) {
          let Hx = this._arr,
            Kx = this._keyIndices,
            rx = Hx[xx],
            vx = Hx[Ex];
          Hx[xx] = vx, Hx[Ex] = rx, Kx[vx.key] = xx, Kx[rx.key] = Ex
        }
      },
      Rx = () => 1;

    function tx(xx, Ex, Hx, Kx) {
      return function(xx, Ex, Hx, Kx) {
        let rx, vx, Bx = {},
          ox = new ax,
          fx = function(xx) {
            let Ex = xx.v !== rx ? xx.v : xx.w,
              Kx = Bx[Ex];
            if (!Kx) return;
            let fx = Hx(xx),
              cx = vx.distance + fx;
            if (fx < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + xx + " Weight: " + fx);
            cx < Kx.distance && (Kx.distance = cx, Kx.predecessor = rx, ox.decrease(Ex, cx))
          };
        for (xx.nodes().forEach((function(xx) {
            let Hx = xx === Ex ? 0 : Number.POSITIVE_INFINITY;
            Bx[xx] = {
              distance: Hx,
              predecessor: ""
            }, ox.add(xx, Hx)
          })); ox.size() > 0;) {
          rx = ox.removeMin();
          let xx = Bx[rx];
          if (!xx || xx.distance === Number.POSITIVE_INFINITY) break;
          vx = xx, Kx(rx).forEach(fx)
        }
        return Bx
      }(xx, String(Ex), Hx || Rx, Kx || function(Ex) {
        var Hx;
        return null != (Hx = xx.outEdges(Ex)) ? Hx : []
      })
    }

    function Ax(xx, Ex, Hx) {
      return xx.nodes().reduce((function(Kx, rx) {
        return Kx[rx] = tx(xx, rx, Ex, Hx), Kx
      }), {})
    }

    function bx(xx) {
      let Ex = 0,
        Hx = [],
        Kx = {},
        rx = [];

      function vx(Bx) {
        var ox;
        let fx = Kx[Bx] = {
          onStack: !0,
          lowlink: Ex,
          index: Ex++
        };
        if (Hx.push(Bx), null == (ox = xx.successors(Bx)) || ox.forEach((function(xx) {
            if (xx in Kx) {
              let Ex = Kx[xx];
              null != Ex && Ex.onStack && (fx.lowlink = Math.min(fx.lowlink, Ex.index))
            } else {
              vx(xx);
              let Ex = Kx[xx];
              Ex && (fx.lowlink = Math.min(fx.lowlink, Ex.lowlink))
            }
          })), fx.lowlink === fx.index) {
          let xx, Ex = [];
          do {
            xx = Hx.pop();
            let rx = Kx[xx];
            rx && (rx.onStack = !1), Ex.push(xx)
          } while (Bx !== xx);
          rx.push(Ex)
        }
      }
      return xx.nodes().forEach((function(xx) {
        xx in Kx || vx(xx)
      })), rx
    }

    function Qx(xx) {
      return bx(xx).filter((function(Ex) {
        var Hx;
        let Kx = Ex[0];
        return !!Kx && (Ex.length > 1 || 1 === Ex.length && (null != (Hx = xx.outEdges(Kx, Kx)) ? Hx : []).length > 0)
      }))
    }
    var nx = () => 1;

    function wx(xx, Ex, Hx) {
      return function(xx, Ex, Hx) {
        let Kx = {},
          rx = xx.nodes();
        return rx.forEach((function(xx) {
          let vx = {};
          Kx[xx] = vx, vx[xx] = {
            distance: 0,
            predecessor: ""
          }, rx.forEach((function(Ex) {
            xx !== Ex && (vx[Ex] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Hx(xx).forEach((function(Hx) {
            let Kx = Hx.v === xx ? Hx.w : Hx.v,
              rx = Ex(Hx);
            vx[Kx] = {
              distance: rx,
              predecessor: xx
            }
          }))
        })), rx.forEach((function(xx) {
          let Ex = Kx[xx];
          Ex && rx.forEach((function(Hx) {
            let vx = Kx[Hx];
            vx && rx.forEach((function(Hx) {
              let Kx = vx[xx],
                rx = Ex[Hx],
                Bx = vx[Hx];
              if (Kx && rx && Bx) {
                let xx = Kx.distance + rx.distance;
                xx < Bx.distance && (Bx.distance = xx, Bx.predecessor = rx.predecessor)
              }
            }))
          }))
        })), Kx
      }(xx, Ex || nx, Hx || function(Ex) {
        var Hx;
        return null != (Hx = xx.outEdges(Ex)) ? Hx : []
      })
    }
    var Dx = class extends Error {
      constructor(xx) {
        super(xx), this.name = "CycleException"
      }
    };

    function Fx(xx) {
      let Ex = {},
        Hx = {},
        Kx = [];
      if (xx.sinks().forEach((function rx(vx) {
          var Bx;
          if (vx in Hx) throw new Dx;
          vx in Ex || (Hx[vx] = !0, Ex[vx] = !0, null == (Bx = xx.predecessors(vx)) || Bx.forEach(rx), delete Hx[vx], Kx.push(vx))
        })), Object.keys(Ex).length !== xx.nodeCount()) throw new Dx;
      return Kx
    }

    function Xx(xx) {
      try {
        Fx(xx)
      } catch (Ex) {
        if (Ex instanceof Dx) return !1;
        throw Ex
      }
      return !0
    }

    function qx(xx, Ex, Hx, Kx, rx) {
      Array.isArray(Ex) || (Ex = [Ex]);
      let vx = Ex => {
          var Hx;
          return null != (Hx = xx.isDirected() ? xx.successors(Ex) : xx.neighbors(Ex)) ? Hx : []
        },
        Bx = {};
      return Ex.forEach((function(Ex) {
        if (!xx.hasNode(Ex)) throw new Error("Graph does not have node: " + Ex);
        rx = gx(xx, Ex, "post" === Hx, Bx, vx, Kx, rx)
      })), rx
    }

    function gx(xx, Ex, Hx, Kx, rx, vx, Bx) {
      return Ex in Kx || (Kx[Ex] = !0, Hx || (Bx = vx(Bx, Ex)), rx(Ex).forEach((function(Ex) {
        Bx = gx(xx, Ex, Hx, Kx, rx, vx, Bx)
      })), Hx && (Bx = vx(Bx, Ex))), Bx
    }

    function Vx(xx, Ex, Hx) {
      return qx(xx, Ex, Hx, (function(xx, Ex) {
        return xx.push(Ex), xx
      }), [])
    }

    function Ix(xx, Ex) {
      return Vx(xx, Ex, "post")
    }

    function lx(xx, Ex) {
      return Vx(xx, Ex, "pre")
    }

    function yx(xx, Ex) {
      var Hx;
      let Kx, rx = new fx,
        vx = {},
        Bx = new ax;

      function ox(xx) {
        let Hx = xx.v === Kx ? xx.w : xx.v,
          rx = Bx.priority(Hx);
        if (void 0 !== rx) {
          let ox = Ex(xx);
          ox < rx && (vx[Hx] = Kx, Bx.decrease(Hx, ox))
        }
      }
      if (0 === xx.nodeCount()) return rx;
      xx.nodes().forEach((function(xx) {
        Bx.add(xx, Number.POSITIVE_INFINITY), rx.setNode(xx)
      }));
      let cx = xx.nodes()[0];
      void 0 !== cx && Bx.decrease(cx, 0);
      let Tx = !1;
      for (; Bx.size() > 0;) {
        if (Kx = Bx.removeMin(), Kx in vx) rx.setEdge(Kx, vx[Kx]);
        else {
          if (Tx) throw new Error("Input graph is not connected: " + xx);
          Tx = !0
        }
        null == (Hx = xx.nodeEdges(Kx)) || Hx.forEach(ox)
      }
      return rx
    }

    function Ux(xx, Ex, Hx, Kx) {
      return function(xx, Ex, Hx, Kx) {
        if (void 0 === Hx) return tx(xx, Ex, Hx, Kx);
        let rx = !1,
          vx = xx.nodes();
        for (let Bx = 0; Bx < vx.length; Bx++) {
          let ox = vx[Bx];
          if (void 0 === ox) continue;
          let fx = Kx(ox);
          for (let xx = 0; xx < fx.length; xx++) {
            let Ex = fx[xx];
            if (!Ex) continue;
            let Kx = Ex.v === ox ? Ex.v : Ex.w;
            Hx({
              v: Kx,
              w: Kx === Ex.v ? Ex.w : Ex.v
            }) < 0 && (rx = !0)
          }
          if (rx) return Gx(xx, Ex, Hx, Kx)
        }
        return tx(xx, Ex, Hx, Kx)
      }(xx, Ex, Hx, null != Kx ? Kx : Ex => {
        var Hx;
        return null != (Hx = xx.outEdges(Ex)) ? Hx : []
      })
    }
    var kx = fx;

    function Mx(xx, Ex, Hx, Kx) {
      let rx = Kx;
      for (; xx.hasNode(rx);) rx = sx(Kx);
      return Hx.dummy = Ex, xx.setNode(rx, Hx), rx
    }

    function Jx(xx) {
      let Ex = new kx({
        multigraph: xx.isMultigraph()
      }).setGraph(xx.graph());
      return xx.nodes().forEach((Hx => {
        xx.children(Hx).length || Ex.setNode(Hx, xx.node(Hx))
      })), xx.edges().forEach((Hx => {
        Ex.setEdge(Hx, xx.edge(Hx))
      })), Ex
    }

    function ex(xx, Ex) {
      let Hx, Kx, rx = xx.x,
        vx = xx.y,
        Bx = Ex.x - rx,
        ox = Ex.y - vx,
        fx = xx.width / 2,
        cx = xx.height / 2;
      if (!Bx && !ox) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(ox) * fx > Math.abs(Bx) * cx ? (ox < 0 && (cx = -cx), Hx = cx * Bx / ox, Kx = cx) : (Bx < 0 && (fx = -fx), Hx = fx, Kx = fx * ox / Bx), {
        x: rx + Hx,
        y: vx + Kx
      }
    }

    function mx(xx) {
      let Ex = xE(ix(xx) + 1).map((() => []));
      return xx.nodes().forEach((Hx => {
        let Kx = xx.node(Hx),
          rx = Kx.rank;
        void 0 !== rx && (Ex[rx] || (Ex[rx] = []), Ex[rx][Kx.order] = Hx)
      })), Ex
    }

    function Lx(xx, Ex, Hx, Kx) {
      let rx = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (rx.rank = Hx, rx.order = Kx), Mx(xx, "border", rx, Ex)
    }
    var Ox = 65535;

    function Wx(xx, Ex) {
      if (Ex.length > Ox) {
        let Hx = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ox,
            Hx = [];
          for (let Kx = 0; Kx < xx.length; Kx += Ex) {
            let rx = xx.slice(Kx, Kx + Ex);
            Hx.push(rx)
          }
          return Hx
        }(Ex);
        return xx(...Hx.map((Ex => xx(...Ex))))
      }
      return xx(...Ex)
    }

    function ix(xx) {
      let Ex = xx.nodes().map((Ex => {
        let Hx = xx.node(Ex).rank;
        return void 0 === Hx ? Number.MIN_VALUE : Hx
      }));
      return Wx(Math.max, Ex)
    }

    function zx(xx, Ex) {
      let Hx = Date.now();
      try {
        return Ex()
      } finally {
        console.log(xx + " time: " + (Date.now() - Hx) + "ms")
      }
    }

    function Nx(xx, Ex) {
      return Ex()
    }
    var Cx = 0;

    function sx(xx) {
      return xx + "" + ++Cx
    }

    function xE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Ex && (Ex = xx, xx = 0);
      let Kx = xx => xx < Ex;
      Hx < 0 && (Kx = xx => Ex < xx);
      let rx = [];
      for (let vx = xx; Kx(vx); vx += Hx) rx.push(vx);
      return rx
    }

    function EE(xx, Ex) {
      let Hx = {};
      for (let Kx of Ex) void 0 !== xx[Kx] && (Hx[Kx] = xx[Kx]);
      return Hx
    }

    function HE(xx, Ex) {
      let Hx;
      return Hx = "string" == typeof Ex ? xx => xx[Ex] : Ex, Object.entries(xx).reduce(((xx, Ex) => {
        let [Kx, rx] = Ex;
        return xx[Kx] = Hx(rx, Kx), xx
      }), {})
    }
    var KE = "\0";

    function rE(xx, Ex, Hx) {
      var Kx, rx, vx, Bx, ox, fx;
      if (!(xx && Ex && Hx && "edge" === Ex.dummy && "edge" === Hx.dummy && Ex.edgeObj && Hx.edgeObj && xx[Ex.edgeObj.v] && xx[Hx.edgeObj.v] && xx[Ex.edgeObj.w] && xx[Hx.edgeObj.w])) return 0;
      let cx = !0;
      Ex.edgeObj.w === Hx.edgeObj.w && (cx = !1);
      let Tx = cx ? null != (rx = null == (Kx = xx[Ex.edgeObj.v]) ? void 0 : Kx.rank) ? rx : NaN : null != (Bx = null == (vx = xx[Ex.edgeObj.w]) ? void 0 : vx.rank) ? Bx : NaN,
        px = Object.entries(xx).find((xx => {
          var Hx, Kx;
          return (null == (Hx = xx[1].edgeObj) ? void 0 : Hx.v) === Ex.edgeObj.v && (null == (Kx = xx[1].edgeObj) ? void 0 : Kx.w) === Ex.edgeObj.w && xx[1].rank === Tx
        })),
        hx = Object.entries(xx).find((xx => {
          var Ex, Kx;
          return (null == (Ex = xx[1].edgeObj) ? void 0 : Ex.v) === Hx.edgeObj.v && (null == (Kx = xx[1].edgeObj) ? void 0 : Kx.w) === Hx.edgeObj.w && xx[1].rank === Tx
        }));
      if (!px || !hx) return 0;
      let Px = null != (ox = px[1].order) ? ox : NaN,
        Zx = null != (fx = hx[1].order) ? fx : NaN;
      return isNaN(Px - Zx) ? 0 : Px - Zx
    }
    var vE = "3.1.1";

    function BE(xx) {
      xx._prev._next = xx._next, xx._next._prev = xx._prev, delete xx._next, delete xx._prev
    }

    function oE(xx, Ex) {
      if ("_next" !== xx && "_prev" !== xx) return Ex
    }
    var fE = class {
        constructor() {
          rx(this, "_sentinel");
          let xx = {};
          xx._next = xx._prev = xx, this._sentinel = xx
        }
        dequeue() {
          let xx = this._sentinel,
            Ex = xx._prev;
          if (Ex !== xx) return BE(Ex), Ex
        }
        enqueue(xx) {
          let Ex = this._sentinel;
          xx._prev && xx._next && BE(xx), xx._next = Ex._next, Ex._next._prev = xx, Ex._next = xx, xx._prev = Ex
        }
        toString() {
          let xx = [],
            Ex = this._sentinel,
            Hx = Ex._prev;
          for (; Hx !== Ex;) xx.push(JSON.stringify(Hx, oE)), Hx = Hx._prev;
          return "[" + xx.join(", ") + "]"
        }
      },
      cE = () => 1;

    function TE(xx, Ex) {
      if (xx.nodeCount() <= 1) return [];
      let Hx = function(xx, Ex) {
        let Hx = new kx,
          Kx = 0,
          rx = 0;
        xx.nodes().forEach((xx => {
          Hx.setNode(xx, {
            v: xx,
            in: 0,
            out: 0
          })
        })), xx.edges().forEach((xx => {
          let vx = Hx.edge(xx.v, xx.w) || 0,
            Bx = Ex(xx),
            ox = vx + Bx;
          Hx.setEdge(xx.v, xx.w, ox);
          let fx = Hx.node(xx.v),
            cx = Hx.node(xx.w);
          rx = Math.max(rx, fx.out += Bx), Kx = Math.max(Kx, cx.in += Bx)
        }));
        let vx = function(xx) {
            let Ex = [];
            for (let Hx = 0; Hx < xx; Hx++) Ex.push(Hx);
            return Ex
          }(rx + Kx + 3).map((() => new fE)),
          Bx = Kx + 1;
        return Hx.nodes().forEach((xx => {
          hE(vx, Bx, Hx.node(xx))
        })), {
          graph: Hx,
          buckets: vx,
          zeroIdx: Bx
        }
      }(xx, Ex || cE);
      return function(xx, Ex, Hx) {
        var Kx;
        let rx, vx = [],
          Bx = Ex[Ex.length - 1],
          ox = Ex[0];
        for (; xx.nodeCount();) {
          for (; rx = ox.dequeue();) pE(xx, Ex, Hx, rx);
          for (; rx = Bx.dequeue();) pE(xx, Ex, Hx, rx);
          if (xx.nodeCount())
            for (let Bx = Ex.length - 2; Bx > 0; --Bx)
              if (rx = null == (Kx = Ex[Bx]) ? void 0 : Kx.dequeue(), rx) {
                vx = vx.concat(pE(xx, Ex, Hx, rx, !0) || []);
                break
              }
        }
        return vx
      }(Hx.graph, Hx.buckets, Hx.zeroIdx).flatMap((Ex => xx.outEdges(Ex.v, Ex.w) || []))
    }

    function pE(xx, Ex, Hx, Kx, rx) {
      let vx = [],
        Bx = rx ? vx : void 0;
      return (xx.inEdges(Kx.v) || []).forEach((Kx => {
        let Bx = xx.edge(Kx),
          ox = xx.node(Kx.v);
        rx && vx.push({
          v: Kx.v,
          w: Kx.w
        }), ox.out -= Bx, hE(Ex, Hx, ox)
      })), (xx.outEdges(Kx.v) || []).forEach((Kx => {
        let rx = xx.edge(Kx),
          vx = Kx.w,
          Bx = xx.node(vx);
        Bx.in -= rx, hE(Ex, Hx, Bx)
      })), xx.removeNode(Kx.v), Bx
    }

    function hE(xx, Ex, Hx) {
      var Kx, rx, vx;
      Hx.out ? Hx.in ? null == (vx = xx[Hx.out - Hx.in + Ex]) || vx.enqueue(Hx) : null == (rx = xx[xx.length - 1]) || rx.enqueue(Hx) : null == (Kx = xx[0]) || Kx.enqueue(Hx)
    }

    function PE(xx, Ex) {
      var Hx;
      ("greedy" === xx.graph().acyclicer ? TE(xx, (Hx = xx, xx => Hx.edge(xx).weight)) : function(xx, Ex) {
        let Hx = [],
          Kx = {},
          rx = {};

        function vx(Ex) {
          Object.hasOwn(rx, Ex) || (rx[Ex] = !0, Kx[Ex] = !0, xx.outEdges(Ex).forEach((xx => {
            Object.hasOwn(Kx, xx.w) ? Hx.push(xx) : vx(xx.w)
          })), delete Kx[Ex])
        }

        function Bx(vx) {
          var ox;
          Object.hasOwn(rx, vx) || (rx[vx] = !0, Kx[vx] = !0, null == (ox = xx.outEdges(vx)) || ox.forEach((rx => {
            var ox, fx;
            Object.hasOwn(Kx, rx.w) || (null == (ox = Ex.node(vx)) ? void 0 : ox.rank) > (null == (fx = Ex.node(rx.w)) ? void 0 : fx.rank) && function(xx, Ex, Hx) {
              let Kx = new Set;

              function rx(Ex) {
                var vx;
                if (xx.sources().includes(Ex)) return !0;
                Kx.add(Ex);
                for (let Bx of null != (vx = xx.inEdges(Ex)) ? vx : [])
                  if ((Bx.v !== Hx.v || Bx.w !== Hx.w) && !Kx.has(Bx.v) && rx(Bx.v)) return !0;
                return !1
              }
              return rx(Ex)
            }(xx, rx.w, rx) ? Hx.push(rx) : Bx(rx.w)
          })), delete Kx[vx])
        }
        let ox = vx;
        return Ex && "function" == typeof Ex.node && (ox = Bx), xx.sources().forEach(ox), xx.nodes().forEach(ox), Hx
      }(xx, null != Ex ? Ex : null)).forEach((Ex => {
        let Hx = xx.edge(Ex);
        xx.removeEdge(Ex), Hx.forwardName = Ex.name, Hx.reversed = !0, xx.setEdge(Ex.w, Ex.v, Hx, sx("rev"))
      }))
    }

    function ZE(xx) {
      xx.graph().dummyChains = [], xx.edges().forEach((Ex => function(xx, Ex) {
        let Hx, Kx, rx, vx = Ex.v,
          Bx = xx.node(vx).rank,
          ox = Ex.w,
          fx = xx.node(ox).rank,
          cx = Ex.name,
          Tx = xx.edge(Ex),
          px = Tx.labelRank;
        if (fx === Bx + 1) return;
        for (xx.removeEdge(Ex), rx = 0, ++Bx; Bx < fx; ++rx, ++Bx) Tx.points = [], Kx = {
          width: 0,
          height: 0,
          edgeLabel: Tx,
          edgeObj: Ex,
          rank: Bx
        }, Hx = Mx(xx, "edge", Kx, "_d"), Bx === px && (Kx.width = Tx.width, Kx.height = Tx.height, Kx.dummy = "edge-label", Kx.labelpos = Tx.labelpos), xx.setEdge(vx, Hx, {
          weight: Tx.weight
        }, cx), 0 === rx && xx.graph().dummyChains.push(Hx), vx = Hx;
        xx.setEdge(vx, ox, {
          weight: Tx.weight
        }, cx)
      }(xx, Ex)))
    }

    function jE(xx) {
      let Ex = {};
      xx.sources().forEach((function Hx(Kx) {
        let rx = xx.node(Kx);
        if (Object.hasOwn(Ex, Kx)) return rx.rank;
        Ex[Kx] = !0;
        let vx = xx.outEdges(Kx),
          Bx = vx ? vx.map((Ex => null == Ex ? Number.POSITIVE_INFINITY : Hx(Ex.w) - xx.edge(Ex).minlen)) : [],
          ox = Wx(Math.min, Bx);
        return ox === Number.POSITIVE_INFINITY && (ox = 0), rx.rank = ox
      }))
    }

    function YE(xx, Ex) {
      return xx.node(Ex.w).rank - xx.node(Ex.v).rank - xx.edge(Ex).minlen
    }
    var SE = function(xx) {
      let Ex = new kx({
          directed: !1
        }),
        Hx = xx.nodes();
      if (0 === Hx.length) throw new Error("Graph must have at least one node");
      let Kx, rx, vx = Hx[0],
        Bx = xx.nodeCount();
      for (Ex.setNode(vx, {}); dE(Ex, xx) < Bx && (Kx = GE(Ex, xx), Kx);) rx = Ex.hasNode(Kx.v) ? YE(xx, Kx) : -YE(xx, Kx), uE(Ex, xx, rx);
      return Ex
    };

    function dE(xx, Ex) {
      return xx.nodes().forEach((function Hx(Kx) {
        let rx = Ex.nodeEdges(Kx);
        rx && rx.forEach((rx => {
          let vx = rx.v,
            Bx = Kx === vx ? rx.w : vx;
          !xx.hasNode(Bx) && !YE(Ex, rx) && (xx.setNode(Bx, {}), xx.setEdge(Kx, Bx, {}), Hx(Bx))
        }))
      })), xx.nodeCount()
    }

    function GE(xx, Ex) {
      return Ex.edges().reduce(((Hx, Kx) => {
        let rx = Number.POSITIVE_INFINITY;
        return xx.hasNode(Kx.v) !== xx.hasNode(Kx.w) && (rx = YE(Ex, Kx)), rx < Hx[0] ? [rx, Kx] : Hx
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function uE(xx, Ex, Hx) {
      xx.nodes().forEach((xx => Ex.node(xx).rank += Hx))
    }
    var {
      preorder: aE,
      postorder: RE
    } = Sx, tE = AE;

    function AE(xx) {
      xx = function(xx) {
        let Ex = (new kx).setGraph(xx.graph());
        return xx.nodes().forEach((Hx => Ex.setNode(Hx, xx.node(Hx)))), xx.edges().forEach((Hx => {
          let Kx = Ex.edge(Hx.v, Hx.w) || {
              weight: 0,
              minlen: 1
            },
            rx = xx.edge(Hx);
          Ex.setEdge(Hx.v, Hx.w, {
            weight: Kx.weight + rx.weight,
            minlen: Math.max(Kx.minlen, rx.minlen)
          })
        })), Ex
      }(xx), jE(xx);
      let Ex, Hx, Kx = SE(xx);
      for (nE(Kx), bE(Kx, xx); Ex = DE(Kx);) Hx = FE(Kx, xx, Ex), XE(Kx, xx, Ex, Hx)
    }

    function bE(xx, Ex) {
      let Hx = RE(xx, xx.nodes());
      Hx = Hx.slice(0, Hx.length - 1), Hx.forEach((Hx => function(xx, Ex, Hx) {
        let Kx = xx.node(Hx).parent,
          rx = xx.edge(Hx, Kx);
        rx.cutvalue = QE(xx, Ex, Hx)
      }(xx, Ex, Hx)))
    }

    function QE(xx, Ex, Hx) {
      let Kx = xx.node(Hx).parent,
        rx = !0,
        vx = Ex.edge(Hx, Kx),
        Bx = 0;
      vx || (rx = !1, vx = Ex.edge(Kx, Hx)), Bx = vx.weight;
      let ox = Ex.nodeEdges(Hx);
      return ox && ox.forEach((vx => {
        let ox = vx.v === Hx,
          fx = ox ? vx.w : vx.v;
        if (fx !== Kx) {
          let Kx = ox === rx,
            cx = Ex.edge(vx).weight;
          if (Bx += Kx ? cx : -cx, function(xx, Ex, Hx) {
              return xx.hasEdge(Ex, Hx)
            }(xx, Hx, fx)) {
            let Ex = xx.edge(Hx, fx).cutvalue;
            Bx += Kx ? -Ex : Ex
          }
        }
      })), Bx
    }

    function nE(xx, Ex) {
      arguments.length < 2 && (Ex = xx.nodes()[0]), wE(xx, {}, 1, Ex)
    }

    function wE(xx, Ex, Hx, Kx, rx) {
      let vx = Hx,
        Bx = xx.node(Kx);
      Ex[Kx] = !0;
      let ox = xx.neighbors(Kx);
      return ox && ox.forEach((rx => {
        Object.hasOwn(Ex, rx) || (Hx = wE(xx, Ex, Hx, rx, Kx))
      })), Bx.low = vx, Bx.lim = Hx++, rx ? Bx.parent = rx : delete Bx.parent, Hx
    }

    function DE(xx) {
      return xx.edges().find((Ex => xx.edge(Ex).cutvalue < 0))
    }

    function FE(xx, Ex, Hx) {
      let Kx = Hx.v,
        rx = Hx.w;
      Ex.hasEdge(Kx, rx) || (Kx = Hx.w, rx = Hx.v);
      let vx = xx.node(Kx),
        Bx = xx.node(rx),
        ox = vx,
        fx = !1;
      return vx.lim > Bx.lim && (ox = Bx, fx = !0), Ex.edges().filter((Ex => fx === qE(xx, xx.node(Ex.v), ox) && fx !== qE(xx, xx.node(Ex.w), ox))).reduce(((xx, Hx) => YE(Ex, Hx) < YE(Ex, xx) ? Hx : xx))
    }

    function XE(xx, Ex, Hx, Kx) {
      let rx = Hx.v,
        vx = Hx.w;
      xx.removeEdge(rx, vx), xx.setEdge(Kx.v, Kx.w, {}), nE(xx), bE(xx, Ex),
        function(xx, Ex) {
          let Hx = xx.nodes().find((Ex => !xx.node(Ex).parent));
          if (!Hx) return;
          let Kx = aE(xx, [Hx]);
          Kx = Kx.slice(1), Kx.forEach((Hx => {
            let Kx = xx.node(Hx).parent,
              rx = Ex.edge(Hx, Kx),
              vx = !1;
            rx || (rx = Ex.edge(Kx, Hx), vx = !0), Ex.node(Hx).rank = Ex.node(Kx).rank + (vx ? rx.minlen : -rx.minlen)
          }))
        }(xx, Ex)
    }

    function qE(xx, Ex, Hx) {
      return Hx.low <= Ex.lim && Ex.lim <= Hx.lim
    }
    AE.initLowLimValues = nE, AE.initCutValues = bE, AE.calcCutValue = QE, AE.leaveEdge = DE, AE.enterEdge = FE, AE.exchangeEdges = XE;
    var gE = function(xx) {
      let Ex = xx.graph().ranker;
      if ("function" == typeof Ex) return Ex(xx);
      switch (Ex) {
        case "network-simplex":
        default:
          IE(xx);
          break;
        case "tight-tree":
          ! function(xx) {
            jE(xx), SE(xx)
          }(xx);
          break;
        case "longest-path":
          VE(xx);
        case "none":
      }
    };
    var VE = jE;

    function IE(xx) {
      tE(xx)
    }
    var lE = function(xx) {
      let Ex = function(xx) {
          let Ex = {},
            Hx = 0;

          function Kx(rx) {
            let vx = Hx;
            xx.children(rx).forEach(Kx), Ex[rx] = {
              low: vx,
              lim: Hx++
            }
          }
          return xx.children(KE).forEach(Kx), Ex
        }(xx),
        Hx = xx.graph();
      if (!Array.isArray(Hx.dummyChains)) return;
      Hx.dummyChains.forEach((Hx => {
        let Kx = xx.node(Hx),
          rx = Kx.edgeObj,
          vx = function(xx, Ex, Hx, Kx) {
            let rx, vx = [],
              Bx = [],
              ox = Math.min(Ex[Hx].low, Ex[Kx].low),
              fx = Math.max(Ex[Hx].lim, Ex[Kx].lim);
            rx = Hx;
            do {
              rx = xx.parent(rx), vx.push(rx)
            } while (rx && (Ex[rx].low > ox || fx > Ex[rx].lim));
            let cx = rx,
              Tx = Kx;
            for (;
              (Tx = xx.parent(Tx)) !== cx;) Bx.push(Tx);
            return {
              path: vx.concat(Bx.reverse()),
              lca: cx
            }
          }(xx, Ex, rx.v, rx.w),
          Bx = vx.path,
          ox = vx.lca,
          fx = 0,
          cx = Bx[fx],
          Tx = !0;
        for (; Hx !== rx.w;) {
          if (Kx = xx.node(Hx), Tx) {
            for (;
              (cx = Bx[fx]) !== ox && xx.node(cx).maxRank < Kx.rank;) fx++;
            cx === ox && (Tx = !1)
          }
          if (!Tx) {
            for (; fx < Bx.length - 1 && xx.node(Bx[fx + 1]).minRank <= Kx.rank;) fx++;
            cx = Bx[fx]
          }
          void 0 !== cx && xx.setParent(Hx, cx), Hx = xx.successors(Hx)[0]
        }
      }))
    };

    function yE(xx) {
      let Ex = Mx(xx, "root", {}, "_root"),
        Hx = function(xx) {
          let Ex = {};

          function Hx(Kx, rx) {
            let vx = xx.children(Kx);
            vx && vx.length && vx.forEach((xx => Hx(xx, rx + 1))), Ex[Kx] = rx
          }
          return xx.children(KE).forEach((xx => Hx(xx, 1))), Ex
        }(xx),
        Kx = Object.values(Hx),
        rx = Wx(Math.max, Kx) - 1,
        vx = 2 * rx + 1;
      xx.graph().nestingRoot = Ex, xx.edges().forEach((Ex => xx.edge(Ex).minlen *= vx));
      let Bx = function(xx) {
        return xx.edges().reduce(((Ex, Hx) => Ex + xx.edge(Hx).weight), 0)
      }(xx) + 1;
      xx.children(KE).forEach((Kx => {
        UE(xx, Ex, vx, Bx, rx, Hx, Kx)
      })), xx.graph().nodeRankFactor = vx
    }

    function UE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      var ox;
      let fx = xx.children(Bx);
      if (!fx.length) return void(Bx !== Ex && xx.setEdge(Ex, Bx, {
        weight: 0,
        minlen: Hx
      }));
      let cx = Lx(xx, "_bt"),
        Tx = Lx(xx, "_bb"),
        px = xx.node(Bx);
      xx.setParent(cx, Bx), px.borderTop = cx, xx.setParent(Tx, Bx), px.borderBottom = Tx, fx.forEach((ox => {
        var fx;
        UE(xx, Ex, Hx, Kx, rx, vx, ox);
        let px = xx.node(ox),
          hx = px.borderTop ? px.borderTop : ox,
          Px = px.borderBottom ? px.borderBottom : ox,
          Zx = px.borderTop ? Kx : 2 * Kx,
          jx = hx !== Px ? 1 : rx - (null != (fx = vx[Bx]) ? fx : 0) + 1;
        xx.setEdge(cx, hx, {
          weight: Zx,
          minlen: jx,
          nestingEdge: !0
        }), xx.setEdge(Px, Tx, {
          weight: Zx,
          minlen: jx,
          nestingEdge: !0
        })
      })), xx.parent(Bx) || xx.setEdge(Ex, cx, {
        weight: 0,
        minlen: rx + (null != (ox = vx[Bx]) ? ox : 0)
      })
    }
    var kE = function(xx) {
      xx.children(KE).forEach((function Ex(Hx) {
        let Kx = xx.children(Hx),
          rx = xx.node(Hx);
        if (Kx.length && Kx.forEach(Ex), rx && Object.hasOwn(rx, "minRank")) {
          rx.borderLeft = [], rx.borderRight = [];
          for (let Ex = rx.minRank, Kx = rx.maxRank + 1; Ex < Kx; ++Ex) ME(xx, "borderLeft", "_bl", Hx, rx, Ex), ME(xx, "borderRight", "_br", Hx, rx, Ex)
        }
      }))
    };

    function ME(xx, Ex, Hx, Kx, rx, vx) {
      let Bx = {
          width: 0,
          height: 0,
          rank: vx,
          borderType: Ex
        },
        ox = rx[Ex][vx - 1],
        fx = Mx(xx, "border", Bx, Hx);
      rx[Ex][vx] = fx, xx.setParent(fx, Kx), ox && xx.setEdge(ox, fx, {
        weight: 1
      })
    }

    function JE(xx) {
      var Ex;
      let Hx = null == (Ex = xx.graph().rankdir) ? void 0 : Ex.toLowerCase();
      ("bt" === Hx || "rl" === Hx) && function(xx) {
        xx.nodes().forEach((Ex => LE(xx.node(Ex)))), xx.edges().forEach((Ex => {
          var Hx;
          let Kx = xx.edge(Ex);
          null == (Hx = Kx.points) || Hx.forEach(LE), Object.hasOwn(Kx, "y") && LE(Kx)
        }))
      }(xx), ("lr" === Hx || "rl" === Hx) && (function(xx) {
        xx.nodes().forEach((Ex => OE(xx.node(Ex)))), xx.edges().forEach((Ex => {
          var Hx;
          let Kx = xx.edge(Ex);
          null == (Hx = Kx.points) || Hx.forEach(OE), Object.hasOwn(Kx, "x") && OE(Kx)
        }))
      }(xx), eE(xx))
    }

    function eE(xx) {
      xx.nodes().forEach((Ex => mE(xx.node(Ex)))), xx.edges().forEach((Ex => mE(xx.edge(Ex))))
    }

    function mE(xx) {
      let Ex = xx.width;
      xx.width = xx.height, xx.height = Ex
    }

    function LE(xx) {
      xx.y = -xx.y
    }

    function OE(xx) {
      let Ex = xx.x;
      xx.x = xx.y, xx.y = Ex
    }

    function WE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Hx = {},
        Kx = xx.nodes().filter((Ex => !xx.children(Ex).length)),
        rx = Kx.map((Ex => xx.node(Ex).rank)),
        vx = xE(Wx(Math.max, rx) + 1).map((() => []));
      return Kx.sort(((Ex, Hx) => xx.node(Ex).rank - xx.node(Hx).rank)).forEach((function Kx(rx) {
        if (Hx[rx]) return;
        Hx[rx] = !0;
        let Bx = xx.node(rx);
        vx[Bx.rank].push(rx);
        let ox = xx.successors(rx);
        ox && [...ox].sort(((Hx, Kx) => function(Hx, Kx) {
          let rx = xx.node(Hx),
            vx = xx.node(Kx);
          return rE(Ex, rx, vx)
        }(Hx, Kx))).forEach(Kx)
      })), vx
    }

    function iE(xx, Ex) {
      let Hx = 0;
      for (let Kx = 1; Kx < Ex.length; ++Kx) Hx += zE(xx, Ex[Kx - 1], Ex[Kx]);
      return Hx
    }

    function zE(xx, Ex, Hx) {
      let Kx = function(xx, Ex) {
          return xx.reduce(((xx, Hx, Kx) => (xx[Hx] = Ex[Kx], xx)), {})
        }(Hx, Hx.map(((xx, Ex) => Ex))),
        rx = Ex.flatMap((Ex => {
          let Hx = xx.outEdges(Ex);
          return Hx ? Hx.map((Ex => ({
            pos: Kx[Ex.w],
            weight: xx.edge(Ex).weight
          }))).sort(((xx, Ex) => xx.pos - Ex.pos)) : []
        })),
        vx = 1;
      for (; vx < Hx.length;) vx <<= 1;
      let Bx = 2 * vx - 1;
      vx -= 1;
      let ox = new Array(Bx).fill(0),
        fx = 0;
      return rx.forEach((xx => {
        let Ex = xx.pos + vx;
        ox[Ex] += xx.weight;
        let Hx = 0;
        for (; Ex > 0;) Ex % 2 && (Hx += ox[Ex + 1]), Ex = Ex - 1 >> 1, ox[Ex] += xx.weight;
        fx += xx.weight * Hx
      })), fx
    }

    function NE(xx, Ex) {
      let Hx = {};
      return xx.forEach(((xx, Ex) => {
          let Kx = {
            indegree: 0,
            in: [],
            out: [],
            vs: [xx.v],
            i: Ex
          };
          void 0 !== xx.barycenter && (Kx.barycenter = xx.barycenter, Kx.weight = xx.weight), Hx[xx.v] = Kx
        })), Ex.edges().forEach((xx => {
          let Ex = Hx[xx.v],
            Kx = Hx[xx.w];
          void 0 !== Ex && void 0 !== Kx && (Kx.indegree++, Ex.out.push(Kx))
        })),
        function(xx) {
          let Ex = [];

          function Hx(xx) {
            return Ex => {
              Ex.merged || (void 0 === Ex.barycenter || void 0 === xx.barycenter || Ex.barycenter >= xx.barycenter) && function(xx, Ex) {
                let Hx = 0,
                  Kx = 0;
                xx.weight && (Hx += xx.barycenter * xx.weight, Kx += xx.weight), Ex.weight && (Hx += Ex.barycenter * Ex.weight, Kx += Ex.weight), xx.vs = Ex.vs.concat(xx.vs), xx.barycenter = Hx / Kx, xx.weight = Kx, xx.i = Math.min(Ex.i, xx.i), Ex.merged = !0
              }(xx, Ex)
            }
          }

          function Kx(Ex) {
            return Hx => {
              Hx.in.push(Ex), 0 === --Hx.indegree && xx.push(Hx)
            }
          }
          for (; xx.length;) {
            let rx = xx.pop();
            Ex.push(rx), rx.in.reverse().forEach(Hx(rx)), rx.out.forEach(Kx(rx))
          }
          return Ex.filter((xx => !xx.merged)).map((xx => EE(xx, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Hx).filter((xx => !xx.indegree)))
    }

    function CE(xx, Ex, Hx, Kx, rx) {
      let vx = {},
        Bx = null,
        ox = null,
        fx = rx;
      "boolean" == typeof Ex ? (fx = Ex, vx = {}) : Ex && (vx = Ex, Bx = null != Hx ? Hx : null, ox = null != Kx ? Kx : null);
      let cx = function(xx, Ex) {
          let Hx = {
            lhs: [],
            rhs: []
          };
          return xx.forEach((xx => {
            Ex(xx) ? Hx.lhs.push(xx) : Hx.rhs.push(xx)
          })), Hx
        }(xx, (xx => Object.hasOwn(xx, "barycenter"))),
        Tx = cx.lhs,
        px = cx.rhs.sort(((xx, Ex) => Ex.i - xx.i)),
        hx = [],
        Px = 0,
        Zx = 0,
        jx = 0;
      Tx.sort(function(xx, Ex, Hx) {
        return (Kx, rx) => {
          if (Kx.barycenter < rx.barycenter) return -1;
          if (Kx.barycenter > rx.barycenter) return 1;
          if (xx && ("string" == typeof Kx.vs[0] || "string" == typeof rx.vs[0])) {
            let Hx = xx.node(Kx.vs[0]),
              vx = xx.node(rx.vs[0]),
              Bx = rE(Ex, Hx, vx);
            if (0 !== Bx) return Bx
          }
          return Hx ? rx.i - Kx.i : Kx.i - rx.i
        }
      }(ox, Bx, !!fx));
      for (let [Sx, dx] of Object.entries(vx)) {
        let xx = Tx.findIndex((xx => xx.vs[0] === Sx));
        Tx.splice(xx + 1, 0, dx)
      }
      jx = sE(hx, px, jx), Tx.forEach((xx => {
        jx += xx.vs.length, hx.push(xx.vs), Px += xx.barycenter * xx.weight, Zx += xx.weight, jx = sE(hx, px, jx)
      }));
      let Yx = {
        vs: hx.flat(1)
      };
      return Zx && (Yx.barycenter = Px / Zx, Yx.weight = Zx), Yx
    }

    function sE(xx, Ex, Hx) {
      let Kx;
      for (; Ex.length && (Kx = Ex[Ex.length - 1]).i <= Hx;) Ex.pop(), xx.push(Kx.vs), Hx++;
      return Hx
    }

    function xH(xx, Ex, Hx, Kx, rx) {
      var vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx;
      let Yx = null,
        Sx = rx;
      "boolean" == typeof Kx ? (Sx = Kx, Yx = null) : void 0 !== Kx && (Yx = Kx);
      let dx = xx.children(Ex),
        Gx = xx.node(Ex),
        ux = Gx ? Gx.borderLeft : void 0,
        ax = Gx ? Gx.borderRight : void 0,
        Rx = {};
      ux && (dx = dx.filter((xx => xx !== ux && xx !== ax)));
      let tx = function(xx) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Ex => {
          let Hx = xx.inEdges(Ex);
          if (!Hx || !Hx.length) return {
            v: Ex
          };
          {
            let Kx = Hx.reduce(((Ex, Hx) => {
              let Kx = xx.edge(Hx),
                rx = xx.node(Hx.v);
              return {
                sum: Ex.sum + Kx.weight * rx.order,
                weight: Ex.weight + Kx.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Ex,
              barycenter: Kx.sum / Kx.weight,
              weight: Kx.weight
            }
          }
        }))
      }(xx, dx);
      tx.forEach((Ex => {
        if (xx.children(Ex.v).length) {
          let {
            result: Kx
          } = xH(xx, Ex.v, Hx, Yx, Sx);
          Rx[Ex.v] = Kx, Object.hasOwn(Kx, "barycenter") && function(xx, Ex) {
            void 0 !== xx.barycenter ? (xx.barycenter = (xx.barycenter * xx.weight + Ex.barycenter * Ex.weight) / (xx.weight + Ex.weight), xx.weight += Ex.weight) : (xx.barycenter = Ex.barycenter, xx.weight = Ex.weight)
          }(Ex, Kx)
        }
      }));
      let Ax = NE(tx, Hx);
      ! function(xx, Ex) {
        xx.forEach((xx => {
          xx.vs = xx.vs.flatMap((xx => Ex[xx] ? Ex[xx].vs : xx))
        }))
      }(Ax, Rx);
      let bx = {},
        Qx = !1;
      for (let wx = 0; wx < Ax.length; wx++)
        for (let Ex = wx + 1; Ex < Ax.length; Ex++)
          if (Ax[wx] && Ax[Ex] && null != (vx = Ax[wx]) && vx.barycenter && null != (Bx = Ax[Ex]) && Bx.barycenter && (null == (ox = Ax[wx]) ? void 0 : ox.barycenter) === Ax[Ex].barycenter) {
            let Hx = null != (cx = null == (fx = Ax[wx]) ? void 0 : fx.vs[0]) ? cx : "",
              Kx = null != (px = null == (Tx = Ax[Ex]) ? void 0 : Tx.vs[0]) ? px : "",
              rx = xx.node(Hx),
              vx = xx.node(Kx);
            if ("edge" === rx.dummy && "edge" === vx.dummy && (null == (hx = rx.edgeObj) ? void 0 : hx.v) === (null == (Px = vx.edgeObj) ? void 0 : Px.v) && (null == (Zx = rx.edgeObj) ? void 0 : Zx.w) === (null == (jx = vx.edgeObj) ? void 0 : jx.w)) {
              if (rx.edgeLabel.reversed) {
                bx[Kx] = Ax[wx], Ax.splice(wx, 1), wx--;
                break
              }
              bx[Hx] = Ax[Ex], Ax.splice(Ex, 1), Ex--
            } else Qx = !0
          } let nx = CE(Ax, bx, Yx, xx, Sx);
      if (ux && ax) {
        nx.vs = [ux, nx.vs, ax].flat(1);
        let Ex = xx.predecessors(ux);
        if (Ex && Ex.length) {
          let Hx = xx.node(Ex[0]),
            Kx = xx.predecessors(ax),
            rx = xx.node(Kx[0]);
          Object.hasOwn(nx, "barycenter") || (nx.barycenter = 0, nx.weight = 0), nx.barycenter = (nx.barycenter * nx.weight + Hx.order + rx.order) / (nx.weight + 2), nx.weight += 2
        }
      }
      return Object.defineProperty(nx, "result", {
        value: nx,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(nx, "usedBias", {
        value: Qx,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), nx
    }

    function EH(xx, Ex, Hx, Kx) {
      Kx || (Kx = xx.nodes());
      let rx = function(xx) {
          let Ex;
          for (; xx.hasNode(Ex = sx("_root")););
          return Ex
        }(xx),
        vx = new kx({
          compound: !0
        }).setGraph({
          root: rx
        }).setDefaultNodeLabel((Ex => xx.node(Ex)));
      return Kx.forEach((Kx => {
        let Bx = xx.node(Kx),
          ox = xx.parent(Kx);
        if (Bx.rank === Ex || Bx.minRank <= Ex && Ex <= Bx.maxRank) {
          vx.setNode(Kx), vx.setParent(Kx, ox || rx);
          let fx = xx[Hx](Kx);
          fx && fx.forEach((Ex => {
            let Hx = Ex.v === Kx ? Ex.w : Ex.v,
              rx = vx.edge(Hx, Kx),
              Bx = void 0 !== rx ? rx.weight : 0;
            vx.setEdge(Hx, Kx, {
              weight: xx.edge(Ex).weight + Bx
            })
          })), Object.hasOwn(Bx, "minRank") && vx.setNode(Kx, {
            borderLeft: Bx.borderLeft[Ex],
            borderRight: Bx.borderRight[Ex]
          })
        }
      })), vx
    }

    function HH(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Ex.customOrder) return void Ex.customOrder(xx, HH);
      let Kx = ix(xx),
        rx = KH(xx, xE(1, Kx + 1), "inEdges"),
        vx = KH(xx, xE(Kx - 1, -1, -1), "outEdges"),
        Bx = WE(xx, Hx);
      if (vH(xx, Bx), Ex.disableOptimalOrderHeuristic) return;
      let ox, fx = Number.POSITIVE_INFINITY,
        cx = Ex.constraints || [];
      for (let Tx = 0, px = 0; px < 4; ++Tx, ++px) {
        rH(Tx % 2 ? rx : vx, Tx % 4 >= 2, cx, Hx), Bx = mx(xx);
        let Ex = iE(xx, Bx);
        Ex < fx ? (px = 0, ox = Object.assign({}, Bx), fx = Ex) : Ex === fx && (ox = structuredClone(Bx))
      }
      vH(xx, ox)
    }

    function KH(xx, Ex, Hx) {
      let Kx = new Map,
        rx = (xx, Ex) => {
          Kx.has(xx) || Kx.set(xx, []), Kx.get(xx).push(Ex)
        };
      for (let vx of xx.nodes()) {
        let Ex = xx.node(vx);
        if ("number" == typeof Ex.rank && rx(Ex.rank, vx), "number" == typeof Ex.minRank && "number" == typeof Ex.maxRank)
          for (let xx = Ex.minRank; xx <= Ex.maxRank; xx++) xx !== Ex.rank && rx(xx, vx)
      }
      return Ex.map((function(Ex) {
        return EH(xx, Ex, Hx, Kx.get(Ex) || [])
      }))
    }

    function rH(xx, Ex, Hx, Kx) {
      let rx = !0,
        vx = new kx;
      xx.forEach((function(xx) {
        Hx.forEach((xx => vx.setEdge(xx.left, xx.right)));
        let Bx = xx.graph().root,
          {
            result: ox,
            usedBias: fx
          } = xH(xx, Bx, vx, Kx, rx);
        Ex && fx && (rx = !rx), ox.vs.forEach(((Ex, Hx) => xx.node(Ex).order = Hx)),
          function(xx, Ex, Hx) {
            let Kx, rx = {};
            Hx.forEach((Hx => {
              let vx, Bx, ox = xx.parent(Hx);
              for (; ox;) {
                if (vx = xx.parent(ox), vx ? (Bx = rx[vx], rx[vx] = ox) : (Bx = Kx, Kx = ox), Bx && Bx !== ox) return void Ex.setEdge(Bx, ox);
                ox = vx
              }
            }))
          }(xx, vx, ox.vs)
      }))
    }

    function vH(xx, Ex) {
      Object.values(Ex).forEach((Ex => Ex.forEach(((Ex, Hx) => xx.node(Ex).order = Hx))))
    }

    function BH(xx, Ex, Hx) {
      if (Ex > Hx) {
        let xx = Ex;
        Ex = Hx, Hx = xx
      }
      let Kx = xx[Ex];
      Kx || (xx[Ex] = Kx = {}), Kx[Hx] = !0
    }

    function oH(xx, Ex, Hx) {
      if (Ex > Hx) {
        let xx = Ex;
        Ex = Hx, Hx = xx
      }
      let Kx = xx[Ex];
      return void 0 !== Kx && Object.hasOwn(Kx, Hx)
    }

    function fH(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vx = {},
        Bx = function(xx, Ex, Hx, Kx) {
          let rx = new kx,
            vx = xx.graph(),
            Bx = function(xx, Ex, Hx) {
              return (Kx, rx, vx) => {
                let Bx, ox = Kx.node(rx),
                  fx = Kx.node(vx),
                  cx = 0;
                if (cx += ox.width / 2, Object.hasOwn(ox, "labelpos")) switch (ox.labelpos.toLowerCase()) {
                  case "l":
                    Bx = -ox.width / 2;
                    break;
                  case "r":
                    Bx = ox.width / 2
                }
                if (Bx && (cx += Hx ? Bx : -Bx), Bx = void 0, cx += (ox.dummy ? Ex : xx) / 2, cx += (fx.dummy ? Ex : xx) / 2, cx += fx.width / 2, Object.hasOwn(fx, "labelpos")) switch (fx.labelpos.toLowerCase()) {
                  case "l":
                    Bx = fx.width / 2;
                    break;
                  case "r":
                    Bx = -fx.width / 2
                }
                return Bx && (cx += Hx ? Bx : -Bx), cx
              }
            }(vx.nodesep, vx.edgesep, Kx);
          return Ex.forEach((Ex => {
            let Kx;
            Ex.forEach((Ex => {
              let vx = Hx[Ex];
              if (void 0 !== vx) {
                if (rx.setNode(vx), void 0 !== Kx) {
                  let ox = Hx[Kx];
                  if (void 0 !== ox) {
                    let Hx = rx.edge(ox, vx);
                    rx.setEdge(ox, vx, Math.max(Bx(xx, Ex, Kx), Hx || 0))
                  }
                }
                Kx = Ex
              }
            }))
          })), rx
        }(xx, Ex, Hx, rx),
        ox = rx ? "borderLeft" : "borderRight";

      function fx(xx, Ex) {
        let Hx = Bx.nodes().slice(),
          Kx = {},
          rx = Hx.pop();
        for (; rx;) {
          if (Kx[rx]) xx(rx);
          else {
            Kx[rx] = !0, Hx.push(rx);
            for (let xx of Ex(rx)) Hx.push(xx)
          }
          rx = Hx.pop()
        }
      }
      return fx((function(xx) {
        let Ex = Bx.inEdges(xx);
        vx[xx] = Ex ? Ex.reduce(((xx, Ex) => {
          var Hx;
          let Kx = null != (Hx = vx[Ex.v]) ? Hx : 0,
            rx = Bx.edge(Ex);
          return Math.max(xx, Kx + (void 0 !== rx ? rx : 0))
        }), 0) : 0
      }), (function(xx) {
        return Bx.predecessors(xx) || []
      })), fx((function(Ex) {
        let Hx = Bx.outEdges(Ex),
          Kx = Number.POSITIVE_INFINITY;
        Hx && (Kx = Hx.reduce(((xx, Ex) => {
          let Hx = vx[Ex.w],
            Kx = Bx.edge(Ex);
          return Math.min(xx, (void 0 !== Hx ? Hx : 0) - (void 0 !== Kx ? Kx : 0))
        }), Number.POSITIVE_INFINITY));
        let rx = xx.node(Ex);
        Kx !== Number.POSITIVE_INFINITY && rx.borderType !== ox && (vx[Ex] = Math.max(void 0 !== vx[Ex] ? vx[Ex] : 0, Kx))
      }), (function(xx) {
        return Bx.successors(xx) || []
      })), Object.keys(Kx).forEach((xx => {
        var Ex;
        let Kx = Hx[xx];
        void 0 !== Kx && (vx[xx] = null != (Ex = vx[Kx]) ? Ex : 0)
      })), vx
    }

    function cH(xx, Ex) {
      let Hx, Kx = mx(xx),
        rx = Object.assign(function(xx, Ex) {
          let Hx = {};
          return Ex.length && Ex.reduce((function(Ex, Kx) {
            let rx = 0,
              vx = 0,
              Bx = Ex.length,
              ox = Kx[Kx.length - 1];
            return Kx.forEach(((Ex, fx) => {
              let cx = function(xx, Ex) {
                  if (xx.node(Ex).dummy) {
                    let Hx = xx.predecessors(Ex);
                    if (Hx) return Hx.find((Ex => xx.node(Ex).dummy))
                  }
                }(xx, Ex),
                Tx = cx ? xx.node(cx).order : Bx;
              (cx || Ex === ox) && (Kx.slice(vx, fx + 1).forEach((Ex => {
                let Kx = xx.predecessors(Ex);
                Kx && Kx.forEach((Kx => {
                  let vx = xx.node(Kx),
                    Bx = vx.order;
                  (Bx < rx || Tx < Bx) && (!vx.dummy || !xx.node(Ex).dummy) && BH(Hx, Kx, Ex)
                }))
              })), vx = fx + 1, rx = Tx)
            })), Kx
          })), Hx
        }(xx, Kx), function(xx, Ex) {
          let Hx = {};

          function Kx(Ex, Kx, rx, vx, Bx) {
            xE(Kx, rx).forEach((Kx => {
              let rx = Ex[Kx];
              if (void 0 !== rx && xx.node(rx).dummy) {
                let Ex = xx.predecessors(rx);
                Ex && Ex.forEach((Ex => {
                  if (void 0 === Ex) return;
                  let Kx = xx.node(Ex);
                  Kx.dummy && (Kx.order < vx || Kx.order > Bx) && BH(Hx, Ex, rx)
                }))
              }
            }))
          }
          return Ex.length && Ex.reduce((function(Ex, Hx) {
            let rx = -1,
              vx = -1,
              Bx = 0;
            return Hx.forEach(((ox, fx) => {
              if ("border" === xx.node(ox).dummy) {
                let Ex = xx.predecessors(ox);
                if (Ex && Ex.length) {
                  let ox = Ex[0];
                  if (void 0 === ox) return;
                  vx = xx.node(ox).order, Kx(Hx, Bx, fx, rx, vx), Bx = fx, rx = vx
                }
              }
              Kx(Hx, Bx, Hx.length, vx, Ex.length)
            })), Hx
          })), Hx
        }(xx, Kx)),
        vx = {};
      ["u", "d"].forEach((Bx => {
        Hx = "u" === Bx ? Kx : Object.values(Kx).reverse(), ["l", "r"].forEach((Kx => {
          "r" === Kx && (Hx = Hx.map((xx => Object.values(xx).reverse())));
          let ox = function(xx, Ex, Hx, Kx, rx) {
              let vx = {},
                Bx = {},
                ox = {};
              return Ex.forEach((xx => {
                xx.forEach(((xx, Ex) => {
                  vx[xx] = xx, Bx[xx] = xx, ox[xx] = Ex
                }))
              })), Ex.forEach((Ex => {
                let fx = -1,
                  cx = -1,
                  Tx = !1,
                  px = Ex,
                  hx = Ex.findIndex((Ex => (null == rx ? void 0 : rx.includes(Ex)) || TH(Ex, xx, rx)));
                hx > 0 && (px = [Ex[hx], ...Ex.slice(0, hx), ...Ex.slice(hx + 1)], Tx = !0), px.forEach((Ex => {
                  var px;
                  let hx = Kx(Ex);
                  if (hx && hx.length) {
                    null != rx && rx.includes(Ex) && (hx = hx.filter((Ex => TH(Ex, xx, rx))));
                    let Kx = hx.sort(((xx, Ex) => {
                        let Hx = ox[xx],
                          Kx = ox[Ex];
                        return (void 0 !== Hx ? Hx : 0) - (void 0 !== Kx ? Kx : 0)
                      })),
                      Px = (Kx.length - 1) / 2;
                    for (let xx = Math.floor(Px), rx = Math.ceil(Px); xx <= rx; ++xx) {
                      let rx = Kx[xx];
                      if (void 0 === rx) continue;
                      let hx = ox[rx];
                      if (void 0 !== hx && Bx[Ex] === Ex && fx < hx && ox[rx] !== cx && !oH(Hx, Ex, rx)) {
                        let xx = vx[rx];
                        void 0 !== xx && (Bx[rx] = Ex, Bx[Ex] = vx[Ex] = xx, fx = hx, Tx && (fx = -1, cx = null != (px = ox[rx]) ? px : -1, Tx = !1))
                      }
                    }
                  }
                }))
              })), {
                root: vx,
                align: Bx
              }
            }(xx, Hx, rx, (Ex => ("u" === Bx ? xx.predecessors(Ex) : xx.successors(Ex)) || []), Ex),
            fx = fH(xx, Hx, ox.root, ox.align, "r" === Kx);
          "r" === Kx && (fx = HE(fx, (xx => -xx))), vx[Bx + Kx] = fx
        }))
      }));
      let Bx = function(xx, Ex) {
        return Object.values(Ex).reduce(((Ex, Hx) => {
          let Kx = Number.NEGATIVE_INFINITY,
            rx = Number.POSITIVE_INFINITY;
          Object.entries(Hx).forEach((Ex => {
            let [Hx, vx] = Ex, Bx = function(xx, Ex) {
              return xx.node(Ex).width
            }(xx, Hx) / 2;
            Kx = Math.max(vx + Bx, Kx), rx = Math.min(vx - Bx, rx)
          }));
          let vx = Kx - rx;
          return vx < Ex[0] && (Ex = [vx, Hx]), Ex
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(xx, vx);
      return function(xx, Ex) {
          let Hx = Object.values(Ex),
            Kx = Wx(Math.min, Hx),
            rx = Wx(Math.max, Hx);
          ["u", "d"].forEach((Hx => {
            ["l", "r"].forEach((vx => {
              let Bx = Hx + vx,
                ox = xx[Bx];
              if (!ox || ox === Ex) return;
              let fx = Object.values(ox),
                cx = Kx - Wx(Math.min, fx);
              "l" !== vx && (cx = rx - Wx(Math.max, fx)), cx && (xx[Bx] = HE(ox, (xx => xx + cx)))
            }))
          }))
        }(vx, Bx),
        function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Hx = xx.ul;
          return Hx ? HE(Hx, ((Hx, Kx) => {
            var rx, vx;
            if (Ex) {
              let Hx = Ex.toLowerCase(),
                rx = xx[Hx];
              if (rx && void 0 !== rx[Kx]) return rx[Kx]
            }
            let Bx = Object.values(xx).map((xx => {
              let Ex = xx[Kx];
              return void 0 !== Ex ? Ex : 0
            })).sort(((xx, Ex) => xx - Ex));
            return ((null != (rx = Bx[1]) ? rx : 0) + (null != (vx = Bx[2]) ? vx : 0)) / 2
          })) : {}
        }(vx, xx.graph().align)
    }

    function TH(xx, Ex, Hx) {
      var Kx;
      if (!Hx) return !1;
      let rx = null == (Kx = Ex.node(xx)) ? void 0 : Kx.edgeObj;
      if (!rx || Ex.node(xx).edgeLabel.reversed) return !1;
      let vx = Hx.indexOf(null == rx ? void 0 : rx.v),
        Bx = Hx.indexOf(null == rx ? void 0 : rx.w);
      return -1 !== vx && -1 !== Bx && vx === (Bx + 1) % Hx.length || vx === (Bx - 1) % Hx.length
    }

    function pH(xx, Ex) {
      (function(xx) {
        let Ex = mx(xx),
          Hx = xx.graph(),
          Kx = Hx.ranksep,
          rx = Hx.rankalign,
          vx = 0;
        Ex.forEach((Ex => {
          let Hx = Ex.reduce(((Ex, Hx) => {
            var Kx;
            let rx = null != (Kx = xx.node(Hx).height) ? Kx : 0;
            return Ex > rx ? Ex : rx
          }), 0);
          Ex.forEach((Ex => {
            let Kx = xx.node(Ex);
            Kx.y = "top" === rx ? vx + Kx.height / 2 : "bottom" === rx ? vx + Hx - Kx.height / 2 : vx + Hx / 2
          })), vx += Hx + Kx
        }))
      })(xx = Jx(xx)), Object.entries(cH(xx, Ex)).forEach((Ex => {
        let [Hx, Kx] = Ex;
        return xx.node(Hx).x = Kx
      }))
    }
    var hH = new WeakMap;

    function PH(xx) {
      return jH(xx, Nx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), xx
    }

    function ZH(xx, Ex, Hx) {
      let Kx = Ex;
      for (; void 0 !== Kx;) {
        let Ex = xx.parent(Kx);
        if (Ex === Hx) return Kx;
        Kx = Ex
      }
    }

    function jH(xx, Ex, Hx) {
      var Kx;
      let rx = xx.nodes().filter((Ex => xx.children(Ex).length)),
        vx = {};
      rx.forEach((Kx => {
        let rx = xx.node(Kx);
        if (rx && rx.rankdir) {
          let Bx = new kx({
            multigraph: !0,
            compound: !0
          });
          Bx.setGraph({
            rankdir: rx.rankdir
          });
          let ox = xx.children(Kx);
          ox.forEach((Ex => {
            let Hx = {
              ...xx.node(Ex)
            };
            Bx.setNode(Ex, Hx);
            let rx = xx.parent(Ex);
            rx && rx !== Kx && ox.includes(rx) && Bx.setParent(Ex, rx)
          }));
          let fx = new Set;
          xx.edges().forEach((Ex => {
            let Hx = ZH(xx, Ex.v, Kx),
              rx = ZH(xx, Ex.w, Kx);
            if (Hx && rx && Hx !== rx) {
              let Kx = `${Hx}\0${rx}`;
              fx.has(Kx) || (fx.add(Kx), Bx.setEdge(Hx, rx, {
                ...xx.edge(Ex)
              }))
            }
          })), jH(Bx, Ex, Hx);
          let cx = QH(Bx);
          YH(cx, Ex, Hx, null), SH(Bx, cx);
          let Tx = 1 / 0,
            px = 1 / 0,
            hx = -1 / 0,
            Px = -1 / 0;
          Bx.nodes().forEach((xx => {
            if (xx === Kx) return;
            let Ex = Bx.node(xx);
            Ex && "number" == typeof Ex.x && "number" == typeof Ex.y && "number" == typeof Ex.width && "number" == typeof Ex.height && (Tx = Math.min(Tx, Ex.x - Ex.width / 2), hx = Math.max(hx, Ex.x + Ex.width / 2), px = Math.min(px, Ex.y - Ex.height / 2), Px = Math.max(Px, Ex.y + Ex.height / 2))
          })), (!isFinite(Tx) || !isFinite(px) || !isFinite(hx) || !isFinite(Px)) && (Tx = px = 0, hx = Px = 0);
          let Zx = hx - Tx,
            jx = Px - px;
          vx[Kx] = {
            minX: Tx,
            lK: px,
            maxX: hx,
            yK: Px,
            width: Zx,
            height: jx,
            offsetX: Tx,
            offsetY: px
          }, rx._dagreClusterSubgraph = Bx
        }
      }));
      let Bx = [],
        ox = new Map;
      rx.forEach((Ex => {
        let Hx = xx.node(Ex);
        Hx && Hx.rankdir && vx[Ex] && ox.set(Ex, (xx.children(Ex) || []).filter((xx => xx !== Ex)))
      }));
      let fx = new Set([...ox.values()].flat()),
        cx = new Map;
      ox.forEach(((Ex, Hx) => {
        fx.has(Hx) || cx.set(Hx, (Ex => {
          let Hx = [],
            Kx = (xx.children(Ex) || []).filter((xx => xx !== Ex));
          for (; Kx.length > 0;) {
            let Ex = Kx.shift();
            Hx.push(Ex), (xx.children(Ex) || []).filter((xx => xx !== Ex)).forEach((xx => Kx.push(xx)))
          }
          return Hx
        })(Hx))
      }));
      let Tx = new Set([...cx.values()].flat()),
        px = xx => {
          for (let [Ex, Hx] of cx)
            if (Hx.includes(xx)) return Ex;
          return xx
        },
        hx = [];
      xx.edges().forEach((Ex => {
        (Tx.has(Ex.v) || Tx.has(Ex.w)) && hx.push({
          edge: Ex,
          label: xx.edge(Ex)
        })
      }));
      let Px = new Map;
      Tx.forEach((Ex => {
        let Hx = xx.parent(Ex);
        Px.set(Ex, "string" == typeof Hx ? Hx : void 0)
      })), cx.forEach(((Ex, Hx) => {
        let Kx = xx.node(Hx),
          rx = [];
        Ex.forEach((Ex => {
          let Hx = xx.node(Ex);
          Hx && (rx.push({
            id: Ex,
            node: Hx,
            parent: Px.get(Ex)
          }), xx.removeNode(Ex))
        }));
        let ox = hx.filter((xx => {
            let {
              edge: Hx
            } = xx;
            return Ex.includes(Hx.v) || Ex.includes(Hx.w)
          })),
          fx = vx[Hx];
        Kx && (Bx.push({
          clusterId: Hx,
          subgraph: Kx._dagreClusterSubgraph,
          bounds: fx,
          children: Ex,
          removedNodes: rx,
          removedEdges: ox
        }), Kx.width = fx.width, Kx.height = fx.height)
      }));
      let Zx = new Set;
      hx.forEach((Ex => {
        let {
          edge: Hx,
          label: Kx
        } = Ex, rx = px(Hx.v), vx = px(Hx.w);
        if (rx !== vx && xx.hasNode(rx) && xx.hasNode(vx)) {
          let Ex = `${rx}\0${vx}`;
          Zx.has(Ex) || (Zx.add(Ex), xx.setEdge(rx, vx, {
            ...Kx,
            width: 0,
            height: 0
          }))
        }
      }));
      let jx = QH(xx),
        Yx = YH(jx, Ex, Hx, null != (Kx = hH.get(xx)) ? Kx : null);
      hH.set(xx, Yx), SH(xx, jx), Zx.forEach((Ex => {
        let Hx = Ex.indexOf("\0"),
          Kx = Ex.slice(0, Hx),
          rx = Ex.slice(Hx + 1);
        xx.hasEdge(Kx, rx) && xx.removeEdge(Kx, rx)
      })), Bx.forEach((Ex => {
        let {
          clusterId: Hx,
          subgraph: Kx,
          bounds: rx,
          removedNodes: vx,
          removedEdges: Bx
        } = Ex;
        var ox, fx;
        let cx = xx.node(Hx),
          Tx = null != (ox = null == cx ? void 0 : cx.x) ? ox : 0,
          px = null != (fx = null == cx ? void 0 : cx.y) ? fx : 0,
          hx = (rx.minX + rx.maxX) / 2,
          Px = (rx.lK + rx.yK) / 2;
        vx.forEach((Ex => {
          let {
            id: Hx,
            node: Kx,
            parent: rx
          } = Ex;
          xx.setNode(Hx, Kx), void 0 !== rx && xx.setParent(Hx, rx)
        })), Bx.forEach((Ex => {
          let {
            edge: Hx,
            label: Kx
          } = Ex;
          xx.setEdge(Hx, Kx)
        })), Kx.nodes().forEach((Ex => {
          if (Ex === Hx) return;
          let rx = Kx.node(Ex),
            vx = xx.node(Ex);
          vx && rx && "number" == typeof rx.x && "number" == typeof rx.y && (vx.x = Tx + (rx.x - hx), vx.y = px + (rx.y - Px))
        })), delete cx._dagreClusterSubgraph
      })), rx.forEach((Ex => {
        var Hx, Kx;
        let rx = xx.node(Ex),
          Bx = vx[Ex];
        if (rx && rx.rankdir && rx._dagreClusterSubgraph && Bx) {
          let vx = rx._dagreClusterSubgraph,
            ox = null != (Hx = rx.x) ? Hx : 0,
            fx = null != (Kx = rx.y) ? Kx : 0,
            cx = (Bx.minX + Bx.maxX) / 2,
            Tx = (Bx.lK + Bx.yK) / 2;
          vx.nodes().forEach((Hx => {
            if (Hx === Ex) return;
            let Kx = vx.node(Hx),
              rx = xx.node(Hx);
            if (rx && Kx && "number" == typeof Kx.x && "number" == typeof Kx.y) {
              let xx = Kx.x - cx,
                Ex = Kx.y - Tx;
              rx.x = ox + xx, rx.y = fx + Ex
            }
          })), delete rx._dagreClusterSubgraph
        }
      }))
    }

    function YH(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var rx, vx;
      let Bx = !1 !== (null == Hx ? void 0 : Hx.useDynamic),
        ox = Bx && null != (rx = null == Kx ? void 0 : Kx.graph) ? rx : null,
        fx = Bx && null != (vx = null == Kx ? void 0 : Kx.rawNodes) ? vx : null;
      Ex("    makeSpaceForEdgeLabels", (() => function(xx) {
        let Ex = xx.graph();
        Ex.ranksep /= 2, xx.edges().forEach((Hx => {
          var Kx;
          let rx = xx.edge(Hx);
          rx.minlen *= 2, "c" !== (null != (Kx = rx.labelpos) ? Kx : "r").toLowerCase() && ("TB" === Ex.rankdir || "BT" === Ex.rankdir ? rx.width += rx.labeloffset : rx.height += rx.labeloffset)
        }))
      }(xx))), Ex("    removeSelfEdges", (() => function(xx) {
        xx.edges().forEach((Ex => {
          if (Ex.v === Ex.w) {
            let Hx = xx.node(Ex.v);
            Hx.selfEdges || (Hx.selfEdges = []), Hx.selfEdges.push({
              e: Ex,
              label: xx.edge(Ex)
            }), xx.removeEdge(Ex)
          }
        }))
      }(xx))), Ex("    acyclic", (() => PE(xx, ox))), Ex("    nestingGraph.run", (() => yE(xx))), Ex("    rank", (() => gE(Jx(xx)))), Ex("    injectEdgeLabelProxies", (() => function(xx) {
        xx.edges().forEach((Ex => {
          let Hx = xx.edge(Ex);
          if (Hx.width && Hx.height) {
            let Hx = xx.node(Ex.v),
              Kx = {
                rank: (xx.node(Ex.w).rank - Hx.rank) / 2 + Hx.rank,
                e: Ex
              };
            Mx(xx, "edge-proxy", Kx, "_ep")
          }
        }))
      }(xx))), Ex("    removeEmptyRanks", (() => function(xx) {
        let Ex = xx.nodes().map((Ex => xx.node(Ex).rank)).filter((xx => void 0 !== xx)),
          Hx = Wx(Math.min, Ex),
          Kx = [];
        xx.nodes().forEach((Ex => {
          let rx = xx.node(Ex).rank - Hx;
          Kx[rx] || (Kx[rx] = []), Kx[rx].push(Ex)
        }));
        let rx = 0,
          vx = xx.graph().nodeRankFactor;
        Array.from(Kx).forEach(((Ex, Hx) => {
          void 0 === Ex && Hx % vx !== 0 ? --rx : void 0 !== Ex && rx && Ex.forEach((Ex => xx.node(Ex).rank += rx))
        }))
      }(xx))), Ex("    nestingGraph.cleanup", (() => function(xx) {
        let Ex = xx.graph();
        xx.removeNode(Ex.nestingRoot), delete Ex.nestingRoot, xx.edges().forEach((Ex => {
          xx.edge(Ex).nestingEdge && xx.removeEdge(Ex)
        }))
      }(xx))), Ex("    normalizeRanks", (() => function(xx) {
        let Ex = xx.nodes().map((Ex => {
            let Hx = xx.node(Ex).rank;
            return void 0 === Hx ? Number.MAX_VALUE : Hx
          })),
          Hx = Wx(Math.min, Ex);
        xx.nodes().forEach((Ex => {
          let Kx = xx.node(Ex);
          Object.hasOwn(Kx, "rank") && (Kx.rank -= Hx)
        }))
      }(xx))), Ex("    assignRankMinMax", (() => function(xx) {
        let Ex = 0;
        xx.nodes().forEach((Hx => {
          let Kx = xx.node(Hx);
          Kx.borderTop && (Kx.minRank = xx.node(Kx.borderTop).rank, Kx.maxRank = xx.node(Kx.borderBottom).rank, Ex = Math.max(Ex, Kx.maxRank))
        })), xx.graph().maxRank = Ex
      }(xx))), Ex("    removeEdgeLabelProxies", (() => function(xx) {
        xx.nodes().forEach((Ex => {
          let Hx = xx.node(Ex);
          if ("edge-proxy" === Hx.dummy) {
            let Kx = Hx;
            xx.edge(Kx.e).labelRank = Hx.rank, xx.removeNode(Ex)
          }
        }))
      }(xx))), Ex("    normalize.run", (() => ZE(xx))), Ex("    parentDummyChains", (() => lE(xx))), Ex("    addBorderSegments", (() => kE(xx))), Ex("    order", (() => HH(xx, Hx, fx))), Ex("    insertSelfEdges", (() => function(xx) {
        mx(xx).forEach((Ex => {
          let Hx = 0;
          Ex.forEach(((Ex, Kx) => {
            let rx = xx.node(Ex);
            "number" != typeof rx.rank && (rx.rank = 0), rx.order = Kx + Hx, (rx.selfEdges || []).forEach((Ex => {
              Mx(xx, "selfedge", {
                width: Ex.label.width,
                height: Ex.label.height,
                rank: rx.rank,
                order: Kx + ++Hx,
                e: Ex.e,
                edgeLabel: Ex.label
              }, "_se"), (!Array.isArray(Ex.label.points) || 7 !== Ex.label.points.length) && (Ex.label.points = [{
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
            })), delete rx.selfEdges
          }))
        }))
      }(xx))), Ex("    adjustCoordinateSystem", (() => function(xx) {
        var Ex;
        let Hx = null == (Ex = xx.graph().rankdir) ? void 0 : Ex.toLowerCase();
        ("lr" === Hx || "rl" === Hx) && eE(xx)
      }(xx))), Ex("    position", (() => pH(xx, Hx.corePath))), Ex("    positionSelfEdges", (() => function(xx) {
        xx.nodes().forEach((Ex => {
          let Hx = xx.node(Ex),
            Kx = xx => "number" == typeof xx && isFinite(xx);
          if ("selfedge" === Hx.dummy) {
            let rx = Hx,
              vx = xx.node(rx.e.v),
              Bx = Kx(null == vx ? void 0 : vx.x) ? vx.x : 0,
              ox = Kx(null == vx ? void 0 : vx.y) ? vx.y : 0,
              fx = Kx(null == vx ? void 0 : vx.width) ? vx.width : 0,
              cx = Kx(null == vx ? void 0 : vx.height) ? vx.height : 0,
              Tx = Kx(Hx.x) ? Hx.x : Bx,
              px = Kx(Hx.y) ? Hx.y : ox,
              hx = fx / 2,
              Px = cx / 2;
            rx.edgeLabel.points = [{
              x: Tx + hx,
              y: px - Px
            }, {
              x: Tx + hx,
              y: px - Px
            }, {
              x: Tx,
              y: px
            }, {
              x: Tx - hx,
              y: px + Px
            }, {
              x: Tx - hx,
              y: px + Px
            }, {
              x: Tx,
              y: px
            }, {
              x: Tx,
              y: px
            }], rx.edgeLabel.x = Tx, rx.edgeLabel.y = px, xx.setEdge(rx.e, rx.edgeLabel), xx.removeNode(Ex)
          } else Hx && Array.isArray(Hx.selfEdges) && Hx.selfEdges.forEach((xx => {
            if (!Array.isArray(xx.label.points) || 7 !== xx.label.points.length) {
              let Ex = Kx(Hx.x) ? Hx.x : 0,
                rx = Kx(Hx.y) ? Hx.y : 0,
                vx = (Kx(Hx.width) ? Hx.width : 0) / 2,
                Bx = (Kx(Hx.height) ? Hx.height : 0) / 2;
              xx.label.points = [{
                x: Ex + vx,
                y: rx - Bx
              }, {
                x: Ex + vx,
                y: rx - Bx
              }, {
                x: Ex,
                y: rx
              }, {
                x: Ex - vx,
                y: rx + Bx
              }, {
                x: Ex - vx,
                y: rx + Bx
              }, {
                x: Ex,
                y: rx
              }, {
                x: Ex,
                y: rx
              }]
            }
          }))
        }))
      }(xx)));
      let cx = JSON.parse(JSON.stringify(xx._nodes));
      return Ex("    removeBorderNodes", (() => function(xx) {
        xx.nodes().forEach((Ex => {
          if (xx.children(Ex).length) {
            let Hx = xx.node(Ex),
              Kx = xx.node(Hx.borderTop),
              rx = xx.node(Hx.borderBottom),
              vx = xx.node(Hx.borderLeft[Hx.borderLeft.length - 1]),
              Bx = xx.node(Hx.borderRight[Hx.borderRight.length - 1]);
            Hx.width = Math.abs(Bx.x - vx.x), Hx.height = Math.abs(rx.y - Kx.y), Hx.x = vx.x + Hx.width / 2, Hx.y = Kx.y + Hx.height / 2
          }
        })), xx.nodes().forEach((Ex => {
          "border" === xx.node(Ex).dummy && xx.removeNode(Ex)
        }))
      }(xx))), Ex("    normalize.undo", (() => function(xx) {
        xx.graph().dummyChains.forEach((Ex => {
          let Hx, Kx = xx.node(Ex),
            rx = Kx.edgeLabel;
          for (xx.setEdge(Kx.edgeObj, rx); Kx.dummy;) Hx = xx.successors(Ex)[0], xx.removeNode(Ex), rx.points.push({
            x: Kx.x,
            y: Kx.y
          }), "edge-label" === Kx.dummy && (rx.x = Kx.x, rx.y = Kx.y, rx.width = Kx.width, rx.height = Kx.height), Ex = Hx, Kx = xx.node(Ex)
        }))
      }(xx))), Ex("    fixupEdgeLabelCoords", (() => function(xx) {
        xx.edges().forEach((Ex => {
          let Hx = xx.edge(Ex);
          if (Object.hasOwn(Hx, "x")) switch (("l" === Hx.labelpos || "r" === Hx.labelpos) && (Hx.width -= Hx.labeloffset), Hx.labelpos) {
            case "l":
              Hx.x -= Hx.width / 2 + Hx.labeloffset;
              break;
            case "r":
              Hx.x += Hx.width / 2 + Hx.labeloffset
          }
        }))
      }(xx))), Ex("    undoCoordinateSystem", (() => JE(xx))), Ex("    translateGraph", (() => function(xx) {
        let Ex = Number.POSITIVE_INFINITY,
          Hx = 0,
          Kx = Number.POSITIVE_INFINITY,
          rx = 0,
          vx = xx.graph(),
          Bx = vx.marginx || 0,
          ox = vx.marginy || 0;

        function fx(xx) {
          let vx = xx.x,
            Bx = xx.y,
            ox = xx.width,
            fx = xx.height;
          Ex = Math.min(Ex, vx - ox / 2), Hx = Math.max(Hx, vx + ox / 2), Kx = Math.min(Kx, Bx - fx / 2), rx = Math.max(rx, Bx + fx / 2)
        }
        xx.nodes().forEach((Ex => fx(xx.node(Ex)))), xx.edges().forEach((Ex => {
          let Hx = xx.edge(Ex);
          Object.hasOwn(Hx, "x") && fx(Hx)
        })), Ex -= Bx, Kx -= ox, xx.nodes().forEach((Hx => {
          let rx = xx.node(Hx);
          rx.x -= Ex, rx.y -= Kx
        })), xx.edges().forEach((Hx => {
          let rx = xx.edge(Hx);
          rx.points.forEach((xx => {
            xx.x -= Ex, xx.y -= Kx
          })), Object.hasOwn(rx, "x") && (rx.x -= Ex), Object.hasOwn(rx, "y") && (rx.y -= Kx)
        })), vx.width = Hx - Ex + Bx, vx.height = rx - Kx + ox
      }(xx))), Ex("    assignNodeIntersects", (() => function(xx) {
        xx.edges().forEach((Ex => {
          if (Ex.v === Ex.w) return;
          let Hx, Kx, rx = xx.edge(Ex),
            vx = xx.node(Ex.v),
            Bx = xx.node(Ex.w);
          rx.points ? (Hx = rx.points[0], Kx = rx.points[rx.points.length - 1]) : (rx.points = [], Hx = Bx, Kx = vx), rx.points.unshift(ex(vx, Hx)), rx.points.push(ex(Bx, Kx))
        }))
      }(xx))), Ex("    reversePoints", (() => function(xx) {
        xx.edges().forEach((Ex => {
          let Hx = xx.edge(Ex);
          Hx.reversed && Hx.points.reverse()
        }))
      }(xx))), Ex("    acyclic.undo", (() => function(xx) {
        xx.edges().forEach((Ex => {
          let Hx = xx.edge(Ex);
          if (Hx.reversed) {
            xx.removeEdge(Ex);
            let Kx = Hx.forwardName;
            delete Hx.reversed, delete Hx.forwardName, xx.setEdge(Ex.w, Ex.v, Hx, Kx)
          }
        }))
      }(xx))), {
        graph: xx,
        rawNodes: cx
      }
    }

    function SH(xx, Ex) {
      xx.nodes().forEach((Hx => {
        let Kx = xx.node(Hx),
          rx = Ex.node(Hx);
        Kx && (Kx.x = rx.x, Kx.y = rx.y, Kx.order = rx.order, Kx.rank = rx.rank, Ex.children(Hx).length && (Kx.width = rx.width, Kx.height = rx.height))
      })), xx.edges().forEach((Hx => {
        let Kx = xx.edge(Hx),
          rx = Ex.edge(Hx);
        Kx.points = rx.points, Object.hasOwn(rx, "x") && (Kx.x = rx.x, Kx.y = rx.y)
      })), xx.graph().width = Ex.graph().width, xx.graph().height = Ex.graph().height
    }
    var dH = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      GH = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      uH = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      aH = ["width", "height", "rank"],
      RH = {
        width: 0,
        height: 0
      },
      tH = ["minlen", "weight", "width", "height", "labeloffset"],
      AH = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      bH = ["labelpos"];

    function QH(xx) {
      let Ex = new kx({
          multigraph: !0,
          compound: !0
        }),
        Hx = wH(xx.graph());
      return Ex.setGraph(Object.assign({}, GH, nH(Hx, dH), EE(Hx, uH))), xx.nodes().forEach((Hx => {
        let Kx = nH(wH(xx.node(Hx)), aH);
        Object.keys(RH).forEach((xx => {
          void 0 === Kx[xx] && (Kx[xx] = RH[xx])
        })), Ex.setNode(Hx, Kx);
        let rx = xx.parent(Hx);
        void 0 !== rx && Ex.setParent(Hx, rx)
      })), xx.edges().forEach((Hx => {
        let Kx = wH(xx.edge(Hx));
        Ex.setEdge(Hx, Object.assign({}, AH, nH(Kx, tH), EE(Kx, bH)))
      })), Ex
    }

    function nH(xx, Ex) {
      return HE(EE(xx, Ex), Number)
    }

    function wH(xx) {
      let Ex = {};
      return xx && Object.entries(xx).forEach((xx => {
        let [Hx, Kx] = xx;
        "string" == typeof Hx && (Hx = Hx.toLowerCase()), Ex[Hx] = Kx
      })), Ex
    }

    function DH(xx) {
      let Ex = mx(xx),
        Hx = new kx({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return xx.nodes().forEach((Ex => {
        Hx.setNode(Ex, {
          label: Ex
        }), Hx.setParent(Ex, "layer" + xx.node(Ex).rank)
      })), xx.edges().forEach((xx => Hx.setEdge(xx.v, xx.w, {}, xx.name))), Ex.forEach(((xx, Ex) => {
        let Kx = "layer" + Ex;
        Hx.setNode(Kx, {
          rank: "same"
        }), xx.reduce(((xx, Ex) => (Hx.setEdge(xx, Ex, {
          style: "invis"
        }), Ex)))
      })), Hx
    }
    var FH = {
        time: zx,
        notime: Nx
      },
      XH = {
        graphlib: vx,
        version: vE,
        layout: PH,
        debug: DH,
        util: {
          time: zx,
          notime: Nx
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);