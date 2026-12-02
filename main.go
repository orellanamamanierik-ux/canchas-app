package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

type Reserva struct {
	ID      string `json:"id"`
	Cancha  int    `json:"cancha"`
	Cliente string `json:"cliente"`
	Fecha   string `json:"fecha"`
	Hora    string `json:"hora"`
}

var reservas []Reserva

func GetReservas(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(reservas)
}

func CrearReserva(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	var reserva Reserva
	_ = json.NewDecoder(r.Body).Decode(&reserva)
	reservas = append(reservas, reserva)
	json.NewEncoder(w).Encode(reserva)
}

func main() {
	router := mux.NewRouter()

	router.HandleFunc("/api/reservas", GetReservas).Methods("GET")
	router.HandleFunc("/api/reservas", CrearReserva).Methods("POST")

	fmt.Println("Servidor corriendo en el puerto 8080...")
	log.Fatal(http.ListenAndServe(":8080", router))
}
