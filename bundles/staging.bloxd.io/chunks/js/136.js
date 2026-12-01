/*! For license information please see 2goem.136.c84080ab.chunk.js.LICENSE.txt */
export const id = 136;
export const ids = [136];
export const modules = {
  7737: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Graph: () => Rx,
      debug: () => bO,
      default: () => QO,
      graphlib: () => hx,
      layout: () => XO,
      util: () => MO,
      version: () => hH
    });
    var rx = Object.defineProperty,
      Kx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? rx(xx, Hx, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ox
      }) : xx[Hx] = Ox)(xx, "symbol" != typeof Hx ? Hx + "" : Hx, Ox),
      hx = {};
    ((xx, Hx) => {
      for (var Ox in Hx) rx(xx, Ox, {
        get: Hx[Ox],
        enumerable: !0
      })
    })(hx, {
      Graph: () => Rx,
      alg: () => Ax
    });
    var cx = Object.defineProperty,
      Jx = (xx, Hx) => {
        for (var Ox in Hx) cx(xx, Ox, {
          get: Hx[Ox],
          enumerable: !0
        })
      },
      tx = class {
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
        setNodes(xx, Hx) {
          return xx.forEach((xx => {
            void 0 !== Hx ? this.setNode(xx, Hx) : this.setNode(xx)
          })), this
        }
        setNode(xx, Hx) {
          return xx in this._nodes ? (arguments.length > 1 && (this._nodes[xx] = Hx), this) : (this._nodes[xx] = arguments.length > 1 ? Hx : this._defaultNodeLabelFn(xx), this._isCompound && (this._parent[xx] = "\0", this._children[xx] = {}, this._children["\0"][xx] = !0), this._in[xx] = {}, this._preds[xx] = {}, this._out[xx] = {}, this._sucs[xx] = {}, ++this._nodeCount, this)
        }
        node(xx) {
          return this._nodes[xx]
        }
        hasNode(xx) {
          return xx in this._nodes
        }
        removeNode(xx) {
          if (xx in this._nodes) {
            let Hx = xx => this.removeEdge(this._edgeObjs[xx]);
            delete this._nodes[xx], this._isCompound && (this._removeFromParentsChildList(xx), delete this._parent[xx], this.children(xx).forEach((xx => {
              this.setParent(xx)
            })), delete this._children[xx]), Object.keys(this._in[xx]).forEach(Hx), delete this._in[xx], delete this._preds[xx], Object.keys(this._out[xx]).forEach(Hx), delete this._out[xx], delete this._sucs[xx], --this._nodeCount
          }
          return this
        }
        setParent(xx, Hx) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Hx) Hx = "\0";
          else {
            for (let Ox = Hx += ""; void 0 !== Ox; Ox = this.parent(Ox))
              if (Ox === xx) throw new Error("Setting " + Hx + " as parent of " + xx + " would create a cycle");
            this.setNode(Hx)
          }
          return this.setNode(xx), this._removeFromParentsChildList(xx), this._parent[xx] = Hx, this._children[Hx][xx] = !0, this
        }
        parent(xx) {
          if (this._isCompound) {
            let Hx = this._parent[xx];
            if ("\0" !== Hx) return Hx
          }
        }
        children() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Hx = this._children[xx];
            if (Hx) return Object.keys(Hx)
          } else {
            if ("\0" === xx) return this.nodes();
            if (this.hasNode(xx)) return []
          }
          return []
        }
        predecessors(xx) {
          let Hx = this._preds[xx];
          if (Hx) return Object.keys(Hx)
        }
        successors(xx) {
          let Hx = this._sucs[xx];
          if (Hx) return Object.keys(Hx)
        }
        neighbors(xx) {
          let Hx = this.predecessors(xx);
          if (Hx) {
            let Ox = new Set(Hx),
              rx = this.successors(xx);
            if (rx)
              for (let xx of rx) Ox.add(xx);
            return Array.from(Ox.values())
          }
        }
        isLeaf(xx) {
          var Hx;
          let Ox;
          return Ox = this.isDirected() ? this.successors(xx) : this.neighbors(xx), 0 === (null != (Hx = null == Ox ? void 0 : Ox.length) ? Hx : 0)
        }
        filterNodes(xx) {
          let Hx = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Hx.setGraph(this.graph()), Object.entries(this._nodes).forEach((Ox => {
            let [rx, Kx] = Ox;
            xx(rx) && Hx.setNode(rx, Kx)
          })), Object.values(this._edgeObjs).forEach((xx => {
            Hx.hasNode(xx.v) && Hx.hasNode(xx.w) && Hx.setEdge(xx, this.edge(xx))
          }));
          let Ox = {},
            rx = xx => {
              let Kx = this.parent(xx);
              return !Kx || Hx.hasNode(Kx) ? (Ox[xx] = Kx, Kx) : Kx in Ox ? Ox[Kx] : rx(Kx)
            };
          return this._isCompound && Hx.nodes().forEach((xx => Hx.setParent(xx, rx(xx)))), Hx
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
        setPath(xx, Hx) {
          return xx.reduce(((xx, Ox) => (void 0 !== Hx ? this.setEdge(xx, Ox, Hx) : this.setEdge(xx, Ox), Ox))), this
        }
        setEdge(xx, Hx, Ox, rx) {
          let Kx, hx, cx, Jx, tx = !1;
          "object" == typeof xx && null !== xx && "v" in xx ? (Kx = xx.v, hx = xx.w, cx = xx.name, 2 === arguments.length && (Jx = Hx, tx = !0)) : (Kx = xx, hx = Hx, cx = rx, arguments.length > 2 && (Jx = Ox, tx = !0)), Kx = "" + Kx, hx = "" + hx, void 0 !== cx && (cx = "" + cx);
          let Dx = ox(this._isDirected, Kx, hx, cx);
          if (Dx in this._edgeLabels) return tx && (this._edgeLabels[Dx] = Jx), this;
          if (void 0 !== cx && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Kx), this.setNode(hx), this._edgeLabels[Dx] = tx ? Jx : this._defaultEdgeLabelFn(Kx, hx, cx);
          let ix = function(xx, Hx, Ox, rx) {
            let Kx = "" + Hx,
              hx = "" + Ox;
            if (!xx && Kx > hx) {
              let xx = Kx;
              Kx = hx, hx = xx
            }
            let cx = {
              v: Kx,
              w: hx
            };
            return rx && (cx.name = rx), cx
          }(this._isDirected, Kx, hx, cx);
          return Kx = ix.v, hx = ix.w, Object.freeze(ix), this._edgeObjs[Dx] = ix, Sx(this._preds[hx], Kx), Sx(this._sucs[Kx], hx), this._in[hx][Dx] = ix, this._out[Kx][Dx] = ix, this._edgeCount++, this
        }
        edge(xx, Hx, Ox) {
          let rx = 1 === arguments.length ? ix(this._isDirected, xx) : ox(this._isDirected, xx, Hx, Ox);
          return this._edgeLabels[rx]
        }
        edgeAsObj(xx, Hx, Ox) {
          let rx = 1 === arguments.length ? this.edge(xx) : this.edge(xx, Hx, Ox);
          return "object" != typeof rx || null === rx ? {
            label: rx
          } : rx
        }
        hasEdge(xx, Hx, Ox) {
          return (1 === arguments.length ? ix(this._isDirected, xx) : ox(this._isDirected, xx, Hx, Ox)) in this._edgeLabels
        }
        removeEdge(xx, Hx, Ox) {
          let rx = 1 === arguments.length ? ix(this._isDirected, xx) : ox(this._isDirected, xx, Hx, Ox),
            Kx = this._edgeObjs[rx];
          if (Kx) {
            let xx = Kx.v,
              Hx = Kx.w;
            delete this._edgeLabels[rx], delete this._edgeObjs[rx], Dx(this._preds[Hx], xx), Dx(this._sucs[xx], Hx), delete this._in[Hx][rx], delete this._out[xx][rx], this._edgeCount--
          }
          return this
        }
        inEdges(xx, Hx) {
          return this.isDirected() ? this.filterEdges(this._in[xx], xx, Hx) : this.nodeEdges(xx, Hx)
        }
        outEdges(xx, Hx) {
          return this.isDirected() ? this.filterEdges(this._out[xx], xx, Hx) : this.nodeEdges(xx, Hx)
        }
        nodeEdges(xx, Hx) {
          if (xx in this._nodes) return this.filterEdges({
            ...this._in[xx],
            ...this._out[xx]
          }, xx, Hx)
        }
        _removeFromParentsChildList(xx) {
          delete this._children[this._parent[xx]][xx]
        }
        filterEdges(xx, Hx, Ox) {
          if (!xx) return;
          let rx = Object.values(xx);
          return Ox ? rx.filter((xx => xx.v === Hx && xx.w === Ox || xx.v === Ox && xx.w === Hx)) : rx
        }
      };

    function Sx(xx, Hx) {
      xx[Hx] ? xx[Hx]++ : xx[Hx] = 1
    }

    function Dx(xx, Hx) {
      void 0 !== xx[Hx] && !--xx[Hx] && delete xx[Hx]
    }

    function ox(xx, Hx, Ox, rx) {
      let Kx = "" + Hx,
        hx = "" + Ox;
      if (!xx && Kx > hx) {
        let xx = Kx;
        Kx = hx, hx = xx
      }
      return Kx + "\x01" + hx + "\x01" + (void 0 === rx ? "\0" : rx)
    }

    function ix(xx, Hx) {
      return ox(xx, Hx.v, Hx.w, Hx.name)
    }

    function Xx(xx) {
      let Hx = {
          options: {
            directed: xx.isDirected(),
            multigraph: xx.isMultigraph(),
            compound: xx.isCompound()
          },
          nodes: Ix(xx),
          edges: jx(xx)
        },
        Ox = xx.graph();
      return void 0 !== Ox && (Hx.value = structuredClone(Ox)), Hx
    }

    function Ix(xx) {
      return xx.nodes().map((Hx => {
        let Ox = xx.node(Hx),
          rx = xx.parent(Hx),
          Kx = {
            v: Hx
          };
        return void 0 !== Ox && (Kx.value = Ox), void 0 !== rx && (Kx.parent = rx), Kx
      }))
    }

    function jx(xx) {
      return xx.edges().map((Hx => {
        let Ox = xx.edge(Hx),
          rx = {
            v: Hx.v,
            w: Hx.w
          };
        return void 0 !== Hx.name && (rx.name = Hx.name), void 0 !== Ox && (rx.value = Ox), rx
      }))
    }

    function Nx(xx) {
      let Hx = new tx(xx.options);
      return void 0 !== xx.value && Hx.setGraph(xx.value), xx.nodes.forEach((xx => {
        Hx.setNode(xx.v, xx.value), xx.parent && Hx.setParent(xx.v, xx.parent)
      })), xx.edges.forEach((xx => {
        Hx.setEdge({
          v: xx.v,
          w: xx.w,
          name: xx.name
        }, xx.value)
      })), Hx
    }
    Jx({}, {
      read: () => Nx,
      write: () => Xx
    });
    var Ax = {};
    Jx(Ax, {
      CycleException: () => bx,
      bellmanFord: () => Tx,
      components: () => ax,
      dijkstra: () => Wx,
      dijkstraAll: () => Yx,
      findCycles: () => ux,
      floydWarshall: () => Gx,
      isAcyclic: () => Qx,
      postorder: () => lx,
      preorder: () => ex,
      prim: () => px,
      shortestPaths: () => Ex,
      tarjan: () => Fx,
      topsort: () => Mx
    });
    var fx = () => 1;

    function Tx(xx, Hx, Ox, rx) {
      return function(xx, Hx, Ox, rx) {
        let Kx, hx = {},
          cx = 0,
          Jx = xx.nodes(),
          tx = function(xx) {
            let Hx = hx[xx.v],
              rx = hx[xx.w];
            if (!Hx || !rx) return;
            let cx = Ox(xx);
            Hx.distance + cx < rx.distance && (hx[xx.w] = {
              distance: Hx.distance + cx,
              predecessor: xx.v
            }, Kx = !0)
          },
          Sx = function() {
            Jx.forEach((function(xx) {
              rx(xx).forEach((function(Hx) {
                let Ox = Hx.v === xx ? Hx.v : Hx.w,
                  rx = Ox === Hx.v ? Hx.w : Hx.v;
                tx({
                  v: Ox,
                  w: rx
                })
              }))
            }))
          };
        Jx.forEach((function(xx) {
          let Ox = xx === Hx ? 0 : Number.POSITIVE_INFINITY;
          hx[xx] = {
            distance: Ox,
            predecessor: ""
          }
        }));
        let Dx = Jx.length;
        for (let ox = 1; ox < Dx && (Kx = !1, cx++, Sx(), Kx); ox++);
        if (cx === Dx - 1 && (Kx = !1, Sx(), Kx)) throw new Error("The graph contains a negative weight cycle");
        return hx
      }(xx, String(Hx), Ox || fx, rx || function(Hx) {
        var Ox;
        return null != (Ox = xx.outEdges(Hx)) ? Ox : []
      })
    }

    function ax(xx) {
      let Hx, Ox = {},
        rx = [];

      function Kx(rx) {
        var hx, cx;
        rx in Ox || (Ox[rx] = !0, Hx.push(rx), null == (hx = xx.successors(rx)) || hx.forEach(Kx), null == (cx = xx.predecessors(rx)) || cx.forEach(Kx))
      }
      return xx.nodes().forEach((function(xx) {
        Hx = [], Kx(xx), Hx.length && rx.push(Hx)
      })), rx
    }
    var Px = class {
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
          let Hx = this._keyIndices[xx];
          if (void 0 !== Hx) return this._arr[Hx].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(xx, Hx) {
          let Ox = this._keyIndices,
            rx = String(xx);
          if (!(rx in Ox)) {
            let xx = this._arr,
              Kx = xx.length;
            return Ox[rx] = Kx, xx.push({
              key: rx,
              priority: Hx
            }), this._decrease(Kx), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let xx = this._arr.pop();
          return delete this._keyIndices[xx.key], this._heapify(0), xx.key
        }
        decrease(xx, Hx) {
          let Ox = this._keyIndices[xx];
          if (void 0 === Ox) throw new Error(`Key not found: ${xx}`);
          let rx = this._arr[Ox].priority;
          if (Hx > rx) throw new Error(`New priority is greater than current priority. Key: ${xx} Old: ${rx} New: ${Hx}`);
          this._arr[Ox].priority = Hx, this._decrease(Ox)
        }
        _heapify(xx) {
          let Hx = this._arr,
            Ox = 2 * xx,
            rx = Ox + 1,
            Kx = xx;
          Ox < Hx.length && (Kx = Hx[Ox].priority < Hx[Kx].priority ? Ox : Kx, rx < Hx.length && (Kx = Hx[rx].priority < Hx[Kx].priority ? rx : Kx), Kx !== xx && (this._swap(xx, Kx), this._heapify(Kx)))
        }
        _decrease(xx) {
          let Hx, Ox = this._arr,
            rx = Ox[xx].priority;
          for (; 0 !== xx && (Hx = xx >> 1, !(Ox[Hx].priority < rx));) this._swap(xx, Hx), xx = Hx
        }
        _swap(xx, Hx) {
          let Ox = this._arr,
            rx = this._keyIndices,
            Kx = Ox[xx],
            hx = Ox[Hx];
          Ox[xx] = hx, Ox[Hx] = Kx, rx[hx.key] = xx, rx[Kx.key] = Hx
        }
      },
      zx = () => 1;

    function Wx(xx, Hx, Ox, rx) {
      return function(xx, Hx, Ox, rx) {
        let Kx, hx, cx = {},
          Jx = new Px,
          tx = function(xx) {
            let Hx = xx.v !== Kx ? xx.v : xx.w,
              rx = cx[Hx];
            if (!rx) return;
            let tx = Ox(xx),
              Sx = hx.distance + tx;
            if (tx < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + xx + " Weight: " + tx);
            Sx < rx.distance && (rx.distance = Sx, rx.predecessor = Kx, Jx.decrease(Hx, Sx))
          };
        for (xx.nodes().forEach((function(xx) {
            let Ox = xx === Hx ? 0 : Number.POSITIVE_INFINITY;
            cx[xx] = {
              distance: Ox,
              predecessor: ""
            }, Jx.add(xx, Ox)
          })); Jx.size() > 0;) {
          Kx = Jx.removeMin();
          let xx = cx[Kx];
          if (!xx || xx.distance === Number.POSITIVE_INFINITY) break;
          hx = xx, rx(Kx).forEach(tx)
        }
        return cx
      }(xx, String(Hx), Ox || zx, rx || function(Hx) {
        var Ox;
        return null != (Ox = xx.outEdges(Hx)) ? Ox : []
      })
    }

    function Yx(xx, Hx, Ox) {
      return xx.nodes().reduce((function(rx, Kx) {
        return rx[Kx] = Wx(xx, Kx, Hx, Ox), rx
      }), {})
    }

    function Fx(xx) {
      let Hx = 0,
        Ox = [],
        rx = {},
        Kx = [];

      function hx(cx) {
        var Jx;
        let tx = rx[cx] = {
          onStack: !0,
          lowlink: Hx,
          index: Hx++
        };
        if (Ox.push(cx), null == (Jx = xx.successors(cx)) || Jx.forEach((function(xx) {
            if (xx in rx) {
              let Hx = rx[xx];
              null != Hx && Hx.onStack && (tx.lowlink = Math.min(tx.lowlink, Hx.index))
            } else {
              hx(xx);
              let Hx = rx[xx];
              Hx && (tx.lowlink = Math.min(tx.lowlink, Hx.lowlink))
            }
          })), tx.lowlink === tx.index) {
          let xx, Hx = [];
          do {
            xx = Ox.pop();
            let Kx = rx[xx];
            Kx && (Kx.onStack = !1), Hx.push(xx)
          } while (cx !== xx);
          Kx.push(Hx)
        }
      }
      return xx.nodes().forEach((function(xx) {
        xx in rx || hx(xx)
      })), Kx
    }

    function ux(xx) {
      return Fx(xx).filter((function(Hx) {
        var Ox;
        let rx = Hx[0];
        return !!rx && (Hx.length > 1 || 1 === Hx.length && (null != (Ox = xx.outEdges(rx, rx)) ? Ox : []).length > 0)
      }))
    }
    var dx = () => 1;

    function Gx(xx, Hx, Ox) {
      return function(xx, Hx, Ox) {
        let rx = {},
          Kx = xx.nodes();
        return Kx.forEach((function(xx) {
          let hx = {};
          rx[xx] = hx, hx[xx] = {
            distance: 0,
            predecessor: ""
          }, Kx.forEach((function(Hx) {
            xx !== Hx && (hx[Hx] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Ox(xx).forEach((function(Ox) {
            let rx = Ox.v === xx ? Ox.w : Ox.v,
              Kx = Hx(Ox);
            hx[rx] = {
              distance: Kx,
              predecessor: xx
            }
          }))
        })), Kx.forEach((function(xx) {
          let Hx = rx[xx];
          Hx && Kx.forEach((function(Ox) {
            let hx = rx[Ox];
            hx && Kx.forEach((function(Ox) {
              let rx = hx[xx],
                Kx = Hx[Ox],
                cx = hx[Ox];
              if (rx && Kx && cx) {
                let xx = rx.distance + Kx.distance;
                xx < cx.distance && (cx.distance = xx, cx.predecessor = Kx.predecessor)
              }
            }))
          }))
        })), rx
      }(xx, Hx || dx, Ox || function(Hx) {
        var Ox;
        return null != (Ox = xx.outEdges(Hx)) ? Ox : []
      })
    }
    var bx = class extends Error {
      constructor(xx) {
        super(xx), this.name = "CycleException"
      }
    };

    function Mx(xx) {
      let Hx = {},
        Ox = {},
        rx = [];
      if (xx.sinks().forEach((function Kx(hx) {
          var cx;
          if (hx in Ox) throw new bx;
          hx in Hx || (Ox[hx] = !0, Hx[hx] = !0, null == (cx = xx.predecessors(hx)) || cx.forEach(Kx), delete Ox[hx], rx.push(hx))
        })), Object.keys(Hx).length !== xx.nodeCount()) throw new bx;
      return rx
    }

    function Qx(xx) {
      try {
        Mx(xx)
      } catch (Hx) {
        if (Hx instanceof bx) return !1;
        throw Hx
      }
      return !0
    }

    function mx(xx, Hx, Ox, rx, Kx) {
      Array.isArray(Hx) || (Hx = [Hx]);
      let hx = Hx => {
          var Ox;
          return null != (Ox = xx.isDirected() ? xx.successors(Hx) : xx.neighbors(Hx)) ? Ox : []
        },
        cx = {};
      return Hx.forEach((function(Hx) {
        if (!xx.hasNode(Hx)) throw new Error("Graph does not have node: " + Hx);
        Kx = sx(xx, Hx, "post" === Ox, cx, hx, rx, Kx)
      })), Kx
    }

    function sx(xx, Hx, Ox, rx, Kx, hx, cx) {
      return Hx in rx || (rx[Hx] = !0, Ox || (cx = hx(cx, Hx)), Kx(Hx).forEach((function(Hx) {
        cx = sx(xx, Hx, Ox, rx, Kx, hx, cx)
      })), Ox && (cx = hx(cx, Hx))), cx
    }

    function nx(xx, Hx, Ox) {
      return mx(xx, Hx, Ox, (function(xx, Hx) {
        return xx.push(Hx), xx
      }), [])
    }

    function lx(xx, Hx) {
      return nx(xx, Hx, "post")
    }

    function ex(xx, Hx) {
      return nx(xx, Hx, "pre")
    }

    function px(xx, Hx) {
      var Ox;
      let rx, Kx = new tx,
        hx = {},
        cx = new Px;

      function Jx(xx) {
        let Ox = xx.v === rx ? xx.w : xx.v,
          Kx = cx.priority(Ox);
        if (void 0 !== Kx) {
          let Jx = Hx(xx);
          Jx < Kx && (hx[Ox] = rx, cx.decrease(Ox, Jx))
        }
      }
      if (0 === xx.nodeCount()) return Kx;
      xx.nodes().forEach((function(xx) {
        cx.add(xx, Number.POSITIVE_INFINITY), Kx.setNode(xx)
      }));
      let Sx = xx.nodes()[0];
      void 0 !== Sx && cx.decrease(Sx, 0);
      let Dx = !1;
      for (; cx.size() > 0;) {
        if (rx = cx.removeMin(), rx in hx) Kx.setEdge(rx, hx[rx]);
        else {
          if (Dx) throw new Error("Input graph is not connected: " + xx);
          Dx = !0
        }
        null == (Ox = xx.nodeEdges(rx)) || Ox.forEach(Jx)
      }
      return Kx
    }

    function Ex(xx, Hx, Ox, rx) {
      return function(xx, Hx, Ox, rx) {
        if (void 0 === Ox) return Wx(xx, Hx, Ox, rx);
        let Kx = !1,
          hx = xx.nodes();
        for (let cx = 0; cx < hx.length; cx++) {
          let Jx = hx[cx];
          if (void 0 === Jx) continue;
          let tx = rx(Jx);
          for (let xx = 0; xx < tx.length; xx++) {
            let Hx = tx[xx];
            if (!Hx) continue;
            let rx = Hx.v === Jx ? Hx.v : Hx.w;
            Ox({
              v: rx,
              w: rx === Hx.v ? Hx.w : Hx.v
            }) < 0 && (Kx = !0)
          }
          if (Kx) return Tx(xx, Hx, Ox, rx)
        }
        return Wx(xx, Hx, Ox, rx)
      }(xx, Hx, Ox, null != rx ? rx : Hx => {
        var Ox;
        return null != (Ox = xx.outEdges(Hx)) ? Ox : []
      })
    }
    var Rx = tx;

    function Ux(xx, Hx, Ox, rx) {
      let Kx = rx;
      for (; xx.hasNode(Kx);) Kx = vx(rx);
      return Ox.dummy = Hx, xx.setNode(Kx, Ox), Kx
    }

    function qx(xx) {
      let Hx = new Rx({
        multigraph: xx.isMultigraph()
      }).setGraph(xx.graph());
      return xx.nodes().forEach((Ox => {
        xx.children(Ox).length || Hx.setNode(Ox, xx.node(Ox))
      })), xx.edges().forEach((Ox => {
        Hx.setEdge(Ox, xx.edge(Ox))
      })), Hx
    }

    function Lx(xx, Hx) {
      let Ox, rx, Kx = xx.x,
        hx = xx.y,
        cx = Hx.x - Kx,
        Jx = Hx.y - hx,
        tx = xx.width / 2,
        Sx = xx.height / 2;
      if (!cx && !Jx) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Jx) * tx > Math.abs(cx) * Sx ? (Jx < 0 && (Sx = -Sx), Ox = Sx * cx / Jx, rx = Sx) : (cx < 0 && (tx = -tx), Ox = tx, rx = tx * Jx / cx), {
        x: Kx + Ox,
        y: hx + rx
      }
    }

    function Vx(xx) {
      let Hx = xH(gx(xx) + 1).map((() => []));
      return xx.nodes().forEach((Ox => {
        let rx = xx.node(Ox),
          Kx = rx.rank;
        void 0 !== Kx && (Hx[Kx] || (Hx[Kx] = []), Hx[Kx][rx.order] = Ox)
      })), Hx
    }

    function wx(xx, Hx, Ox, rx) {
      let Kx = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Kx.rank = Ox, Kx.order = rx), Ux(xx, "border", Kx, Hx)
    }
    var Bx = 65535;

    function Zx(xx, Hx) {
      if (Hx.length > Bx) {
        let Ox = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx,
            Ox = [];
          for (let rx = 0; rx < xx.length; rx += Hx) {
            let Kx = xx.slice(rx, rx + Hx);
            Ox.push(Kx)
          }
          return Ox
        }(Hx);
        return xx(...Ox.map((Hx => xx(...Hx))))
      }
      return xx(...Hx)
    }

    function gx(xx) {
      let Hx = xx.nodes().map((Hx => {
        let Ox = xx.node(Hx).rank;
        return void 0 === Ox ? Number.MIN_VALUE : Ox
      }));
      return Zx(Math.max, Hx)
    }

    function Cx(xx, Hx) {
      let Ox = Date.now();
      try {
        return Hx()
      } finally {
        console.log(xx + " time: " + (Date.now() - Ox) + "ms")
      }
    }

    function kx(xx, Hx) {
      return Hx()
    }
    var yx = 0;

    function vx(xx) {
      return xx + "" + ++yx
    }

    function xH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Hx && (Hx = xx, xx = 0);
      let rx = xx => xx < Hx;
      Ox < 0 && (rx = xx => Hx < xx);
      let Kx = [];
      for (let hx = xx; rx(hx); hx += Ox) Kx.push(hx);
      return Kx
    }

    function HH(xx, Hx) {
      let Ox = {};
      for (let rx of Hx) void 0 !== xx[rx] && (Ox[rx] = xx[rx]);
      return Ox
    }

    function OH(xx, Hx) {
      let Ox;
      return Ox = "string" == typeof Hx ? xx => xx[Hx] : Hx, Object.entries(xx).reduce(((xx, Hx) => {
        let [rx, Kx] = Hx;
        return xx[rx] = Ox(Kx, rx), xx
      }), {})
    }
    var rH = "\0";

    function KH(xx, Hx, Ox) {
      var rx, Kx, hx, cx, Jx, tx;
      if (!(xx && Hx && Ox && "edge" === Hx.dummy && "edge" === Ox.dummy && Hx.edgeObj && Ox.edgeObj && xx[Hx.edgeObj.v] && xx[Ox.edgeObj.v] && xx[Hx.edgeObj.w] && xx[Ox.edgeObj.w])) return 0;
      let Sx = !0;
      Hx.edgeObj.w === Ox.edgeObj.w && (Sx = !1);
      let Dx = Sx ? null != (Kx = null == (rx = xx[Hx.edgeObj.v]) ? void 0 : rx.rank) ? Kx : NaN : null != (cx = null == (hx = xx[Hx.edgeObj.w]) ? void 0 : hx.rank) ? cx : NaN,
        ox = Object.entries(xx).find((xx => {
          var Ox, rx;
          return (null == (Ox = xx[1].edgeObj) ? void 0 : Ox.v) === Hx.edgeObj.v && (null == (rx = xx[1].edgeObj) ? void 0 : rx.w) === Hx.edgeObj.w && xx[1].rank === Dx
        })),
        ix = Object.entries(xx).find((xx => {
          var Hx, rx;
          return (null == (Hx = xx[1].edgeObj) ? void 0 : Hx.v) === Ox.edgeObj.v && (null == (rx = xx[1].edgeObj) ? void 0 : rx.w) === Ox.edgeObj.w && xx[1].rank === Dx
        }));
      if (!ox || !ix) return 0;
      let Xx = null != (Jx = ox[1].order) ? Jx : NaN,
        Ix = null != (tx = ix[1].order) ? tx : NaN;
      return isNaN(Xx - Ix) ? 0 : Xx - Ix
    }
    var hH = "3.1.1";

    function cH(xx) {
      xx._prev._next = xx._next, xx._next._prev = xx._prev, delete xx._next, delete xx._prev
    }

    function JH(xx, Hx) {
      if ("_next" !== xx && "_prev" !== xx) return Hx
    }
    var tH = class {
        constructor() {
          Kx(this, "_sentinel");
          let xx = {};
          xx._next = xx._prev = xx, this._sentinel = xx
        }
        dequeue() {
          let xx = this._sentinel,
            Hx = xx._prev;
          if (Hx !== xx) return cH(Hx), Hx
        }
        enqueue(xx) {
          let Hx = this._sentinel;
          xx._prev && xx._next && cH(xx), xx._next = Hx._next, Hx._next._prev = xx, Hx._next = xx, xx._prev = Hx
        }
        toString() {
          let xx = [],
            Hx = this._sentinel,
            Ox = Hx._prev;
          for (; Ox !== Hx;) xx.push(JSON.stringify(Ox, JH)), Ox = Ox._prev;
          return "[" + xx.join(", ") + "]"
        }
      },
      SH = () => 1;

    function DH(xx, Hx) {
      if (xx.nodeCount() <= 1) return [];
      let Ox = function(xx, Hx) {
        let Ox = new Rx,
          rx = 0,
          Kx = 0;
        xx.nodes().forEach((xx => {
          Ox.setNode(xx, {
            v: xx,
            in: 0,
            out: 0
          })
        })), xx.edges().forEach((xx => {
          let hx = Ox.edge(xx.v, xx.w) || 0,
            cx = Hx(xx),
            Jx = hx + cx;
          Ox.setEdge(xx.v, xx.w, Jx);
          let tx = Ox.node(xx.v),
            Sx = Ox.node(xx.w);
          Kx = Math.max(Kx, tx.out += cx), rx = Math.max(rx, Sx.in += cx)
        }));
        let hx = function(xx) {
            let Hx = [];
            for (let Ox = 0; Ox < xx; Ox++) Hx.push(Ox);
            return Hx
          }(Kx + rx + 3).map((() => new tH)),
          cx = rx + 1;
        return Ox.nodes().forEach((xx => {
          iH(hx, cx, Ox.node(xx))
        })), {
          graph: Ox,
          buckets: hx,
          zeroIdx: cx
        }
      }(xx, Hx || SH);
      return function(xx, Hx, Ox) {
        var rx;
        let Kx, hx = [],
          cx = Hx[Hx.length - 1],
          Jx = Hx[0];
        for (; xx.nodeCount();) {
          for (; Kx = Jx.dequeue();) oH(xx, Hx, Ox, Kx);
          for (; Kx = cx.dequeue();) oH(xx, Hx, Ox, Kx);
          if (xx.nodeCount())
            for (let cx = Hx.length - 2; cx > 0; --cx)
              if (Kx = null == (rx = Hx[cx]) ? void 0 : rx.dequeue(), Kx) {
                hx = hx.concat(oH(xx, Hx, Ox, Kx, !0) || []);
                break
              }
        }
        return hx
      }(Ox.graph, Ox.buckets, Ox.zeroIdx).flatMap((Hx => xx.outEdges(Hx.v, Hx.w) || []))
    }

    function oH(xx, Hx, Ox, rx, Kx) {
      let hx = [],
        cx = Kx ? hx : void 0;
      return (xx.inEdges(rx.v) || []).forEach((rx => {
        let cx = xx.edge(rx),
          Jx = xx.node(rx.v);
        Kx && hx.push({
          v: rx.v,
          w: rx.w
        }), Jx.out -= cx, iH(Hx, Ox, Jx)
      })), (xx.outEdges(rx.v) || []).forEach((rx => {
        let Kx = xx.edge(rx),
          hx = rx.w,
          cx = xx.node(hx);
        cx.in -= Kx, iH(Hx, Ox, cx)
      })), xx.removeNode(rx.v), cx
    }

    function iH(xx, Hx, Ox) {
      var rx, Kx, hx;
      Ox.out ? Ox.in ? null == (hx = xx[Ox.out - Ox.in + Hx]) || hx.enqueue(Ox) : null == (Kx = xx[xx.length - 1]) || Kx.enqueue(Ox) : null == (rx = xx[0]) || rx.enqueue(Ox)
    }

    function XH(xx, Hx) {
      var Ox;
      ("greedy" === xx.graph().acyclicer ? DH(xx, (Ox = xx, xx => Ox.edge(xx).weight)) : function(xx, Hx) {
        let Ox = [],
          rx = {},
          Kx = {};

        function hx(Hx) {
          Object.hasOwn(Kx, Hx) || (Kx[Hx] = !0, rx[Hx] = !0, xx.outEdges(Hx).forEach((xx => {
            Object.hasOwn(rx, xx.w) ? Ox.push(xx) : hx(xx.w)
          })), delete rx[Hx])
        }

        function cx(hx) {
          var Jx;
          Object.hasOwn(Kx, hx) || (Kx[hx] = !0, rx[hx] = !0, null == (Jx = xx.outEdges(hx)) || Jx.forEach((Kx => {
            var Jx, tx;
            Object.hasOwn(rx, Kx.w) || (null == (Jx = Hx.node(hx)) ? void 0 : Jx.rank) > (null == (tx = Hx.node(Kx.w)) ? void 0 : tx.rank) && function(xx, Hx, Ox) {
              let rx = new Set;

              function Kx(Hx) {
                var hx;
                if (xx.sources().includes(Hx)) return !0;
                rx.add(Hx);
                for (let cx of null != (hx = xx.inEdges(Hx)) ? hx : [])
                  if ((cx.v !== Ox.v || cx.w !== Ox.w) && !rx.has(cx.v) && Kx(cx.v)) return !0;
                return !1
              }
              return Kx(Hx)
            }(xx, Kx.w, Kx) ? Ox.push(Kx) : cx(Kx.w)
          })), delete rx[hx])
        }
        let Jx = hx;
        return Hx && "function" == typeof Hx.node && (Jx = cx), xx.sources().forEach(Jx), xx.nodes().forEach(Jx), Ox
      }(xx, null != Hx ? Hx : null)).forEach((Hx => {
        let Ox = xx.edge(Hx);
        xx.removeEdge(Hx), Ox.forwardName = Hx.name, Ox.reversed = !0, xx.setEdge(Hx.w, Hx.v, Ox, vx("rev"))
      }))
    }

    function IH(xx) {
      xx.graph().dummyChains = [], xx.edges().forEach((Hx => function(xx, Hx) {
        let Ox, rx, Kx, hx = Hx.v,
          cx = xx.node(hx).rank,
          Jx = Hx.w,
          tx = xx.node(Jx).rank,
          Sx = Hx.name,
          Dx = xx.edge(Hx),
          ox = Dx.labelRank;
        if (tx === cx + 1) return;
        for (xx.removeEdge(Hx), Kx = 0, ++cx; cx < tx; ++Kx, ++cx) Dx.points = [], rx = {
          width: 0,
          height: 0,
          edgeLabel: Dx,
          edgeObj: Hx,
          rank: cx
        }, Ox = Ux(xx, "edge", rx, "_d"), cx === ox && (rx.width = Dx.width, rx.height = Dx.height, rx.dummy = "edge-label", rx.labelpos = Dx.labelpos), xx.setEdge(hx, Ox, {
          weight: Dx.weight
        }, Sx), 0 === Kx && xx.graph().dummyChains.push(Ox), hx = Ox;
        xx.setEdge(hx, Jx, {
          weight: Dx.weight
        }, Sx)
      }(xx, Hx)))
    }

    function jH(xx) {
      let Hx = {};
      xx.sources().forEach((function Ox(rx) {
        let Kx = xx.node(rx);
        if (Object.hasOwn(Hx, rx)) return Kx.rank;
        Hx[rx] = !0;
        let hx = xx.outEdges(rx),
          cx = hx ? hx.map((Hx => null == Hx ? Number.POSITIVE_INFINITY : Ox(Hx.w) - xx.edge(Hx).minlen)) : [],
          Jx = Zx(Math.min, cx);
        return Jx === Number.POSITIVE_INFINITY && (Jx = 0), Kx.rank = Jx
      }))
    }

    function NH(xx, Hx) {
      return xx.node(Hx.w).rank - xx.node(Hx.v).rank - xx.edge(Hx).minlen
    }
    var AH = function(xx) {
      let Hx = new Rx({
          directed: !1
        }),
        Ox = xx.nodes();
      if (0 === Ox.length) throw new Error("Graph must have at least one node");
      let rx, Kx, hx = Ox[0],
        cx = xx.nodeCount();
      for (Hx.setNode(hx, {}); fH(Hx, xx) < cx && (rx = TH(Hx, xx), rx);) Kx = Hx.hasNode(rx.v) ? NH(xx, rx) : -NH(xx, rx), aH(Hx, xx, Kx);
      return Hx
    };

    function fH(xx, Hx) {
      return xx.nodes().forEach((function Ox(rx) {
        let Kx = Hx.nodeEdges(rx);
        Kx && Kx.forEach((Kx => {
          let hx = Kx.v,
            cx = rx === hx ? Kx.w : hx;
          !xx.hasNode(cx) && !NH(Hx, Kx) && (xx.setNode(cx, {}), xx.setEdge(rx, cx, {}), Ox(cx))
        }))
      })), xx.nodeCount()
    }

    function TH(xx, Hx) {
      return Hx.edges().reduce(((Ox, rx) => {
        let Kx = Number.POSITIVE_INFINITY;
        return xx.hasNode(rx.v) !== xx.hasNode(rx.w) && (Kx = NH(Hx, rx)), Kx < Ox[0] ? [Kx, rx] : Ox
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function aH(xx, Hx, Ox) {
      xx.nodes().forEach((xx => Hx.node(xx).rank += Ox))
    }
    var {
      preorder: PH,
      postorder: zH
    } = Ax, WH = YH;

    function YH(xx) {
      xx = function(xx) {
        let Hx = (new Rx).setGraph(xx.graph());
        return xx.nodes().forEach((Ox => Hx.setNode(Ox, xx.node(Ox)))), xx.edges().forEach((Ox => {
          let rx = Hx.edge(Ox.v, Ox.w) || {
              weight: 0,
              minlen: 1
            },
            Kx = xx.edge(Ox);
          Hx.setEdge(Ox.v, Ox.w, {
            weight: rx.weight + Kx.weight,
            minlen: Math.max(rx.minlen, Kx.minlen)
          })
        })), Hx
      }(xx), jH(xx);
      let Hx, Ox, rx = AH(xx);
      for (dH(rx), FH(rx, xx); Hx = bH(rx);) Ox = MH(rx, xx, Hx), QH(rx, xx, Hx, Ox)
    }

    function FH(xx, Hx) {
      let Ox = zH(xx, xx.nodes());
      Ox = Ox.slice(0, Ox.length - 1), Ox.forEach((Ox => function(xx, Hx, Ox) {
        let rx = xx.node(Ox).parent,
          Kx = xx.edge(Ox, rx);
        Kx.cutvalue = uH(xx, Hx, Ox)
      }(xx, Hx, Ox)))
    }

    function uH(xx, Hx, Ox) {
      let rx = xx.node(Ox).parent,
        Kx = !0,
        hx = Hx.edge(Ox, rx),
        cx = 0;
      hx || (Kx = !1, hx = Hx.edge(rx, Ox)), cx = hx.weight;
      let Jx = Hx.nodeEdges(Ox);
      return Jx && Jx.forEach((hx => {
        let Jx = hx.v === Ox,
          tx = Jx ? hx.w : hx.v;
        if (tx !== rx) {
          let rx = Jx === Kx,
            Sx = Hx.edge(hx).weight;
          if (cx += rx ? Sx : -Sx, function(xx, Hx, Ox) {
              return xx.hasEdge(Hx, Ox)
            }(xx, Ox, tx)) {
            let Hx = xx.edge(Ox, tx).cutvalue;
            cx += rx ? -Hx : Hx
          }
        }
      })), cx
    }

    function dH(xx, Hx) {
      arguments.length < 2 && (Hx = xx.nodes()[0]), GH(xx, {}, 1, Hx)
    }

    function GH(xx, Hx, Ox, rx, Kx) {
      let hx = Ox,
        cx = xx.node(rx);
      Hx[rx] = !0;
      let Jx = xx.neighbors(rx);
      return Jx && Jx.forEach((Kx => {
        Object.hasOwn(Hx, Kx) || (Ox = GH(xx, Hx, Ox, Kx, rx))
      })), cx.low = hx, cx.lim = Ox++, Kx ? cx.parent = Kx : delete cx.parent, Ox
    }

    function bH(xx) {
      return xx.edges().find((Hx => xx.edge(Hx).cutvalue < 0))
    }

    function MH(xx, Hx, Ox) {
      let rx = Ox.v,
        Kx = Ox.w;
      Hx.hasEdge(rx, Kx) || (rx = Ox.w, Kx = Ox.v);
      let hx = xx.node(rx),
        cx = xx.node(Kx),
        Jx = hx,
        tx = !1;
      return hx.lim > cx.lim && (Jx = cx, tx = !0), Hx.edges().filter((Hx => tx === mH(xx, xx.node(Hx.v), Jx) && tx !== mH(xx, xx.node(Hx.w), Jx))).reduce(((xx, Ox) => NH(Hx, Ox) < NH(Hx, xx) ? Ox : xx))
    }

    function QH(xx, Hx, Ox, rx) {
      let Kx = Ox.v,
        hx = Ox.w;
      xx.removeEdge(Kx, hx), xx.setEdge(rx.v, rx.w, {}), dH(xx), FH(xx, Hx),
        function(xx, Hx) {
          let Ox = xx.nodes().find((Hx => !xx.node(Hx).parent));
          if (!Ox) return;
          let rx = PH(xx, [Ox]);
          rx = rx.slice(1), rx.forEach((Ox => {
            let rx = xx.node(Ox).parent,
              Kx = Hx.edge(Ox, rx),
              hx = !1;
            Kx || (Kx = Hx.edge(rx, Ox), hx = !0), Hx.node(Ox).rank = Hx.node(rx).rank + (hx ? Kx.minlen : -Kx.minlen)
          }))
        }(xx, Hx)
    }

    function mH(xx, Hx, Ox) {
      return Ox.low <= Hx.lim && Hx.lim <= Ox.lim
    }
    YH.initLowLimValues = dH, YH.initCutValues = FH, YH.calcCutValue = uH, YH.leaveEdge = bH, YH.enterEdge = MH, YH.exchangeEdges = QH;
    var sH = function(xx) {
      let Hx = xx.graph().ranker;
      if ("function" == typeof Hx) return Hx(xx);
      switch (Hx) {
        case "network-simplex":
        default:
          lH(xx);
          break;
        case "tight-tree":
          ! function(xx) {
            jH(xx), AH(xx)
          }(xx);
          break;
        case "longest-path":
          nH(xx);
        case "none":
      }
    };
    var nH = jH;

    function lH(xx) {
      WH(xx)
    }
    var eH = function(xx) {
      let Hx = function(xx) {
          let Hx = {},
            Ox = 0;

          function rx(Kx) {
            let hx = Ox;
            xx.children(Kx).forEach(rx), Hx[Kx] = {
              low: hx,
              lim: Ox++
            }
          }
          return xx.children(rH).forEach(rx), Hx
        }(xx),
        Ox = xx.graph();
      if (!Array.isArray(Ox.dummyChains)) return;
      Ox.dummyChains.forEach((Ox => {
        let rx = xx.node(Ox),
          Kx = rx.edgeObj,
          hx = function(xx, Hx, Ox, rx) {
            let Kx, hx = [],
              cx = [],
              Jx = Math.min(Hx[Ox].low, Hx[rx].low),
              tx = Math.max(Hx[Ox].lim, Hx[rx].lim);
            Kx = Ox;
            do {
              Kx = xx.parent(Kx), hx.push(Kx)
            } while (Kx && (Hx[Kx].low > Jx || tx > Hx[Kx].lim));
            let Sx = Kx,
              Dx = rx;
            for (;
              (Dx = xx.parent(Dx)) !== Sx;) cx.push(Dx);
            return {
              path: hx.concat(cx.reverse()),
              lca: Sx
            }
          }(xx, Hx, Kx.v, Kx.w),
          cx = hx.path,
          Jx = hx.lca,
          tx = 0,
          Sx = cx[tx],
          Dx = !0;
        for (; Ox !== Kx.w;) {
          if (rx = xx.node(Ox), Dx) {
            for (;
              (Sx = cx[tx]) !== Jx && xx.node(Sx).maxRank < rx.rank;) tx++;
            Sx === Jx && (Dx = !1)
          }
          if (!Dx) {
            for (; tx < cx.length - 1 && xx.node(cx[tx + 1]).minRank <= rx.rank;) tx++;
            Sx = cx[tx]
          }
          void 0 !== Sx && xx.setParent(Ox, Sx), Ox = xx.successors(Ox)[0]
        }
      }))
    };

    function pH(xx) {
      let Hx = Ux(xx, "root", {}, "_root"),
        Ox = function(xx) {
          let Hx = {};

          function Ox(rx, Kx) {
            let hx = xx.children(rx);
            hx && hx.length && hx.forEach((xx => Ox(xx, Kx + 1))), Hx[rx] = Kx
          }
          return xx.children(rH).forEach((xx => Ox(xx, 1))), Hx
        }(xx),
        rx = Object.values(Ox),
        Kx = Zx(Math.max, rx) - 1,
        hx = 2 * Kx + 1;
      xx.graph().nestingRoot = Hx, xx.edges().forEach((Hx => xx.edge(Hx).minlen *= hx));
      let cx = function(xx) {
        return xx.edges().reduce(((Hx, Ox) => Hx + xx.edge(Ox).weight), 0)
      }(xx) + 1;
      xx.children(rH).forEach((rx => {
        EH(xx, Hx, hx, cx, Kx, Ox, rx)
      })), xx.graph().nodeRankFactor = hx
    }

    function EH(xx, Hx, Ox, rx, Kx, hx, cx) {
      var Jx;
      let tx = xx.children(cx);
      if (!tx.length) return void(cx !== Hx && xx.setEdge(Hx, cx, {
        weight: 0,
        minlen: Ox
      }));
      let Sx = wx(xx, "_bt"),
        Dx = wx(xx, "_bb"),
        ox = xx.node(cx);
      xx.setParent(Sx, cx), ox.borderTop = Sx, xx.setParent(Dx, cx), ox.borderBottom = Dx, tx.forEach((Jx => {
        var tx;
        EH(xx, Hx, Ox, rx, Kx, hx, Jx);
        let ox = xx.node(Jx),
          ix = ox.borderTop ? ox.borderTop : Jx,
          Xx = ox.borderBottom ? ox.borderBottom : Jx,
          Ix = ox.borderTop ? rx : 2 * rx,
          jx = ix !== Xx ? 1 : Kx - (null != (tx = hx[cx]) ? tx : 0) + 1;
        xx.setEdge(Sx, ix, {
          weight: Ix,
          minlen: jx,
          nestingEdge: !0
        }), xx.setEdge(Xx, Dx, {
          weight: Ix,
          minlen: jx,
          nestingEdge: !0
        })
      })), xx.parent(cx) || xx.setEdge(Hx, Sx, {
        weight: 0,
        minlen: Kx + (null != (Jx = hx[cx]) ? Jx : 0)
      })
    }
    var RH = function(xx) {
      xx.children(rH).forEach((function Hx(Ox) {
        let rx = xx.children(Ox),
          Kx = xx.node(Ox);
        if (rx.length && rx.forEach(Hx), Kx && Object.hasOwn(Kx, "minRank")) {
          Kx.borderLeft = [], Kx.borderRight = [];
          for (let Hx = Kx.minRank, rx = Kx.maxRank + 1; Hx < rx; ++Hx) UH(xx, "borderLeft", "_bl", Ox, Kx, Hx), UH(xx, "borderRight", "_br", Ox, Kx, Hx)
        }
      }))
    };

    function UH(xx, Hx, Ox, rx, Kx, hx) {
      let cx = {
          width: 0,
          height: 0,
          rank: hx,
          borderType: Hx
        },
        Jx = Kx[Hx][hx - 1],
        tx = Ux(xx, "border", cx, Ox);
      Kx[Hx][hx] = tx, xx.setParent(tx, rx), Jx && xx.setEdge(Jx, tx, {
        weight: 1
      })
    }

    function qH(xx) {
      var Hx;
      let Ox = null == (Hx = xx.graph().rankdir) ? void 0 : Hx.toLowerCase();
      ("bt" === Ox || "rl" === Ox) && function(xx) {
        xx.nodes().forEach((Hx => wH(xx.node(Hx)))), xx.edges().forEach((Hx => {
          var Ox;
          let rx = xx.edge(Hx);
          null == (Ox = rx.points) || Ox.forEach(wH), Object.hasOwn(rx, "y") && wH(rx)
        }))
      }(xx), ("lr" === Ox || "rl" === Ox) && (function(xx) {
        xx.nodes().forEach((Hx => BH(xx.node(Hx)))), xx.edges().forEach((Hx => {
          var Ox;
          let rx = xx.edge(Hx);
          null == (Ox = rx.points) || Ox.forEach(BH), Object.hasOwn(rx, "x") && BH(rx)
        }))
      }(xx), LH(xx))
    }

    function LH(xx) {
      xx.nodes().forEach((Hx => VH(xx.node(Hx)))), xx.edges().forEach((Hx => VH(xx.edge(Hx))))
    }

    function VH(xx) {
      let Hx = xx.width;
      xx.width = xx.height, xx.height = Hx
    }

    function wH(xx) {
      xx.y = -xx.y
    }

    function BH(xx) {
      let Hx = xx.x;
      xx.x = xx.y, xx.y = Hx
    }

    function ZH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ox = {},
        rx = xx.nodes().filter((Hx => !xx.children(Hx).length)),
        Kx = rx.map((Hx => xx.node(Hx).rank)),
        hx = xH(Zx(Math.max, Kx) + 1).map((() => []));
      return rx.sort(((Hx, Ox) => xx.node(Hx).rank - xx.node(Ox).rank)).forEach((function rx(Kx) {
        if (Ox[Kx]) return;
        Ox[Kx] = !0;
        let cx = xx.node(Kx);
        hx[cx.rank].push(Kx);
        let Jx = xx.successors(Kx);
        Jx && [...Jx].sort(((Ox, rx) => function(Ox, rx) {
          let Kx = xx.node(Ox),
            hx = xx.node(rx);
          return KH(Hx, Kx, hx)
        }(Ox, rx))).forEach(rx)
      })), hx
    }

    function gH(xx, Hx) {
      let Ox = 0;
      for (let rx = 1; rx < Hx.length; ++rx) Ox += CH(xx, Hx[rx - 1], Hx[rx]);
      return Ox
    }

    function CH(xx, Hx, Ox) {
      let rx = function(xx, Hx) {
          return xx.reduce(((xx, Ox, rx) => (xx[Ox] = Hx[rx], xx)), {})
        }(Ox, Ox.map(((xx, Hx) => Hx))),
        Kx = Hx.flatMap((Hx => {
          let Ox = xx.outEdges(Hx);
          return Ox ? Ox.map((Hx => ({
            pos: rx[Hx.w],
            weight: xx.edge(Hx).weight
          }))).sort(((xx, Hx) => xx.pos - Hx.pos)) : []
        })),
        hx = 1;
      for (; hx < Ox.length;) hx <<= 1;
      let cx = 2 * hx - 1;
      hx -= 1;
      let Jx = new Array(cx).fill(0),
        tx = 0;
      return Kx.forEach((xx => {
        let Hx = xx.pos + hx;
        Jx[Hx] += xx.weight;
        let Ox = 0;
        for (; Hx > 0;) Hx % 2 && (Ox += Jx[Hx + 1]), Hx = Hx - 1 >> 1, Jx[Hx] += xx.weight;
        tx += xx.weight * Ox
      })), tx
    }

    function kH(xx, Hx) {
      let Ox = {};
      return xx.forEach(((xx, Hx) => {
          let rx = {
            indegree: 0,
            in: [],
            out: [],
            vs: [xx.v],
            i: Hx
          };
          void 0 !== xx.barycenter && (rx.barycenter = xx.barycenter, rx.weight = xx.weight), Ox[xx.v] = rx
        })), Hx.edges().forEach((xx => {
          let Hx = Ox[xx.v],
            rx = Ox[xx.w];
          void 0 !== Hx && void 0 !== rx && (rx.indegree++, Hx.out.push(rx))
        })),
        function(xx) {
          let Hx = [];

          function Ox(xx) {
            return Hx => {
              Hx.merged || (void 0 === Hx.barycenter || void 0 === xx.barycenter || Hx.barycenter >= xx.barycenter) && function(xx, Hx) {
                let Ox = 0,
                  rx = 0;
                xx.weight && (Ox += xx.barycenter * xx.weight, rx += xx.weight), Hx.weight && (Ox += Hx.barycenter * Hx.weight, rx += Hx.weight), xx.vs = Hx.vs.concat(xx.vs), xx.barycenter = Ox / rx, xx.weight = rx, xx.i = Math.min(Hx.i, xx.i), Hx.merged = !0
              }(xx, Hx)
            }
          }

          function rx(Hx) {
            return Ox => {
              Ox.in.push(Hx), 0 === --Ox.indegree && xx.push(Ox)
            }
          }
          for (; xx.length;) {
            let Kx = xx.pop();
            Hx.push(Kx), Kx.in.reverse().forEach(Ox(Kx)), Kx.out.forEach(rx(Kx))
          }
          return Hx.filter((xx => !xx.merged)).map((xx => HH(xx, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Ox).filter((xx => !xx.indegree)))
    }

    function yH(xx, Hx, Ox, rx, Kx) {
      let hx = {},
        cx = null,
        Jx = null,
        tx = Kx;
      "boolean" == typeof Hx ? (tx = Hx, hx = {}) : Hx && (hx = Hx, cx = null != Ox ? Ox : null, Jx = null != rx ? rx : null);
      let Sx = function(xx, Hx) {
          let Ox = {
            lhs: [],
            rhs: []
          };
          return xx.forEach((xx => {
            Hx(xx) ? Ox.lhs.push(xx) : Ox.rhs.push(xx)
          })), Ox
        }(xx, (xx => Object.hasOwn(xx, "barycenter"))),
        Dx = Sx.lhs,
        ox = Sx.rhs.sort(((xx, Hx) => Hx.i - xx.i)),
        ix = [],
        Xx = 0,
        Ix = 0,
        jx = 0;
      Dx.sort(function(xx, Hx, Ox) {
        return (rx, Kx) => {
          if (rx.barycenter < Kx.barycenter) return -1;
          if (rx.barycenter > Kx.barycenter) return 1;
          if (xx && ("string" == typeof rx.vs[0] || "string" == typeof Kx.vs[0])) {
            let Ox = xx.node(rx.vs[0]),
              hx = xx.node(Kx.vs[0]),
              cx = KH(Hx, Ox, hx);
            if (0 !== cx) return cx
          }
          return Ox ? Kx.i - rx.i : rx.i - Kx.i
        }
      }(Jx, cx, !!tx));
      for (let [Ax, fx] of Object.entries(hx)) {
        let xx = Dx.findIndex((xx => xx.vs[0] === Ax));
        Dx.splice(xx + 1, 0, fx)
      }
      jx = vH(ix, ox, jx), Dx.forEach((xx => {
        jx += xx.vs.length, ix.push(xx.vs), Xx += xx.barycenter * xx.weight, Ix += xx.weight, jx = vH(ix, ox, jx)
      }));
      let Nx = {
        vs: ix.flat(1)
      };
      return Ix && (Nx.barycenter = Xx / Ix, Nx.weight = Ix), Nx
    }

    function vH(xx, Hx, Ox) {
      let rx;
      for (; Hx.length && (rx = Hx[Hx.length - 1]).i <= Ox;) Hx.pop(), xx.push(rx.vs), Ox++;
      return Ox
    }

    function xO(xx, Hx, Ox, rx, Kx) {
      var hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx;
      let Nx = null,
        Ax = Kx;
      "boolean" == typeof rx ? (Ax = rx, Nx = null) : void 0 !== rx && (Nx = rx);
      let fx = xx.children(Hx),
        Tx = xx.node(Hx),
        ax = Tx ? Tx.borderLeft : void 0,
        Px = Tx ? Tx.borderRight : void 0,
        zx = {};
      ax && (fx = fx.filter((xx => xx !== ax && xx !== Px)));
      let Wx = function(xx) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Hx => {
          let Ox = xx.inEdges(Hx);
          if (!Ox || !Ox.length) return {
            v: Hx
          };
          {
            let rx = Ox.reduce(((Hx, Ox) => {
              let rx = xx.edge(Ox),
                Kx = xx.node(Ox.v);
              return {
                sum: Hx.sum + rx.weight * Kx.order,
                weight: Hx.weight + rx.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Hx,
              barycenter: rx.sum / rx.weight,
              weight: rx.weight
            }
          }
        }))
      }(xx, fx);
      Wx.forEach((Hx => {
        if (xx.children(Hx.v).length) {
          let {
            result: rx
          } = xO(xx, Hx.v, Ox, Nx, Ax);
          zx[Hx.v] = rx, Object.hasOwn(rx, "barycenter") && function(xx, Hx) {
            void 0 !== xx.barycenter ? (xx.barycenter = (xx.barycenter * xx.weight + Hx.barycenter * Hx.weight) / (xx.weight + Hx.weight), xx.weight += Hx.weight) : (xx.barycenter = Hx.barycenter, xx.weight = Hx.weight)
          }(Hx, rx)
        }
      }));
      let Yx = kH(Wx, Ox);
      ! function(xx, Hx) {
        xx.forEach((xx => {
          xx.vs = xx.vs.flatMap((xx => Hx[xx] ? Hx[xx].vs : xx))
        }))
      }(Yx, zx);
      let Fx = {},
        ux = !1;
      for (let Gx = 0; Gx < Yx.length; Gx++)
        for (let Hx = Gx + 1; Hx < Yx.length; Hx++)
          if (Yx[Gx] && Yx[Hx] && null != (hx = Yx[Gx]) && hx.barycenter && null != (cx = Yx[Hx]) && cx.barycenter && (null == (Jx = Yx[Gx]) ? void 0 : Jx.barycenter) === Yx[Hx].barycenter) {
            let Ox = null != (Sx = null == (tx = Yx[Gx]) ? void 0 : tx.vs[0]) ? Sx : "",
              rx = null != (ox = null == (Dx = Yx[Hx]) ? void 0 : Dx.vs[0]) ? ox : "",
              Kx = xx.node(Ox),
              hx = xx.node(rx);
            if ("edge" === Kx.dummy && "edge" === hx.dummy && (null == (ix = Kx.edgeObj) ? void 0 : ix.v) === (null == (Xx = hx.edgeObj) ? void 0 : Xx.v) && (null == (Ix = Kx.edgeObj) ? void 0 : Ix.w) === (null == (jx = hx.edgeObj) ? void 0 : jx.w)) {
              if (Kx.edgeLabel.reversed) {
                Fx[rx] = Yx[Gx], Yx.splice(Gx, 1), Gx--;
                break
              }
              Fx[Ox] = Yx[Hx], Yx.splice(Hx, 1), Hx--
            } else ux = !0
          } let dx = yH(Yx, Fx, Nx, xx, Ax);
      if (ax && Px) {
        dx.vs = [ax, dx.vs, Px].flat(1);
        let Hx = xx.predecessors(ax);
        if (Hx && Hx.length) {
          let Ox = xx.node(Hx[0]),
            rx = xx.predecessors(Px),
            Kx = xx.node(rx[0]);
          Object.hasOwn(dx, "barycenter") || (dx.barycenter = 0, dx.weight = 0), dx.barycenter = (dx.barycenter * dx.weight + Ox.order + Kx.order) / (dx.weight + 2), dx.weight += 2
        }
      }
      return Object.defineProperty(dx, "result", {
        value: dx,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(dx, "usedBias", {
        value: ux,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), dx
    }

    function HO(xx, Hx, Ox, rx) {
      rx || (rx = xx.nodes());
      let Kx = function(xx) {
          let Hx;
          for (; xx.hasNode(Hx = vx("_root")););
          return Hx
        }(xx),
        hx = new Rx({
          compound: !0
        }).setGraph({
          root: Kx
        }).setDefaultNodeLabel((Hx => xx.node(Hx)));
      return rx.forEach((rx => {
        let cx = xx.node(rx),
          Jx = xx.parent(rx);
        if (cx.rank === Hx || cx.minRank <= Hx && Hx <= cx.maxRank) {
          hx.setNode(rx), hx.setParent(rx, Jx || Kx);
          let tx = xx[Ox](rx);
          tx && tx.forEach((Hx => {
            let Ox = Hx.v === rx ? Hx.w : Hx.v,
              Kx = hx.edge(Ox, rx),
              cx = void 0 !== Kx ? Kx.weight : 0;
            hx.setEdge(Ox, rx, {
              weight: xx.edge(Hx).weight + cx
            })
          })), Object.hasOwn(cx, "minRank") && hx.setNode(rx, {
            borderLeft: cx.borderLeft[Hx],
            borderRight: cx.borderRight[Hx]
          })
        }
      })), hx
    }

    function OO(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Hx.customOrder) return void Hx.customOrder(xx, OO);
      let rx = gx(xx),
        Kx = rO(xx, xH(1, rx + 1), "inEdges"),
        hx = rO(xx, xH(rx - 1, -1, -1), "outEdges"),
        cx = ZH(xx, Ox);
      if (hO(xx, cx), Hx.disableOptimalOrderHeuristic) return;
      let Jx, tx = Number.POSITIVE_INFINITY,
        Sx = Hx.constraints || [];
      for (let Dx = 0, ox = 0; ox < 4; ++Dx, ++ox) {
        KO(Dx % 2 ? Kx : hx, Dx % 4 >= 2, Sx, Ox), cx = Vx(xx);
        let Hx = gH(xx, cx);
        Hx < tx ? (ox = 0, Jx = Object.assign({}, cx), tx = Hx) : Hx === tx && (Jx = structuredClone(cx))
      }
      hO(xx, Jx)
    }

    function rO(xx, Hx, Ox) {
      let rx = new Map,
        Kx = (xx, Hx) => {
          rx.has(xx) || rx.set(xx, []), rx.get(xx).push(Hx)
        };
      for (let hx of xx.nodes()) {
        let Hx = xx.node(hx);
        if ("number" == typeof Hx.rank && Kx(Hx.rank, hx), "number" == typeof Hx.minRank && "number" == typeof Hx.maxRank)
          for (let xx = Hx.minRank; xx <= Hx.maxRank; xx++) xx !== Hx.rank && Kx(xx, hx)
      }
      return Hx.map((function(Hx) {
        return HO(xx, Hx, Ox, rx.get(Hx) || [])
      }))
    }

    function KO(xx, Hx, Ox, rx) {
      let Kx = !0,
        hx = new Rx;
      xx.forEach((function(xx) {
        Ox.forEach((xx => hx.setEdge(xx.left, xx.right)));
        let cx = xx.graph().root,
          {
            result: Jx,
            usedBias: tx
          } = xO(xx, cx, hx, rx, Kx);
        Hx && tx && (Kx = !Kx), Jx.vs.forEach(((Hx, Ox) => xx.node(Hx).order = Ox)),
          function(xx, Hx, Ox) {
            let rx, Kx = {};
            Ox.forEach((Ox => {
              let hx, cx, Jx = xx.parent(Ox);
              for (; Jx;) {
                if (hx = xx.parent(Jx), hx ? (cx = Kx[hx], Kx[hx] = Jx) : (cx = rx, rx = Jx), cx && cx !== Jx) return void Hx.setEdge(cx, Jx);
                Jx = hx
              }
            }))
          }(xx, hx, Jx.vs)
      }))
    }

    function hO(xx, Hx) {
      Object.values(Hx).forEach((Hx => Hx.forEach(((Hx, Ox) => xx.node(Hx).order = Ox))))
    }

    function cO(xx, Hx, Ox) {
      if (Hx > Ox) {
        let xx = Hx;
        Hx = Ox, Ox = xx
      }
      let rx = xx[Hx];
      rx || (xx[Hx] = rx = {}), rx[Ox] = !0
    }

    function JO(xx, Hx, Ox) {
      if (Hx > Ox) {
        let xx = Hx;
        Hx = Ox, Ox = xx
      }
      let rx = xx[Hx];
      return void 0 !== rx && Object.hasOwn(rx, Ox)
    }

    function tO(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        hx = {},
        cx = function(xx, Hx, Ox, rx) {
          let Kx = new Rx,
            hx = xx.graph(),
            cx = function(xx, Hx, Ox) {
              return (rx, Kx, hx) => {
                let cx, Jx = rx.node(Kx),
                  tx = rx.node(hx),
                  Sx = 0;
                if (Sx += Jx.width / 2, Object.hasOwn(Jx, "labelpos")) switch (Jx.labelpos.toLowerCase()) {
                  case "l":
                    cx = -Jx.width / 2;
                    break;
                  case "r":
                    cx = Jx.width / 2
                }
                if (cx && (Sx += Ox ? cx : -cx), cx = void 0, Sx += (Jx.dummy ? Hx : xx) / 2, Sx += (tx.dummy ? Hx : xx) / 2, Sx += tx.width / 2, Object.hasOwn(tx, "labelpos")) switch (tx.labelpos.toLowerCase()) {
                  case "l":
                    cx = tx.width / 2;
                    break;
                  case "r":
                    cx = -tx.width / 2
                }
                return cx && (Sx += Ox ? cx : -cx), Sx
              }
            }(hx.nodesep, hx.edgesep, rx);
          return Hx.forEach((Hx => {
            let rx;
            Hx.forEach((Hx => {
              let hx = Ox[Hx];
              if (void 0 !== hx) {
                if (Kx.setNode(hx), void 0 !== rx) {
                  let Jx = Ox[rx];
                  if (void 0 !== Jx) {
                    let Ox = Kx.edge(Jx, hx);
                    Kx.setEdge(Jx, hx, Math.max(cx(xx, Hx, rx), Ox || 0))
                  }
                }
                rx = Hx
              }
            }))
          })), Kx
        }(xx, Hx, Ox, Kx),
        Jx = Kx ? "borderLeft" : "borderRight";

      function tx(xx, Hx) {
        let Ox = cx.nodes().slice(),
          rx = {},
          Kx = Ox.pop();
        for (; Kx;) {
          if (rx[Kx]) xx(Kx);
          else {
            rx[Kx] = !0, Ox.push(Kx);
            for (let xx of Hx(Kx)) Ox.push(xx)
          }
          Kx = Ox.pop()
        }
      }
      return tx((function(xx) {
        let Hx = cx.inEdges(xx);
        hx[xx] = Hx ? Hx.reduce(((xx, Hx) => {
          var Ox;
          let rx = null != (Ox = hx[Hx.v]) ? Ox : 0,
            Kx = cx.edge(Hx);
          return Math.max(xx, rx + (void 0 !== Kx ? Kx : 0))
        }), 0) : 0
      }), (function(xx) {
        return cx.predecessors(xx) || []
      })), tx((function(Hx) {
        let Ox = cx.outEdges(Hx),
          rx = Number.POSITIVE_INFINITY;
        Ox && (rx = Ox.reduce(((xx, Hx) => {
          let Ox = hx[Hx.w],
            rx = cx.edge(Hx);
          return Math.min(xx, (void 0 !== Ox ? Ox : 0) - (void 0 !== rx ? rx : 0))
        }), Number.POSITIVE_INFINITY));
        let Kx = xx.node(Hx);
        rx !== Number.POSITIVE_INFINITY && Kx.borderType !== Jx && (hx[Hx] = Math.max(void 0 !== hx[Hx] ? hx[Hx] : 0, rx))
      }), (function(xx) {
        return cx.successors(xx) || []
      })), Object.keys(rx).forEach((xx => {
        var Hx;
        let rx = Ox[xx];
        void 0 !== rx && (hx[xx] = null != (Hx = hx[rx]) ? Hx : 0)
      })), hx
    }

    function SO(xx, Hx) {
      let Ox, rx = Vx(xx),
        Kx = Object.assign(function(xx, Hx) {
          let Ox = {};
          return Hx.length && Hx.reduce((function(Hx, rx) {
            let Kx = 0,
              hx = 0,
              cx = Hx.length,
              Jx = rx[rx.length - 1];
            return rx.forEach(((Hx, tx) => {
              let Sx = function(xx, Hx) {
                  if (xx.node(Hx).dummy) {
                    let Ox = xx.predecessors(Hx);
                    if (Ox) return Ox.find((Hx => xx.node(Hx).dummy))
                  }
                }(xx, Hx),
                Dx = Sx ? xx.node(Sx).order : cx;
              (Sx || Hx === Jx) && (rx.slice(hx, tx + 1).forEach((Hx => {
                let rx = xx.predecessors(Hx);
                rx && rx.forEach((rx => {
                  let hx = xx.node(rx),
                    cx = hx.order;
                  (cx < Kx || Dx < cx) && (!hx.dummy || !xx.node(Hx).dummy) && cO(Ox, rx, Hx)
                }))
              })), hx = tx + 1, Kx = Dx)
            })), rx
          })), Ox
        }(xx, rx), function(xx, Hx) {
          let Ox = {};

          function rx(Hx, rx, Kx, hx, cx) {
            xH(rx, Kx).forEach((rx => {
              let Kx = Hx[rx];
              if (void 0 !== Kx && xx.node(Kx).dummy) {
                let Hx = xx.predecessors(Kx);
                Hx && Hx.forEach((Hx => {
                  if (void 0 === Hx) return;
                  let rx = xx.node(Hx);
                  rx.dummy && (rx.order < hx || rx.order > cx) && cO(Ox, Hx, Kx)
                }))
              }
            }))
          }
          return Hx.length && Hx.reduce((function(Hx, Ox) {
            let Kx = -1,
              hx = -1,
              cx = 0;
            return Ox.forEach(((Jx, tx) => {
              if ("border" === xx.node(Jx).dummy) {
                let Hx = xx.predecessors(Jx);
                if (Hx && Hx.length) {
                  let Jx = Hx[0];
                  if (void 0 === Jx) return;
                  hx = xx.node(Jx).order, rx(Ox, cx, tx, Kx, hx), cx = tx, Kx = hx
                }
              }
              rx(Ox, cx, Ox.length, hx, Hx.length)
            })), Ox
          })), Ox
        }(xx, rx)),
        hx = {};
      ["u", "d"].forEach((cx => {
        Ox = "u" === cx ? rx : Object.values(rx).reverse(), ["l", "r"].forEach((rx => {
          "r" === rx && (Ox = Ox.map((xx => Object.values(xx).reverse())));
          let Jx = function(xx, Hx, Ox, rx, Kx) {
              let hx = {},
                cx = {},
                Jx = {};
              return Hx.forEach((xx => {
                xx.forEach(((xx, Hx) => {
                  hx[xx] = xx, cx[xx] = xx, Jx[xx] = Hx
                }))
              })), Hx.forEach((Hx => {
                let tx = -1,
                  Sx = -1,
                  Dx = !1,
                  ox = Hx,
                  ix = Hx.findIndex((Hx => (null == Kx ? void 0 : Kx.includes(Hx)) || DO(Hx, xx, Kx)));
                ix > 0 && (ox = [Hx[ix], ...Hx.slice(0, ix), ...Hx.slice(ix + 1)], Dx = !0), ox.forEach((Hx => {
                  var ox;
                  let ix = rx(Hx);
                  if (ix && ix.length) {
                    null != Kx && Kx.includes(Hx) && (ix = ix.filter((Hx => DO(Hx, xx, Kx))));
                    let rx = ix.sort(((xx, Hx) => {
                        let Ox = Jx[xx],
                          rx = Jx[Hx];
                        return (void 0 !== Ox ? Ox : 0) - (void 0 !== rx ? rx : 0)
                      })),
                      Xx = (rx.length - 1) / 2;
                    for (let xx = Math.floor(Xx), Kx = Math.ceil(Xx); xx <= Kx; ++xx) {
                      let Kx = rx[xx];
                      if (void 0 === Kx) continue;
                      let ix = Jx[Kx];
                      if (void 0 !== ix && cx[Hx] === Hx && tx < ix && Jx[Kx] !== Sx && !JO(Ox, Hx, Kx)) {
                        let xx = hx[Kx];
                        void 0 !== xx && (cx[Kx] = Hx, cx[Hx] = hx[Hx] = xx, tx = ix, Dx && (tx = -1, Sx = null != (ox = Jx[Kx]) ? ox : -1, Dx = !1))
                      }
                    }
                  }
                }))
              })), {
                root: hx,
                align: cx
              }
            }(xx, Ox, Kx, (Hx => ("u" === cx ? xx.predecessors(Hx) : xx.successors(Hx)) || []), Hx),
            tx = tO(xx, Ox, Jx.root, Jx.align, "r" === rx);
          "r" === rx && (tx = OH(tx, (xx => -xx))), hx[cx + rx] = tx
        }))
      }));
      let cx = function(xx, Hx) {
        return Object.values(Hx).reduce(((Hx, Ox) => {
          let rx = Number.NEGATIVE_INFINITY,
            Kx = Number.POSITIVE_INFINITY;
          Object.entries(Ox).forEach((Hx => {
            let [Ox, hx] = Hx, cx = function(xx, Hx) {
              return xx.node(Hx).width
            }(xx, Ox) / 2;
            rx = Math.max(hx + cx, rx), Kx = Math.min(hx - cx, Kx)
          }));
          let hx = rx - Kx;
          return hx < Hx[0] && (Hx = [hx, Ox]), Hx
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(xx, hx);
      return function(xx, Hx) {
          let Ox = Object.values(Hx),
            rx = Zx(Math.min, Ox),
            Kx = Zx(Math.max, Ox);
          ["u", "d"].forEach((Ox => {
            ["l", "r"].forEach((hx => {
              let cx = Ox + hx,
                Jx = xx[cx];
              if (!Jx || Jx === Hx) return;
              let tx = Object.values(Jx),
                Sx = rx - Zx(Math.min, tx);
              "l" !== hx && (Sx = Kx - Zx(Math.max, tx)), Sx && (xx[cx] = OH(Jx, (xx => xx + Sx)))
            }))
          }))
        }(hx, cx),
        function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Ox = xx.ul;
          return Ox ? OH(Ox, ((Ox, rx) => {
            var Kx, hx;
            if (Hx) {
              let Ox = Hx.toLowerCase(),
                Kx = xx[Ox];
              if (Kx && void 0 !== Kx[rx]) return Kx[rx]
            }
            let cx = Object.values(xx).map((xx => {
              let Hx = xx[rx];
              return void 0 !== Hx ? Hx : 0
            })).sort(((xx, Hx) => xx - Hx));
            return ((null != (Kx = cx[1]) ? Kx : 0) + (null != (hx = cx[2]) ? hx : 0)) / 2
          })) : {}
        }(hx, xx.graph().align)
    }

    function DO(xx, Hx, Ox) {
      var rx;
      if (!Ox) return !1;
      let Kx = null == (rx = Hx.node(xx)) ? void 0 : rx.edgeObj;
      if (!Kx || Hx.node(xx).edgeLabel.reversed) return !1;
      let hx = Ox.indexOf(null == Kx ? void 0 : Kx.v),
        cx = Ox.indexOf(null == Kx ? void 0 : Kx.w);
      return -1 !== hx && -1 !== cx && hx === (cx + 1) % Ox.length || hx === (cx - 1) % Ox.length
    }

    function oO(xx, Hx) {
      (function(xx) {
        let Hx = Vx(xx),
          Ox = xx.graph(),
          rx = Ox.ranksep,
          Kx = Ox.rankalign,
          hx = 0;
        Hx.forEach((Hx => {
          let Ox = Hx.reduce(((Hx, Ox) => {
            var rx;
            let Kx = null != (rx = xx.node(Ox).height) ? rx : 0;
            return Hx > Kx ? Hx : Kx
          }), 0);
          Hx.forEach((Hx => {
            let rx = xx.node(Hx);
            rx.y = "top" === Kx ? hx + rx.height / 2 : "bottom" === Kx ? hx + Ox - rx.height / 2 : hx + Ox / 2
          })), hx += Ox + rx
        }))
      })(xx = qx(xx)), Object.entries(SO(xx, Hx)).forEach((Hx => {
        let [Ox, rx] = Hx;
        return xx.node(Ox).x = rx
      }))
    }
    var iO = new WeakMap;

    function XO(xx) {
      return jO(xx, kx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), xx
    }

    function IO(xx, Hx, Ox) {
      let rx = Hx;
      for (; void 0 !== rx;) {
        let Hx = xx.parent(rx);
        if (Hx === Ox) return rx;
        rx = Hx
      }
    }

    function jO(xx, Hx, Ox) {
      var rx;
      let Kx = xx.nodes().filter((Hx => xx.children(Hx).length)),
        hx = {};
      Kx.forEach((rx => {
        let Kx = xx.node(rx);
        if (Kx && Kx.rankdir) {
          let cx = new Rx({
            multigraph: !0,
            compound: !0
          });
          cx.setGraph({
            rankdir: Kx.rankdir
          });
          let Jx = xx.children(rx);
          Jx.forEach((Hx => {
            let Ox = {
              ...xx.node(Hx)
            };
            cx.setNode(Hx, Ox);
            let Kx = xx.parent(Hx);
            Kx && Kx !== rx && Jx.includes(Kx) && cx.setParent(Hx, Kx)
          }));
          let tx = new Set;
          xx.edges().forEach((Hx => {
            let Ox = IO(xx, Hx.v, rx),
              Kx = IO(xx, Hx.w, rx);
            if (Ox && Kx && Ox !== Kx) {
              let rx = `${Ox}\0${Kx}`;
              tx.has(rx) || (tx.add(rx), cx.setEdge(Ox, Kx, {
                ...xx.edge(Hx)
              }))
            }
          })), jO(cx, Hx, Ox);
          let Sx = uO(cx);
          NO(Sx, Hx, Ox, null), AO(cx, Sx);
          let Dx = 1 / 0,
            ox = 1 / 0,
            ix = -1 / 0,
            Xx = -1 / 0;
          cx.nodes().forEach((xx => {
            if (xx === rx) return;
            let Hx = cx.node(xx);
            Hx && "number" == typeof Hx.x && "number" == typeof Hx.y && "number" == typeof Hx.width && "number" == typeof Hx.height && (Dx = Math.min(Dx, Hx.x - Hx.width / 2), ix = Math.max(ix, Hx.x + Hx.width / 2), ox = Math.min(ox, Hx.y - Hx.height / 2), Xx = Math.max(Xx, Hx.y + Hx.height / 2))
          })), (!isFinite(Dx) || !isFinite(ox) || !isFinite(ix) || !isFinite(Xx)) && (Dx = ox = 0, ix = Xx = 0);
          let Ix = ix - Dx,
            jx = Xx - ox;
          hx[rx] = {
            minX: Dx,
            HO: ox,
            maxX: ix,
            OO: Xx,
            width: Ix,
            height: jx,
            offsetX: Dx,
            offsetY: ox
          }, Kx._dagreClusterSubgraph = cx
        }
      }));
      let cx = [],
        Jx = new Map;
      Kx.forEach((Hx => {
        let Ox = xx.node(Hx);
        Ox && Ox.rankdir && hx[Hx] && Jx.set(Hx, (xx.children(Hx) || []).filter((xx => xx !== Hx)))
      }));
      let tx = new Set([...Jx.values()].flat()),
        Sx = new Map;
      Jx.forEach(((Hx, Ox) => {
        tx.has(Ox) || Sx.set(Ox, (Hx => {
          let Ox = [],
            rx = (xx.children(Hx) || []).filter((xx => xx !== Hx));
          for (; rx.length > 0;) {
            let Hx = rx.shift();
            Ox.push(Hx), (xx.children(Hx) || []).filter((xx => xx !== Hx)).forEach((xx => rx.push(xx)))
          }
          return Ox
        })(Ox))
      }));
      let Dx = new Set([...Sx.values()].flat()),
        ox = xx => {
          for (let [Hx, Ox] of Sx)
            if (Ox.includes(xx)) return Hx;
          return xx
        },
        ix = [];
      xx.edges().forEach((Hx => {
        (Dx.has(Hx.v) || Dx.has(Hx.w)) && ix.push({
          edge: Hx,
          label: xx.edge(Hx)
        })
      }));
      let Xx = new Map;
      Dx.forEach((Hx => {
        let Ox = xx.parent(Hx);
        Xx.set(Hx, "string" == typeof Ox ? Ox : void 0)
      })), Sx.forEach(((Hx, Ox) => {
        let rx = xx.node(Ox),
          Kx = [];
        Hx.forEach((Hx => {
          let Ox = xx.node(Hx);
          Ox && (Kx.push({
            id: Hx,
            node: Ox,
            parent: Xx.get(Hx)
          }), xx.removeNode(Hx))
        }));
        let Jx = ix.filter((xx => {
            let {
              edge: Ox
            } = xx;
            return Hx.includes(Ox.v) || Hx.includes(Ox.w)
          })),
          tx = hx[Ox];
        rx && (cx.push({
          clusterId: Ox,
          subgraph: rx._dagreClusterSubgraph,
          bounds: tx,
          children: Hx,
          removedNodes: Kx,
          removedEdges: Jx
        }), rx.width = tx.width, rx.height = tx.height)
      }));
      let Ix = new Set;
      ix.forEach((Hx => {
        let {
          edge: Ox,
          label: rx
        } = Hx, Kx = ox(Ox.v), hx = ox(Ox.w);
        if (Kx !== hx && xx.hasNode(Kx) && xx.hasNode(hx)) {
          let Hx = `${Kx}\0${hx}`;
          Ix.has(Hx) || (Ix.add(Hx), xx.setEdge(Kx, hx, {
            ...rx,
            width: 0,
            height: 0
          }))
        }
      }));
      let jx = uO(xx),
        Nx = NO(jx, Hx, Ox, null != (rx = iO.get(xx)) ? rx : null);
      iO.set(xx, Nx), AO(xx, jx), Ix.forEach((Hx => {
        let Ox = Hx.indexOf("\0"),
          rx = Hx.slice(0, Ox),
          Kx = Hx.slice(Ox + 1);
        xx.hasEdge(rx, Kx) && xx.removeEdge(rx, Kx)
      })), cx.forEach((Hx => {
        let {
          clusterId: Ox,
          subgraph: rx,
          bounds: Kx,
          removedNodes: hx,
          removedEdges: cx
        } = Hx;
        var Jx, tx;
        let Sx = xx.node(Ox),
          Dx = null != (Jx = null == Sx ? void 0 : Sx.x) ? Jx : 0,
          ox = null != (tx = null == Sx ? void 0 : Sx.y) ? tx : 0,
          ix = (Kx.minX + Kx.maxX) / 2,
          Xx = (Kx.HO + Kx.OO) / 2;
        hx.forEach((Hx => {
          let {
            id: Ox,
            node: rx,
            parent: Kx
          } = Hx;
          xx.setNode(Ox, rx), void 0 !== Kx && xx.setParent(Ox, Kx)
        })), cx.forEach((Hx => {
          let {
            edge: Ox,
            label: rx
          } = Hx;
          xx.setEdge(Ox, rx)
        })), rx.nodes().forEach((Hx => {
          if (Hx === Ox) return;
          let Kx = rx.node(Hx),
            hx = xx.node(Hx);
          hx && Kx && "number" == typeof Kx.x && "number" == typeof Kx.y && (hx.x = Dx + (Kx.x - ix), hx.y = ox + (Kx.y - Xx))
        })), delete Sx._dagreClusterSubgraph
      })), Kx.forEach((Hx => {
        var Ox, rx;
        let Kx = xx.node(Hx),
          cx = hx[Hx];
        if (Kx && Kx.rankdir && Kx._dagreClusterSubgraph && cx) {
          let hx = Kx._dagreClusterSubgraph,
            Jx = null != (Ox = Kx.x) ? Ox : 0,
            tx = null != (rx = Kx.y) ? rx : 0,
            Sx = (cx.minX + cx.maxX) / 2,
            Dx = (cx.HO + cx.OO) / 2;
          hx.nodes().forEach((Ox => {
            if (Ox === Hx) return;
            let rx = hx.node(Ox),
              Kx = xx.node(Ox);
            if (Kx && rx && "number" == typeof rx.x && "number" == typeof rx.y) {
              let xx = rx.x - Sx,
                Hx = rx.y - Dx;
              Kx.x = Jx + xx, Kx.y = tx + Hx
            }
          })), delete Kx._dagreClusterSubgraph
        }
      }))
    }

    function NO(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Kx, hx;
      let cx = !1 !== (null == Ox ? void 0 : Ox.useDynamic),
        Jx = cx && null != (Kx = null == rx ? void 0 : rx.graph) ? Kx : null,
        tx = cx && null != (hx = null == rx ? void 0 : rx.rawNodes) ? hx : null;
      Hx("    makeSpaceForEdgeLabels", (() => function(xx) {
        let Hx = xx.graph();
        Hx.ranksep /= 2, xx.edges().forEach((Ox => {
          var rx;
          let Kx = xx.edge(Ox);
          Kx.minlen *= 2, "c" !== (null != (rx = Kx.labelpos) ? rx : "r").toLowerCase() && ("TB" === Hx.rankdir || "BT" === Hx.rankdir ? Kx.width += Kx.labeloffset : Kx.height += Kx.labeloffset)
        }))
      }(xx))), Hx("    removeSelfEdges", (() => function(xx) {
        xx.edges().forEach((Hx => {
          if (Hx.v === Hx.w) {
            let Ox = xx.node(Hx.v);
            Ox.selfEdges || (Ox.selfEdges = []), Ox.selfEdges.push({
              e: Hx,
              label: xx.edge(Hx)
            }), xx.removeEdge(Hx)
          }
        }))
      }(xx))), Hx("    acyclic", (() => XH(xx, Jx))), Hx("    nestingGraph.run", (() => pH(xx))), Hx("    rank", (() => sH(qx(xx)))), Hx("    injectEdgeLabelProxies", (() => function(xx) {
        xx.edges().forEach((Hx => {
          let Ox = xx.edge(Hx);
          if (Ox.width && Ox.height) {
            let Ox = xx.node(Hx.v),
              rx = {
                rank: (xx.node(Hx.w).rank - Ox.rank) / 2 + Ox.rank,
                e: Hx
              };
            Ux(xx, "edge-proxy", rx, "_ep")
          }
        }))
      }(xx))), Hx("    removeEmptyRanks", (() => function(xx) {
        let Hx = xx.nodes().map((Hx => xx.node(Hx).rank)).filter((xx => void 0 !== xx)),
          Ox = Zx(Math.min, Hx),
          rx = [];
        xx.nodes().forEach((Hx => {
          let Kx = xx.node(Hx).rank - Ox;
          rx[Kx] || (rx[Kx] = []), rx[Kx].push(Hx)
        }));
        let Kx = 0,
          hx = xx.graph().nodeRankFactor;
        Array.from(rx).forEach(((Hx, Ox) => {
          void 0 === Hx && Ox % hx !== 0 ? --Kx : void 0 !== Hx && Kx && Hx.forEach((Hx => xx.node(Hx).rank += Kx))
        }))
      }(xx))), Hx("    nestingGraph.cleanup", (() => function(xx) {
        let Hx = xx.graph();
        xx.removeNode(Hx.nestingRoot), delete Hx.nestingRoot, xx.edges().forEach((Hx => {
          xx.edge(Hx).nestingEdge && xx.removeEdge(Hx)
        }))
      }(xx))), Hx("    normalizeRanks", (() => function(xx) {
        let Hx = xx.nodes().map((Hx => {
            let Ox = xx.node(Hx).rank;
            return void 0 === Ox ? Number.MAX_VALUE : Ox
          })),
          Ox = Zx(Math.min, Hx);
        xx.nodes().forEach((Hx => {
          let rx = xx.node(Hx);
          Object.hasOwn(rx, "rank") && (rx.rank -= Ox)
        }))
      }(xx))), Hx("    assignRankMinMax", (() => function(xx) {
        let Hx = 0;
        xx.nodes().forEach((Ox => {
          let rx = xx.node(Ox);
          rx.borderTop && (rx.minRank = xx.node(rx.borderTop).rank, rx.maxRank = xx.node(rx.borderBottom).rank, Hx = Math.max(Hx, rx.maxRank))
        })), xx.graph().maxRank = Hx
      }(xx))), Hx("    removeEdgeLabelProxies", (() => function(xx) {
        xx.nodes().forEach((Hx => {
          let Ox = xx.node(Hx);
          if ("edge-proxy" === Ox.dummy) {
            let rx = Ox;
            xx.edge(rx.e).labelRank = Ox.rank, xx.removeNode(Hx)
          }
        }))
      }(xx))), Hx("    normalize.run", (() => IH(xx))), Hx("    parentDummyChains", (() => eH(xx))), Hx("    addBorderSegments", (() => RH(xx))), Hx("    order", (() => OO(xx, Ox, tx))), Hx("    insertSelfEdges", (() => function(xx) {
        Vx(xx).forEach((Hx => {
          let Ox = 0;
          Hx.forEach(((Hx, rx) => {
            let Kx = xx.node(Hx);
            "number" != typeof Kx.rank && (Kx.rank = 0), Kx.order = rx + Ox, (Kx.selfEdges || []).forEach((Hx => {
              Ux(xx, "selfedge", {
                width: Hx.label.width,
                height: Hx.label.height,
                rank: Kx.rank,
                order: rx + ++Ox,
                e: Hx.e,
                edgeLabel: Hx.label
              }, "_se"), (!Array.isArray(Hx.label.points) || 7 !== Hx.label.points.length) && (Hx.label.points = [{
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
            })), delete Kx.selfEdges
          }))
        }))
      }(xx))), Hx("    adjustCoordinateSystem", (() => function(xx) {
        var Hx;
        let Ox = null == (Hx = xx.graph().rankdir) ? void 0 : Hx.toLowerCase();
        ("lr" === Ox || "rl" === Ox) && LH(xx)
      }(xx))), Hx("    position", (() => oO(xx, Ox.corePath))), Hx("    positionSelfEdges", (() => function(xx) {
        xx.nodes().forEach((Hx => {
          let Ox = xx.node(Hx),
            rx = xx => "number" == typeof xx && isFinite(xx);
          if ("selfedge" === Ox.dummy) {
            let Kx = Ox,
              hx = xx.node(Kx.e.v),
              cx = rx(null == hx ? void 0 : hx.x) ? hx.x : 0,
              Jx = rx(null == hx ? void 0 : hx.y) ? hx.y : 0,
              tx = rx(null == hx ? void 0 : hx.width) ? hx.width : 0,
              Sx = rx(null == hx ? void 0 : hx.height) ? hx.height : 0,
              Dx = rx(Ox.x) ? Ox.x : cx,
              ox = rx(Ox.y) ? Ox.y : Jx,
              ix = tx / 2,
              Xx = Sx / 2;
            Kx.edgeLabel.points = [{
              x: Dx + ix,
              y: ox - Xx
            }, {
              x: Dx + ix,
              y: ox - Xx
            }, {
              x: Dx,
              y: ox
            }, {
              x: Dx - ix,
              y: ox + Xx
            }, {
              x: Dx - ix,
              y: ox + Xx
            }, {
              x: Dx,
              y: ox
            }, {
              x: Dx,
              y: ox
            }], Kx.edgeLabel.x = Dx, Kx.edgeLabel.y = ox, xx.setEdge(Kx.e, Kx.edgeLabel), xx.removeNode(Hx)
          } else Ox && Array.isArray(Ox.selfEdges) && Ox.selfEdges.forEach((xx => {
            if (!Array.isArray(xx.label.points) || 7 !== xx.label.points.length) {
              let Hx = rx(Ox.x) ? Ox.x : 0,
                Kx = rx(Ox.y) ? Ox.y : 0,
                hx = (rx(Ox.width) ? Ox.width : 0) / 2,
                cx = (rx(Ox.height) ? Ox.height : 0) / 2;
              xx.label.points = [{
                x: Hx + hx,
                y: Kx - cx
              }, {
                x: Hx + hx,
                y: Kx - cx
              }, {
                x: Hx,
                y: Kx
              }, {
                x: Hx - hx,
                y: Kx + cx
              }, {
                x: Hx - hx,
                y: Kx + cx
              }, {
                x: Hx,
                y: Kx
              }, {
                x: Hx,
                y: Kx
              }]
            }
          }))
        }))
      }(xx)));
      let Sx = JSON.parse(JSON.stringify(xx._nodes));
      return Hx("    removeBorderNodes", (() => function(xx) {
        xx.nodes().forEach((Hx => {
          if (xx.children(Hx).length) {
            let Ox = xx.node(Hx),
              rx = xx.node(Ox.borderTop),
              Kx = xx.node(Ox.borderBottom),
              hx = xx.node(Ox.borderLeft[Ox.borderLeft.length - 1]),
              cx = xx.node(Ox.borderRight[Ox.borderRight.length - 1]);
            Ox.width = Math.abs(cx.x - hx.x), Ox.height = Math.abs(Kx.y - rx.y), Ox.x = hx.x + Ox.width / 2, Ox.y = rx.y + Ox.height / 2
          }
        })), xx.nodes().forEach((Hx => {
          "border" === xx.node(Hx).dummy && xx.removeNode(Hx)
        }))
      }(xx))), Hx("    normalize.undo", (() => function(xx) {
        xx.graph().dummyChains.forEach((Hx => {
          let Ox, rx = xx.node(Hx),
            Kx = rx.edgeLabel;
          for (xx.setEdge(rx.edgeObj, Kx); rx.dummy;) Ox = xx.successors(Hx)[0], xx.removeNode(Hx), Kx.points.push({
            x: rx.x,
            y: rx.y
          }), "edge-label" === rx.dummy && (Kx.x = rx.x, Kx.y = rx.y, Kx.width = rx.width, Kx.height = rx.height), Hx = Ox, rx = xx.node(Hx)
        }))
      }(xx))), Hx("    fixupEdgeLabelCoords", (() => function(xx) {
        xx.edges().forEach((Hx => {
          let Ox = xx.edge(Hx);
          if (Object.hasOwn(Ox, "x")) switch (("l" === Ox.labelpos || "r" === Ox.labelpos) && (Ox.width -= Ox.labeloffset), Ox.labelpos) {
            case "l":
              Ox.x -= Ox.width / 2 + Ox.labeloffset;
              break;
            case "r":
              Ox.x += Ox.width / 2 + Ox.labeloffset
          }
        }))
      }(xx))), Hx("    undoCoordinateSystem", (() => qH(xx))), Hx("    translateGraph", (() => function(xx) {
        let Hx = Number.POSITIVE_INFINITY,
          Ox = 0,
          rx = Number.POSITIVE_INFINITY,
          Kx = 0,
          hx = xx.graph(),
          cx = hx.marginx || 0,
          Jx = hx.marginy || 0;

        function tx(xx) {
          let hx = xx.x,
            cx = xx.y,
            Jx = xx.width,
            tx = xx.height;
          Hx = Math.min(Hx, hx - Jx / 2), Ox = Math.max(Ox, hx + Jx / 2), rx = Math.min(rx, cx - tx / 2), Kx = Math.max(Kx, cx + tx / 2)
        }
        xx.nodes().forEach((Hx => tx(xx.node(Hx)))), xx.edges().forEach((Hx => {
          let Ox = xx.edge(Hx);
          Object.hasOwn(Ox, "x") && tx(Ox)
        })), Hx -= cx, rx -= Jx, xx.nodes().forEach((Ox => {
          let Kx = xx.node(Ox);
          Kx.x -= Hx, Kx.y -= rx
        })), xx.edges().forEach((Ox => {
          let Kx = xx.edge(Ox);
          Kx.points.forEach((xx => {
            xx.x -= Hx, xx.y -= rx
          })), Object.hasOwn(Kx, "x") && (Kx.x -= Hx), Object.hasOwn(Kx, "y") && (Kx.y -= rx)
        })), hx.width = Ox - Hx + cx, hx.height = Kx - rx + Jx
      }(xx))), Hx("    assignNodeIntersects", (() => function(xx) {
        xx.edges().forEach((Hx => {
          if (Hx.v === Hx.w) return;
          let Ox, rx, Kx = xx.edge(Hx),
            hx = xx.node(Hx.v),
            cx = xx.node(Hx.w);
          Kx.points ? (Ox = Kx.points[0], rx = Kx.points[Kx.points.length - 1]) : (Kx.points = [], Ox = cx, rx = hx), Kx.points.unshift(Lx(hx, Ox)), Kx.points.push(Lx(cx, rx))
        }))
      }(xx))), Hx("    reversePoints", (() => function(xx) {
        xx.edges().forEach((Hx => {
          let Ox = xx.edge(Hx);
          Ox.reversed && Ox.points.reverse()
        }))
      }(xx))), Hx("    acyclic.undo", (() => function(xx) {
        xx.edges().forEach((Hx => {
          let Ox = xx.edge(Hx);
          if (Ox.reversed) {
            xx.removeEdge(Hx);
            let rx = Ox.forwardName;
            delete Ox.reversed, delete Ox.forwardName, xx.setEdge(Hx.w, Hx.v, Ox, rx)
          }
        }))
      }(xx))), {
        graph: xx,
        rawNodes: Sx
      }
    }

    function AO(xx, Hx) {
      xx.nodes().forEach((Ox => {
        let rx = xx.node(Ox),
          Kx = Hx.node(Ox);
        rx && (rx.x = Kx.x, rx.y = Kx.y, rx.order = Kx.order, rx.rank = Kx.rank, Hx.children(Ox).length && (rx.width = Kx.width, rx.height = Kx.height))
      })), xx.edges().forEach((Ox => {
        let rx = xx.edge(Ox),
          Kx = Hx.edge(Ox);
        rx.points = Kx.points, Object.hasOwn(Kx, "x") && (rx.x = Kx.x, rx.y = Kx.y)
      })), xx.graph().width = Hx.graph().width, xx.graph().height = Hx.graph().height
    }
    var fO = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      TO = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      aO = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      PO = ["width", "height", "rank"],
      zO = {
        width: 0,
        height: 0
      },
      WO = ["minlen", "weight", "width", "height", "labeloffset"],
      YO = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      FO = ["labelpos"];

    function uO(xx) {
      let Hx = new Rx({
          multigraph: !0,
          compound: !0
        }),
        Ox = GO(xx.graph());
      return Hx.setGraph(Object.assign({}, TO, dO(Ox, fO), HH(Ox, aO))), xx.nodes().forEach((Ox => {
        let rx = dO(GO(xx.node(Ox)), PO);
        Object.keys(zO).forEach((xx => {
          void 0 === rx[xx] && (rx[xx] = zO[xx])
        })), Hx.setNode(Ox, rx);
        let Kx = xx.parent(Ox);
        void 0 !== Kx && Hx.setParent(Ox, Kx)
      })), xx.edges().forEach((Ox => {
        let rx = GO(xx.edge(Ox));
        Hx.setEdge(Ox, Object.assign({}, YO, dO(rx, WO), HH(rx, FO)))
      })), Hx
    }

    function dO(xx, Hx) {
      return OH(HH(xx, Hx), Number)
    }

    function GO(xx) {
      let Hx = {};
      return xx && Object.entries(xx).forEach((xx => {
        let [Ox, rx] = xx;
        "string" == typeof Ox && (Ox = Ox.toLowerCase()), Hx[Ox] = rx
      })), Hx
    }

    function bO(xx) {
      let Hx = Vx(xx),
        Ox = new Rx({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return xx.nodes().forEach((Hx => {
        Ox.setNode(Hx, {
          label: Hx
        }), Ox.setParent(Hx, "layer" + xx.node(Hx).rank)
      })), xx.edges().forEach((xx => Ox.setEdge(xx.v, xx.w, {}, xx.name))), Hx.forEach(((xx, Hx) => {
        let rx = "layer" + Hx;
        Ox.setNode(rx, {
          rank: "same"
        }), xx.reduce(((xx, Hx) => (Ox.setEdge(xx, Hx, {
          style: "invis"
        }), Hx)))
      })), Ox
    }
    var MO = {
        time: Cx,
        notime: kx
      },
      QO = {
        graphlib: hx,
        version: hH,
        layout: XO,
        debug: bO,
        util: {
          time: Cx,
          notime: kx
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);