extends Node2D
@onready var correct_message: Label = $CorrectMessage

var score: int = 0

@onready var score_label = $CanvasLayer/ScoreLabel
@onready var button: Button = $Button

func _ready():
	update_score()

func add_points(points: int):
	score += points
	update_score()

func update_score():
	score_label.text = "Score: " + str(score)

func _on_button_pressed() -> void:
	correct_message.visible = true
	add_points(10)
