import os
from neo4j import GraphDatabase
from dotenv import load_dotenv

load_dotenv()

NEO4J_URI = os.getenv("NEO4J_URI", "bolt://localhost:7687")
NEO4J_USER = os.getenv("NEO4J_USER", "neo4j")
NEO4J_PASSWORD = os.getenv("NEO4J_PASSWORD", "password")

class Neo4jService:
    def __init__(self):
        self._driver = None

    @property
    def driver(self):
        if self._driver is None:
            try:
                self._driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USER, NEO4J_PASSWORD))
                self._driver.verify_connectivity()
            except Exception as e:
                print(f"Warning: Could not connect to Neo4j: {e}")
                self._driver = None
        return self._driver

    def close(self):
        if self._driver:
            self._driver.close()

    def query(self, query, parameters=None):
        if not self.driver:
            print("Neo4j not connected. Mocking result.")
            return []
        with self.driver.session() as session:
            result = session.run(query, parameters)
            return [record.data() for record in result]

neo4j_service = Neo4jService()
