import datetime

from django.shortcuts import render, redirect, get_object_or_404
from .forms import ArteForm, RegistroForm
from .models import Arte
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter, landscape
from django.contrib.auth.decorators import login_required
from django.contrib.auth import login, authenticate, logout
from django.db.models import Q

from django.shortcuts import render

def index(request):
    return render(request, 'arte/index.html')  # ajusta la ruta de tu template
# Create your views here.
@login_required
def create_arte(request):
    if request.method == 'POST':
        form = ArteForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('arte_list')
    else:
        form = ArteForm()
    return render(request, 'arte/arte_form.html', {'form': form})


def arte_list(request):
    query = request.GET.get('q')
    if query:
        artes = Arte.objects.filter(Q(nombre__icontains=query) | Q(autor__icontains=query))
    else:
        artes = Arte.objects.all()
    return render(request, 'arte/arte_list.html', {'artes': artes})


@login_required
def delete_arte(request, pk):
    arte = get_object_or_404(Arte, pk=pk)
    if request.method == 'POST':
        arte.delete()
        return redirect('arte_list')
    return render(request, 'arte/arte_confirm_delete.html', {'arte': arte})


@login_required
def update_arte(request, pk):
    arte = get_object_or_404(Arte, pk=pk)
    if request.method == 'POST':
        form = ArteForm(request.POST, instance=arte)
        if form.is_valid():
            form.save()
            return redirect('arte_list')
    else:
        form = ArteForm(instance=arte)
    return render(request, 'arte/arte_form.html', {'form': form, 'arte': arte})


def generar_pdf_arte(request):
    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = 'inline; filename="artes.pdf"'
    pdf = canvas.Canvas(response, pagesize=letter)
    pdf.setTitle("Lista de Obra de arte")

    width, height = letter
    margen_izq = 40
    margen_der = width - 40

    # Título centrado
    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawCentredString(width / 2, height - 45, "Lista de Obra de arte")

    # Encabezados en una sola fila (columnas ajustadas a 612 pt de ancho)
    encabezados = ["Nombre", "Artista", "Año", "Descripción"]
    posiciones_x = [40, 175, 300, 395]
    y = height - 85

    pdf.setFont("Helvetica-Bold", 11)
    for x, encabezado in zip(posiciones_x, encabezados):
        pdf.drawString(x, y, encabezado)

    # Línea debajo de encabezados
    y -= 8
    pdf.setLineWidth(1)
    pdf.line(margen_izq, y, margen_der, y)

    # Filas de datos
    y -= 20
    query = request.GET.get('q')
    if query:
        artes = Arte.objects.filter(Q(nombre__icontains=query) | Q(autor__icontains=query))
    else:
        artes = Arte.objects.all()

    # CORREGIDO: Se eliminó la línea "artes = Arte.objects.all()" que anulaba el filtro ?q=
    pdf.setFont("Helvetica", 10)

    for arte in artes:
        # Si llega muy abajo, crea una nueva página
        if y < 60:
            # NUEVO: Pie de página antes de cambiar de hoja
            fecha_generacion = datetime.date.today().strftime("%d-%m-%Y %H:%M:%S")
            pdf.drawString(30, 20, f"Fecha de generación: {fecha_generacion}")
            pdf.showPage()
            y = height - 50
            pdf.setFont("Helvetica", 10)

        nombre = str(arte.nombre)[:22]
        autor = str(arte.autor)[:20]
        fecha = arte.fecha_creacion.strftime("%d-%m-%Y") if arte.fecha_creacion else ""
        descripcion = str(arte.descripcion or "")[:32]

        pdf.drawString(posiciones_x[0], y, nombre)
        pdf.drawString(posiciones_x[1], y, autor)
        pdf.drawString(posiciones_x[2], y, fecha)
        pdf.drawString(posiciones_x[3], y, descripcion)

        y -= 20
        def register(request):
            if request.method == 'POST':
             form = RegistroForm(request.POST)
             if form.is_valid():
                 user = form.save()
            login(request, user)
            return redirect('arte_list')
    else:
        form = RegistroForm()
    return render(request, 'registration/register.html', {'form': form})


def logout_view(request):
    logout(request)
    return redirect('login')