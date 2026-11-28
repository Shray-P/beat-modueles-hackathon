 extends Node2D

var score: int = 0

@onready var score_label = $CanvasLayer/ScoreLabel

func _ready():
	update_score()

func add_points(points: int):
	score += points
	update_score()

func update_score():
	score_label.text = "Score: " + str(score)



-
