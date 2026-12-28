from garden import Mesh, orchard
from groundcover import plant
from gulls import gulls
from people import visitors
from portico import portico

mesh = Mesh()
plants = orchard(mesh)
portico(mesh)
visitors(mesh)
gulls(mesh)
plant(mesh, plants)
mesh.export()
