from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
import json
from.models import RegisterForm
from django.views.decorators.csrf import csrf_exempt      #used for skipping
from .models import Fileupload

def home(request):
    return HttpResponse("<h1>Register App is Working!</h1>")

def message(request):
    return HttpResponse("<h2> WELCOME TO MY WEBPAGE</h2>")
@csrf_exempt

def registerdata(request):
    if request.method == 'POST':
        data = json.loads(request.body.decode('utf-8'))
        firstname = data.get("firstname")
        lastname = data.get("lastname")
        email = data.get("email")
        password = data.get("password")
        confirmpassword = data.get("confirmpassword")
        registernumber = data.get("registernumber")
        phonenumber = data.get("phone")
        address = data.get("address")

        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registernumber=registernumber,
            phonenumber=phonenumber,
            address=address
        )
        return JsonResponse({"Message": "Registration Successful"})
    return JsonResponse({"Error": "Only POST method is allowed"})

@csrf_exempt
def login(request):
    if request.method == 'POST':
        data = json.loads(request.body.decode('utf-8'))
        email = data.get("email")
        password = data.get("password")
        user=RegisterForm.objects.filter(
            email=email,    
            password=password,)
        if user:
            return JsonResponse({"Message": "Login Successful"})            
        else:
            return JsonResponse({"Error": "Invalid Credentials"})
    return JsonResponse({"Error": "Only POST method is allowed"})


@csrf_exempt
def file(request):
    if request.method == 'POST':
        email = request.POST.get("email")
        queries = request.POST.get("queries")
        documentation = request.FILES.get("documentation")
        image = request.FILES.get("image")
        medialink = request.POST.get("medialink")

        Fileupload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            image=image,
            medialink=medialink
        )
        return JsonResponse({"Message": "File Upload Successful"})
    return JsonResponse({"Error": "Only POST method is allowed"})

@csrf_exempt
def getalldata(request):
    if request.method == 'GET':
        user=RegisterForm.objects.all()
        data=[]
        for i in user:
            data.append({
                "firstname":i.firstname,
                "lastname":i.lastname,
                "email":i.email,
                "password":i.password,
                "confirmpassword":i.confirmpassword,
                "registernumber":i.registernumber,
                "phone": i.phonenumber, 
                "address":i.address,
            })
      
        return JsonResponse({"data":data})
    return JsonResponse({"Error": "Only GET method is allowed"})
    
@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("Utf-8"))
        email=data.get("email")
        users=RegisterForm.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"Message":"Removed Successfully"})
        else:
            return JsonResponse({"error":"Not found"})
        
    return JsonResponse({"error":"Only delete method is allow"})
@csrf_exempt

def updatedata(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("Utf-8"))
        email=data.get("email")
        users=RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        registernumber=data.get("registernumber"),
        phonenumber=data.get("phonenumber"),
        address=data.get("address")
            
        )
        return JsonResponse({"Message":"update successfully"})
        
        
    return JsonResponse({"error":"only put method allow"})    

        
    
        

        
        


    
       
   
    


# Create your views here.